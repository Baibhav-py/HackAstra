# HACKASTRA — WORKFLOW SPECIFICATIONS

**Document ID:** `HACKASTRA-WF-001`  
**Phase:** 2 — System Architecture  
**Status:** Draft for architecture review  
**Date:** 2026-11-28  
**Companion documents:** `ARCHITECTURE.md`, `DATABASE_DESIGN.md`, `AUTHORIZATION_MATRIX.md`, `OPEN_DECISIONS.md`  
**Implementation status:** No workflow, route, action, RPC or job exists. This document specifies behaviour only.

---

## 1. Purpose and conventions

This document specifies every user-facing and system workflow in HACKASTRA: public site, authentication, participant dashboard, team registration, capacity and phases, payments and verification, waitlist, refunds, Bootcamp, QR passes and check-in, administration, volunteering, inventory and procurement, audit logging, email notifications and analytics.

### 1.1 Time authority

- All deadlines are computed and compared in PostgreSQL using `now()`.
- The browser clock is display-only. A countdown reaching zero does not itself change state.
- Stored timestamps are UTC `timestamptz`.
- Event display timezone is **TBD**; until configured, all administrative screens show UTC with an explicit label.

### 1.2 Confirmed timing rules

| Rule | Value | Status |
|---|---|---|
| Waitlist offer acceptance window | **2 hours** from `offered_at` | Confirmed |
| Waitlist payment completion window | **2 hours** from `accepted_at` | Confirmed; explicitly supersedes the earlier 24-hour rule |
| Administrator payment verification after the deadline | Allowed if evidence was submitted before the deadline | Confirmed |
| Seat reservation during acceptance and payment windows | Held for the full window | Confirmed |
| Direct-registration payment window | **TBD** (`direct_payment_window_minutes`) | Not confirmed; registration cannot open until configured |

The 24-hour payment window appears only as historical context. It must not be implemented, defaulted or described as current.

### 1.3 Status domains remain separate

Registration status, payment status, offer status and refund status are independent. A workflow never infers one from another for authorization or display. For example, `registration = SUBMITTED` and `payment = PENDING_VERIFICATION` is a valid combination; `payment = VERIFIED` does not by itself mean the refund is complete.

---

## 2. Workflow map

```mermaid
flowchart TD
  A[Public visitor] --> B[Sign up / verify email]
  B --> C[Participant dashboard]
  C --> D[Create team registration]
  D --> E{Capacity available?}
  E -->|Yes| F[Direct seat hold + payment due]
  E -->|No| G[Waitlist FIFO entry]
  G --> H{Offer issued?}
  H -->|Yes, seats available| I[Accept within 2h]
  I --> J[Pay within 2h of acceptance]
  F --> K[Submit UTR + screenshot]
  J --> K
  K --> L[PENDING_VERIFICATION]
  L --> M{Admin decision}
  M -->|Verified| N[CONFIRMED + QR pass]
  M -->|Rejected| O[Admin resolution]
  N --> P[Check-in / Bootcamp / distribution]
  N --> Q[Refund workflow]
```

---

## 3. Public website workflow

### 3.1 Pages

| Page | Purpose | Authentication |
|---|---|---|
| `/` | Hero, event summary, primary CTA, countdown if date configured | None |
| `/about` | Event story, organisers, code of conduct link | None |
| `/event` | Date, venue, schedule, phases, FAQ | None |
| `/how-it-works` | Registration, payment, waitlist and check-in explanation | None |
| `/faq` | Static FAQ | None |
| `/contact` | Support email and contact form (rate limited) | None |
| `/badge/[token]` | Token-scoped participant badge | None, token required |

### 3.2 Content rules

- Event date, venue, capacity, prices and Bootcamp details are read from `event_settings`.
- If a value is TBD, the page shows an explicit “To be announced” state. It must not display a placeholder date, venue, price or capacity.
- The primary CTA reflects state: “Registration opening soon”, “Register”, “Join waitlist”, “Registration closed”.
- Public pages never expose participant counts beyond approved aggregate figures, payment data, waitlist positions or individual registrations.
- No BP-100 or BP-160 figures are displayed.

### 3.3 Caching

- Public pages may use `use cache` with a short lifetime.
- Registration availability and CTA state are request-time reads or use a very short cache so a closed event does not appear open.
- Cache entries never include user-specific data.

### 3.4 Contact form

- Validated with Zod; rate limited; honeypot or equivalent spam control.
- Sends an email to the support address through the outbox.
- Does not create a participant account or registration.
- Returns a generic success message even if the email is queued asynchronously.

### 3.5 Public badge

- URL contains a high-entropy token, not a sequential ID.
- Server hashes the token and looks up an active `PUBLIC_BADGE` pass.
- Returns only approved fields: display name, team name, institution, pass status.
- Revoked or unknown tokens return a generic “not found”.
- Rate limited to prevent enumeration.

---

## 4. Authentication and onboarding workflow

### 4.1 Signup

1. Visitor opens `/register`.
2. Submits full name, email, phone (optional), password.
3. Server validates with Zod; password policy is enforced by Supabase Auth configuration.
4. Supabase Auth creates the user and sends a verification email.
5. A database trigger creates a `profiles` row with role `PARTICIPANT` and `is_active = true`.
6. The client shows “Check your email”. No session with full access is granted before verification if email confirmation is required.
7. After verification, the user is redirected to the participant dashboard.

**Rules**

- The signup payload cannot contain a role. Any supplied role is ignored.
- Duplicate email returns a generic message that does not confirm whether the account exists.
- Rate limiting applies per IP and per email.
- No admin or volunteer account can be created through public signup.

### 4.2 Login

1. User submits email and password.
2. Supabase Auth validates credentials.
3. `@supabase/ssr` writes the session cookie.
4. Server resolves the profile and checks `is_active`.
5. Inactive accounts are signed out and shown a generic disabled message.
6. Redirect target is role-aware: participant → `/dashboard`, volunteer → `/volunteer`, admin → `/admin`.

### 4.3 Session refresh

- `src/proxy.ts` refreshes the Supabase session cookie on navigation.
- Proxy performs optimistic redirects only.
- Every page and action re-checks the session with `supabase.auth.getUser()`.
- A revoked or expired session receives a redirect or `UNAUTHENTICATED`; it never falls back to cached user data.

### 4.4 Password reset

- Standard Supabase Auth reset flow.
- Reset links expire per Supabase configuration.
- Reset requests are rate limited and return a generic response.

### 4.5 Invitations for administrators and volunteers

1. A Super Administrator (or an Administrator with `users.invite`) enters the invitee’s email and intended role.
2. The system creates an invitation record or uses Supabase Auth invite.
3. The invitee sets a password and verifies email.
4. The profile is created with the intended role.
5. For Administrators, permissions are granted separately; the role alone grants no operational access.
6. Invitation, acceptance and permission grants are audited.

### 4.6 Account deactivation

- A Super Administrator or an Administrator with `users.deactivate` deactivates an account.
- Deactivation blocks new sessions and invalidates active sessions where supported.
- Historical registrations, payments, refunds and audit rows remain.
- Reactivation is audited.

---

## 5. Participant dashboard workflow

### 5.1 Dashboard sections

| Section | Content | Source |
|---|---|---|
| Status card | Registration status, payment status, next action | Registration + latest payment |
| Countdown | Offer acceptance or payment deadline, if applicable | Offer timestamps |
| Team | Team name, members, student count | Registration members |
| Payment | Amount due, UTR status, rejection reason if any | Payments |
| Waitlist | Queue position (coarse), offer state, deadlines | Waitlist entry/offer |
| Bootcamp | Opt-in state, price, payment state | Bootcamp registration |
| Pass | QR pass availability and check-in status | QR pass + check-in |
| Notifications | Recent transactional events | Outbox/derived events |

### 5.2 Rules

- Dashboard data is request-time and never cached across users.
- The participant sees only their own registration and team.
- Queue position may be shown as a range or “position pending” rather than an exact number if exposing it would reveal other teams’ data. Exact position policy is an open decision.
- Countdowns are informational; the server enforces deadlines.
- A participant with multiple historical registrations sees only the active one prominently; history is read-only.

### 5.3 Next-action logic

The dashboard computes one primary next action:

1. Verify email.
2. Complete draft registration.
3. Pay (direct hold or accepted offer) before the deadline.
4. Wait for payment verification.
5. Respond to a rejected payment if administrator resolution permits.
6. Wait for a waitlist offer.
7. View pass and event instructions.
8. No action (confirmed).

The next action is derived on the server; the client does not decide it from raw statuses.

---

## 6. Team registration workflow

### 6.1 Draft creation

```mermaid
stateDiagram-v2
  [*] --> DRAFT
  DRAFT --> SUBMITTED: submit with seats available
  DRAFT --> WAITLISTED: submit with no seats
  DRAFT --> CANCELLED: participant cancels
  SUBMITTED --> CONFIRMED: payment verified
  SUBMITTED --> EXPIRED: payment window passes without evidence
  SUBMITTED --> CANCELLED: cancellation approved
  WAITLISTED --> CONFIRMED: offer accepted + payment verified
  WAITLISTED --> EXPIRED: offer expires
  WAITLISTED --> CANCELLED: cancellation approved
  CONFIRMED --> CANCELLED: cancellation/refund policy
```

Registration status is independent of payment, offer and refund status. `CONFIRMED` requires both a verified payment and consumed seats.

1. Participant opens `/dashboard/registration`.
2. If no active registration exists, create a `DRAFT`.
3. Enter team name, institution, city.
4. Add members: full name, email, phone, institution, class/grade, student status, leader flag.
5. The leader is the creating participant by default; leader transfer is administrative.
6. Save draft. Draft edits are allowed only by the leader.

### 6.2 Validation before submission

| Check | Rule |
|---|---|
| Registration window | `registration_open = true` and within configured dates |
| Event configured | Date, venue, timezone, currency, capacity, direct payment window, refund terms are set or an explicit TBD launch is approved |
| Active phase | Exactly one phase is `ACTIVE` with capacity configured |
| Team name | 2–100 characters, unique case-insensitively among non-cancelled registrations |
| Institution | Required |
| Members | At least one member; leader exactly one |
| Students | At least one `is_student = true`; capacity counts only students |
| Team size | Minimum/maximum **TBD**; no invented limit |
| Duplicate emails | No duplicate member email within the team |
| Duplicate active registration | Leader has no other active registration |
| Consent | Required code-of-conduct/data consent checkbox |

### 6.3 Submission and capacity decision

Submission is one transaction:

1. Lock the main capacity counter, then the active phase counter.
2. Re-check that the phase is still active and the registration is still a draft.
3. Compute `seats_required = student_count`.
4. If `held + confirmed + seats_required <= capacity` in both pools:
   - Create one `seat_reservations` row per student with `source = DIRECT`, `status = HELD`.
   - Set `hold_expires_at = now() + direct_payment_window_minutes`.
   - Increment `held_count` in both counters.
   - Set registration `SUBMITTED`, `submitted_at = now()`, `phase_id`.
   - Set the latest payment intent to `NOT_STARTED`.
5. Else, if waitlist is enabled:
   - Set registration `WAITLISTED`.
   - Create a `waitlist_entries` row with the next `queue_seq`.
   - Do not reserve seats.
6. Else:
   - Reject with `CAPACITY_FULL`.
7. Write audit and outbox rows in the same transaction.

**Rules**

- Capacity is reserved at submission for direct registrations. Without this, a verified payment could arrive after the last seat is gone.
- A team is never partially seated. `seats_required` is all student members.
- Non-student members do not consume capacity and do not create seat reservations.
- If `student_count = 0`, submission is rejected; a team with no students cannot be confirmed.
- The direct payment window is **TBD**; if it is not configured, submission fails closed with `EVENT_NOT_CONFIGURED`.

### 6.4 After submission

- Registration fields are locked. Corrections require an administrator with `registrations.update` and are audited.
- The participant can submit payment evidence, view status and cancel only if policy permits.
- Adding or removing a student after seats are held is not self-service. An administrator correction must adjust seat reservations and counters atomically.
- Team name changes after submission require administrator correction to preserve uniqueness and audit history.

### 6.5 Cancellation

- A participant may cancel a `DRAFT` or `SUBMITTED` registration if cancellation policy permits; the exact policy is an open decision.
- Cancellation releases `HELD` seats, decrements counters, cancels any open offer/entry, and writes audit and outbox rows.
- A `CONFIRMED` registration cancellation enters the refund workflow; it does not automatically release seats until the refund/cancellation policy says so.
- Cancellation never deletes payment, refund or audit history.

### 6.6 Expiry

- If a direct hold expires and no payment evidence was submitted, the transaction releases seats, sets registration `EXPIRED`, and notifies the leader.
- If payment evidence is `PENDING_VERIFICATION`, the hold does not expire; administrator verification may occur after the deadline.
- Expiry is idempotent and safe to retry.

---

## 7. Capacity and phase workflow

### 7.1 Capacity model

- **Only student participants count.** One student = one capacity unit. A team of four students consumes four units.
- **Main capacity** is configured by an administrator in `event_settings.main_capacity`.
- **Phase capacity** is configured per phase.
- `capacity_counters` tracks `held_count` and `confirmed_count` for the main pool and each phase.
- `held_count` includes direct holds and waitlist offer holds.
- `confirmed_count` includes consumed seats for confirmed student participants.
- The invariant is `held_count + confirmed_count <= capacity` for each pool.

### 7.2 Submission-time capacity check

- Both the main pool and the active phase pool must have enough units for the whole team.
- The counters are locked in fixed order: main, then phase.
- The check and the reservation happen in the same transaction.
- A registration is never confirmed without consumed seats in both pools.

### 7.3 Payment verification-time capacity check

- The seats are already held, so verification consumes them rather than allocating new ones.
- If a hold was released incorrectly, verification must fail with `SEAT_HOLD_MISSING` and require administrator resolution; it must not oversell.
- Verification converts `HELD` to `CONSUMED` and moves one unit from `held_count` to `confirmed_count` per seat.

### 7.4 Phase lifecycle

```mermaid
stateDiagram-v2
  [*] --> LOCKED
  LOCKED --> ACTIVE: administrator activates (capacity set)
  ACTIVE --> CLOSED: administrator closes or capacity exhausted
  CLOSED --> ACTIVE: Super Administrator reopens (policy TBD)
```

**Rules**

- Phase activation requires an explicit administrator action with `phases.activate`.
- Reaching the 80+ verified-payment threshold never activates a phase.
- Only one phase may be `ACTIVE` at a time.
- Activation requires `capacity` to be set.
- Activation is recorded with actor and timestamp and is audited.
- Once activated, a phase cannot return to `LOCKED`.
- Closing a phase stops new submissions into it but does not cancel existing holds, offers or confirmed registrations.
- Reopening a closed phase is Super Administrator only and is an open policy decision.

### 7.5 80+ threshold

- The threshold counts **verified registration payments**, one per confirmed team, not participants.
- Default threshold is 80, stored in `event_settings.phase_threshold_payments`.
- Evaluation runs after each payment verification and as a scheduled safety net.
- When the count first reaches the threshold for a phase, insert one `phase_threshold_events` row and notify administrators.
- The event is idempotent: unique per phase, threshold type and value.
- The event does not change phase status. An administrator must still activate the next phase.

### 7.6 Capacity changes

- Increasing capacity is allowed with `settings.update` and is audited.
- Decreasing capacity below `held + confirmed` is rejected; the administrator must resolve holds or cancellations first.
- Changing phase capacity below committed seats is rejected.
- Capacity changes do not retroactively invalidate confirmed registrations.
- A capacity change may trigger the waitlist scheduler if seats become available.

### 7.7 Capacity corrections

- Administrator corrections use a dedicated audited RPC.
- Direct edits to `capacity_counters` are blocked.
- A correction records before/after counts and a reason.
- Corrections never create a negative count.

---

## 8. Payment and verification workflow

### 8.1 Payment model

- **One combined team payment.** The team pays once, not per member.
- **One UTR and one screenshot per payment.**
- **UTR is globally unique** across all payments, normalized before comparison.
- Payment status is independent of registration status.
- Amount and currency are server-derived and snapshotted; the client cannot set them.
- Whether the team fee is per team, per student or tiered is **TBD**. The pricing function is configuration-driven.

### 8.2 Payment states

```mermaid
stateDiagram-v2
  [*] --> NOT_STARTED
  NOT_STARTED --> PENDING_VERIFICATION: evidence submitted before deadline
  PENDING_VERIFICATION --> VERIFIED: administrator verifies
  PENDING_VERIFICATION --> REJECTED: administrator rejects with reason
  PENDING_VERIFICATION --> FAILED: provider/system failure
  REJECTED --> [*]: resolution required
  VERIFIED --> [*]: refund tracked separately
```

`NOT_STARTED` is a derived/registration-level state when no payment row exists yet. Each submitted payment row starts at `PENDING_VERIFICATION`.

### 8.3 Evidence submission

1. Participant opens the payment page.
2. Server shows the amount due, currency, deadline and payment instructions.
3. Participant uploads one screenshot and enters one UTR.
4. Client validates file type and size before upload.
5. File is uploaded to a private Storage path scoped to the registration.
6. Server Action validates:
   - Registration ownership.
   - Registration is `SUBMITTED` or an accepted waitlist offer.
   - Deadline has not passed (database time).
   - No other `PENDING_VERIFICATION` payment exists.
   - Amount matches the server-calculated amount.
   - UTR is present and normalized.
   - Screenshot path belongs to this registration and the upload succeeded.
7. RPC inserts the payment with `PENDING_VERIFICATION`, checks UTR uniqueness, writes audit and outbox.
8. The participant sees “Payment submitted for verification”.
9. The seat hold remains active.

**Rules**

- A duplicate UTR is rejected by the database unique constraint even if two requests race.
- A second screenshot for the same payment is not allowed; a new attempt requires a new payment row and administrator resolution.
- The screenshot is never public. Reviewers use short-lived signed URLs.
- The raw UTR is masked in logs and lists; full value is visible only to payment reviewers.
- Evidence submitted after the deadline is rejected with `PAYMENT_WINDOW_CLOSED`. If the payment is a waitlist payment, the offer expiry job may already have released the seats; the rejection must not resurrect them.

### 8.4 Verification queue

- Administrators with `payments.verify` see a queue ordered by `submitted_at`.
- Each row shows team, amount, UTR (masked until opened), screenshot link, submission time and deadline context.
- Filters: pending, verified, rejected, failed, date range.
- Bulk verification is not allowed in Phase 2; each payment is reviewed individually.

### 8.5 Verification transaction

1. Administrator opens the payment and checks amount, UTR, screenshot and registration.
2. Administrator clicks Verify.
3. RPC locks payment, registration, offer (if any), seat reservations and counters in the fixed order.
4. Re-checks:
   - Payment is `PENDING_VERIFICATION`.
   - Registration is `SUBMITTED` or `WAITLISTED` with an accepted offer.
   - Seats are still `HELD` and belong to this registration.
   - No other verified payment exists.
5. Sets payment `VERIFIED`, `verified_by`, `verified_at`.
6. Sets registration `CONFIRMED`, `confirmed_at`.
7. Converts seats `HELD` to `CONSUMED`; decrements `held_count`, increments `confirmed_count` in both pools.
8. Sets any waitlist offer `COMPLETED`; sets entry `COMPLETED`.
9. Issues the QR pass (or queues issuance in the same transaction).
10. Writes audit and outbox rows.
11. Commits.
12. Sends confirmation email through the outbox.

**Rules**

- Verification may occur after `payment_due_at` if evidence was submitted before it.
- Verification is idempotent: a second click returns the existing verified state without double-consuming seats.
- If the seat hold is missing, verification fails and requires administrator resolution; the payment is not marked verified.
- If capacity was reduced below committed seats, verification fails closed.
- Verification does not require a second administrator.

### 8.6 Rejection

- Administrator selects Reject and enters a reason.
- Payment becomes `REJECTED`; registration remains `SUBMITTED` or `WAITLISTED`.
- The participant is notified with the reason and next steps.
- Whether the participant may submit a new payment automatically is an open decision. The default design holds the seats through the payment deadline, blocks automatic retry, and lets the normal expiry release them unless an administrator extends the deadline or resolves the case sooner.
- The administrator may release the seats, extend the hold, or allow a new attempt; each action is audited.
- A rejected payment is never deleted.

### 8.7 Failed payments

- `FAILED` is reserved for provider/system failures, not for manual rejection.
- A failed payment does not confirm the registration.
- Retry behaviour depends on the future payment provider; manual evidence remains the fallback.

### 8.8 Payment provider (future)

- Provider is **TBD**.
- When selected, webhooks must verify signatures, be idempotent by provider event ID, and reconcile against `provider_reference`.
- Provider success does not bypass capacity or registration checks.
- Manual verification remains available for UTR/screenshot payments.

### 8.9 Deadlines

| Scenario | Deadline | Late behaviour |
|---|---|---|
| Direct registration | `submitted_at + direct_payment_window_minutes` (TBD) | Evidence rejected; hold expires |
| Waitlist offer acceptance | `offered_at + 2 hours` | Acceptance rejected; offer expires |
| Waitlist payment | `accepted_at + 2 hours` | Evidence rejected; offer expires and seats release |
| Admin verification | No participant deadline | Allowed after deadline if evidence was timely |

---

## 9. Waitlist workflow

### 9.1 Purpose and invariants

The waitlist is a strict FIFO queue of registrations that could not obtain seats at submission.

Invariants:

1. **Strict FIFO.** Offers go to the lowest `queue_seq` eligible entry. Later entries are never offered while an earlier eligible entry is waiting, even if the earlier entry needs more seats than are currently free.
2. **Whole-team seats.** An offer reserves one distinct seat per student member. Partial offers are forbidden.
3. **Two-hour acceptance.** `accept_by = offered_at + 2 hours`.
4. **Two-hour payment.** `payment_due_at = accepted_at + 2 hours`.
5. **Seats held throughout.** Seats remain reserved from offer issuance through acceptance, payment and verification.
6. **Timely evidence survives the deadline.** If evidence is submitted before `payment_due_at`, the reservation is held while an administrator verifies, even after the deadline.
7. **Concurrency safety.** Expiry, acceptance, payment and verification cannot double-release, double-consume or oversell.
8. **No automatic re-offer after expiry** unless an administrator explicitly reinstates the entry (policy TBD).

### 9.2 Entry creation

A waitlist entry is created in the same transaction as a submission that cannot obtain seats:

- Registration is valid and submitted.
- Waitlist is enabled.
- Main or phase capacity is insufficient for the whole team.
- No existing active entry for the registration.
- `queue_seq` is assigned once by a database sequence.

The registration becomes `WAITLISTED`; the entry becomes `WAITING`.

### 9.3 Scheduler and offer issuance

The scheduler runs every minute via `pg_cron` (primary) or the protected Vercel Cron route (fallback). Each run:

1. Expires due offers first (section 9.7).
2. Locks the main counter, then the phase counter.
3. Selects the lowest `queue_seq` entry with status `WAITING`.
4. If no entry, stop.
5. Reads `seats_required = registration.student_count`.
6. Checks `held + confirmed + seats_required <= capacity` in both pools.
7. If sufficient:
   - Creates one `waitlist_offers` row with `OFFERED`, `offered_at = now()`, `accept_by = now() + 2 hours`.
   - Creates `seats_required` `seat_reservations` rows with `source = WAITLIST`, `status = HELD`, `hold_expires_at = accept_by`.
   - Increments `held_count` in both counters.
   - Sets entry `OFFERED`, `current_offer_id`.
   - Writes audit and outbox.
8. If insufficient:
   - Stop. Do **not** skip to a later entry.
   - The scheduler may try again on the next run or when capacity changes.
9. After issuing one offer, the scheduler may continue to the next FIFO entry only if remaining seats still satisfy that entry’s whole-team requirement. It must never issue overlapping promises beyond available seats.

**Consequence of strict FIFO:** if the head entry needs four seats and only three are free, the three seats remain idle. This is intentional and must be confirmed as the desired business behaviour (see `OPEN_DECISIONS.md`).

### 9.4 Offer notification

- Outbox event `WAITLIST_OFFER_ISSUED` to the registration leader.
- Email includes team name, seats reserved, acceptance deadline in the event timezone, and a link to the dashboard.
- A reminder may be sent at a configurable offset; the offset is **TBD**. No reminder is required for correctness.
- The dashboard shows a live countdown based on server timestamps.

### 9.5 Acceptance

1. Participant opens the offer.
2. Server checks ownership, offer status `OFFERED`, and `now() < accept_by`.
3. RPC locks offer, entry, counters and reservations.
4. Re-checks status and deadline.
5. Sets offer `ACCEPTED`, `accepted_at = now()`, `payment_due_at = accepted_at + 2 hours`.
6. Sets entry `ACCEPTED`.
7. Keeps seats `HELD`; updates `hold_expires_at = payment_due_at`.
8. Writes audit and outbox.
9. Shows payment instructions and a 2-hour countdown.

**Rules**

- Acceptance at or after `accept_by` fails with `OFFER_EXPIRED`, even if the expiry job has not run.
- Double acceptance returns the existing accepted state without extending the deadline.
- Acceptance does not change registration status from `WAITLISTED`; confirmation happens on payment verification.
- The participant cannot change team composition after the offer is issued.

### 9.6 Payment after acceptance

1. Participant uploads one screenshot and one UTR.
2. Server checks `now() < payment_due_at`.
3. Payment is inserted as `PENDING_VERIFICATION`; UTR uniqueness is enforced.
4. Offer remains `ACCEPTED`; seats remain `HELD`.
5. Administrator verifies (section 8.5), which sets offer `COMPLETED`, registration `CONFIRMED`, seats `CONSUMED`.

**Rules**

- Evidence submitted before `payment_due_at` keeps the reservation alive through verification, even if verification occurs after the deadline.
- Evidence submitted at or after `payment_due_at` is rejected. If the offer has already expired and seats were released, the rejection does not restore them.
- A payment rejection does not automatically expire the offer; administrator resolution is required (section 9.9).

### 9.7 Expiry

Two deadlines are swept every minute:

**A. Acceptance deadline**

- Candidate: offer `OFFERED` with `now() >= accept_by`.
- Lock offer, entry, reservations, counters.
- If still `OFFERED`, set `EXPIRED`, entry `EXPIRED`, release seats (`RELEASED`), decrement `held_count`.
- If the offer was accepted concurrently, skip; the acceptance transaction wins.

**B. Payment deadline**

- Candidate: offer `ACCEPTED` with `now() >= payment_due_at`.
- Lock offer, entry, payment, reservations, counters.
- If a payment is `PENDING_VERIFICATION`, **do not expire**; leave the hold for administrator verification.
- Otherwise set offer `EXPIRED`, entry `EXPIRED`, release seats, decrement `held_count`.
- If verification is concurrent, the row lock serializes; whichever commits first wins and the other sees the new state.

**Rules**

- Expiry is idempotent: an already-expired offer is a no-op.
- Expiry never releases seats twice.
- Expiry never expires an offer with timely pending evidence.
- Expiry uses database time; cron latency only delays cleanup, not the deadline.
- The registration becomes `EXPIRED` when its entry expires and no other active offer exists.

### 9.8 Worked timeline

Example: offer issued at 10:00 UTC for a 3-student team.

| Time (UTC) | Event | State |
|---|---|---|
| 10:00 | Offer issued, 3 seats held | Offer `OFFERED`, entry `OFFERED`, seats `HELD` |
| 10:00 + 1:59 | Participant accepts | Offer `ACCEPTED`, payment due 14:00 |
| 12:00 | Acceptance deadline passes | Not applicable; already accepted |
| 13:30 | Evidence submitted | Payment `PENDING_VERIFICATION`, seats still `HELD` |
| 14:00 | Payment deadline passes | Offer not expired because evidence is pending |
| 16:00 | Admin verifies | Payment `VERIFIED`, registration `CONFIRMED`, offer `COMPLETED`, seats `CONSUMED` |

Counterexample: no acceptance by 12:00 → offer `EXPIRED`, entry `EXPIRED`, seats released, no automatic offer to the next entry until the scheduler runs.

### 9.9 Payment rejection resolution

A rejected waitlist payment leaves the offer `ACCEPTED` and seats `HELD` until `payment_due_at`. The administrator with `waitlist.manage` should resolve the case before that deadline; if no extension is granted, the normal payment-deadline expiry releases the seats. Automatic retry is not permitted. The administrator chooses one of:

| Resolution | Effect | Audit |
|---|---|---|
| Allow new evidence | Extend `payment_due_at` by a configured period (TBD) or reset it; offer stays `ACCEPTED` | Yes |
| Release seats | Offer `CANCELLED`, entry `EXPIRED`, seats released, next FIFO offer may issue | Yes |
| Cancel registration | Registration `CANCELLED`, entry `CANCELLED`, seats released | Yes |
| Re-queue entry | New entry position policy **TBD** | Yes |

The default is to hold until an administrator acts. No automatic retry is implemented without an approved policy.

### 9.10 Administrator interventions

| Action | Permission | Rules |
|---|---|---|
| View queue and deadlines | `waitlist.read` | Read-only |
| Cancel entry | `waitlist.manage` | Reason required; releases seats |
| Issue manual offer | `waitlist.manage` | Only if sufficient seats; respects deadlines |
| Resolve rejected payment | `waitlist.manage` | One of the resolutions above |
| Override FIFO | `waitlist.override_fifo` | Super Administrator only; reason required; audited |
| Extend a deadline | `waitlist.manage` | Bounded extension; audited; does not silently change the 2-hour rule for other offers |

Manual interventions never rewrite `queue_seq`. FIFO history remains immutable.

### 9.11 Concurrency scenarios

| Scenario | Expected outcome |
|---|---|
| Two participants accept the same offer | One succeeds; the second sees `ACCEPTED` and the same deadline, no extension |
| Acceptance and expiry race | Row lock decides; if acceptance commits first, expiry skips; if expiry commits first, acceptance fails |
| Payment submission and payment-deadline expiry race | If payment commits first as `PENDING_VERIFICATION`, expiry skips; otherwise expiry releases seats and payment is rejected |
| Verification and expiry race | Verification consumes held seats; expiry must see `CONSUMED`/`COMPLETED` and do nothing |
| Two offers issued concurrently | Counter lock serializes; second offer only if remaining seats suffice |
| Capacity release and new offer | Release commits first; scheduler sees updated counts; no negative counters |
| Admin reduces capacity during an open offer | Capacity reduction below held+confirmed is rejected |
| Admin verifies after deadline | Allowed if evidence was timely; seats still held |
| Duplicate UTR across teams | Unique constraint rejects the second submission |
| Duplicate verification click | Idempotent; no double consumption |
| Expiry job runs twice | Idempotent; second run is a no-op |

### 9.12 Edge cases

- **Team size changes after entry:** not allowed; an administrator correction must update the entry’s `seats_required` before an offer is issued.
- **Zero students:** cannot enter the waitlist; submission is rejected earlier.
- **Phase closes while entry waits:** the entry remains but cannot receive an offer until a phase is active and capacity exists; policy for reassignment is TBD.
- **Capacity increases:** scheduler may issue offers on the next run.
- **Capacity decreases below waiting demand:** no offers until capacity is restored.
- **Event cancelled:** all entries and offers cancelled by an audited administrative action.
- **Offer email fails:** the offer still exists and the dashboard shows it; email retry is separate.
- **Participant never logs in:** offer expires; no auto re-queue.

---

## 10. Refund workflow

### 10.1 Eligibility

- Payment must be `VERIFIED`.
- Refund request must be within the configured refund deadline.
- Refund percentage is read from `event_settings` and snapshotted.
- The exact deadline and percentages are **TBD**.
- Whether a refund releases capacity is an open decision; if it does, the release is a separate audited step.

### 10.2 States

```mermaid
stateDiagram-v2
  [*] --> REQUESTED
  REQUESTED --> APPROVED: any admin with refunds.approve
  REQUESTED --> REJECTED: admin decision
  APPROVED --> PROCESSING: admin with refunds.process
  PROCESSING --> COMPLETED: provider/manual confirmation
  PROCESSING --> FAILED: provider failure
  APPROVED --> FAILED: processing failure
```

### 10.3 Request

- Participant or administrator creates a request with a reason.
- Server calculates the refundable amount from the snapshotted payment and current policy.
- A payment can have only one active refund.
- Request is audited and notified.

### 10.4 Approval and processing

- **Any administrator with `refunds.approve` may approve.** Dual approval is not required.
- **Any administrator with `refunds.process` may process.** The same administrator may hold both permissions and perform both steps.
- Approval records actor and timestamp.
- Processing records provider reference or manual note.
- Completion records the final amount and timestamp.
- A refund does not change the payment’s `VERIFIED` status; refund status is separate.

### 10.5 Capacity and waitlist effects

- If policy says the seat is released, the release happens in the refund completion transaction or a separate audited transaction.
- Release decrements `confirmed_count` and may allow the scheduler to issue a waitlist offer.
- If policy says the seat is not released, capacity remains consumed.
- The choice is **TBD** and must be configured before refunds open.

### 10.6 Failure handling

- A failed refund remains `FAILED` with a reason.
- Retry is an explicit administrator action.
- No automatic retry that could double-pay.

---

## 11. Bootcamp workflow

### 11.1 Preconditions

- Main registration is `CONFIRMED`.
- Bootcamp price and capacity are configured.
- Bootcamp refund treatment is configured.
- Bootcamp payment method is decided (same payment or separate payment; **TBD**).

### 11.2 Opt-in

1. Participant opens `/dashboard/bootcamp`.
2. Server shows price, capacity availability and schedule.
3. Participant opts in.
4. RPC checks eligibility, duplicate opt-in and capacity.
5. Creates `bootcamp_registrations` with `PENDING_PAYMENT` or `PENDING_VERIFICATION` depending on payment method.
6. If capacity is full, the participant is rejected or waitlisted per policy; Bootcamp waitlist is **TBD**.

### 11.3 Payment and confirmation

- If separate payment: participant submits UTR and screenshot; administrator verifies.
- If combined: the main verified payment covers Bootcamp only if the amount explicitly included it; this must be configured, not assumed.
- Confirmation increments the Bootcamp counter atomically.
- Confirmation sends email and updates the dashboard.

### 11.4 Cancellation and refund

- Participant or administrator cancels per policy.
- Cancellation releases a Bootcamp seat if the policy allows.
- Refund follows the general refund workflow, with Bootcamp-specific terms **TBD**.

### 11.5 Capacity

- Bootcamp capacity is separate from main event capacity.
- Only confirmed Bootcamp registrations consume Bootcamp seats.
- Bootcamp does not affect the 80+ registration-payment threshold.

---

## 12. QR pass and check-in workflow

### 12.1 Pass issuance

1. Triggered by payment verification and registration confirmation.
2. Generate a 256-bit random token.
3. Store only `SHA-256(token)` in `qr_passes.token_hash`.
4. Set status `ACTIVE`.
5. Show the QR once to the participant; provide a way to re-display it from the dashboard via a server-rendered token retrieval flow.
6. Email a pass link, never the raw token in logs.

### 12.2 Pass display

- The dashboard pass page requires an authenticated owner session.
- The QR encodes only the random token, not name, email or registration ID.
- The page shows name, team and pass status alongside the QR.
- Screenshots are allowed but revocation makes them invalid.

### 12.3 Scanning

1. Volunteer opens `/volunteer/scanner`.
2. Camera permission is requested; a manual token entry fallback exists.
3. Scanner sends the token to a server action/RPC.
4. Server hashes the token, looks up an `ACTIVE` pass, checks registration `CONFIRMED`, and checks for an existing active check-in.
5. If valid and not checked in: insert check-in, return success with minimal participant fields.
6. If already checked in: return “already checked in” with the original time; do not duplicate.
7. If revoked/unknown: return a generic invalid message.
8. All scans are rate limited and logged.

### 12.4 Manual check-in

- Requires `checkin.manual`.
- Volunteer searches by name/team/phone suffix, selects the participant, enters a reason.
- Server verifies the registration is confirmed and not already checked in.
- Manual check-in is audited with the reason.

### 12.5 Reversal

- Requires `checkin.reverse`.
- Inserts a reversal row linked to the original; does not delete.
- Reason required; audited.
- After reversal, the participant may be checked in again.

### 12.6 Revocation and replacement

- Requires `passes.revoke` / `passes.issue`.
- Revocation sets `REVOKED`; replacement revokes the old pass and issues a new one atomically.
- Revocation is audited and emailed.
- A revoked pass cannot check in.

### 12.7 Security

- Tokens are high entropy and unguessable.
- Hashes are compared server-side; no token enumeration.
- Public badge tokens use `pass_type = PUBLIC_BADGE` and are separate from check-in passes; they cannot be used to check in.
- Scanner endpoints require an authenticated volunteer/admin session.
- Rate limits apply per session and per token.
- No PII is encoded in the QR.

---

## 13. Administrator workflow

### 13.1 Dashboard

- Live counts: registrations by status, pending payments, confirmed teams, students confirmed, waitlist depth, offers open, Bootcamp confirmed, check-ins, inventory alerts.
- Counts are aggregate and permission-filtered.
- No PII on the landing dashboard beyond recent operational queues.

### 13.2 Registration management

- Search/filter/paginate by status, phase, institution, team name, date.
- View team and members with permission.
- Correct data with `registrations.update`; reason required; audited.
- Cancel with `registrations.cancel`; releases seats per policy.
- Export with `registrations.export`; audited; PII minimized.

### 13.3 Payment management

- Queue, filters, detail view, screenshot signed URL.
- Verify/reject with permission.
- No bulk verify.
- Amount and UTR are read-only after submission.
- Rejection reason is required and visible to the participant.

### 13.4 Refund management

- Queue, eligibility, calculated amount, approve, process, complete.
- Single approval by an authorized administrator.
- Provider reference required for completion.

### 13.5 Waitlist management

- FIFO list with positions, entry status, offer status, deadlines, seats required.
- Manual offer, cancel, resolve rejection, extend deadline.
- FIFO override is Super Administrator only.
- Every intervention requires a reason and is audited.

### 13.6 Phase and settings management

- Configure phases, capacities, prices, deadlines, Bootcamp terms, refund terms.
- Activation is explicit and audited.
- Settings changes that affect money or capacity show a confirmation and before/after diff.
- No setting can be changed to a value that violates the confirmed 2-hour waitlist rules.

### 13.7 User and permission management

- Super Administrator only for role changes and permission grants.
- Administrators with `users.read` can view accounts.
- Invitations and deactivations are audited.
- Last Super Administrator protection is an open decision.

### 13.8 Audit review

- Filter by actor, action, entity, date.
- Sensitive values are redacted.
- Export is Super Administrator only and audited.

### 13.9 Incident actions

- Disable registration.
- Close a phase.
- Revoke a pass.
- Cancel an offer.
- Freeze refunds.
- Each action is permissioned, confirmed, reasoned and audited.

---

## 14. Volunteer workflow

### 14.1 Shift start

1. Volunteer logs in.
2. Dashboard shows assigned desk/zone (assignment model **TBD**) and quick actions.
3. Volunteer confirms shift start; this is informational, not a capacity event.

### 14.2 Scanner

- Scan QR; see success, already checked in, or invalid.
- Minimal fields only: name, team, institution, check-in time.
- No payment, refund, waitlist or contact details.
- Manual fallback requires a reason.

### 14.3 Distribution

- Select item and participant.
- Server checks confirmed registration and stock.
- Record distribution; inventory issue is atomic.
- Print or show a receipt if required (TBD).

### 14.4 Corrections

- Volunteer may correct their own distribution record with a reason.
- Cannot reverse another volunteer’s check-in.
- Escalates payment or registration issues to an administrator.

### 14.5 Volunteer restrictions

- No payment evidence.
- No refunds.
- No capacity or phase changes.
- No pass issuance or revocation.
- No audit access.
- No data export.

---

## 15. Inventory and procurement workflow

### 15.1 Item setup

- Administrator with `inventory.manage` creates items: SKU, name, category, unit, reorder level (TBD).
- No default quantities are seeded.
- Items are deactivated rather than deleted when obsolete.

### 15.2 Receipts

- Administrator records a receipt with quantity, supplier/reference and reason.
- Receipt creates an `inventory_transactions` row with positive delta.
- Stock is updated atomically; negative stock is impossible.

### 15.3 Issues and adjustments

- Issues are created by distribution or explicit issue.
- Adjustments require a reason and `inventory.adjust`.
- Corrections are compensating transactions, never edits to history.

### 15.4 Distribution

- Volunteer/admin selects participant and item.
- Server checks confirmed registration and stock.
- Distribution record and inventory issue commit together.
- Correction inserts a compensating record; original remains.

### 15.5 Procurement

```mermaid
stateDiagram-v2
  [*] --> DRAFT
  DRAFT --> SUBMITTED: requester submits
  SUBMITTED --> APPROVED: admin with procurement.approve
  SUBMITTED --> REJECTED: admin decision
  APPROVED --> ORDERED: order placed
  ORDERED --> RECEIVED: goods received + inventory receipt
  APPROVED --> CANCELLED
  ORDERED --> CANCELLED
```

- Requester creates a request with item, quantity, unit, justification and estimated cost (TBD).
- Approver approves or rejects with a reason.
- Ordering records supplier and reference.
- Receipt creates or links an inventory item and records a receipt transaction.
- Partial receipt is **TBD**; if unsupported, receipt is all-or-nothing.
- Requester cannot approve their own request unless policy explicitly allows it; default is no.
- All steps are audited.

### 15.6 Reconciliation

- Periodic stock count compares physical count to system count.
- Differences are recorded as adjustments with a reason.
- Reconciliation frequency and responsible role are **TBD**.

---

## 16. Audit logging workflow

### 16.1 What is audited

Every sensitive action listed in `AUTHORIZATION_MATRIX.md` section 12 and `DATABASE_DESIGN.md` section 10.

### 16.2 How

- Audit rows are written in the same transaction as the state change where possible.
- If a side effect cannot be in the transaction, an outbox/event ensures eventual audit; it must not be silently lost.
- Each row includes actor, role, action, entity, before/after (redacted), reason where required, request ID, hashed IP/user agent and timestamp.
- No raw UTR, screenshot URL, token, guardian number, medical note or secret is stored.

### 16.3 Immutability

- No application role may update or delete audit rows.
- Retention purge, if required, is a documented operational procedure with its own audit.
- Audit access itself is audited for exports and bulk reads.

### 16.4 Review

- Administrators with `audit.read` review sensitive actions after each event day.
- Anomalies: repeated verification failures, FIFO overrides, after-hours refunds, permission changes, mass exports.
- Review cadence is **TBD**.

---

## 17. Email notification workflow

### 17.1 Outbox model

- Business transactions insert an outbox row with a deterministic `dedupe_key`.
- A worker claims rows with `FOR UPDATE SKIP LOCKED`.
- The worker sends through Resend and records success/failure.
- Failures retry with bounded backoff; permanent failures go to `DEAD`.
- Email failure never rolls back the business transaction.

### 17.2 Events

| Event | Trigger | Recipient |
|---|---|---|
| `REGISTRATION_SUBMITTED` | Submission | Leader |
| `WAITLIST_JOINED` | Entry created | Leader |
| `WAITLIST_OFFER_ISSUED` | Offer created | Leader |
| `WAITLIST_OFFER_REMINDER` | Configurable offset (TBD) | Leader |
| `WAITLIST_OFFER_ACCEPTED` | Acceptance | Leader |
| `WAITLIST_OFFER_EXPIRED` | Expiry | Leader |
| `PAYMENT_RECEIVED` | Evidence submitted | Leader |
| `PAYMENT_VERIFIED` | Verification | Leader |
| `PAYMENT_REJECTED` | Rejection | Leader |
| `REGISTRATION_CONFIRMED` | Confirmation | Leader |
| `REGISTRATION_EXPIRED` | Hold expiry | Leader |
| `REFUND_REQUESTED` | Request | Requester |
| `REFUND_APPROVED` | Approval | Requester |
| `REFUND_COMPLETED` | Completion | Requester |
| `BOOTCAMP_CONFIRMED` | Confirmation | Leader |
| `BOOTCAMP_CANCELLED` | Cancellation | Leader |
| `PASS_ISSUED` | Pass creation | Leader |
| `PASS_REVOKED` | Revocation | Leader |
| `CHECKIN_CONFIRMATION` | Check-in (optional) | Participant |
| `ADMIN_THRESHOLD_MET` | 80+ threshold | Administrators |
| `ADMIN_PAYMENT_QUEUE_ALERT` | Backlog threshold (TBD) | Administrators |

### 17.3 Content rules

- Transactional only; no marketing.
- No full UTR, screenshot link, password, token or sensitive medical data.
- Deadlines shown in the event timezone once configured; otherwise UTC with a label.
- Links use the configured `NEXT_PUBLIC_APP_URL`.
- Plain-text and HTML versions; accessible markup.

### 17.4 Delivery handling

- Bounce/complaint handling is **TBD**; at minimum, failures are visible to administrators.
- The outbox is the source of truth for send attempts.
- No participant-facing “email sent” claim until the provider accepts the message.

---

## 18. Analytics workflow

### 18.1 Metrics

| Metric | Definition | PII |
|---|---|---|
| Registrations by status | Count of registrations per status | No |
| Teams submitted | Count of submitted registrations | No |
| Students registered | Sum of student members on submitted/confirmed teams | No |
| Payments pending | Count and amount of pending payments | No |
| Payments verified | Count and amount verified | No |
| Confirmed teams | Count of confirmed registrations | No |
| Confirmed students | Sum of student seats consumed | No |
| Waitlist depth | Entries by status | No |
| Offer conversion | Offers accepted / issued | No |
| Offer expiry rate | Expired / issued | No |
| Refunds | Count and amount by status | No |
| Bootcamp confirmed | Count | No |
| Check-ins | Count by hour/desk | No |
| Inventory on hand | Quantity by item | No |
| Distribution | Quantity by item/day | No |

### 18.2 Sources

- Live operational counts come from indexed aggregate queries or views.
- Historical snapshots come from `analytics_daily_snapshots`, refreshed by a scheduled job.
- Snapshots contain no row-level PII.

### 18.3 Rules

- Admin dashboards respect permissions; financial metrics require `payments.read`/`analytics.read`.
- Exports are aggregate only unless the exporter also holds PII permission.
- Analytics jobs never block operational transactions.
- No analytics data is public unless explicitly approved.

---

## 19. Scheduled jobs

| Job | Frequency | Purpose | Failure behaviour |
|---|---|---|---|
| `expire_due_waitlist_offers` | Every minute | Expire acceptance/payment deadlines and release seats | Retry next minute; idempotent |
| `expire_due_direct_holds` | Every minute | Release expired direct holds | Retry; skips pending verification |
| `issue_waitlist_offers` | Every minute (after expiry) | Issue FIFO offers when seats exist | Retry; no skip |
| `evaluate_phase_thresholds` | After each verification + hourly safety net | Record 80+ threshold | Idempotent |
| `notification_outbox_worker` | Every minute | Send transactional email | Backoff; dead-letter |
| `analytics_snapshot` | Daily | Refresh aggregate snapshots | Retry; no operational impact |
| `cleanup_expired_idempotency_keys` | Daily | Remove expired keys | Safe to skip |
| `cleanup_rate_limit_events` | Hourly | Remove old rate-limit rows | Safe to skip |
| `health_heartbeat` | Every minute | Record job liveness | Alerts administrators |

### 19.1 Scheduler choice

- Primary: Supabase `pg_cron` calling database functions.
- Fallback: Vercel Cron calling protected route handlers with `CRON_SECRET`.
- The choice is recorded in `TECHNICAL_DEPENDENCIES.md`; final selection is an open decision.

### 19.2 Job safety

- Jobs are idempotent.
- Jobs process bounded batches.
- Jobs never send email inside a database transaction.
- Job failures are visible; silent failure is not acceptable.
- A missed job does not extend a deadline; it only delays cleanup and subsequent offers.

---

## 20. Cross-cutting behaviour

### 20.1 Idempotency

| Operation | Key |
|---|---|
| Payment submission | `(actor, 'payment.submit', client_key)` + UTR unique |
| Offer acceptance | `(actor, 'offer.accept', offer_id)` |
| Refund request | `(actor, 'refund.request', payment_id)` |
| Check-in | Token + member; duplicate returns existing |
| Notification | `dedupe_key` |
| Webhook | Provider event ID |

### 20.2 Error taxonomy

| Code | Meaning | User action |
|---|---|---|
| `UNAUTHENTICATED` | No valid session | Log in |
| `FORBIDDEN` | Missing permission or ownership | Contact support |
| `VALIDATION_ERROR` | Invalid input | Correct fields |
| `EVENT_NOT_CONFIGURED` | Required setting missing | Contact support |
| `REGISTRATION_CLOSED` | Window closed | View event info |
| `CAPACITY_FULL` | No seats | Join waitlist if enabled |
| `DUPLICATE_TEAM_NAME` | Name taken | Choose another |
| `DUPLICATE_UTR` | UTR already used | Check reference |
| `PAYMENT_WINDOW_CLOSED` | Deadline passed | Contact support |
| `OFFER_EXPIRED` | Offer deadline passed | Wait for next offer/manual review |
| `SEAT_HOLD_MISSING` | Reservation inconsistent | Contact support |
| `INVALID_PASS` | Pass unknown/revoked | Contact support |
| `ALREADY_CHECKED_IN` | Duplicate scan | Show original time |
| `INSUFFICIENT_STOCK` | Inventory too low | Adjust quantity |
| `CONFLICT` | State changed concurrently | Refresh and retry |
| `INTERNAL_ERROR` | Unexpected failure | Quote correlation ID |

### 20.3 Manual overrides

- Every override requires a permission, a reason and an audit row.
- Overrides never rewrite history; they add corrective records.
- FIFO override is Super Administrator only.
- Capacity correction is audited and cannot create negative counts.
- Deadline extension is bounded and does not change the global 2-hour rule.

### 20.4 Data correction

- Corrections use dedicated RPCs, not direct table edits.
- Before/after values are captured.
- Related counters, reservations and notifications are reconciled in the same transaction.
- If reconciliation is impossible, the operation fails closed.

---

## 21. Open workflow decisions

1. Direct-registration payment window length.
2. Team size minimum/maximum and whether non-students may participate.
3. Whether a rejected payment permits automatic retry.
4. Whether an expired waitlist entry can be re-queued and with what position.
5. Whether strict FIFO should leave seats idle when the head team needs more seats than are free.
6. Whether refunds release capacity.
7. Refund deadline and percentages.
8. Bootcamp payment method, capacity and refund terms.
9. Whether passes are per team or per member.
10. Whether exact waitlist positions are shown to participants.
11. Reminder timing for offers and payments.
12. Whether a phase may be reopened after closing.
13. Whether partial procurement receipt is allowed.
14. Whether volunteers are assigned to specific desks/zones.
15. Whether participants may cancel confirmed registrations themselves.
16. Whether medical/accessibility data is collected and who may see it.
17. Analytics retention and export policy.
18. Whether MFA is mandatory for administrators.

All are tracked in `OPEN_DECISIONS.md`.

---

## 22. Phase 2 boundary

- No route, Server Action, RPC, job, email template or UI was created.
- No database connection was attempted.
- This document specifies behaviour for review before Phase 3.

**End of workflow specifications.**
