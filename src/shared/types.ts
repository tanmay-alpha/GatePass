export type OutputFormat = 'png' | 'svg' | 'pdf' | 'eps';

export interface DesignConfig {
  body: string;
  eye: string;
  eyeBall: string;
  erf1: string[];
  erf2: string[];
  erf3: string[];
  brf1: string[];
  brf2: string[];
  brf3: string[];
  bodyColor: string;
  bgColor: string;
  eye1Color: string;
  eye2Color: string;
  eye3Color: string;
  eyeBall1Color: string;
  eyeBall2Color: string;
  eyeBall3Color: string;
  gradientColor1: string | null;
  gradientColor2: string | null;
  gradientType: 'linear' | 'radial';
  gradientOnEyes: boolean;
  logo: string | null;
  logoMode: 'default' | 'clean';
}

/**
 * draft: being set up, scanners refuse entry. active: doors open within the
 * event and policy windows. ended: closed early or after the event. archived:
 * read-only history. Only `active` admits.
 */
export type EventStatus = 'draft' | 'active' | 'ended' | 'archived';

export interface EventSummary {
  id: string;
  name: string;
  venue: string | null;
  /** IANA zone, e.g. "Asia/Kolkata". Times are stored in UTC and shown in this zone. */
  timeZone: string;
  startsAt: string;
  endsAt: string;
  status: EventStatus;
  /** Event-wide admission limit across every policy; null = unlimited. */
  capacity: number | null;
  admittedCount: number;
  design: DesignConfig;
  createdAt: string;
  updatedAt: string;
  passCount: number;
  attendeeCount: number;
  redeemedCount: number;
  revokedCount: number;
  /** Setup progress, for the guided checklist. */
  gateCount: number;
  policyCount: number;
  /** Scanner devices that are not revoked, whether or not a phone has claimed its setup link yet. */
  scannerCount: number;
  /** Of those, the devices that hold a key and can scan (enrolled, or issued before one-time setup links). */
  readyScannerCount: number;
  scanCount: number;
  /** The caller's role on this event; `operator` for the break-glass token. */
  myRole: EventRole | 'operator';
  /** What the caller may do; the server enforces the same list. */
  permissions: EventPermission[];
}

export type EventRole = 'owner' | 'manager';
export type EventPermission = 'view' | 'edit' | 'lifecycle' | 'team' | 'access' | 'passes' | 'scanners' | 'audit' | 'export';
export type PlatformRole = 'organizer' | 'platform_admin';

export interface AccountUser {
  id: string;
  email: string;
  name: string;
  platformRole: PlatformRole;
  createdAt: string;
  disabledAt: string | null;
  /** False for accounts created from a manager invitation while self-registration is closed. */
  canCreateEvents: boolean;
}

/** Present while the account's current password was set through a reset link someone else created. */
export interface SecurityNotice {
  kind: 'password_reset_by_admin';
  at: string;
  /** Display label of who created the reset link (an email or "operator"). */
  by: string;
}

/** GET /api/auth/session */
export interface SessionInfo {
  user: AccountUser;
  expiresAt: string;
  securityNotice?: SecurityNotice | null;
}

/**
 * Outcome of handing a message to the email provider. `sent` means the
 * provider accepted it (with its message id); it does not prove delivery.
 */
export type EmailReport = { status: 'sent'; providerId: string } | { status: 'failed'; error: string } | { status: 'disabled' };

/** POST /api/platform/users/:id/reset-link */
export type PasswordResetResult =
  | { delivery: 'email'; email: EmailReport; expiresAt: string }
  | { delivery: 'link'; url: string; expiresAt: string };

export interface EventMember {
  userId: string;
  email: string;
  name: string;
  role: EventRole;
  createdAt: string;
}

export type InvitationRole = 'organizer' | 'platform_admin' | 'manager';

export interface Invitation {
  id: string;
  role: InvitationRole;
  email: string;
  eventId: string | null;
  createdBy: string;
  createdAt: string;
  expiresAt: string;
  acceptedAt: string | null;
  revokedAt: string | null;
  status: 'pending' | 'accepted' | 'revoked' | 'expired';
}

/**
 * Returned once when an invitation is created or re-sent. When the email was
 * handed to the provider, the link is not returned (only the invitee gets
 * it); otherwise `url` is there to share manually.
 */
export interface InvitationLink {
  invitation: Invitation;
  url?: string;
  email: EmailReport;
}

/** GET /api/invitations/:token — what the invitee sees before accepting. */
export interface InvitationPreview {
  role: InvitationRole;
  email: string;
  eventName: string | null;
  expiresAt: string;
  /** An account with this email exists: sign in to accept instead of creating one. */
  accountExists: boolean;
}

/** Derived at read time: a pass is never stored as "expired". */
export type PassStatus = 'active' | 'redeemed' | 'revoked' | 'expired';

export interface Pass {
  id: string;
  eventId: string;
  /** Admission policy; null = default (any gate, event window, no capacity limit). */
  policyId: string | null;
  attendeeName: string | null;
  attendeeEmail: string | null;
  expiresAt: string;
  createdAt: string;
  revokedAt: string | null;
  redeemedAt: string | null;
  redeemedBy: string | null;
  status: PassStatus;
}

/** Returned once, at issuance or reissue. The token is never retrievable again. */
export interface IssuedPass extends Pass {
  token: string;
  passUrl: string;
}

export interface Gate {
  id: string;
  eventId: string;
  name: string;
  createdAt: string;
  admittedCount: number;
}

/**
 * Who may enter, where and when. A pass with a policy is admitted only through
 * the policy's gates (any gate when `gateIds` is empty), inside its window, and
 * while `admittedCount < capacity`.
 */
export interface AdmissionPolicy {
  id: string;
  eventId: string;
  name: string;
  /** null = event start. */
  opensAt: string | null;
  /** null = event end. */
  closesAt: string | null;
  /** null = unlimited. */
  capacity: number | null;
  admittedCount: number;
  gateIds: string[];
  passCount: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Device setup state: `pending` (a one-time setup link is waiting), `expired`
 * (the link lapsed unused), `enrolled` (a device claimed its key) or `legacy`
 * (a key handed out before one-time setup links existed).
 */
export type ScannerSetupState = 'pending' | 'expired' | 'enrolled' | 'legacy';

export interface Scanner {
  id: string;
  eventId: string;
  label: string;
  /** null = may scan at any gate (also the state of scanners created before gates existed). */
  gateId: string | null;
  gateName: string | null;
  createdAt: string;
  revokedAt: string | null;
  lastUsedAt: string | null;
  enrolledAt: string | null;
  setup: ScannerSetupState;
  /** Expiry of the pending setup link, when there is one. */
  setupExpiresAt: string | null;
}

/** One-time device setup link (`/scan#enroll=<code>`), shown once. */
export interface ScannerEnrollment {
  url: string;
  expiresAt: string;
}

/** A pass in a sample event kept unused so the visitor can scan it and see a specific door verdict. */
export interface SampleTryCode {
  /** 8-character reference to type into the scanner's "Pass link or code" box. */
  reference: string;
  attendeeName: string;
  /** The verdict the scanner shows for the first scan of this reference at the try-it device's gate. */
  expect: 'admitted' | 'wrong_gate' | 'revoked';
}

/** POST /api/events/sample: a realistic event already in progress, plus what the visitor needs to try the door. */
export interface SampleEventResult {
  event: EventSummary;
  /** One-time setup link for a scanner at the main entrance, meant to be opened in another browser tab. */
  tryScanner: { setupUrl: string; expiresAt: string; gateName: string };
  tryCodes: SampleTryCode[];
}

/** POST /api/events/:id/scanners, POST /api/scanners/:id/rotate */
export interface ScannerSetupLink {
  scanner: Scanner;
  enrollment: ScannerEnrollment;
}

/** POST /api/scanner/enroll — the permanent device key, returned exactly once. */
export interface ScannerEnrollResult {
  key: string;
  session: ScannerSession;
}

export type ScanOutcome =
  | 'admitted'
  | 'already_redeemed'
  | 'expired'
  | 'revoked'
  | 'invalid'
  | 'event_closed'
  | 'too_early'
  | 'too_late'
  | 'wrong_gate'
  | 'capacity_full';

/** Stored outcome; `wrong_event` is reported to scanners as `invalid` to avoid cross-event disclosure. */
export type StoredScanOutcome = ScanOutcome | 'wrong_event';

export interface ScanResult {
  outcome: ScanOutcome;
  scanId: number;
  checkedAt: string;
  /** True when this is the stored answer to an earlier request with the same `requestId` (a retry), not a new judgement. */
  replayed?: boolean;
  pass?: {
    id: string;
    attendeeName: string | null;
    redeemedAt: string | null;
  };
  /** Safe, staff-facing reason details for policy denials. Never present for `invalid`. */
  detail?: {
    policyName?: string;
    opensAt?: string;
    closesAt?: string;
    allowedGates?: string[];
    capacity?: number;
    /** `capacity_full` from the event-wide limit rather than a policy. */
    eventCapacity?: boolean;
    /** `already_redeemed`: where and by which device the pass was used. */
    redeemedAtGate?: string | null;
    sameDevice?: boolean;
  };
}

/** How the door got the code: camera, typed or pasted by hand, or the reference of a pass found with "Find attendee". */
export type ScanMethod = 'camera' | 'manual' | 'lookup';

export interface ScanRecord {
  id: number;
  eventId: string;
  scannerId: string;
  scannerLabel: string;
  gateId: string | null;
  gateName: string | null;
  passId: string | null;
  attendeeName: string | null;
  outcome: StoredScanOutcome;
  createdAt: string;
  /** Null for scans from clients that did not say (older scanners, direct API calls). */
  method: ScanMethod | null;
}

export interface AuditEntry {
  id: number;
  eventId: string | null;
  actor: string;
  /** Human-readable actor (account email, scanner label, `operator`). */
  actorLabel: string;
  action: string;
  entityId: string | null;
  details: Record<string, unknown>;
  createdAt: string;
}

export interface AuditQuery {
  /** Exact action, e.g. `pass.revoked`, or a prefix ending in `.`, e.g. `pass.`. */
  action?: string;
  /** Substring of the entity id, actor or details. */
  q?: string;
  /** Return entries with id lower than this (pagination, newest first). */
  before?: number;
  limit?: number;
}

export interface ScannerSession {
  scanner: { id: string; label: string };
  gate: { id: string; name: string } | null;
  event: { id: string; name: string; venue: string | null; timeZone: string; startsAt: string; endsAt: string; status: EventStatus };
  /** Server clock when the session was read; the readiness check judges the entry window and device clock skew against it. */
  serverTime: string;
}

/** One pass found by the door's attendee search (`GET /api/scanner/attendees`). Never carries a token or a full email address. */
export interface AttendeeMatch {
  /** The 8-character reference printed under the QR code; "Admit" sends it through the normal redeem endpoint. */
  reference: string;
  attendeeName: string | null;
  /** Masked email (`a***@e***.com`) to tell namesakes apart. */
  emailHint: string | null;
  status: PassStatus;
  redeemedAt: string | null;
  redeemedAtGate: string | null;
  policyName: string | null;
  /** What a scan at this device would say right now. Advisory only: the redeem answer is authoritative. */
  check: { admit: true } | { admit: false; outcome: ScanOutcome; detail?: ScanResult['detail'] };
  /** Another pass of this event shares the reference, so it cannot be admitted by reference: scan the QR or open the pass link. */
  ambiguous: boolean;
}

export interface AttendeeSearch {
  matches: AttendeeMatch[];
  /** More passes matched than are shown: refine the search. */
  more: boolean;
}

/** `device_idle`: an unrevoked scanner has been silent (no scan or heartbeat) while the event is live. */
export type AlertKind = 'repeated_duplicate' | 'multi_gate' | 'invalid_burst' | 'capacity_near' | 'device_idle';

export interface OperationsAlert {
  kind: AlertKind;
  severity: 'info' | 'warning';
  /** Plain-language summary for the dashboard. */
  message: string;
  count: number;
  lastAt: string;
  passId?: string;
  scannerId?: string;
  policyId?: string;
}

/** GET /api/events/:eventId/operations */
export interface OperationsSummary {
  generatedAt: string;
  totals: { scans: number; admitted: number; denied: number };
  outcomes: Partial<Record<StoredScanOutcome, number>>;
  /** Pass states, from the passes table (not from scans). */
  passes: { issued: number; active: number; redeemed: number; revoked: number; expired: number };
  /** Event-wide capacity; `remaining` is null when unlimited. */
  capacity: { limit: number | null; admitted: number; remaining: number | null };
  /** `id: null` groups scans from scanners not bound to a gate. */
  gates: Array<{ id: string | null; name: string; admitted: number; denied: number; lastScanAt: string | null }>;
  policies: Array<{
    id: string;
    name: string;
    capacity: number | null;
    admitted: number;
    opensAt: string;
    closesAt: string;
    state: 'upcoming' | 'open' | 'full' | 'closed';
  }>;
  /** Device health: `idle` = no request for 10 minutes while the event is active. */
  scanners: Array<{
    id: string;
    label: string;
    gateName: string | null;
    lastUsedAt: string | null;
    revoked: boolean;
    scansLast15m: number;
    state: 'revoked' | 'never_used' | 'recent' | 'idle';
  }>;
  /** 15-minute buckets covering the event's scans, oldest first, at most 96. */
  timeline: Array<{ bucketStart: string; admitted: number; denied: number }>;
  alerts: OperationsAlert[];
  /**
   * Entry window = the event window widened by any policy window. upcoming: before it opens. live: active and
   * inside it. paused: inside it but not active (draft). finished: past it, ended or archived.
   */
  phase: 'upcoming' | 'live' | 'paused' | 'finished';
  /** Admitted against the passes expected at the door (issued minus revoked before entry); `rate` is null with none expected. */
  attendance: { expected: number; admitted: number; rate: number | null };
  /** The last hour in `bucketMinutes` buckets aligned to the clock, oldest first, zero-filled. */
  recent: { bucketMinutes: number; buckets: Array<{ bucketStart: string; admitted: number; denied: number }> };
  /** Admissions made from a "Find attendee" lookup (lost or unreadable QR code) rather than a scanned or typed code. */
  assistedAdmissions: number;
  /** When the event's most recent admission happened; null before the first one. */
  lastAdmissionAt: string | null;
  /** Present once the event is finished. */
  completion: OperationsCompletion | null;
}

/** Wrap-up figures for a finished event. */
export interface OperationsCompletion {
  expected: number;
  admitted: number;
  /** Expected passes never admitted. */
  noShows: number;
  rate: number | null;
  firstAdmissionAt: string | null;
  lastAdmissionAt: string | null;
  /** Busiest 5-minute window of admissions. */
  peak: { bucketStart: string; admitted: number } | null;
  denied: number;
  topDenial: { outcome: StoredScanOutcome; count: number } | null;
  /** Scanner devices and gates that recorded at least one scan. */
  devicesUsed: number;
  gatesUsed: number;
}

/** GET /api/events/:eventId/report: post-event figures; the same numbers as `exports/summary.csv`. */
export interface EventReport {
  generatedAt: string;
  event: { id: string; name: string; timeZone: string; startsAt: string; endsAt: string; status: EventStatus };
  /** Every pass ever issued for the event, by current state (`issued` = the sum of the others). */
  passes: { issued: number; active: number; redeemed: number; revoked: number; expired: number };
  /** Admitted against the passes expected at the door (issued minus revoked before entry). */
  attendance: { expected: number; admitted: number; rate: number | null };
  /** Scans per gate; `id: null` groups scanners not bound to a gate. */
  gates: Array<{ id: string | null; name: string; admitted: number; denied: number }>;
  /**
   * Busiest 15-minute period of admissions, ties to the earliest. `localStart`/`localEnd` are wall-clock
   * times (`YYYY-MM-DDTHH:MM`) in the event's time zone, whose offsets are all whole quarter hours.
   */
  peak: { start: string; end: string; localStart: string; localEnd: string; timeZone: string; admitted: number } | null;
  /** Every refused scan by outcome, most frequent first. */
  denials: Array<{ outcome: Exclude<StoredScanOutcome, 'admitted'>; count: number }>;
  /** Every scanner device of the event, including revoked ones. Times are null when the device never scanned or called in. */
  scanners: Array<{
    id: string;
    label: string;
    gateName: string | null;
    revoked: boolean;
    firstScanAt: string | null;
    lastScanAt: string | null;
    /** Newest of the last scan and the last heartbeat. */
    lastContactAt: string | null;
    scans: number;
    admitted: number;
  }>;
  /** Admissions made from a "Find attendee" lookup rather than a scanned or typed code. */
  assistedAdmissions: number;
}

/** POST /api/events/:eventId/passes/import */
export interface ImportReport {
  dryRun: boolean;
  /** Rows that will be (or were) issued. */
  accepted: number;
  /** 1-based row numbers with the reason they were skipped. */
  rejected: Array<{ row: number; reason: 'invalid_email' | 'too_long' | 'empty' | 'duplicate_in_file' | 'already_has_pass'; detail: string }>;
  /** Present when `dryRun` is false. Tokens are returned only here, once. */
  issued?: IssuedPass[];
}

/**
 * A policy shape in an event template. Times are minutes from the event start
 * (negative = before it); null = the event start (opens) or end (closes).
 */
export interface EventTemplatePolicy {
  name: string;
  opensOffsetMinutes: number | null;
  closesOffsetMinutes: number | null;
  capacity: number | null;
  /** Gate names from the template's `gates`; empty = any gate. */
  gates: string[];
}

/** Event settings, gates and policy shapes only: never passes, attendees, scanners, team or credentials. */
export interface EventTemplateConfig {
  version: 1;
  durationMinutes: number;
  /** null: the organizer's own (browser) time zone. */
  timeZone: string | null;
  venue: string | null;
  /** Suggested event-wide capacity; null = no limit. */
  capacity: number | null;
  /** Name of a built-in pass design (`src/qr/design.ts` templates); used when `design` is null. */
  designPreset: string | null;
  design: DesignConfig | null;
  gates: string[];
  policies: EventTemplatePolicy[];
}

/** GET /api/templates: built-in templates plus the caller's own saved templates. */
export interface EventTemplate {
  /** `builtin:<slug>` for built-ins, a UUID for saved templates. */
  id: string;
  kind: 'builtin' | 'saved';
  name: string;
  description: string | null;
  config: EventTemplateConfig;
  createdAt: string | null;
  updatedAt: string | null;
}

/**
 * Attendee pass email outbox (docs/decisions/0012-pass-email-outbox.md).
 * `accepted` means the email provider accepted the message, never that it
 * reached the inbox. `unconfirmed`: an attempt may have reached the provider
 * but could no longer be repeated safely (its duplicate protection lasts 24
 * hours), so the email may or may not have been sent; the organizer decides.
 */
export type DeliveryStatus = 'queued' | 'sending' | 'accepted' | 'failed' | 'cancelled' | 'unconfirmed';

export interface PassDelivery {
  id: string;
  passId: string;
  attendeeName: string | null;
  recipient: string;
  status: DeliveryStatus;
  /** Provider requests made so far. */
  attempts: number;
  /** When a queued email is tried next. */
  nextAttemptAt: string | null;
  /** When the latest provider request started. */
  lastAttemptAt: string | null;
  /** When the first attempt that may have reached the provider started (timeout, server error, restart); null when none did. */
  uncertainSince: string | null;
  /** Last provider error (queued: retrying; failed, unconfirmed: final) or why it was cancelled. */
  lastError: string | null;
  providerId: string | null;
  createdAt: string;
  updatedAt: string;
  acceptedAt: string | null;
  /** A later email was queued for the same pass; this one needs no action. */
  superseded: boolean;
}

/** Per status; `failed` and `unconfirmed` leave out emails sent again since (they need attention); `retrying` counts queued emails with a failed attempt behind them. */
export type DeliveryCounts = Record<DeliveryStatus, number> & { retrying: number };

/** Why waiting pass emails are not being sent: no mail provider, or no PASS_DELIVERY_KEY on the server. */
export type DeliveryPause = 'no_provider' | 'no_key';

/** GET /api/events/:eventId/deliveries (newest first). */
export interface DeliveryList {
  deliveries: PassDelivery[];
  /** Rows matching the filter. */
  total: number;
  /** Whole event, unfiltered. */
  counts: DeliveryCounts;
  /** Set while emails of this event wait but the server cannot send them. */
  paused: DeliveryPause | null;
}

export type DeliverySkipReason =
  | 'not_found'
  | 'no_email'
  | 'redeemed'
  | 'revoked'
  | 'expired'
  | 'already_queued'
  | 'needs_reissue'
  | 'link_changed'
  | 'recipient_limit'
  | 'in_progress'
  | 'not_queued'
  | 'superseded';

/** Bulk queue, retry and cancel: how many were handled, how many passes got a new link, and what was skipped (pass or delivery id). */
export interface DeliveryActionResult {
  done: number;
  reissued: number;
  skipped: Array<{ id: string; reason: DeliverySkipReason }>;
}
