# HACKASTRA — OPEN DECISIONS

**Document ID:** `HACKASTRA-DEC-001`  
**Phase:** 2 — System Architecture  
**Status:** Draft for architecture review  
**Date:** 2026-11-28  
**Companion documents:** `ARCHITECTURE.md`, `DATABASE_DESIGN.md`, `AUTHORIZATION_MATRIX.md`, `WORKFLOW_SPECIFICATIONS.md`, `TECHNICAL_DEPENDENCIES.md`  
**Implementation status:** No decision below has been implemented. No SQL, migration, feature or deployment exists.

---

## 0. Phase 2D correction authority

**Status:** Phase 2D documentation correction in progress. No implementation is authorized.

The following decisions supersede the earlier waitlist and refund rules. Sections 3–16 below are retained as historical records and must not be implemented where they conflict with this section.

| ID | Decision | Owner | Implementation gate | Launch gate |
|---|---|---|---|---|
| BD-01 | Main participant capacity and phase capacities remain unresolved | Event Owner | Schema gate | Yes |
| BD-02 | Phase count/names and manual versus automatic closure remain unresolved | Event Owner | Schema gate | Yes for multi-phase |
| BD-03 | Main pricing basis, amounts, currency and effective window remain unresolved | Event Owner + Finance | Payment-schema gate | Yes |
| BD-04 | Team size remains unresolved; 1–4 is provisional only | Event Owner | Payment-schema gate | Yes |
| BD-05 | Registration opening/closing mode, dates and timezone remain unresolved; Super Administrator controls them | Super Administrator | Auth gate | Yes |
| BD-06 | Direct payment window remains unresolved | Finance + Event Owner | Payment-schema gate | Yes |
| BD-07 | Payment method, collection reference, instructions and evidence rules remain unresolved | Finance + Event Owner | Payment-schema gate | Yes |
| BD-08 | UTR format, normalization and reuse rules remain unresolved | Finance | Payment-schema gate | Yes before payments |
| BD-09 | Rejected-payment retry, deadline extension and seat release remain unresolved | Finance + Event Owner | Payment-live gate | Yes |
| BD-10 | Cancellation authorization and cutoff remain unresolved | Event Owner | Cancellation gate | Yes |
| BD-11 | Whether confirmed cancellation releases a seat remains unresolved | Event Owner | Cancellation gate | Yes |
| BD-12 | Individual-member cancellation, leader replacement and price recalculation remain unresolved | Event Owner | Cancellation gate | Yes |
| BD-13 | Bootcamp price, capacity, schedule, eligibility and late enrolment remain unresolved | Bootcamp Lead + Event Owner | Event-ops gate | Conditional |
| BD-14 | Bootcamp combined versus separate payment remains unresolved | Finance + Event Owner | Payment-schema gate | Conditional |
| BD-15 | Bootcamp disposition on main cancellation remains unresolved | Event Owner | Cancellation gate | Conditional |
| BD-16 | Event date, venue, timezone and run-of-show remain unresolved | Event Owner | UI gate | Yes |
| BD-17 | Venue occupancy and staff counts remain unresolved | Operations Lead | UI gate / Event-ops gate | Yes |
| BD-18 | Whether a JUDGE/MENTOR role is required remains unresolved | Event Owner | Auth gate | Yes if needed |
| BD-19 | Single-event versus multi-event scope requires confirmation | Event Owner | Scope gate | Yes |
| BD-20 | Threshold scope and value remain unresolved; 80 is provisional | Event Owner | Schema gate | No core; yes phase automation |
| BD-21 | Volunteer invitation delegation remains unresolved | Super Administrator | Auth gate | No core; yes admin security |
| BD-22 | Last Super Administrator recovery and MFA remain unresolved | Super Administrator + Security | Auth gate | Yes |
| BD-23 | Volunteer PII fields and search methods remain unresolved | Operations + Privacy | Event-ops gate | Yes |
| BD-24 | Retention/deletion periods for participant data, payment evidence, QR credentials and audit logs remain unresolved | Legal/Privacy + Event Owner | Schema gate / Launch gate | Yes |
| BD-25 | QR pass granularity remains unresolved | Operations Lead | Event-ops gate | Yes |
| BD-26 | QR token storage/display remains unresolved | Security + Operations | Event-ops gate | Yes |
| BD-27 | Team composition changes after submission remain unresolved | Event Owner | Cancellation gate | Yes |
| BD-28 | Audit read/export authority remains unresolved | Super Administrator + Privacy | Auth gate | Yes |

**Superseded decisions:** R-01, R-02, R-03, R-04, D-09, D-10, D-14, D-17, D-18 and all waitlist/refund decisions in D-19–D-35 are superseded. They remain historical only. No waitlist and no refunds are approved. Cancellation is the only post-payment remedy.

**Non-negotiable correction rules:**

- Cancellation approval does not imply seat release.
- Participant capacity is separate from venue occupancy.
- Bootcamp and volunteer functionality remain in scope.
- Super Administrator controls registration opening.
- No SQL, migration, code or deployment is authorized.
- The second architecture audit must pass before Phase 3.

---

## 1. How to use this register

Each decision has:

- **ID** — stable reference.
- **Question** — the exact unresolved point.
- **Why it matters** — the workflow, schema or financial exposure affected.
- **Options** — realistic choices.
- **Proposed default** — a design suggestion, not an approved rule.
- **Blocking** — what cannot proceed until it is decided.
- **Owner** — who must decide.
- **Status** — `OPEN`, `PROPOSED`, `DECIDED`, `SUPERSEDED`.

A proposed default is not a decision. It must not be implemented as though it were confirmed. Where a default would create a financial, legal or fairness consequence, the item is marked **BLOCKING**.

---

## 2. Status legend

| Status | Meaning |
|---|---|
| `OPEN` | No decision; implementation must not assume an answer |
| `PROPOSED` | A default is suggested for review; still not approved |
| `DECIDED` | Confirmed by the decision owner; may be implemented |
| `SUPERSEDED` | Replaced by a later decision; retained for traceability |

### 2.1 Blocking levels

| Level | Meaning |
|---|---|
| **B1 — Launch blocking** | Registration/payments cannot open without it |
| **B2 — Phase 3 blocking** | Schema or RPC cannot be finalised without it |
| **B3 — Phase 4 blocking** | UI/workflow cannot be completed without it |
| **B4 — Operational** | Needed before the event, not before coding |
| **B5 — Deferred** | Can be decided later without rework |

---

## 3. Already resolved — not open

These are recorded as decisions, not questions. Older conflicting records are historical only.

| ID | Decision | Source | Effect |
|---|---|---|---|
| R-01 | ~~Waitlist offer acceptance window is 2 hours~~ | **SUPERSEDED — no waitlist** | Historical only |
| R-02 | ~~Waitlist payment completion is 2 hours from acceptance~~ | **SUPERSEDED — no waitlist** | Historical only |
| R-03 | ~~Refund approval by any administrator with refund permission~~ | **SUPERSEDED — no refunds** | Historical only |
| R-04 | ~~Dual refund approval not required~~ | **SUPERSEDED — no refunds** | Historical only |
| R-05 | Only **student participants** count toward capacity | Confirmed business rule | One seat per student |
| R-06 | Main capacity is **Admin-Panel configurable** | Confirmed business rule | `event_settings.main_capacity` |
| R-07 | The **80+ threshold counts verified registration payments**, not participants | Confirmed business rule | One per confirmed team |
| R-08 | Phase activation requires an **administrator action** | Confirmed business rule | Threshold never auto-activates |
| R-09 | Team registration uses **one combined payment**, one UTR and one screenshot | Confirmed business rule | No per-member payment |
| R-10 | UTRs are **globally unique** | Confirmed business rule | Database unique constraint |
| R-11 | Payment status, registration status, offer status and refund status are **separate** | Confirmed business rule | No combined status field |
| R-12 | Event date, venue, capacity, phase capacities, prices, Bootcamp terms, refund terms, staffing and inventory quantities remain **TBD/configurable** | Confirmed constraint | No invented values |
| R-13 | BP-100 and BP-160 are **not authoritative** and their figures must not become defaults | Confirmed constraint | No historical defaults |

### 3.1 Historical conflict record

`PROJECT_STATUS.md` previously recorded a **24-hour** payment-completion window. The latest instruction requires **2 hours**. The 2-hour rule is authoritative. The 24-hour entry is retained only as historical context and must be marked superseded wherever it appears. It must not be implemented, defaulted, described as current, or used in tests.

---

## 4. Business and event configuration

### D-01 — Event date

| Field | Value |
|---|---|
| Question | What is the confirmed event date (or date range)? |
| Why it matters | Countdowns, pass expiry, refund deadlines, scheduling, public content |
| Options | Single date; two-day event; multi-day with schedule |
| Proposed default | None. Leave `event_date` NULL and display “To be announced”. |
| Blocking | **B1** — registration should not open with a fake date |
| Owner | Event organiser |
| Status | `OPEN` |

### D-02 — Venue

| Field | Value |
|---|---|
| Question | What is the confirmed venue and address? |
| Why it matters | Public content, check-in logistics, capacity, accessibility |
| Options | Physical venue; online; hybrid |
| Proposed default | None. Leave `venue` NULL and display “To be announced”. |
| Blocking | **B1** |
| Owner | Event organiser |
| Status | `OPEN` |

### D-03 — Event timezone

| Field | Value |
|---|---|
| Question | Which IANA timezone should display deadlines and schedules? |
| Why it matters | 2-hour deadlines are absolute, but users must see them correctly; emails and countdowns depend on it |
| Options | `Asia/Kolkata` and similar; UTC |
| Proposed default | None. Show UTC with an explicit label until confirmed. |
| Blocking | **B1** for emails and public schedule; **B2** for settings |
| Owner | Event organiser |
| Status | `OPEN` |

### D-04 — Currency

| Field | Value |
|---|---|
| Question | Which ISO-4217 currency are registration and Bootcamp prices in? |
| Why it matters | Payment amounts, refunds, provider selection, display |
| Options | INR; other |
| Proposed default | None. `currency` NULL blocks payment configuration. |
| Blocking | **B1** |
| Owner | Event organiser / finance |
| Status | `OPEN` |

### D-05 — Main participant capacity

| Field | Value |
|---|---|
| Question | What is the main capacity, in student participants? |
| Why it matters | Every submission, offer and confirmation depends on it |
| Options | Any positive integer; phased release |
| Proposed default | None. No number is assumed. |
| Blocking | **B1** |
| Owner | Event organiser |
| Status | `OPEN` |

### D-06 — Phase capacities and count

| Field | Value |
|---|---|
| Question | How many phases, what are their names and capacities, and when may each activate? |
| Why it matters | Phase activation, waitlist targeting, capacity accounting |
| Options | Single phase; multiple waves; capacity-only release |
| Proposed default | One phase named “General” with capacity equal to main capacity, activated manually. Not approved. |
| Blocking | **B1** for multi-phase; **B2** for schema seed |
| Owner | Event organiser |
| Status | `OPEN` |

### D-07 — Registration price model

| Field | Value |
|---|---|
| Question | Is the combined team payment priced per team, per student, or by tier? What are the amounts? |
| Why it matters | Server-side amount calculation, refunds, reconciliation |
| Options | Flat per team; per student; tiered by team size; early-bird |
| Proposed default | None. The pricing function is configuration-driven but amounts are TBD. |
| Blocking | **B1** |
| Owner | Event organiser / finance |
| Status | `OPEN` |

### D-08 — Direct-registration payment window

| Field | Value |
|---|---|
| Question | How long does a team have to submit payment evidence after a direct (non-waitlist) submission? |
| Why it matters | Seat hold expiry, capacity release, fairness vs waitlist teams |
| Options | 2 hours (same as waitlist); 24 hours; another configured period |
| Proposed default | None. `direct_payment_window_minutes` is nullable; registration fails closed until set. A 2-hour default is **not** assumed. |
| Blocking | **B1** |
| Owner | Event organiser |
| Status | `OPEN` |

### D-09 — Refund deadline

| Field | Value |
|---|---|
| Question | Until when may a refund be requested? |
| Why it matters | Eligibility, participant expectations, financial exposure |
| Options | Fixed date; N days before event; no refunds after confirmation |
| Proposed default | None. `refund_deadline` NULL blocks refunds. |
| Blocking | **B1** for refunds; **B2** for schema |
| Owner | Event organiser / finance |
| Status | `OPEN` |

### D-10 — Refund percentage(s)

| Field | Value |
|---|---|
| Question | What percentage is refundable, and does it change by date or reason? |
| Why it matters | Amount calculation, approvals, reconciliation |
| Options | 100%; 50%; tiered; case-by-case |
| Proposed default | None. `refund_percentage` NULL blocks refunds. |
| Blocking | **B1** for refunds |
| Owner | Event organiser / finance |
| Status | `OPEN` |

### D-11 — Team size and non-student participation

| Field | Value |
|---|---|
| Question | What are the minimum and maximum team sizes? May non-students participate, and do they attend? |
| Why it matters | Capacity units, seat reservations, validation, fairness |
| Options | 1–4 students only; 2–5 with optional non-students; other |
| Proposed default | At least 1 student; maximum 4 total members; non-students allowed but not counted. Not approved. |
| Blocking | **B2** |
| Owner | Event organiser |
| Status | `OPEN` |

### D-12 — Bootcamp price, capacity and schedule

| Field | Value |
|---|---|
| Question | What is the Bootcamp price, capacity, schedule and eligibility? |
| Why it matters | Bootcamp opt-in, payment, separate capacity, refunds |
| Options | Add-on for confirmed participants; separate track; pre-event only |
| Proposed default | None. Bootcamp is hidden until configured. |
| Blocking | **B1** for Bootcamp; not blocking main registration |
| Owner | Event organiser |
| Status | `OPEN` |

### D-13 — Bootcamp payment method

| Field | Value |
|---|---|
| Question | Is Bootcamp paid through the same combined payment or a separate payment? |
| Why it matters | One-UTR rule, amount calculation, verification, refunds |
| Options | Separate payment with its own UTR/screenshot; included in main payment with a combined amount |
| Proposed default | Separate payment row linked to `bootcamp_registrations.payment_id`. Not approved. |
| Blocking | **B2** for Bootcamp schema/RPC |
| Owner | Event organiser / finance |
| Status | `OPEN` |

### D-14 — Bootcamp refund treatment

| Field | Value |
|---|---|
| Question | Are Bootcamp fees refundable, and under what terms? |
| Why it matters | Refund workflow, capacity release, participant expectations |
| Options | Same as main; non-refundable; partial |
| Proposed default | Follow the main refund policy unless separately configured. Not approved. |
| Blocking | **B2** for Bootcamp |
| Owner | Event organiser / finance |
| Status | `OPEN` |

---

## 5. Registration and capacity

### D-15 — Capacity reduction below committed seats

| Field | Value |
|---|---|
| Question | What happens if an administrator lowers capacity below `held + confirmed`? |
| Why it matters | Confirmed participants must not be silently evicted; waitlist offers may be invalid |
| Options | Reject the change; allow with forced cancellations; allow only after resolving holds |
| Proposed default | Reject the change until holds/cancellations bring committed seats within the new capacity. |
| Blocking | **B2** |
| Owner | Event organiser / engineering |
| Status | `PROPOSED` |

### D-16 — Team changes after submission

| Field | Value |
|---|---|
| Question | May a team add/remove/replace a student after seats are held or confirmed? |
| Why it matters | Seat count, capacity counters, payment amount, fairness |
| Options | No self-service; administrator correction only; allow before payment |
| Proposed default | No self-service after submission; administrator correction with audit and capacity reconciliation. |
| Blocking | **B3** |
| Owner | Event organiser |
| Status | `PROPOSED` |

### D-17 — Participant cancellation of confirmed registration

| Field | Value |
|---|---|
| Question | May a participant cancel a confirmed registration without an administrator? |
| Why it matters | Refund initiation, seat release, waitlist movement |
| Options | Self-service with refund request; administrator-only; no cancellation |
| Proposed default | Self-service cancellation request that enters the refund workflow; seat release only on refund completion per policy. |
| Blocking | **B3** |
| Owner | Event organiser |
| Status | `OPEN` |

### D-18 — Whether refunds release capacity

| Field | Value |
|---|---|
| Question | When a refund is completed, is the participant’s seat released to the waitlist? |
| Why it matters | Capacity accounting, waitlist offers, event size |
| Options | Release on refund completion; release on cancellation; never release |
| Proposed default | Release on refund completion, in the same audited transaction, if the event still has waiting demand. Not approved. |
| Blocking | **B2** |
| Owner | Event organiser |
| Status | `OPEN` |

---

## 6. Waitlist

### D-19 — Strict FIFO with idle seats

| Field | Value |
|---|---|
| Question | If the FIFO head needs more seats than are free, should the remaining seats stay idle rather than be offered to a smaller later team? |
| Why it matters | Fairness vs utilisation; the requirement says strict FIFO and no skipping |
| Options | Strict FIFO (idle seats); skip to a team that fits (violates strict FIFO); split teams (forbidden) |
| Proposed default | Strict FIFO: no offer until the head team’s full requirement fits. This follows the confirmed rule but has a visible utilisation cost. |
| Blocking | **B1** — must be explicitly confirmed before waitlist launch |
| Owner | Event organiser |
| Status | `PROPOSED` |

### D-20 — Expired waitlist entry disposition

| Field | Value |
|---|---|
| Question | When an offer expires, is the entry removed, retained at its original position, or moved to the back? |
| Why it matters | Queue fairness, re-offer behaviour, schema |
| Options | `EXPIRED` and no automatic re-offer; re-queue at back; retain original position and retry |
| Proposed default | `EXPIRED`, immutable `queue_seq`, no automatic re-offer; administrator may reinstate explicitly. |
| Blocking | **B1** |
| Owner | Event organiser |
| Status | `PROPOSED` |

### D-21 — Re-queue position after expiry or rejection

| Field | Value |
|---|---|
| Question | If an expired/rejected entry is reinstated, does it keep its old position or go to the back? |
| Why it matters | FIFO integrity and fairness to teams that waited |
| Options | Original position; back of queue; administrator choice with reason |
| Proposed default | Back of queue with a new `queue_seq`; original row retained for history. Not approved. |
| Blocking | **B2** |
| Owner | Event organiser |
| Status | `OPEN` |

### D-22 — Payment rejection resolution

| Field | Value |
|---|---|
| Question | When a waitlist payment is rejected, what may an administrator do? |
| Why it matters | Seat hold duration, queue movement, participant fairness |
| Options | Allow new evidence within a bounded extension; release seats; cancel registration; re-queue |
| Proposed default | Hold seats and block automatic retry; administrator chooses one of the four resolutions with a reason. |
| Blocking | **B2** |
| Owner | Event organiser |
| Status | `PROPOSED` |

### D-23 — Maximum deadline extension

| Field | Value |
|---|---|
| Question | If an administrator extends a payment deadline after rejection, what is the maximum extension? |
| Why it matters | Prevents indefinite holds and queue stagnation |
| Options | 2 hours; 24 hours; case-by-case |
| Proposed default | One extension of up to 2 hours, audited. Not approved. |
| Blocking | **B3** |
| Owner | Event organiser |
| Status | `OPEN` |

### D-24 — Exact queue position visibility

| Field | Value |
|---|---|
| Question | Does a participant see an exact queue position, a range, or only “waiting”? |
| Why it matters | Privacy, expectation management, support load |
| Options | Exact number; range; status only |
| Proposed default | Status plus “position pending” until an offer is issued. Not approved. |
| Blocking | **B3** |
| Owner | Event organiser |
| Status | `OPEN` |

### D-25 — Offer and payment reminders

| Field | Value |
|---|---|
| Question | Should reminder emails be sent, and at what offset before each deadline? |
| Why it matters | Fairness, email volume, implementation |
| Options | No reminders; one reminder at 30 minutes; at 1 hour; configurable |
| Proposed default | One reminder 30 minutes before each deadline, configurable. Not approved. |
| Blocking | **B3** |
| Owner | Event organiser |
| Status | `OPEN` |

### D-26 — Phase closure with waiting entries

| Field | Value |
|---|---|
| Question | If a phase closes while entries are waiting, are they reassigned to the next phase or left waiting? |
| Why it matters | Queue movement, capacity accounting, participant expectations |
| Options | Reassign to next active phase; leave waiting; cancel with notice |
| Proposed default | Leave waiting until an administrator activates a phase with capacity; no automatic reassignment. |
| Blocking | **B3** |
| Owner | Event organiser |
| Status | `OPEN` |

### D-27 — FIFO override policy

| Field | Value |
|---|---|
| Question | Under what circumstances may a Super Administrator issue an offer out of FIFO order? |
| Why it matters | Fairness and audit exposure |
| Options | Never; only for verified payment/system errors; broad discretion |
| Proposed default | Only to correct a documented system error, with a reason and audit. Not approved. |
| Blocking | **B3** |
| Owner | Event organiser |
| Status | `OPEN` |

---

## 7. Payments

### D-28 — Payment provider

| Field | Value |
|---|---|
| Question | Will online payments be enabled, and through which provider? |
| Why it matters | Checkout, webhooks, refunds, reconciliation, fees |
| Options | Manual UTR/screenshot only; Razorpay; Stripe; other |
| Proposed default | Manual UTR/screenshot for launch; provider integration deferred. |
| Blocking | **B4** for online payments; manual flow can launch without it |
| Owner | Event organiser / finance |
| Status | `PROPOSED` |

### D-29 — Retry after payment rejection

| Field | Value |
|---|---|
| Question | May a participant submit a new payment automatically after rejection, or must an administrator reopen the case? |
| Why it matters | Seat holds, duplicate UTRs, support load |
| Options | Automatic retry while hold is valid; administrator-only; no retry |
| Proposed default | Administrator-only resolution; no automatic retry. |
| Blocking | **B2** |
| Owner | Event organiser |
| Status | `PROPOSED` |

### D-30 — UTR format and normalization

| Field | Value |
|---|---|
| Question | What UTR formats are accepted, and how is normalization defined (case, spaces, length)? |
| Why it matters | Global uniqueness, false duplicates, verification |
| Options | 12-digit UPI reference; alphanumeric bank reference; free text 6–30 characters |
| Proposed default | Trim, collapse whitespace, upper-case, accept 6–30 alphanumeric characters; store normalized. Not approved. |
| Blocking | **B2** |
| Owner | Finance |
| Status | `OPEN` |

### D-31 — Screenshot file rules

| Field | Value |
|---|---|
| Question | Which file types and maximum size are accepted for payment evidence? |
| Why it matters | Storage cost, security, reviewer usability |
| Options | JPEG/PNG only, 5 MB; add WebP/PDF, 10 MB |
| Proposed default | JPEG, PNG, WebP, PDF; 10 MB maximum; server-side magic-byte check. Not approved. |
| Blocking | **B2** |
| Owner | Engineering / finance |
| Status | `OPEN` |

### D-32 — Payment amount model edge cases

| Field | Value |
|---|---|
| Question | How are amounts calculated for teams with non-students, changed team size, or Bootcamp add-ons? |
| Why it matters | Server-side amount, refunds, reconciliation |
| Options | Per student only; flat team fee; base + per student |
| Proposed default | Depends on D-07; no amount is computed until pricing is confirmed. |
| Blocking | **B1** |
| Owner | Finance |
| Status | `OPEN` |

---

## 8. Refunds

### D-33 — Refund processing method

| Field | Value |
|---|---|
| Question | Are refunds processed manually through the payment provider/bank, or via an API? |
| Why it matters | `provider_reference`, completion evidence, failure handling |
| Options | Manual bank/UPI transfer with reference; provider refund API |
| Proposed default | Manual transfer with a recorded reference until a provider is integrated. |
| Blocking | **B3** |
| Owner | Finance |
| Status | `OPEN` |

### D-34 — Refund failure retry

| Field | Value |
|---|---|
| Question | How many times may a failed refund be retried, and by whom? |
| Why it matters | Double-payment risk, audit |
| Options | Unlimited manual retries; one retry; new refund request |
| Proposed default | Manual retry by an administrator with `refunds.process`, each attempt audited; no automatic retry. |
| Blocking | **B3** |
| Owner | Finance |
| Status | `PROPOSED` |

### D-35 — Refund of processing fees

| Field | Value |
|---|---|
| Question | Are payment-provider fees deducted from refunds? |
| Why it matters | Refund amount calculation, participant disclosure |
| Options | Full amount; amount minus fees; policy-dependent |
| Proposed default | Not applicable while manual; define before enabling a provider. |
| Blocking | **B4** |
| Owner | Finance |
| Status | `OPEN` |

---

## 9. Passes and check-in

### D-36 — Pass granularity

| Field | Value |
|---|---|
| Question | Is one QR pass issued per team or per member? |
| Why it matters | Check-in granularity, attendance counts, schema uniqueness |
| Options | Per team; per member; both |
| Proposed default | Per member, with a team-level fallback pass. Not approved. |
| Blocking | **B2** |
| Owner | Event organiser |
| Status | `OPEN` |

### D-37 — Manual check-in controls

| Field | Value |
|---|---|
| Question | May a volunteer manually check in a participant without a second volunteer or administrator? |
| Why it matters | Fraud risk, queue speed |
| Options | Any volunteer with permission; dual control; administrator approval |
| Proposed default | Any volunteer with `checkin.manual`, with a required reason and audit. |
| Blocking | **B3** |
| Owner | Event organiser |
| Status | `PROPOSED` |

### D-38 — Pass expiry

| Field | Value |
|---|---|
| Question | Do passes expire at the end of the event, after check-in, or never? |
| Why it matters | Re-entry policy, revocation, security |
| Options | Event window; single use; no expiry |
| Proposed default | Valid through the event window; re-entry allowed unless policy says otherwise. Not approved. |
| Blocking | **B3** |
| Owner | Event organiser |
| Status | `OPEN` |

### D-39 — Scanner device support

| Field | Value |
|---|---|
| Question | Which devices/browsers must the scanner support, and is a native app required? |
| Why it matters | Library choice, camera permissions, offline behaviour |
| Options | Mobile Safari/Chrome only; add Android WebView; native app |
| Proposed default | Mobile Safari and Chrome over HTTPS; manual fallback for all devices. |
| Blocking | **B4** |
| Owner | Engineering / operations |
| Status | `PROPOSED` |

---

## 10. Authentication and security

### D-40 — MFA for administrators

| Field | Value |
|---|---|
| Question | Is MFA mandatory for Administrators and Super Administrators? |
| Why it matters | Account takeover, payment/refund authority |
| Options | Required for all admins; required for Super Admins only; optional |
| Proposed default | Required for Super Administrators; strongly recommended for Administrators. Not approved. |
| Blocking | **B3** for admin launch |
| Owner | Event organiser / security |
| Status | `OPEN` |

### D-41 — Who may invite administrators

| Field | Value |
|---|---|
| Question | May an Administrator with `users.invite` invite other Administrators, or only volunteers? |
| Why it matters | Privilege spread, least privilege |
| Options | Super Admin only for admins; delegated invites allowed |
| Proposed default | Super Admin only for Administrator/Super Admin invites; delegated invites for volunteers. |
| Blocking | **B3** |
| Owner | Event organiser |
| Status | `PROPOSED` |

### D-42 — Last Super Administrator protection

| Field | Value |
|---|---|
| Question | Can the last Super Administrator be deactivated or demoted? |
| Why it matters | Lockout risk |
| Options | Block the action; allow with warning; require a second Super Admin |
| Proposed default | Block if it would leave zero active Super Administrators. |
| Blocking | **B2** |
| Owner | Engineering |
| Status | `PROPOSED` |

### D-43 — Admin session timeout

| Field | Value |
|---|---|
| Question | What idle timeout applies to admin sessions? |
| Why it matters | Shared-device risk at event desks |
| Options | Supabase default; 8 hours; 30 minutes idle |
| Proposed default | 8 hours absolute, 30 minutes idle for admin routes if supported. Not approved. |
| Blocking | **B3** |
| Owner | Security |
| Status | `OPEN` |

### D-44 — Audit log access and retention

| Field | Value |
|---|---|
| Question | Who may read audit logs, and how long are they retained? |
| Why it matters | Privacy, investigations, storage |
| Options | Super Admin only; delegated `audit.read`; retention 1 year/3 years |
| Proposed default | Delegated `audit.read`, export Super Admin only, retention through event close plus 1 year. Not approved. |
| Blocking | **B3** |
| Owner | Event organiser / legal |
| Status | `OPEN` |

### D-45 — Payment evidence retention

| Field | Value |
|---|---|
| Question | How long are payment screenshots retained after the event? |
| Why it matters | Privacy, storage cost, accounting |
| Options | 90 days; 1 year; accounting period |
| Proposed default | Event close plus the organiser’s accounting retention period, then reviewed deletion. Not approved. |
| Blocking | **B4** |
| Owner | Finance / legal |
| Status | `OPEN` |

### D-46 — Rate limiting implementation

| Field | Value |
|---|---|
| Question | Is rate limiting handled by Vercel WAF, Upstash, or a database ledger? |
| Why it matters | Abuse protection, cost, complexity |
| Options | Vercel native; Upstash Redis; `rate_limit_events` table |
| Proposed default | Vercel/Supabase native limits first; add Upstash only if insufficient. |
| Blocking | **B3** |
| Owner | Engineering |
| Status | `PROPOSED` |

### D-47 — Medical/accessibility data

| Field | Value |
|---|---|
| Question | Is medical or accessibility information collected, and who may see it? |
| Why it matters | Sensitive data, privacy, legal |
| Options | Do not collect; collect optional notes; collect structured data |
| Proposed default | Do not collect in Phase 2; if required, separate restricted table and `members.medical.read`. |
| Blocking | **B3** |
| Owner | Event organiser / legal |
| Status | `OPEN` |

---

## 11. Inventory and procurement

### D-48 — Inventory quantities and reorder levels

| Field | Value |
|---|---|
| Question | What items, quantities and reorder levels are required? |
| Why it matters | Stock setup, distribution, procurement |
| Options | Organiser-provided list; derive from expected attendance |
| Proposed default | None. No quantities are seeded. |
| Blocking | **B4** |
| Owner | Operations |
| Status | `OPEN` |

### D-49 — Procurement approval threshold and self-approval

| Field | Value |
|---|---|
| Question | Which purchases require approval, and may a requester approve their own request? |
| Why it matters | Financial control |
| Options | All requests; above a threshold; no self-approval |
| Proposed default | All requests require approval by a different administrator; threshold TBD. |
| Blocking | **B3** |
| Owner | Finance |
| Status | `OPEN` |

### D-50 — Partial procurement receipt

| Field | Value |
|---|---|
| Question | May an approved purchase be received in multiple partial deliveries? |
| Why it matters | Inventory transactions, status model |
| Options | All-or-nothing; partial receipts allowed |
| Proposed default | Partial receipts allowed with a receipt line per delivery; schema extension required. Not approved. |
| Blocking | **B2** if partial receipts are required |
| Owner | Operations |
| Status | `OPEN` |

### D-51 — Stock reconciliation cadence

| Field | Value |
|---|---|
| Question | How often is physical stock counted and reconciled? |
| Why it matters | Adjustment workflow, audit |
| Options | Daily; start/end of event; ad hoc |
| Proposed default | Start and end of each event day. Not approved. |
| Blocking | **B4** |
| Owner | Operations |
| Status | `OPEN` |

---

## 12. Platform and operations

### D-52 — Supabase plan, backups and PITR

| Field | Value |
|---|---|
| Question | Which Supabase plan is purchased, and is PITR enabled? |
| Why it matters | Cron, backups, project pausing, storage, connection limits |
| Options | Free; Pro; Pro + PITR |
| Proposed default | Pro with daily backups and PITR if financially feasible; no free-tier production. |
| Blocking | **B1** for production launch |
| Owner | Project owner |
| Status | `OPEN` |

### D-53 — Scheduler choice

| Field | Value |
|---|---|
| Question | Is `pg_cron` the primary scheduler, with Vercel Cron as fallback? |
| Why it matters | Minute-level waitlist expiry; Vercel Hobby cron frequency is insufficient |
| Options | `pg_cron` primary; Vercel Cron primary; external scheduler |
| Proposed default | `pg_cron` primary, Vercel Cron fallback. |
| Blocking | **B2** |
| Owner | Engineering |
| Status | `PROPOSED` |

### D-54 — Vercel plan and domain

| Field | Value |
|---|---|
| Question | Which Vercel plan, production domain and DNS provider? |
| Why it matters | Cron frequency, function limits, email links, TLS |
| Options | Hobby + external cron; Pro; other host |
| Proposed default | Pro if minute-level fallback cron or log retention is needed; domain TBD. |
| Blocking | **B1** for production launch |
| Owner | Project owner |
| Status | `OPEN` |

### D-55 — Email sending domain

| Field | Value |
|---|---|
| Question | Which domain sends transactional email, and who controls DNS? |
| Why it matters | Deliverability, SPF/DKIM/DMARC, Supabase Auth SMTP |
| Options | Event domain; organisation domain; Resend test domain (not for production) |
| Proposed default | A dedicated subdomain such as `mail.<event-domain>` with SPF/DKIM/DMARC. Not approved. |
| Blocking | **B1** |
| Owner | Project owner |
| Status | `OPEN` |

### D-56 — Monitoring and alerting

| Field | Value |
|---|---|
| Question | Which error tracking, uptime monitoring and alert routing are used? |
| Why it matters | Detecting failed jobs, payment backlog, outages |
| Options | Vercel/Supabase native only; Sentry; Better Stack; other |
| Proposed default | Native logs plus Sentry for application errors; alert to a shared channel. |
| Blocking | **B3** |
| Owner | Engineering |
| Status | `OPEN` |

### D-57 — Test framework and CI

| Field | Value |
|---|---|
| Question | Which test stack and CI provider are approved? |
| Why it matters | Concurrency, RLS and E2E verification |
| Options | Vitest + Playwright + pgTAP on GitHub Actions; other |
| Proposed default | Vitest, React Testing Library, Playwright, pgTAP, GitHub Actions. |
| Blocking | **B2** for Phase 3 verification |
| Owner | Engineering |
| Status | `PROPOSED` |

### D-58 — Git remote and branch protection

| Field | Value |
|---|---|
| Question | Which remote hosts the repository, and what branch protection applies? |
| Why it matters | Review, CI, deployment provenance |
| Options | GitHub private repo; GitLab; other |
| Proposed default | GitHub private repo with protected `main`, required review and passing checks. |
| Blocking | **B2** |
| Owner | Engineering |
| Status | `OPEN` |

### D-59 — Environment strategy

| Field | Value |
|---|---|
| Question | Are separate Supabase projects used for development, staging and production? |
| Why it matters | Data safety, migration testing |
| Options | One project; separate projects; local + one remote |
| Proposed default | Local Supabase for development, separate staging and production projects. |
| Blocking | **B2** |
| Owner | Engineering |
| Status | `PROPOSED` |

---

## 13. Tooling and documentation

### D-60 — shadcn `cn` convention

| Field | Value |
|---|---|
| Question | Keep the generated `cn` package re-export, or switch to the conventional `clsx` + `tailwind-merge` utility? |
| Why it matters | Component consistency, bundle, future shadcn updates |
| Options | Keep current CLI output; replace with conventional utility |
| Proposed default | Validate generated components first; switch only if the current output breaks conventions. |
| Blocking | **B3** |
| Owner | Engineering |
| Status | `OPEN` |

### D-61 — `shadcn` and `cn` dependency placement

| Field | Value |
|---|---|
| Question | Should `shadcn` and `cn` remain runtime dependencies? |
| Why it matters | Bundle hygiene, supply chain |
| Options | Move `shadcn` to devDependencies; keep both; remove if unused at runtime |
| Proposed default | Move `shadcn` to devDependencies; keep `cn` only if imported at runtime. |
| Blocking | **B3** |
| Owner | Engineering |
| Status | `PROPOSED` |

### D-62 — Node type alignment

| Field | Value |
|---|---|
| Question | Align `@types/node` with Node 22 and add an `engines` constraint? |
| Why it matters | Type correctness, deployment consistency |
| Options | `@types/node` 22 + `engines: >=20.9`; leave as is |
| Proposed default | Align to Node 22 types and declare `engines`. |
| Blocking | **B3** |
| Owner | Engineering |
| Status | `PROPOSED` |

### D-63 — Admin bootstrap procedure

| Field | Value |
|---|---|
| Question | How is the first Super Administrator created without a public role-escalation path? |
| Why it matters | Initial access, security |
| Options | Manual SQL by operator; one-time environment-gated bootstrap; invite from existing admin |
| Proposed default | One-time, environment-gated bootstrap using `ADMIN_BOOTSTRAP_EMAIL`, disabled after first use and audited. |
| Blocking | **B2** |
| Owner | Engineering |
| Status | `PROPOSED` |

### D-64 — Data retention and deletion policy

| Field | Value |
|---|---|
| Question | What retention applies to registrations, payment evidence, audit logs and analytics? |
| Why it matters | Privacy, legal, storage |
| Options | Event + 90 days; event + 1 year; statutory accounting period |
| Proposed default | Financial records and audit through the accounting period; payment screenshots minimized after reconciliation. Not approved. |
| Blocking | **B4** |
| Owner | Legal / finance |
| Status | `OPEN` |

---

## 14. Contradictions and how they are handled

These are not silently resolved. Each is recorded with its current treatment.

| # | Contradiction | Current treatment | Decision needed |
|---|---|---|---|
| C-01 | Earlier 24-hour waitlist payment window vs latest 2-hour rule | 2 hours is authoritative; 24 hours marked superseded | None; record only |
| C-02 | “One distinct seat per offer” vs teams consuming multiple student seats | One distinct seat per **student member**; a team offer reserves multiple seats | Confirm D-19 and D-11 |
| C-03 | Strict FIFO vs maximising seat utilisation | Strict FIFO wins; idle seats are possible | Confirm D-19 |
| C-04 | Expired entry removal vs FIFO history | Entry retained as `EXPIRED` with immutable `queue_seq` | Confirm D-20 |
| C-05 | Administrator-controlled payment rejection vs participant retry | Default hold + administrator resolution | Confirm D-22, D-29 |
| C-06 | Refund releases capacity vs capacity remains consumed | No default; policy required | Confirm D-18 |
| C-07 | Bootcamp included in combined payment vs separate payment | Schema supports separate `payment_id`; no default | Confirm D-13 |
| C-08 | Per-team vs per-member QR pass | Schema supports both; no default | Confirm D-36 |
| C-09 | Event date/venue/capacity/prices absent | Nullable settings; public “TBA”; registration fails closed | D-01 to D-07 |
| C-10 | BP-100/BP-160 historical figures | Not authoritative; not used as defaults | None; constraint |

---

## 15. Blocking summary

### 15.1 Blocks registration launch (B1)

D-01, D-02, D-03, D-04, D-05, D-06, D-07, D-08, D-19, D-20, D-32, D-52, D-54, D-55.

### 15.2 Blocks Phase 3 schema/RPC (B2)

D-11, D-13, D-15, D-18, D-21, D-22, D-29, D-30, D-31, D-36, D-42, D-50 (if partial receipts), D-53, D-57, D-58, D-59, D-63.

### 15.3 Blocks Phase 4 UI/workflow (B3)

D-16, D-17, D-23, D-24, D-25, D-26, D-27, D-33, D-34, D-37, D-38, D-40, D-41, D-43, D-44, D-46, D-47, D-49, D-56, D-60, D-61, D-62.

### 15.4 Operational (B4)

D-28 (online payments), D-35, D-39, D-45, D-48, D-51, D-64.

### 15.5 Minimum decisions to unblock Phase 3

At minimum, the following must be `DECIDED` before any migration is written:

1. D-05 main capacity.
2. D-06 phase model and capacities.
3. D-07 pricing model.
4. D-08 direct payment window.
5. D-11 team size and non-student rule.
6. D-19 strict FIFO behaviour.
7. D-20 expired entry disposition.
8. D-22 rejection resolution.
9. D-29 retry policy.
10. D-36 pass granularity.
11. D-53 scheduler choice.
12. D-57 test stack.
13. D-63 admin bootstrap.

Without these, the schema would encode guesses that are expensive to reverse.

---

## 16. Decision record template

When a decision is made, append a row:

| Field | Value |
|---|---|
| Decision ID | D-XX |
| Decision | Exact approved rule |
| Decided by | Name/role |
| Decided at | ISO date/time |
| Rationale | Why |
| Impacted documents | Which of the six Phase 2 documents change |
| Implementation note | Phase 3 action required |
| Supersedes | Prior decision ID, if any |

Decisions that change a confirmed rule must explicitly state what they supersede. Silent changes are prohibited.

---

## 17. Phase 2 boundary

- No decision in this register has been implemented.
- No schema, migration, feature, test or deployment was created.
- This register is an input to architecture review and Phase 3 planning.

**End of open decisions.**
