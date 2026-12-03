# HACKASTRA: VIBECODING HACKATHON
## MASTER SPECIFICATION & PROJECT IMPLEMENTATION PLAN

**Document version:** 2.0.0 — Phase 2D correction  
**Application root:** `D:\the big score\hackastra`  
**Workspace root:** `D:\the big score`  
**Date:** 2026-11-30  
**Status:** Planning and specification correction only. No SQL, migration, application feature or deployment is authorized.

---

## 1. Executive summary

**HackAstra: VibeCoding Hackathon** — public brand **HACKASTRA** — is a production-grade web application for a single-event student hackathon. It covers public information, participant registration, team management, payment verification, cancellation, Bootcamp opt-in, QR passes, volunteer check-in, inventory distribution and administration.

The design baseline is deliberately conservative:

- **No waitlist.**
- **No refunds.** Cancellation is the only post-payment remedy.
- Participant capacity is separate from physical venue occupancy.
- Capacity, prices, venue, dates, schedule and payment details remain unresolved until the owner records an explicit decision.
- Bootcamp and volunteer functionality remain in scope.
- Registration opening is controlled by the Super Administrator.
- No business value is promoted from a historical or provisional record into an approved decision.

### 1.1 Decision status

| Category | Status |
|---|---|
| Formal name | **HackAstra: VibeCoding Hackathon** |
| Public brand | **HACKASTRA** |
| Scope | Single event proposed; **explicit confirmation still required** |
| Participant capacity | **TBD** |
| Phase count, names and capacities | **TBD** |
| Registration schedule and timezone | **TBD**; Super Administrator authority confirmed |
| Team size | **TBD**; 1–4 is provisional only |
| Main registration price and currency | **TBD** |
| Payment method and collection details | **TBD** |
| Payment evidence rules | **TBD**, conditional on the approved method |
| UTR/reference rules | **TBD** |
| Cancellation authorization, cutoff and seat release | **TBD** |
| Bootcamp price, capacity, schedule, eligibility and payment structure | **TBD** |
| QR pass granularity and token storage | **TBD** |
| Venue and venue occupancy | **TBD** |
| Event date and run-of-show | **TBD** |
| Staff counts | **TBD** |
| Retention periods | **TBD** |

The authoritative decision register is `docs/OPEN_DECISIONS.md` (Phase 2D section and BD-01–BD-28).

---

## 2. Fixed technology stack

| Layer | Technology | Configuration |
|---|---|---|
| Framework | Next.js App Router | Next.js 16 with Turbopack and React 19 |
| Language | TypeScript | `strict: true` |
| Styling and UI | Tailwind CSS v4, shadcn/ui | Radix primitives, Lucide icons, Sonner |
| Forms | React Hook Form, Zod | Shared client/server schemas |
| Database and auth | Supabase PostgreSQL | Auth, Storage, RLS, transactional RPCs |
| Email | Resend | Transactional outbox |
| Hosting | Vercel | Serverless runtime and scheduler fallback |

### 2.1 Architectural guardrails

- PostgreSQL through Supabase is the system of record. No Prisma or SQLite.
- The browser never supplies authoritative prices, capacity, roles, permissions or verification state.
- Registration, payment and cancellation are separate state domains. No combined status is stored.
- Capacity reservation, payment verification, check-in and distribution are transactional server-side operations.
- RLS provides row isolation, not column secrecy. Sensitive fields require views, column grants or RPC-only access.
- No payment-provider integration is designed. The payment method remains unresolved.
- No waitlist or refund object, route, permission, event, job or public claim is permitted.

---

## 3. Route and application map

```text
src/
├── app/
│   ├── (portal)/
│   │   ├── page.tsx                  # Public landing page
│   │   ├── register/page.tsx         # Registration entry
│   │   ├── login/page.tsx            # Sign-in
│   │   └── volunteer/page.tsx        # Volunteer information/application
│   ├── (participant)/
│   │   ├── dashboard/page.tsx        # Status and next action
│   │   ├── team/page.tsx             # Team and member management
│   │   ├── payment/page.tsx          # Payment instructions/evidence when configured
│   │   ├── bootcamp/page.tsx         # Per-member Bootcamp opt-in
│   │   ├── cancellation/page.tsx     # Cancellation request/status
│   │   └── pass/page.tsx             # Pass display, subject to approved model
│   ├── (admin)/
│   │   └── admin/
│   │       ├── dashboard/
│   │       ├── registrations/
│   │       ├── payments/
│   │       ├── cancellations/
│   │       ├── capacity/
│   │       ├── phases/
│   │       ├── bootcamp/
│   │       ├── passes/
│   │       ├── inventory/
│   │       ├── users/
│   │       └── audit-logs/
│   ├── (volunteer)/
│   │   └── volunteer/
│   │       ├── check-in/
│   │       └── distribution/
│   └── api/
│       ├── auth/callback/
│       ├── cron/reservation-expiry/
│       └── cron/outbox-recovery/
├── components/
│   ├── ui/
│   ├── portal/
│   ├── forms/
│   ├── admin/
│   ├── passes/
│   └── shared/
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   ├── admin.ts
│   │   └── middleware.ts
│   ├── auth/                         # Server-side session and permission checks
│   ├── validators/
│   ├── email/
│   ├── qr/
│   ├── pricing/
│   └── utils.ts
├── types/
└── actions/
```

No route is promised publicly until its feature and wording are approved. Links to unimplemented routes must be disabled or removed.

---

## 4. Data architecture

The logical model contains 24 entities. No database object exists.

### 4.1 Entity groups

1. **Identity:** `profiles`, `admin_permissions`
2. **Event and capacity:** `event_settings`, `phases`, `capacity_counters`, `phase_threshold_events`, `seat_reservations`
3. **Registration:** `registrations`, `registration_members`, `cancellation_requests`
4. **Commercial:** `price_rules`, `payments`
5. **Bootcamp:** `bootcamp_registrations`
6. **Credentials and operations:** `qr_passes`, `check_ins`
7. **Inventory:** `inventory_items`, `inventory_transactions`, `distribution_records`, `procurement_requests`
8. **Audit and infrastructure:** `audit_logs`, `notification_outbox`, `idempotency_keys`, `analytics_daily_snapshots`, `rate_limit_events`

`refunds`, `waitlist_entries` and `waitlist_offers` are removed.

### 4.2 State domains

```text
[Registration]
DRAFT -> SUBMITTED -> CONFIRMED
             |            |
             |            +-> CANCELLED
             +-> EXPIRED
             +-> CANCELLED

[Payment]
(no row = not started)
PENDING_VERIFICATION -> VERIFIED
        |
        +-> REJECTED
        +-> FAILED (system only)

[Cancellation request]
REQUESTED -> APPROVED
          -> REJECTED
          -> WITHDRAWN
Seat release is a separate outcome and is not implied by approval.

[Direct reservation]
HELD -> CONSUMED
     -> RELEASED
     -> EXPIRED
A reservation cannot be resurrected.
```

`WAITLISTED` and all refund states are prohibited.

### 4.3 Integrity rules

- Participant capacity counts students only.
- Each team has exactly one leader, and the leader member matches the registration leader profile.
- One active team membership per participant is required, subject to business confirmation.
- `(id, registration_id)` on `registration_members` is the target for composite member references from passes, check-ins and distributions.
- Capacity-counter partial unique constraints prevent duplicate active counters.
- Threshold `phase_id` is nullable with `NULLS NOT DISTINCT`.
- Check-in uniqueness applies only to active, non-reversed records.
- Distribution actions carry idempotency keys; one-per-participant policy remains unresolved per item.
- Payment evidence paths are unique when present.
- Outbox rows use worker leases and stale-claim recovery.
- Audit and inventory history are append-only.

### 4.4 Transaction boundaries

| Operation | Transaction |
|---|---|
| Registration submission | Registration, members, direct reservation, counters, audit, outbox |
| Payment verification | Payment, registration, reservation consumption, counters, audit, outbox |
| Payment rejection | Payment status and reason, audit, outbox; no automatic retry or seat release |
| Cancellation decision | Request decision, audit, outbox; seat release is a separate approved operation |
| Check-in | Active check-in, reversal state, audit |
| Distribution | Distribution row, idempotency key, inventory transaction, audit |
| Reservation expiry | Reservation, counters, audit; idempotent and database-time driven |

---

## 5. Security and authorization

Three enforcement layers remain:

1. Route and UI gating for navigation only.
2. Server-side data access layer and server actions for authentication and permission checks.
3. PostgreSQL RLS for row isolation plus RPCs for transactional business rules.

### 5.1 Roles

| Role | Scope |
|---|---|
| `PARTICIPANT` | Own registration, team, payment status, cancellation request, Bootcamp entitlement and pass |
| `VOLUNTEER` | Narrow check-in and distribution operations with minimal participant fields |
| `ADMIN` | Explicitly granted operational permissions; no role or permission grants by default |
| `SUPER_ADMIN` | All permissions, including registration schedule, permission management and last-admin protection |

A JUDGE/MENTOR role is not assumed.

### 5.2 Mandatory controls

- Super Administrator controls registration opening and scheduling.
- `settings.update` cannot open or schedule registration.
- Last active Super Administrator cannot be demoted or deactivated; recovery procedure is defined and tested before launch.
- Administrator invitation delegation is unresolved; least-privilege default is Super Administrator only.
- Sensitive columns are not exposed through broad table selects.
- No raw QR token, payment evidence or secret is logged.
- Every privileged and operational action is audited.

---

## 6. Implementation phases

```text
Phase 2C  Owner review of correction proposal
Phase 2D  Documentation correction
Phase 2E  Second architecture audit
Phase 3A  Database foundation
Phase 3B  Registration and payment schema
Phase 3C  Bootcamp, QR, check-in and inventory schema
Phase 4   Auth, DAL and server actions
Phase 5   Public portal and registration UI
Phase 6   Payment evidence and admin verification
Phase 7   Cancellation, notifications and phase operations
Phase 8   Bootcamp, QR, volunteer and inventory implementation
Phase 9   Testing, security review and deployment
```

### Phase gates

- **Phase 2D** is documentation-only. No SQL, Supabase connection, code or deployment.
- **Phase 2E** is a read-only audit against the acceptance criteria in the correction register.
- **Phase 3** requires a passed second audit and explicit owner authorization.
- **Phase 3A** requires capacity and scope decisions, or explicit deferral with the feature hidden.
- **Phase 3B** requires pricing, team-size, payment-method, UTR and Bootcamp-payment decisions, or the affected features disabled.
- **Phase 4** requires registration schedule, invitation, last-admin, scope and audit-access decisions.
- **Phase 5** requires event date, venue, capacity and team-size decisions for public claims.
- **Phase 6** requires payment method, evidence and rejection policy.
- **Phase 7** requires cancellation authorization, cutoff, seat-release, individual-member and Bootcamp-disposition decisions.
- **Phase 8** requires Bootcamp, volunteer-PII and QR decisions.
- **Phase 9** requires all prior gates and retention/security decisions.

---

## 7. Current status and next action

**Completed:** Phase 1 baseline; Phase 2 architecture documents; audit findings D1–D29; supplemental gaps S1–S8; review framework approval for Sections 10–14.

**In progress:** Phase 2D documentation correction. No implementation is authorized.

**Next:** Complete the correction of all six architecture documents, the plan, status record, environment template, README and public copy; produce the traceability record; then run the Phase 2E second audit.

**Do not create SQL, migrations, database objects, application features, tests or deployments before the second audit passes and the owner explicitly authorizes Phase 3.**
