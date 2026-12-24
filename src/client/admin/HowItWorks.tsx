import { Sparkles } from 'lucide-react';
import { DemoBanner } from './DemoBanner';
import { PublicFooter, PublicNav } from './Landing';
import './landing.css';

const USER_GUIDE_URL = 'https://github.com/tanmay-alpha/GatePass/blob/main/docs/USER_GUIDE.md';

interface GuideProps {
  /** Signed in with the right to create events: offer the sample event right here. */
  onCreateSample?: () => void;
  sampleBusy?: boolean;
}

/** `#/help` when signed out: the guide with the public top bar. */
export function PublicGuide({ demo }: { demo: boolean }) {
  return (
    <div className="landing">
      <PublicNav current="help" />
      <DemoBanner demo={demo} />
      <main id="main-content" className="landing-main">
        <HowItWorks />
      </main>
      <PublicFooter />
    </div>
  );
}

/** Plain-language guide: what GatePass is, how to try it, how to run a real event, and what door staff see. */
export function HowItWorks({ onCreateSample, sampleBusy = false }: GuideProps) {
  return (
    <article className="guide" aria-labelledby="guide-title">
      <header className="stack-sm">
        <p className="landing-eyebrow">Guide</p>
        <h1 id="guide-title">How GatePass works</h1>
        <p className="landing-lead">
          GatePass is a check-in system for events with a guest list. Every guest gets a personal QR pass. At the entrance, door staff scan it with a phone
          and the server answers <strong>Admit</strong> only if the pass is genuine, unused, valid at that gate and time, and there is room.
        </p>
      </header>

      <section className="guide-section card" aria-labelledby="guide-try">
        <h2 id="guide-try">Try it yourself in five minutes</h2>
        <p className="muted">You only need this computer. A second browser tab plays the role of the door phone.</p>
        <ol className="guide-steps">
          <li>
            <strong>Create an account</strong> (or sign in).
          </li>
          <li>
            Choose <strong>Explore a sample event</strong>. GatePass creates “Harbour Lights Festival”: open for two hours, 48 guests, two gates, a VIP group
            and an hour and a half of check-ins.
          </li>
          <li>
            Look around: <strong>Operations</strong> is the live dashboard, <strong>Passes</strong> the guest list, <strong>Access</strong> the gates, rules and
            door devices.
          </li>
          <li>
            In the <strong>Try the door scanner</strong> panel, click <strong>Open the door scanner</strong>. A new tab becomes a door phone at the main
            entrance.
          </li>
          <li>
            In that tab, type one of the listed references into <strong>Pass link or code</strong> and press <strong>Check</strong>. Try them all: one admits,
            the same one again is “Already used”, a VIP pass is sent to the VIP door, a cancelled pass is refused.
          </li>
          <li>Switch back: your scans appear in the live feed and the counters within a few seconds.</li>
        </ol>
        {onCreateSample ? (
          <div className="actions">
            <button type="button" className="btn btn-primary" onClick={onCreateSample} disabled={sampleBusy}>
              <Sparkles size={16} aria-hidden /> {sampleBusy ? 'Creating the sample…' : 'Explore a sample event'}
            </button>
          </div>
        ) : null}
      </section>

      <section className="guide-section" aria-labelledby="guide-run">
        <h2 id="guide-run">Running a real event</h2>
        <ol className="guide-steps">
          <li>
            <strong>Create the event</strong> — name, venue, time zone and when passes are valid. Start it as a <em>Draft</em> while you prepare.
          </li>
          <li>
            <strong>Gates and rules (optional)</strong> — in <em>Access</em>, add one gate per entrance. An <em>admission policy</em> is a group of passes
            with its own doors, hours or capacity, for example “VIP: side door only, 50 people”.
          </li>
          <li>
            <strong>Issue passes</strong> — in <em>Passes</em>, type “Name, email” lines or import a CSV. Pass links are shown once: copy them, download the
            CSV of links, print badges, or let GatePass email them when the server has email set up.
          </li>
          <li>
            <strong>Set up door devices</strong> — in <em>Access</em>, add a device per door phone. Open its one-time setup link on that phone; it stays set
            up from then on. The readiness check on the phone tests camera and connection.
          </li>
          <li>
            <strong>Open the event</strong> — in <em>Settings</em>, set it to <em>Active</em>. Scanners refuse every pass until you do.
          </li>
          <li>
            <strong>Doors open</strong> — follow arrivals on <em>Operations</em>. Afterwards, export attendance and close the event.
          </li>
        </ol>
      </section>

      <section className="guide-section" aria-labelledby="guide-door">
        <h2 id="guide-door">What door staff see</h2>
        <div className="table-wrap" tabIndex={0} role="region" aria-labelledby="guide-door">
          <table>
            <thead>
              <tr>
                <th scope="col">Screen</th>
                <th scope="col">Meaning</th>
                <th scope="col">What to do</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="strong">Admit</td>
                <td>Valid pass, now marked as used.</td>
                <td>Let the guest in.</td>
              </tr>
              <tr>
                <td className="strong">Already used</td>
                <td>This pass was admitted before (time and gate are shown).</td>
                <td>Do not admit. Ask for ID or call the organizer.</td>
              </tr>
              <tr>
                <td className="strong">Denied</td>
                <td>Revoked, expired, not for this event, too early or late, wrong gate, or the group is full. The reason is on screen.</td>
                <td>Do not admit; follow the reason (for example, send them to the right gate).</td>
              </tr>
              <tr>
                <td className="strong">Not verified</td>
                <td>The phone got no answer from the server.</td>
                <td>Never admit. Tap “Retry verification” when the connection is back.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="guide-section" aria-labelledby="guide-faq">
        <h2 id="guide-faq">Common questions</h2>
        <dl className="guide-faq">
          <dt>Do door staff need an account?</dt>
          <dd>No. Each door phone is set up once with a link from an organizer, and only works for that event.</dd>
          <dt>Can a guest share a screenshot of their pass?</dt>
          <dd>They can, but only the first scan is admitted; every later one shows “Already used” with the time and gate of the first.</dd>
          <dt>A guest lost their pass. Now what?</dt>
          <dd>Find them in Passes and choose Reissue: they get a new link and the old QR code stops working. Door staff can also look guests up by name.</dd>
          <dt>Does it work without internet?</dt>
          <dd>No, on purpose: an offline phone cannot know whether a pass was already used at another door, so it admits nobody and says so.</dd>
          <dt>Is the demo safe for a real event?</dt>
          <dd>No. The public demo erases its data when the server restarts. Run your own copy with durable storage for real events.</dd>
        </dl>
        <p className="muted small">
          Every screen in detail:{' '}
          <a href={USER_GUIDE_URL} target="_blank" rel="noreferrer">
            the full user guide
          </a>
          .
        </p>
      </section>
    </article>
  );
}
