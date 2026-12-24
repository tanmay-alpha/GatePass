import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { OperationsSummary, SampleEventResult, ScanRecord } from '../src/shared/types';
import { verifyDatabase } from '../src/server/integrity';
import { createHarness, scan, setupCode, type Harness } from './helpers';

let h: Harness;
beforeEach(() => {
  h = createHarness();
});
afterEach(() => h.close());

/** Signs up an organizer and returns a cookie-authenticated request helper (the harness URL is https, so the cookie is set by hand). */
async function organizer() {
  const registered = await request(h.app)
    .post('/api/auth/register')
    .set('X-GatePass-CSRF', '1')
    .send({ email: 'organizer@example.com', name: 'Organizer', password: 'correct horse battery' })
    .expect(201);
  const cookie = (registered.headers['set-cookie'] as unknown as string[])[0].split(';')[0];
  return (method: 'get' | 'post', path: string) => request(h.app)[method](path).set('Cookie', cookie).set('X-GatePass-CSRF', '1');
}

describe('sample event', () => {
  it('creates an active event owned by the caller, with a consistent hour and a half of door history', async () => {
    const as = await organizer();
    const sample: SampleEventResult = (await as('post', '/api/events/sample').send({ timeZone: 'Asia/Kolkata' }).expect(201)).body;

    expect(sample.event).toMatchObject({ status: 'active', myRole: 'owner', timeZone: 'Asia/Kolkata', passCount: 48, redeemedCount: 31, revokedCount: 1, gateCount: 2, policyCount: 1 });
    const now = h.clock.now().getTime();
    expect(Date.parse(sample.event.startsAt)).toBeLessThanOrEqual(now - 120 * 60_000);
    expect(Date.parse(sample.event.endsAt)).toBeGreaterThan(now);

    const ops: OperationsSummary = (await as('get', `/api/events/${sample.event.id}/operations`).expect(200)).body;
    expect(ops.totals).toEqual({ scans: 36, admitted: 31, denied: 5 });
    expect(ops.outcomes).toMatchObject({ admitted: 31, already_redeemed: 2, invalid: 1, wrong_gate: 1, revoked: 1 });

    // The activity is spread over the past 90 minutes, not stamped at one instant.
    const scans: ScanRecord[] = (await as('get', `/api/events/${sample.event.id}/scans?limit=100`).expect(200)).body;
    const times = scans.map((record) => Date.parse(record.createdAt));
    expect(Math.min(...times)).toBe(now - 88 * 60_000);
    expect(Math.max(...times)).toBe(now - 5 * 60_000);
    expect(verifyDatabase(h.db)).toMatchObject({ ok: true, violations: [] });
  });

  it('gives the visitor a working scanner and references that produce the verdicts it promises', async () => {
    const as = await organizer();
    const sample: SampleEventResult = (await as('post', '/api/events/sample').send({}).expect(201)).body;
    expect(sample.tryScanner.gateName).toBe('Main entrance');
    expect(Date.parse(sample.tryScanner.expiresAt)).toBe(h.clock.now().getTime() + 60 * 60_000);

    const key = (await request(h.app).post('/api/scanner/enroll').send({ code: setupCode({ enrollment: { url: sample.tryScanner.setupUrl } }) }).expect(201)).body.key as string;
    for (const code of sample.tryCodes) {
      expect(code.reference).toMatch(/^[0-9a-f]{8}$/);
      expect((await scan(h, key, code.reference).expect(200)).body.outcome).toBe(code.expect);
    }
    const admitted = sample.tryCodes.find((code) => code.expect === 'admitted')!;
    expect((await scan(h, key, admitted.reference).expect(200)).body.outcome).toBe('already_redeemed');
  });

  it('rejects an unknown time zone and writes nothing', async () => {
    const as = await organizer();
    await as('post', '/api/events/sample').send({ timeZone: 'Mars/Olympus' }).expect(400);
    expect((await as('get', '/api/events').expect(200)).body).toEqual([]);
  });
});
