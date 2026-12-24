import { Activity, ArrowRight, Ban, CalendarPlus, CircleCheck, CircleX, DoorOpen, QrCode, Repeat, ScanLine, ShieldCheck, Smartphone, Ticket, Users } from 'lucide-react';
import { useRef, type ReactNode } from 'react';
import type { SessionInfo } from '../../shared/types';
import { WAKING_MESSAGE } from '../api';
import { ErrorNote } from '../ui';
import { SignInForm } from './AuthScreens';
import { DemoBanner } from './DemoBanner';
import './landing.css';

const SOURCE_URL = 'https://github.com/tanmay-alpha/GatePass';

/** What the signed-out page knows about the server: the free demo backend can take up to a minute to wake. */
export type ServerState = { state: 'connecting' | 'waking' } | { state: 'error'; message: string; onRetry: () => void } | { state: 'ready'; signup: boolean; email: boolean };

interface LandingProps {
  demo: boolean;
  server: ServerState;
  notice?: string;
  onSignedIn: (session: SessionInfo) => void;
}

/**
 * The signed-out front page: what GatePass is, how an event runs on it, who uses it, and sign-in.
 * Rendered before the server answers, so a sleeping demo backend never leaves a blank screen.
 */
export function Landing({ demo, server, notice, onSignedIn }: LandingProps) {
  const signInRef = useRef<HTMLElement>(null);
  const signup = server.state === 'ready' && server.signup;
  const focusSignIn = () => {
    signInRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    signInRef.current?.querySelector<HTMLInputElement>('input[type="email"]')?.focus({ preventScroll: true });
  };

  return (
    <div className="landing">
      <PublicNav current="home" onSignIn={focusSignIn} />
      <DemoBanner demo={demo} />
      <main id="main-content" className="landing-main">
        <section className="landing-hero" aria-labelledby="landing-title">
          <div className="landing-pitch">
            <p className="landing-eyebrow">
              <Ticket size={15} aria-hidden /> Event check-in with QR passes
            </p>
            <h1 id="landing-title">Let the right people in, exactly once.</h1>
            <p className="landing-lead">
              GatePass gives every guest a QR pass and turns any phone into a door scanner. The server checks every scan, so a pass works only once, only at
              its gate and time, and only while there is room. You watch arrivals live from the dashboard.
            </p>
            <div className="actions">
              {signup ? (
                <a className="btn btn-primary btn-lg" href="#/signup">
                  Create an account <ArrowRight size={16} aria-hidden />
                </a>
              ) : (
                <button type="button" className="btn btn-primary btn-lg" onClick={focusSignIn}>
                  Sign in <ArrowRight size={16} aria-hidden />
                </button>
              )}
              <a className="btn btn-secondary btn-lg" href="#/help">
                See how it works
              </a>
            </div>
            <p className="muted small">
              {server.state === 'ready' && !server.signup
                ? 'Accounts on this server are by invitation: ask the organizer who runs it for a link.'
                : 'Free to try. After signing up, one click creates a sample festival — guests, gates and live check-ins — and lets you scan a pass yourself from a second browser tab.'}
            </p>
          </div>
          <section ref={signInRef} className="card landing-signin" aria-labelledby="signin-title">
            <h2 id="signin-title">Sign in to GatePass</h2>
            <p className="muted small">For organizers and event managers. Door staff don’t need an account.</p>
            {notice ? (
              <p className="notice" role="status">
                {notice}
              </p>
            ) : null}
            <ServerNote server={server} />
            <SignInForm onSignedIn={onSignedIn} />
            <div className="login-foot stack-sm muted small">
              <p>
                {server.state === 'ready' && server.email ? (
                  <a className="link-target" href="#/forgot">
                    Forgot your password?
                  </a>
                ) : (
                  'Forgot your password? Ask your GatePass administrator for a reset link.'
                )}
              </p>
              <p>
                Working a door? <a href="/scan">Open the scanner</a>
              </p>
            </div>
          </section>
        </section>

        <section className="landing-section" aria-labelledby="flow-title">
          <SectionTitle id="flow-title" eyebrow="How it works" title="From guest list to open doors in four steps" />
          <ol className="landing-steps">
            <Step n={1} icon={<CalendarPlus size={20} aria-hidden />} title="Set up the event">
              Name, venue and opening hours. Add gates and optional rules such as “VIP passes use the side door” or “early entry until 7 pm”.
            </Step>
            <Step n={2} icon={<QrCode size={20} aria-hidden />} title="Give every guest a pass">
              Type names or import a spreadsheet. Each guest gets a personal link with a QR code — send it, email it, or print badges.
            </Step>
            <Step n={3} icon={<ScanLine size={20} aria-hidden />} title="Scan at the door">
              Open a one-time setup link on any phone. Staff point the camera at the pass and get a full-screen answer in under a second.
            </Step>
            <Step n={4} icon={<Activity size={20} aria-hidden />} title="Watch it live">
              See who is in, at which gate, how full each group is, and alerts for suspicious scans. Export attendance when you are done.
            </Step>
          </ol>
        </section>

        <section className="landing-section landing-door" aria-labelledby="door-title">
          <div className="landing-door-copy">
            <SectionTitle id="door-title" eyebrow="At the door" title="One clear answer per scan" />
            <p className="muted">
              The phone never decides on its own: the server does, inside a single database transaction. Two phones scanning the same pass at the same
              moment cannot both let it in, and a screenshot forwarded to a friend works only for whoever arrives first.
            </p>
            <p className="muted">No connection means no admission — staff see “Not verified” instead of a guess.</p>
          </div>
          <ul className="verdict-demo" aria-label="Examples of scanner results">
            <Verdict tone="admit" icon={<CircleCheck size={22} aria-hidden />} title="Admit" detail="Ada Lovelace · Main entrance" />
            <Verdict tone="warn" icon={<Repeat size={22} aria-hidden />} title="Already used" detail="First used at 18:42 at Main entrance" />
            <Verdict tone="deny" icon={<CircleX size={22} aria-hidden />} title="Denied — wrong gate" detail="VIP pass: use the VIP side door" />
          </ul>
        </section>

        <section className="landing-section" aria-labelledby="roles-title">
          <SectionTitle id="roles-title" eyebrow="Who uses it" title="Three people, three simple jobs" />
          <ul className="landing-roles">
            <Role icon={<Users size={20} aria-hidden />} title="Organizers and managers" where="This website, with an account">
              Create the event, issue passes, set up the door phones and follow the evening on the dashboard. Invite managers to help.
            </Role>
            <Role icon={<Smartphone size={20} aria-hidden />} title="Door staff" where="Any phone browser, no account">
              Open the setup link once, then scan. The screen says Admit, Already used or Denied, and why.
            </Role>
            <Role icon={<Ticket size={20} aria-hidden />} title="Guests" where="Their pass link, nothing to install">
              Open the link from the organizer and show the QR code. If the camera struggles, staff type the 8-character reference.
            </Role>
          </ul>
        </section>

        <section className="landing-section" aria-labelledby="safety-title">
          <SectionTitle id="safety-title" eyebrow="Built for real doors" title="What GatePass takes care of" />
          <ul className="landing-features">
            <Feature icon={<ShieldCheck size={18} aria-hidden />} title="Single use, enforced by the database">
              Retries after a dropped connection are recognised, so a pass is never counted twice.
            </Feature>
            <Feature icon={<DoorOpen size={18} aria-hidden />} title="Gates, time slots and capacity">
              Limit groups to certain doors and hours, cap a group or the whole venue.
            </Feature>
            <Feature icon={<Ban size={18} aria-hidden />} title="Revoke anything instantly">
              A lost pass or a stolen door phone stops working on the next scan.
            </Feature>
            <Feature icon={<Activity size={18} aria-hidden />} title="A record of everything">
              Every scan and change is logged; owners can export attendance, scans and the audit log.
            </Feature>
          </ul>
        </section>

        <section className="landing-cta" aria-labelledby="cta-title">
          <h2 id="cta-title">See it working in two minutes</h2>
          <p className="muted">Sign up, choose “Explore a sample event”, and scan a pass from a second browser tab.</p>
          <div className="actions">
            {signup ? (
              <a className="btn btn-primary" href="#/signup">
                Get started <ArrowRight size={16} aria-hidden />
              </a>
            ) : (
              <button type="button" className="btn btn-primary" onClick={focusSignIn}>
                Sign in <ArrowRight size={16} aria-hidden />
              </button>
            )}
            <a className="btn btn-secondary" href="#/help">
              Read the guide
            </a>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}

function ServerNote({ server }: { server: ServerState }) {
  if (server.state === 'waking') {
    return (
      <p className="notice landing-server" role="status">
        {WAKING_MESSAGE} You can start typing.
      </p>
    );
  }
  if (server.state === 'error') {
    return (
      <div className="stack-sm">
        <ErrorNote message={`The server is not answering: ${server.message}`} />
        <button type="button" className="btn btn-secondary btn-small" onClick={server.onRetry}>
          Try again
        </button>
      </div>
    );
  }
  return null;
}

/** Top bar shared by the signed-out pages (front page and guide). */
export function PublicNav({ current, onSignIn }: { current: 'home' | 'help'; onSignIn?: () => void }) {
  return (
    <header className="landing-nav">
      <a className="brand" href="#/">
        GatePass
      </a>
      <nav aria-label="Site" className="landing-nav-links">
        <a className="btn btn-ghost btn-small" href="#/help" aria-current={current === 'help' ? 'page' : undefined}>
          How it works
        </a>
        <a className="btn btn-ghost btn-small landing-nav-scanner" href="/scan">
          Door scanner
        </a>
        {onSignIn ? (
          <button type="button" className="btn btn-secondary btn-small" onClick={onSignIn}>
            Sign in
          </button>
        ) : (
          <a className="btn btn-secondary btn-small" href="#/">
            Sign in
          </a>
        )}
      </nav>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="landing-footer muted small">
      <span>GatePass — open-source event check-in. TypeScript, React, Express and SQLite.</span>
      <a href={SOURCE_URL} target="_blank" rel="noreferrer">
        Source code on GitHub
      </a>
    </footer>
  );
}

function SectionTitle({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <div className="landing-section-head">
      <p className="landing-eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
    </div>
  );
}

function Step({ n, icon, title, children }: { n: number; icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <li className="landing-step">
      <span className="landing-step-icon">{icon}</span>
      <h3>
        <span className="landing-step-n num">{n}.</span> {title}
      </h3>
      <p className="muted small">{children}</p>
    </li>
  );
}

function Verdict({ tone, icon, title, detail }: { tone: 'admit' | 'warn' | 'deny'; icon: ReactNode; title: string; detail: string }) {
  return (
    <li className={`verdict-demo-item verdict-demo-${tone}`}>
      {icon}
      <span>
        <span className="verdict-demo-title">{title}</span>
        <span className="verdict-demo-detail">{detail}</span>
      </span>
    </li>
  );
}

function Role({ icon, title, where, children }: { icon: ReactNode; title: string; where: string; children: ReactNode }) {
  return (
    <li className="landing-role card">
      <span className="landing-step-icon">{icon}</span>
      <h3>{title}</h3>
      <p className="landing-role-where small">{where}</p>
      <p className="muted small">{children}</p>
    </li>
  );
}

function Feature({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <li className="landing-feature">
      <span className="landing-feature-icon">{icon}</span>
      <span>
        <span className="strong">{title}</span>
        <span className="muted small landing-feature-text">{children}</span>
      </span>
    </li>
  );
}
