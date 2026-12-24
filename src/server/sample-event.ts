import type { SampleTryCode } from '../shared/types';
import type { AuthenticatedScanner, GatePass } from './gatepass';

/**
 * A sample event for first-time visitors: "Harbour Lights Festival", already open for two hours,
 * with two gates, a VIP policy limited to the VIP door, 48 named passes and the last 90 minutes of
 * door activity (admissions plus each common refusal). Everything goes through the normal service
 * methods, so capacity counters, redemptions, scans and the audit log are consistent by construction.
 *
 * History cannot be backdated afterwards (redemptions are immutable), so the work runs on `sim`, a
 * second service on the same database whose clock `setClock` moves through the simulated timeline.
 * `live` (real clock) creates the try-it scanner, so its setup link expires an hour from now, really.
 */
export interface SampleBuild {
  live: GatePass;
  sim: GatePass;
  setClock: (at: Date) => void;
  now: Date;
  timeZone: string;
  actor: string;
  ownerId: string | null;
}

export interface SampleSetup {
  eventId: string;
  tryScanner: { setupUrl: string; expiresAt: string; gateName: string };
  tryCodes: SampleTryCode[];
}

const GENERAL = [
  'Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Katherine Johnson', 'Tim Berners-Lee', 'Margaret Hamilton', 'Linus Torvalds', 'Hedy Lamarr',
  'Dennis Ritchie', 'Barbara Liskov', 'Ken Thompson', 'Radia Perlman', 'John von Neumann', 'Frances Allen', 'Donald Knuth', 'Shafi Goldwasser',
  'Edsger Dijkstra', 'Adele Goldberg', 'Vint Cerf', 'Sophie Wilson', 'Guido van Rossum', 'Karen Spärck Jones', 'Bjarne Stroustrup', 'Lynn Conway',
  'James Gosling', 'Annie Easley', 'Brian Kernighan', 'Mary Kenneth Keller', 'Niklaus Wirth', 'Joan Clarke', 'Leslie Lamport', 'Evelyn Boyd Granville',
  'Whitfield Diffie', 'Jean Bartik', 'Ivan Sutherland', 'Elizabeth Feinler', 'Yukihiro Matsumoto', 'Carol Shaw', 'Ward Cunningham', 'Kathleen Booth'
] as const;
const VIP = ['Priya Raman', 'Maximilian Weber', 'Aiko Tanaka', 'Oluwaseun Adeyemi', 'Camila Duarte', 'Lars Nilsson', 'Fatima Al-Sayed', 'Diego Morales'] as const;

/** Minutes before now: general admissions at the main entrance, busiest around 45–30 minutes ago. */
const GENERAL_ADMITS = [88, 84, 79, 75, 71, 66, 62, 58, 55, 52, 49, 47, 45, 43, 41, 39, 37, 35, 32, 29, 25, 21, 17, 13, 9, 5];
/** Minutes before now: VIP admissions at the VIP side door. */
const VIP_ADMITS = [70, 54, 44, 31, 12];
/** Indexes into GENERAL kept unused for the visitor; the last one is revoked. */
const TRY_ADMIT = [26, 27];
const REVOKED = 30;
/** Index into VIP kept unused for the visitor: refused at the main entrance (VIP door only). */
const TRY_WRONG_GATE = 7;

const MINUTE = 60_000;

/** The 8-character reference printed under a pass's QR code. */
function referenceOf(passId: string): string {
  return passId.slice(0, 8);
}

function setupCode(url: string): string {
  const code = /#enroll=([\w-]+)$/.exec(url)?.[1];
  if (!code) throw new Error('Scanner setup link without an enrollment code');
  return code;
}

export function buildSampleEvent({ live, sim, setClock, now, timeZone, actor, ownerId }: SampleBuild): SampleSetup {
  const at = (minutesAgo: number) => setClock(new Date(now.getTime() - minutesAgo * MINUTE));
  // Doors opened two hours ago (on a quarter hour) and stay open for another six.
  const startsAt = new Date(Math.floor((now.getTime() - 120 * MINUTE) / (15 * MINUTE)) * 15 * MINUTE);
  const endsAt = new Date(startsAt.getTime() + 8 * 60 * MINUTE);

  at(125);
  const event = sim.createEvent(
    {
      name: 'Sample: Harbour Lights Festival',
      venue: 'Pier 4 Warehouse, Harbour Road',
      timeZone,
      startsAt: startsAt.toISOString(),
      endsAt: endsAt.toISOString(),
      capacity: 300,
      status: 'active'
    },
    actor,
    ownerId
  );
  try {
    at(124);
    const main = sim.access.createGate(event.id, 'Main entrance', actor);
    const vipDoor = sim.access.createGate(event.id, 'VIP side door', actor);
    at(122);
    const vipPolicy = sim.access.createPolicy(event.id, { name: 'VIP', capacity: 12, gateIds: [vipDoor.id] }, actor);
    at(120);
    const general = sim.issuePasses(event.id, { attendees: GENERAL.map((name, i) => ({ name, email: `guest${i + 1}@example.com` })) }, actor);
    const vip = sim.issuePasses(event.id, { attendees: VIP.map((name, i) => ({ name, email: `vip${i + 1}@example.com` })), policyId: vipPolicy.id }, actor);

    at(118);
    const enroll = (label: string, gateId: string): AuthenticatedScanner => {
      const { enrollment } = sim.createScanner(event.id, label, gateId, actor);
      const enrolled = sim.enrollScanner(setupCode(enrollment.url));
      const scanner = enrolled && sim.authenticateScanner(enrolled.key);
      if (!scanner) throw new Error(`Sample scanner "${label}" did not enroll`);
      return scanner;
    };
    const mainPhone = enroll('Main entrance phone', main.id);
    const vipTablet = enroll('VIP door tablet', vipDoor.id);

    at(100);
    sim.revokePass(general[REVOKED].id, actor);

    // Every scan in time order, so the live feed and charts read like a real evening.
    type Step = { minutesAgo: number; scanner: AuthenticatedScanner; code: string; method: 'camera' | 'manual' };
    const steps: Step[] = [
      ...GENERAL_ADMITS.map((minutesAgo, i): Step => ({ minutesAgo, scanner: mainPhone, code: general[i].passUrl, method: i % 6 === 5 ? 'manual' : 'camera' })),
      ...VIP_ADMITS.map((minutesAgo, i): Step => ({ minutesAgo, scanner: vipTablet, code: vip[i].passUrl, method: 'camera' })),
      // Already used: a screenshot shown a second time.
      { minutesAgo: 73, scanner: mainPhone, code: general[3].passUrl, method: 'camera' },
      { minutesAgo: 46, scanner: mainPhone, code: general[10].passUrl, method: 'camera' },
      // Invalid: a code from somewhere else.
      { minutesAgo: 60, scanner: mainPhone, code: 'TICKET-0042-FESTIVAL', method: 'manual' },
      // Wrong gate: a VIP pass at the main entrance.
      { minutesAgo: 40, scanner: mainPhone, code: vip[6].passUrl, method: 'camera' },
      // Revoked: cancelled by the organizer before the doors opened.
      { minutesAgo: 27, scanner: mainPhone, code: general[REVOKED].passUrl, method: 'camera' }
    ];
    steps.sort((a, b) => b.minutesAgo - a.minutesAgo);
    steps.forEach((step, i) => {
      at(step.minutesAgo);
      sim.redeem(step.scanner, step.code, `sample-scan-${String(i).padStart(3, '0')}`, step.method);
    });

    // Real clock from here on: the visitor's own scanner, with a setup link valid for the next hour.
    setClock(now);
    const { enrollment } = live.createScanner(event.id, 'Your browser (try it)', main.id, actor);
    return {
      eventId: event.id,
      tryScanner: { setupUrl: enrollment.url, expiresAt: enrollment.expiresAt, gateName: main.name },
      tryCodes: [
        ...TRY_ADMIT.map((i): SampleTryCode => ({ reference: referenceOf(general[i].id), attendeeName: GENERAL[i], expect: 'admitted' })),
        { reference: referenceOf(vip[TRY_WRONG_GATE].id), attendeeName: VIP[TRY_WRONG_GATE], expect: 'wrong_gate' },
        { reference: referenceOf(general[REVOKED].id), attendeeName: GENERAL[REVOKED], expect: 'revoked' }
      ]
    };
  } catch (error) {
    // No outer transaction is possible (each step commits on its own): take a half-built sample off the doors.
    try {
      live.updateEvent(event.id, { status: 'archived' }, actor);
    } catch {
      // The original failure is the one to report.
    }
    throw error;
  }
}
