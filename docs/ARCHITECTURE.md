# HACKASTRA — SYSTEM ARCHITECTURE

**Document ID:** `HACKASTRA-ARCH-001`  
**Phase:** 2 — System Architecture  
**Status:** Phase 2D correction — awaiting second audit  
**Date:** 2026-11-30  
**Application root:** `D:\the big score\hackastra`  
**Baseline:** Phase 1 initialization accepted  
**Implementation authorization:** Not granted  
**SQL / migrations / database connection:** Not created, not attempted

---

## 1. Purpose and scope

This document defines the implementation architecture for **HackAstra: VibeCoding Hackathon**, public brand **HACKASTRA**. It covers the public website, authentication, participant and team registration, payments and verification, capacity and phases, cancellation, Bootcamp, QR passes and check-in, administration, volunteering, inventory and procurement, audit logging, email notifications and analytics.

There is **no waitlist and no refund workflow**. Cancellation is a request/decision process; cancellation approval does not by itself release a confirmed seat.

This is a design document. It does not create database objects, migrations, application features, tests or deployments.

The architecture is intentionally conservative:

- Supabase PostgreSQL is the system of record.
- Critical operations execute in database transactions or transactional RPC functions.
- Row Level Security is a row-isolation layer, not a column-masking layer and not the only authorization layer.
- The browser never supplies authoritative prices, permissions, payment status, capacity or deadlines.
- Unknown event values remain nullable, configurable or explicitly TBD.
- No BP-100 or BP-160 figure is used as a default.
- Single-event scope is proposed and requires explicit confirmation. No tenant model is added by assumption.

---

## 2. Baseline reviewed

| Item | State |
|---|---|
| Next.js | 16.4.6, App Router, Turbopack |
| React | 19.3.0 |
| TypeScript | 5.x, `strict: true` |
| Tailwind CSS | 4.3.3 |
| shadcn/ui | `radix-nova` preset, neutral base, CSS variables |
| Supabase packages | `@supabase/supabase-js` 2.119.2, `@supabase/ssr` 0.12.7 |
| Validation/forms | Zod 4.6.7, React Hook Form 7.92.0, `@hookform/resolvers` 7.0.9 |
| Email | Resend 6.41.0 |
| UI utilities | `radix-ui` 1.8.1, `class-variance-authority` 0.7.1, `cn` 0.5.2, `tw-animate-css` 1.4.0, `lucide-react` 1.83.0, `sonner` 2.0.8 |
| Application code | Phase 1 scaffold only |
| Database schema | None |
| Supabase project | None configured |
| Test framework | None installed |

### Version-matched Next.js documentation reviewed

The generated `AGENTS.md` states that Next.js 16 has breaking changes and that the bundled documentation must be read before writing code. The following bundled documents were reviewed:

- `01-app/02-guides/upgrading/version-16.md`
- `01-app/02-guides/migrating-to-cache-components.md`
- `01-app/02-guides/authentication.md`
- `01-app/02-guides/authentication-with-cache-components.md`
- `01-app/02-guides/data-security.md`
- `01-app/02-guides/server-and-client-boundary.md`
- `01-app/02-guides/server-actions.md`
- `01-app/01-getting-started/15-route-handlers.md`
- `01-app/01-getting-started/16-proxy.md`
- `01-app/03-api-reference/03-file-conventions/proxy.md`
- `01-app/03-api-reference/05-config/01-next-config-js/cacheComponents.md`
- `01-app/03-api-reference/04-functions/cookies.md`
- `01-app/03-api-reference/04-functions/after.md`
- `01-app/02-guides/environment-variables.md`
- `01-app/02-guides/testing/vitest.md`

### Next.js 16 implications adopted

1. **Proxy, not middleware.** The root convention is `src/proxy.ts`. Proxy is used only for optimistic redirects and session refresh, never as the sole authorization boundary.
2. **Async request APIs.** `cookies()`, `headers()`, `params`, `searchParams` and route-handler `context.params` are asynchronous.
3. **Cache Components is enabled.** `cacheComponents: true` and `partialPrefetching: true` are already in `next.config.ts`. Public content may use `use cache` and `cacheLife`; authenticated data must stream behind `<Suspense>` and must never be cached across users.
4. **Node.js runtime.** Cache Components requires the Node.js runtime. Do not add `runtime = 'edge'` to routes.
5. **Server Actions are public POST endpoints.** Every action must authenticate, authorize, validate and constrain its return value.
6. **Route Handlers are not cached by default.** Use them for cron, webhooks, health and non-UI APIs.
7. **`after()` is for post-response side effects.** It is not a substitute for a database transaction. Critical state changes and their audit/outbox rows commit atomically before the response.

---

## 3. Architecture principles

1. **Database is authoritative.** Capacity, deadlines, UTR uniqueness, payment status and state transitions are enforced in PostgreSQL.
2. **Server-side authorization.** Every read and mutation checks the authenticated user, role and permission on the server.
3. **Least privilege.** Administrators receive explicit permissions; volunteers receive a fixed operational subset; participants see only their own registration and team.
4. **Transactional critical paths.** Capacity reservation, reservation expiry, payment verification, cancellation decisions, check-in and distribution use one transaction with a fixed lock order.
5. **Idempotency by design.** Payment evidence, reservation expiry, check-in, distribution and notification delivery are safe to retry.
6. **UTC storage, explicit display timezone.** All timestamps are `timestamptz` in UTC. Event display timezone remains TBD.
7. **No invented values.** Event date, venue, capacity, prices, team size, Bootcamp values, staffing and inventory remain TBD/configurable.
8. **Private by default.** Guardian mobile, blood group, payment evidence and audit data are restricted. Public badges expose only approved fields.
9. **Observable failures.** Every sensitive mutation records an audit event and a correlation identifier.
10. **No direct client database writes.** The browser calls Server Actions or Route Handlers; those call server-only data access or RPC functions.

---

## 4. System context

```mermaid
flowchart LR
  U[Participant / Admin / Volunteer] -->|HTTPS| N[Next.js 16 on Vercel]
  N -->|Server-side session + queries| S[Supabase Auth]
  N -->|SQL / RPC| P[(Supabase PostgreSQL)]
  N -->|Signed URLs| ST[Supabase Storage]
  N -->|Email API| R[Resend]
  C1[Supabase pg_cron] -->|RPC every minute| P
  C2[Vercel Cron] -->|Protected route| N
  N -->|Notification outbox worker| R
  P -->|Transactional outbox| N
```

### Trust boundaries

| Boundary | Rule |
|---|---|
| Browser to Next.js | Untrusted input. Validate with Zod and re-validate in the database. |
| Next.js to Supabase | Server-only credentials. Service-role key never reaches the browser. |
| Next.js to Resend | Server-only API key. Only the outbox worker sends. |
| Supabase cron to database | Uses a restricted database role, not the public API. |
| Vercel cron to Next.js | Shared secret header plus network restrictions where available. |
| Public badge to participant data | Token-scoped RPC returns only name, team, school and class. |

---

## 5. Runtime topology

| Component | Responsibility |
|---|---|
| Vercel / Next.js | UI, Server Components, Server Actions, Route Handlers, proxy, cron endpoints |
| Supabase Auth | Email/password identity, session issuance, JWT |
| Supabase PostgreSQL | System of record, RLS, constraints, transactions, RPCs, audit |
| Supabase Storage | Private payment screenshots, QR assets if needed, generated documents |
| Supabase `pg_cron` | Database-time expiry processing and threshold evaluation |
| Vercel Cron | Notification outbox delivery, optional expiry fallback, analytics refresh |
| Resend | Transactional email delivery |
| Payment provider | Not selected; payment verification is manual evidence review until a provider is approved |

### Environments

| Environment | Purpose |
|---|---|
| Local | Next.js development against a local or dedicated Supabase development project |
| Preview | Per-branch Vercel preview against a non-production Supabase project |
| Staging | Release candidate validation with production-like RLS and cron |
| Production | Live event; migrations only through reviewed release process |

No environment is configured yet.

---

## 6. Next.js application architecture

### 6.1 Rendering model

| Surface | Rendering and caching |
|---|---|
| Public marketing pages (`/`, `/about`, `/event`, `/how-it-works`, `/faq`, `/contact`) | Server Components; static or `use cache` with a short `cacheLife`; event values may be TBD |
| Registration availability | Request-time read of event settings; never cache across users |
| Auth pages (`/login`, signup) | Server Components plus Client Components for form state; no user data cached |
| Participant dashboard | Request-time; session read behind `<Suspense>`; no cross-user cache |
| Admin dashboard | Request-time; permission checked server-side; no cross-user cache |
| Volunteer scanner/distribution | Request-time; permission checked server-side; scanner interaction in Client Components |
| Cron/webhook Route Handlers | Request-time; secret verification; no caching |

### 6.2 Server and Client Components

- Default to Server Components.
- Use Client Components only for browser state, event handlers, countdowns, scanner camera access and rich form interactions.
- Never pass raw database rows to Client Components. Pass narrow DTOs.
- Mark server-only modules with `import 'server-only'`.
- Do not import the Supabase service-role client into any module reachable from a Client Component.

### 6.3 Server Actions and Route Handlers

**Server Actions** are used for user-initiated mutations:

- Create/update registration.
- Submit payment evidence when the approved payment method requires it.
- Request cancellation or decide a cancellation request.
- Opt into Bootcamp per member.
- Admin payment verification or rejection.
- Admin registration-schedule and phase operations.
- Volunteer scan, manual check-in and distribution correction.

Every action must:

1. Read the session with `supabase.auth.getUser()`.
2. Resolve the actor profile and permissions from the database.
3. Validate input with Zod.
4. Call a server-only data access function or RPC.
5. Return a narrow result or a typed error.
6. Revalidate only the affected path/tag.

**Route Handlers** are used for:

- `/api/cron/reservation-expiry` — fallback trigger for database reservation-expiry RPC.
- `/api/cron/outbox-recovery` — reclaim stale outbox leases and dispatch due rows.
- `/api/cron/analytics` — refresh aggregate snapshots.
- `/api/health` — restricted health/readiness check.
- Public token-scoped badge endpoint if a non-UI response is required.

Route Handlers must verify `CRON_SECRET` or provider signatures. They must not rely on cookie auth for cron.

### 6.4 Proxy

`src/proxy.ts` is used for:

- Refreshing the Supabase session cookie.
- Optimistic redirects for unauthenticated users away from `/dashboard`, `/admin` and `/volunteer`.
- Security headers where appropriate.

Proxy is not used for:

- Final role or permission decisions.
- Database queries that determine authorization.
- Capacity, payment or cancellation state.

The authoritative check occurs in the Data Access Layer and in RLS/RPC.

### 6.5 Cache Components rules

- Public event content can be cached with `use cache` and `cacheLife('minutes')` or `'hours'`.
- Event settings may be TBD; cache must not freeze a stale “registration open” state. Use a short lifetime or request-time read for availability.
- Session reads and dashboard data must be request-time and wrapped in `<Suspense>` where they would otherwise block the static shell.
- Never use `use cache` for data that differs by user, role or registration.
- Never put secrets, raw emails, guardian numbers, blood groups or payment references in cache keys or tags.
- `cacheComponents` requires the Node.js runtime; no edge runtime routes.

### 6.6 Proposed folder structure

```text
src/
  app/
    (public)/
      page.tsx
      about/page.tsx
      event/page.tsx
      how-it-works/page.tsx
      faq/page.tsx
      contact/page.tsx
    (auth)/
      login/page.tsx
      register/page.tsx
      auth/callback/route.ts
    dashboard/
      layout.tsx
      page.tsx
      registration/page.tsx
      payment/page.tsx
      team/page.tsx
      cancellation/page.tsx
      bootcamp/page.tsx
      pass/page.tsx
    admin/
      layout.tsx
      page.tsx
      registrations/page.tsx
      payments/page.tsx
      cancellations/page.tsx
      phases/page.tsx
      participants/page.tsx
      bootcamp/page.tsx
      check-in/page.tsx
      inventory/page.tsx
      analytics/page.tsx
      settings/page.tsx
      users/page.tsx
      audit-logs/page.tsx
    volunteer/
      layout.tsx
      page.tsx
      scanner/page.tsx
      distribution/page.tsx
    api/
      cron/reservation-expiry/route.ts
      cron/outbox-recovery/route.ts
      cron/analytics/route.ts
      health/route.ts
  components/
    ui/
    layout/
    registration/
    payment/
    dashboard/
    admin/
    scanner/
  lib/
    supabase/
      browser.ts
      server.ts
      admin.ts
    auth/
      dal.ts
      permissions.ts
      session.ts
    validation/
    pricing/
    payments/
    registration/
    capacity/
    cancellation/
    bootcamp/
    qr/
    email/
    inventory/
    audit/
    analytics/
    config/
    errors/
    rate-limit/
  hooks/
  types/
  config/
supabase/
  migrations/        # Phase 3, not created
  functions/         # Phase 3/4, not created
  seed.sql           # Phase 3, not created
tests/
  unit/
  integration/
  security/
  e2e/
docs/
```

The structure follows the master prompt and is adjusted for Next.js 16 conventions.

---

## 7. Data access architecture

### 7.1 Supabase clients

| Client | Location | Key | Use |
|---|---|---|---|
| Browser client | `src/lib/supabase/browser.ts` | anon key | Auth UI and Realtime subscriptions only |
| Server client | `src/lib/supabase/server.ts` | anon key + cookies | Server Components, Server Actions, Route Handlers |
| Admin client | `src/lib/supabase/admin.ts` | service-role key | Cron, notification worker, restricted system tasks only |

The admin client must:

- Import `server-only`.
- Never be imported by a Client Component.
- Never be used to bypass authorization for a user-initiated action.
- Be limited to system jobs that have no user session, such as cron expiry and outbox delivery.

### 7.2 Data Access Layer

`src/lib/auth/dal.ts` provides:

- `getCurrentUser()` — validates the session with Supabase Auth and returns a narrow user.
- `requireUser()` — redirects or throws for unauthenticated access.
- `requireRole(role)` — checks the profile role.
- `requirePermission(permissionKey)` — checks explicit admin permission.
- `getParticipantContext()` — resolves the participant’s registration/team.
- `getAdminContext()` — resolves role and permission set.

The DAL is server-only and is the primary authorization boundary for UI and actions. RLS and RPC checks remain mandatory.

### 7.3 Query rules

- Use parameterized Supabase queries or RPC functions.
- Never interpolate user input into SQL.
- Select only required columns.
- Use `maybeSingle()`/`single()` deliberately and handle zero rows.
- Use database functions for multi-table transactions.
- Do not use client-side privileged queries.
- Do not trust client-provided IDs for ownership; derive ownership from the session.

### 7.4 Validation

- Zod schemas validate all external input at the Server Action/Route Handler boundary.
- Database checks, foreign keys, unique constraints and RPC guards re-validate critical invariants.
- Zod is not an authorization mechanism.
- Prices, capacity, deadlines and statuses are always read from the database, never from the client.

---

## 8. Authentication and session architecture

### 8.1 Identity

- Supabase Auth is the identity provider.
- Baseline method: email/password with email verification.
- Public self-registration creates a `PARTICIPANT` profile only.
- Admin and volunteer accounts are created/invited by a Super Administrator.
- Role escalation is never available through public signup.

### 8.2 Session

- The design uses a cookie-based Supabase SSR session. No auth implementation exists yet; the actual cookie adapter must be inspected when auth code is written.
- The installed `@supabase/ssr` browser client stores cookies through `document.cookie`. A browser-readable auth cookie **cannot be `HttpOnly`**. The earlier HTTP-only claim is withdrawn.
- Server code validates with `supabase.auth.getUser()`, not by trusting a decoded JWT alone.
- Proxy refreshes the session and performs optimistic redirects.
- Sensitive actions re-check the session and permission server-side.
- Cookies must be `Secure` in production and `SameSite=Lax` or stricter. Because the browser client can read them, XSS remains a session-theft risk; CSP, output encoding and dependency hygiene are mandatory mitigations.
- If the owner requires a true `HttpOnly` server-only session, that is a separate architecture decision and must not be assumed here.

### 8.3 Admin security

- Admin accounts require email verification.
- MFA for Super Administrators and Administrators is recommended but not yet approved. It is an open decision.
- Admin invitations and permission grants are audited.
- Admin sessions should have a shorter idle timeout if Supabase Auth configuration permits it.

### 8.4 Public access

- Public pages do not require authentication.
- Public registration requires an authenticated participant account.
- Public badge lookup is token-scoped and returns only approved fields.
- No public participant directory or search.

---

## 9. Authorization architecture

Detailed permissions and RLS policies are in `docs/AUTHORIZATION_MATRIX.md`.

Summary:

- **Super Administrator:** full configuration, user/role management, all administrative permissions, audit access.
- **Administrator:** only explicitly granted permissions. Defaults to none.
- **Volunteer:** fixed operational permissions for scanning, viewing permitted participant fields, viewing inventory and correcting distribution records.
- **Participant:** own registration, team, payment, Bootcamp and QR pass only.
- **Public:** published event content only.

Authorization is enforced at three layers:

1. Route/component gating for usability.
2. Server-side DAL and RPC permission checks for correctness.
3. RLS policies for database-level isolation.

No layer is optional.

---

## 10. Background processing architecture

### 10.1 Reservation expiry

**Primary mechanism:** Supabase `pg_cron` runs a database function that expires direct-registration holds whose approved payment window passed without timely evidence. There is no waitlist and no offer issuance.

**Fallback:** If `pg_cron` is unavailable, Vercel Cron calls `/api/cron/reservation-expiry` with `CRON_SECRET`. The route calls the same RPC.

Expiry is idempotent, uses database time, locks counters in a fixed order and writes audit and outbox records. A hold with a `PENDING_VERIFICATION` payment is not released automatically unless the approved rejection/expiry policy explicitly says so; that policy remains unresolved (BD-09). An expired hold cannot be resurrected; a new submission and fresh capacity check are required.

Why database time:

- Deadlines are computed and compared with `now()` in PostgreSQL.
- Browser timers are informational only.
- Cron latency does not extend a deadline; it only delays cleanup.
- The RPC is safe to retry.

### 10.2 Notification outbox

- State changes insert a `notification_outbox` row in the same transaction.
- A worker claims pending or retryable rows with `FOR UPDATE SKIP LOCKED`.
- Each claim records a worker identity and lease expiry. Stale `SENDING` rows are reclaimed after the lease expires.
- The retry index includes `PENDING`, `FAILED` and stale `SENDING` rows.
- The worker sends through Resend and records success/failure.
- Retries use bounded exponential backoff and a dead-letter state.
- Email delivery failure never rolls back the business transaction.

### 10.3 Threshold evaluation

- After payment verification, call `evaluate_phase_thresholds()`.
- A cron safety net runs the same function periodically.
- The function records that a threshold is met but does not activate a phase.
- The threshold counts **verified main-registration payments per confirmed team**, not participants and not Bootcamp payments. Bootcamp payment structure remains unresolved.
- Threshold scope and value remain unresolved; a met threshold never activates a phase.
- Phase closure and activation remain explicit administrator actions; manual versus automatic closure is unresolved.

### 10.4 Analytics refresh

- Aggregate views are used for live admin dashboards.
- Materialized snapshots, if needed, refresh on a schedule and contain no row-level PII.
- Analytics jobs must not block operational transactions.

---

## 11. Notification architecture

| Event | Recipient | Channel |
|---|---|---|
| Registration submitted | Applicant | Email |
| Reservation expiring | Registration contact | Email |
| Payment evidence received | Registration contact | Email |
| Payment verified | Registration contact | Email |
| Payment rejected | Registration contact | Email |
| Cancellation requested | Registration contact | Email |
| Cancellation decided | Registration contact | Email |
| Bootcamp confirmed/cancelled | Participant | Email |
| QR pass issued/replaced/revoked | Participant | Email |

Reminder timing is not yet approved. The default design supports a configurable reminder offset, but no value is assumed.

All emails are transactional. No marketing email is in scope.

---

## 12. Observability and error handling

### 12.1 Logging

- Structured JSON logs.
- Include `request_id`, `actor_id` (if authenticated), `action`, `entity_type`, `entity_id`, `result`, `duration_ms`.
- Never log secrets, session tokens, raw UTRs, payment screenshots, guardian numbers or blood groups.
- Use a correlation ID propagated from the request to the RPC and audit event.

### 12.2 Error taxonomy

| Error class | User response | Audit |
|---|---|---|
| Validation | Field-level message | Optional |
| Unauthenticated | Redirect to login | No |
| Forbidden | 403 / generic denial | Yes for admin attempts |
| Conflict | Explain state changed; refresh | Yes for sensitive actions |
| Deadline exceeded | Explain expiry; refresh | Yes |
| Capacity full | Registration closes when capacity is reached | Yes |
| Provider failure | Retry-safe message | Yes |
| Internal | Generic message + correlation ID | Yes |

### 12.3 Health and alerting

- Restricted `/api/health` checks database reachability and cron heartbeat.
- Alerts for: reservation-expiry job not running, stale outbox leases or backlog, payment verification backlog, capacity inconsistency, audit write failures and RLS denial spikes.
- Monitoring provider is not selected. Vercel/Supabase native logs are the baseline.

---

## 13. Security architecture summary

| Area | Design |
|---|---|
| RLS | Enabled on all application tables for row isolation; helper functions use `security definer` with pinned `search_path` |
| Column access | Sensitive columns are exposed only through narrow views, column grants or RPC-only access; RLS does not mask columns |
| Service role | Server-only, cron/system use only, never in client bundles |
| Secrets | Vercel/Supabase environment variables; no secrets in repo; rotate keys |
| Auth | Supabase Auth, email verification, cookie-based SSR session, server-side `getUser()`; browser-readable cookie implies XSS risk |
| CSRF | Server Actions origin checks; same-site cookies; explicit origin validation for protected cron routes |
| Payment evidence | Private Storage bucket, short-lived signed URLs, MIME/size validation, no public URLs; evidence requirements remain unresolved |
| UTR/reference | Unique only when the approved payment method uses it; format and reuse rules remain unresolved |
| QR | One-time hash-only versus recoverable token, and per-member versus per-team issuance, remain unresolved; raw tokens are never logged |
| PII | Guardian and medical data, if collection is approved, live in separate restricted tables; public badge returns approved fields only |
| Rate limiting | Supabase Auth limits plus application-level limits for registration, payment, QR and public token endpoints |
| Audit | Append-only audit events for sensitive actions; no update/delete policies |
| Backups | Supabase daily backups/PITR subject to plan; restore drills required |
| Headers | CSP, HSTS, frame-ancestors, nosniff, referrer policy |
| Error leakage | Generic client errors; detailed server logs with correlation ID |

---

## 14. Deployment architecture

- **Vercel** hosts the Next.js application.
- **Supabase** hosts Auth, PostgreSQL and Storage.
- **Resend** sends transactional email.
- **Cron:** Supabase `pg_cron` for database expiry; Vercel Cron for outbox and optional fallback.
- **Git:** feature branches, pull requests, reviewed migrations, protected main branch.
- **Environments:** local, preview, staging, production.
- **Migrations:** Phase 3; applied through a reviewed pipeline, never ad hoc in production.
- **Domain/DNS:** TBD.
- **Payment provider:** TBD; live payments disabled until configured and verified.

No deployment is authorized by this document.

---

## 15. Performance and scalability

- Use partial indexes for active reservations, active check-ins and due outbox leases.
- Process expiries in bounded batches.
- Avoid long transactions; do not send email inside a database transaction.
- Use `FOR UPDATE SKIP LOCKED` for outbox workers.
- Use one capacity counter row for the main pool and one per phase; lock them in fixed order (main, then phase) to serialize capacity changes without deadlocks. This is appropriate for a single-event hackathon.
- Paginate admin lists; do not load all registrations into memory.
- Use aggregate views for analytics; avoid per-row PII scans.
- Cache public content only; never cache participant/admin data across users.

The proposed scale is a single event with hundreds of registrations. Single-event scope requires explicit confirmation (BD-19); no multi-tenant model is designed or assumed. The design prioritizes correctness over horizontal sharding.

---

## 16. Testing strategy

| Layer | Tool | Scope |
|---|---|---|
| Unit | Vitest + React Testing Library | Pure validation, pricing, state helpers, client components |
| Database | pgTAP or SQL test harness | Constraints, RLS, RPC behavior, reservation expiry, check-in reversal, idempotency |
| Integration | Vitest + Supabase local/staging | Server Actions, RPC contracts, storage, outbox leasing |
| Concurrency | Parallel database sessions | Registration submission, reservation expiry, payment submission and verification, capacity |
| E2E | Playwright | Registration, payment, cancellation, admin verification, scanner |
| Security | pgTAP + Playwright | Row isolation, returned columns per role, permissions, private fields, QR revocation, last-admin guard |

No test framework is installed and no test has been executed in Phase 2. Test claims belong to Phase 6.

---

## 17. Key architecture decisions

| ID | Decision | Rationale |
|---|---|---|
| AD-01 | Next.js 16 App Router with Server Components, Server Actions and Route Handlers | Matches approved stack and current framework conventions |
| AD-02 | Supabase Auth, PostgreSQL and Storage | Approved stack; integrated RLS and transactions |
| AD-03 | Database-enforced critical invariants plus server-side authorization plus RLS | Defence in depth |
| AD-04 | Transactional RPCs for capacity, reservations, payment, cancellation, check-in and distribution | Atomicity and concurrency safety |
| AD-05 | Database-generated UTC timestamps and configured deadlines | Server-authoritative deadlines; no fixed duration is approved |
| AD-06 | Logical seat numbers with unique active reservations | Prevents double allocation without a physical seat map |
| AD-06a | Cancellation request and decision are separate from seat release | Prevents approval from implying capacity change |
| AD-06b | No waitlist and no refunds | Removes unsupported queue and financial states |
| AD-07 | Transactional outbox for email | Business state commits even if email fails |
| AD-08 | `pg_cron` primary, Vercel Cron fallback for expiry | Reliable database-time processing |
| AD-09 | Nullable/TBD event configuration, no historical defaults | Avoids inventing business values |
| AD-10 | PII isolation; guardian/medical data only in separate restricted tables if collection is approved | Column-level privacy beyond row-level RLS |

---

## 18. Unresolved architecture issues

1. **Capacity, phase count and phase closure.** Participant capacity, phase capacities, threshold value and manual versus automatic phase closure remain unresolved (BD-01, BD-02, BD-20).
2. **Pricing and team size.** Price basis, amounts, currency and team-size policy remain unresolved. 1–4 is provisional only (BD-03, BD-04).
3. **Payment method and evidence.** The payment method, collection reference, UTR/reference rules and evidence requirements remain unresolved. No provider integration is designed (BD-07, BD-08, BD-09).
4. **Cancellation.** Authorization, cutoff, seat release, member cancellation and Bootcamp disposition remain unresolved (BD-10, BD-11, BD-12, BD-15).
5. **Bootcamp.** Price, capacity, schedule, eligibility, late enrolment and combined-versus-separate payment remain unresolved (BD-13, BD-14).
6. **QR passes.** One-time hash-only versus recoverable token, and per-member versus per-team granularity, remain unresolved (BD-25, BD-26).
7. **Scope and schedule.** Single-event scope, event date, venue, timezone, run-of-show and registration schedule remain unresolved (BD-05, BD-16, BD-19).
8. **Security operations.** Administrator invitation delegation, MFA, last-Super-Administrator recovery, volunteer PII fields and audit access remain unresolved (BD-21, BD-22, BD-23, BD-28).
9. **Retention.** Participant, payment-evidence, QR and audit retention periods remain unresolved (BD-24).

---

## 19. Validation performed for Phase 2

- Inspected the Phase 1 project, dependencies and shadcn configuration.
- Read the generated `AGENTS.md`.
- Read the version-matched Next.js 16 documentation listed in section 2.
- Confirmed `cacheComponents` and `partialPrefetching` are enabled in `next.config.ts`.
- Confirmed `proxy` replaces `middleware` in Next.js 16.
- Confirmed async request APIs and Server Action security requirements.
- Confirmed no Supabase connection, migration, SQL file or application feature was created.
- Confirmed the six Phase 2 documents exist after writing.
- No build, unit, integration, security or database test was executed for this documentation phase. No test result is claimed.

---

## 20. Out of scope for Phase 2

- SQL files, migrations, schema changes, RLS policies and RPC implementation.
- Supabase project creation or connection.
- Application feature implementation.
- Payment provider integration.
- Deployment.
- Phase 3 work.
- Day 5 work.

**This architecture is not an implementation authorization. Phase 3 requires explicit approval after review.**
