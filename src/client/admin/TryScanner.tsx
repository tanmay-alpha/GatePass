import { ExternalLink, ScanLine, X } from 'lucide-react';
import type { SampleEventResult, SampleTryCode } from '../../shared/types';
import { formatTimeInZone } from '../time';

/**
 * What the panel needs after a reload. The one-time setup link is a credential, so it stays in memory
 * only (`setupUrl` is absent once the tab reloads); the references are harmless without an enrolled scanner.
 */
export interface TryInfo {
  gateName: string;
  expiresAt: string;
  tryCodes: SampleTryCode[];
  setupUrl?: string;
  /** The single-use setup link was opened (and dropped): the scanner lives in another tab now. */
  opened?: boolean;
}

const STORAGE_KEY = 'gatepass.sampleTry';

export function loadTryInfo(): Record<string, TryInfo> {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}') as Record<string, TryInfo>;
  } catch {
    return {};
  }
}

/** Stores every event's panel without its setup link. */
export function saveTryInfo(all: Record<string, TryInfo>): void {
  const stored = Object.fromEntries(Object.entries(all).map(([eventId, { setupUrl: _link, ...rest }]) => [eventId, rest]));
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
}

export function tryInfoFrom(sample: SampleEventResult): TryInfo {
  return { gateName: sample.tryScanner.gateName, expiresAt: sample.tryScanner.expiresAt, tryCodes: sample.tryCodes, setupUrl: sample.tryScanner.setupUrl };
}

const EXPECT_LABEL: Record<SampleTryCode['expect'], string> = {
  admitted: 'Admit — then “Already used” if you check it again',
  wrong_gate: 'Denied: wrong gate (VIP passes use the VIP side door)',
  revoked: 'Denied: revoked by the organizer'
};

interface TryScannerProps {
  eventId: string;
  info: TryInfo;
  timeZone: string;
  /** The setup link was clicked: forget it (single-use) and say where the scanner is. */
  onOpened: () => void;
  onDismiss: () => void;
}

/** Guided first scan for a sample event: open a scanner tab, type a reference, watch the dashboard react. */
export function TryScanner({ eventId, info, timeZone, onOpened, onDismiss }: TryScannerProps) {
  const live = info.setupUrl && Date.parse(info.expiresAt) > Date.now();
  const newLinkHelp = (
    <>
      In <a href={`#/events/${eventId}/access`}>Access</a>, find the device “Your browser (try it)”, choose <strong>New setup link</strong> (
      <strong>Rotate key</strong> once it has been used) and open the link in a new tab. Setup links work once, for an hour, and are only shown when created.
    </>
  );
  return (
    <section className="card try-scanner" aria-labelledby="try-title">
      <div className="try-scanner-head">
        <span className="landing-step-icon">
          <ScanLine size={20} aria-hidden />
        </span>
        <div className="grow">
          <h2 id="try-title">Try the door scanner</h2>
          <p className="muted small">This is a sample event already in progress. Play the door phone from a second browser tab and watch this page react.</p>
        </div>
        <button type="button" className="btn btn-ghost btn-icon" onClick={onDismiss} aria-label="Hide the scanner walkthrough" title="Hide">
          <X size={16} aria-hidden />
        </button>
      </div>
      <ol className="guide-steps">
        <li>
          {info.opened ? (
            <span>
              <strong>The scanner is open in another tab</strong> — switch to it. Closed it by mistake? {newLinkHelp}
            </span>
          ) : live ? (
            <>
              <a className="btn btn-primary btn-small" href={info.setupUrl} target="_blank" rel="noopener" onClick={onOpened}>
                Open the door scanner <ExternalLink size={14} aria-hidden />
              </a>{' '}
              <span className="muted small">
                A new tab becomes a door phone at {info.gateName}. Single-use link, valid until {formatTimeInZone(info.expiresAt, timeZone)}.
              </span>
            </>
          ) : (
            <span>{newLinkHelp}</span>
          )}
        </li>
        <li>
          In the scanner tab, type a reference into <strong>Pass link or code</strong> and press <strong>Check</strong>:
          <div className="table-wrap try-scanner-codes" tabIndex={0} role="region" aria-label="Pass references to try">
            <table>
              <thead>
                <tr>
                  <th scope="col">Reference</th>
                  <th scope="col">Guest</th>
                  <th scope="col">What the scanner shows</th>
                </tr>
              </thead>
              <tbody>
                {info.tryCodes.map((code) => (
                  <tr key={code.reference}>
                    <td>
                      <code className="try-scanner-ref">{code.reference}</code>
                    </td>
                    <td>{code.attendeeName}</td>
                    <td>{EXPECT_LABEL[code.expect]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </li>
        <li>Come back to this tab. Your scans show up in the live feed and counters below within a few seconds.</li>
      </ol>
    </section>
  );
}
