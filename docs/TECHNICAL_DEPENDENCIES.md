# HACKASTRA — TECHNICAL DEPENDENCIES

**Document ID:** `HACKASTRA-DEP-001`  
**Phase:** 2 — System Architecture  
**Status:** Phase 2D correction — awaiting second audit  
**Date:** 2026-11-30  
**Companion documents:** `ARCHITECTURE.md`, `DATABASE_DESIGN.md`, `WORKFLOW_SPECIFICATIONS.md`, `OPEN_DECISIONS.md`  
**Implementation status:** No dependency was installed, upgraded, configured or connected in Phase 2.

---

## 1. Purpose

This document lists every runtime, platform, service, package, environment variable, operational and organisational dependency required to implement and run HACKASTRA. It distinguishes:

- **Installed** — present in `package.json` and the lockfile.
- **Required, not installed** — needed before or during Phase 3.
- **External service** — must be provisioned and configured.
- **Operational** — people, devices, processes and agreements.
- **TBD** — not selected or not confirmed.

No dependency below authorises installation, provisioning or deployment.

---

## 2. Runtime baseline

| Item | Current state | Requirement | Status |
|---|---|---|---|
| Node.js | v22.14.0 | Next.js 16 requires Node.js 20.9+; Node 22 LTS is appropriate | Installed locally |
| npm | 10.9.2 | Lockfile-based installs | Installed |
| Next.js | 16.4.6 | App Router, Turbopack default | Installed |
| React | 19.3.0 | Server Components and Actions | Installed |
| React DOM | 19.3.0 | | Installed |
| TypeScript | 5.x, `strict: true` | No `any` leakage in critical paths | Installed |
| Tailwind CSS | 4.3.3 | CSS-first configuration | Installed |
| shadcn/ui | `radix-nova` preset | Component conventions to be validated | Installed |
| ESLint | 9.x with `eslint-config-next` 16.4.6 | Lint gate | Installed |
| Git | Repository at `02a04cc` | Remote and protected main branch **TBD** | Local only |

### 2.1 Node runtime constraints

- Cache Components requires the Node.js runtime. Do not add `runtime = 'edge'` to routes that read sessions, cookies or database data.
- Proxy runs in the Edge runtime by convention; it must not perform database queries.
- The Vercel project must use a supported Node version consistent with local development.
- `@types/node` is `^20` while the local runtime is Node 22. Align the type package with the deployed runtime in Phase 3.

---

## 3. Installed packages

### 3.1 Runtime dependencies

| Package | Version | Use | Notes |
|---|---|---|---|
| `next` | 16.4.6 | Framework | Exact pin |
| `react` | 19.3.0 | UI runtime | Exact pin |
| `react-dom` | 19.3.0 | UI runtime | Exact pin |
| `@supabase/supabase-js` | ^2.119.2 | Database, Auth, Storage client | Lockfile pins resolved version |
| `@supabase/ssr` | ^0.12.7 | Cookie-based session handling | Must use Next 16 async cookies |
| `zod` | ^4.6.7 | Input validation | Zod 4 API, not Zod 3 |
| `react-hook-form` | ^7.92.0 | Forms | |
| `@hookform/resolvers` | ^7.0.9 | Zod resolver | Verify Zod 4 compatibility |
| `resend` | ^6.41.0 | Transactional email | Server-only |
| `lucide-react` | ^1.83.0 | Icons | |
| `sonner` | ^2.0.8 | Toasts | |
| `radix-ui` | ^1.8.1 | Primitives | |
| `class-variance-authority` | ^0.7.1 | Variants | |
| `cn` | ^0.5.2 | Class merge helper | Unusual runtime dependency; review |
| `tw-animate-css` | ^1.4.0 | Animation utilities | |
| `shadcn` | ^4.23.1 | CLI/generator | Should likely be a dev dependency; review |

### 3.2 Development dependencies

| Package | Version | Use |
|---|---|---|
| `tailwindcss` | 4.3.3 | Styling |
| `@tailwindcss/turbopack` | 4.3.3 | Turbopack CSS loader |
| `typescript` | ^5 | Type checking |
| `@types/node` | ^20 | Node types |
| `@types/react` | ^19 | React types |
| `@types/react-dom` | ^19 | React DOM types |
| `eslint` | ^9 | Linting |
| `eslint-config-next` | 16.4.6 | Next.js lint rules |

### 3.3 Package review items

1. **`shadcn` and `cn` as runtime dependencies.** The current CLI added both. They are tooling/utility packages and should be reviewed for whether they belong in `devDependencies` or are genuinely imported at runtime.
2. **`src/lib/utils.ts` re-exports `cn` from the `cn` package.** The conventional shadcn setup uses `clsx` + `tailwind-merge`. This deviation must be validated before components are generated.
3. **Caret ranges.** `package-lock.json` pins resolved versions, but CI must use `npm ci`. Consider exact pins for security-sensitive packages.
4. **No `engines` field.** Add a Node version constraint in Phase 3.
5. **No test framework.** See section 6.
6. **No Supabase CLI.** See section 5.

---

## 4. External services

| Service | Purpose | Required configuration | Current state | Blocker |
|---|---|---|---|---|
| **Supabase** | Auth, PostgreSQL, Storage, `pg_cron` | Project URL, anon key, service-role key, region, plan, backups, extensions, RLS | Not provisioned | Yes |
| **Vercel** | Next.js hosting, cron fallback, preview deployments | Project, env vars, domain, cron plan, Node version | Not configured | Yes |
| **Resend** | Transactional email | API key, verified sending domain, from address, DKIM/SPF/DMARC | Not configured | Yes |
| **DNS / domain** | App URL and email authentication | Domain, DNS control, TLS | TBD | Yes for production |
| **Payment method** | Collection and reconciliation | Method, reference field, instructions, evidence rules, collection account | Not selected; no provider integration designed | Yes before payment instructions are published |
| **Monitoring / error tracking** | Production visibility | Sentry or equivalent, DSN, alert routing | Not selected | Recommended |
| **Analytics** | Aggregate reporting | Built-in database snapshots or provider | Not selected | No |
| **Rate limiting** | Abuse protection | Vercel WAF, Upstash, or database ledger | Not selected | Recommended |
| **Object storage** | Payment screenshots | Supabase Storage bucket, private policies | Not configured | Yes |
| **Support inbox** | Participant contact | Email address and ownership | TBD | Yes for contact workflow |
| **Git remote** | Collaboration and CI | GitHub/GitLab remote, branch protection | None | Yes for team workflow |

### 4.1 Supabase plan dependencies

| Capability | Plan dependency | Impact |
|---|---|---|
| Daily backups | Plan-dependent | Required before accepting payments |
| Point-in-time recovery | Paid add-on on most plans | Recommended for financial data |
| `pg_cron` | Available with the Cron feature | Required for reservation expiry and outbox recovery |
| Storage size and bandwidth | Plan limits | Payment evidence accumulates only when the approved method requires it |
| Auth email sending | Default SMTP has strict limits | Configure custom SMTP through Resend |
| Project inactivity pausing | Free-tier behaviour | Unacceptable for a live event |
| Connection pooling | Plan/region dependent | Required for serverless concurrency |

**Decision required:** production Supabase plan and whether PITR is purchased. A free project is not acceptable for the live event.

### 4.2 Vercel plan dependencies

| Capability | Plan dependency | Impact |
|---|---|---|
| Cron frequency | Hobby cron is limited (often once per day); minute-level cron generally requires Pro | Reservation expiry cannot rely on Vercel Cron alone on Hobby |
| Function duration | Plan-dependent | Batch jobs must stay bounded |
| Log retention | Plan-dependent | Incident review |
| Preview deployments | Plan-dependent | Staging workflow |
| WAF / rate limiting | Plan-dependent | Abuse protection |

**Decision required:** use Supabase `pg_cron` as the primary scheduler so reservation expiry and outbox recovery do not depend on Vercel cron frequency.

### 4.3 Resend dependencies

- Verified sending domain with SPF, DKIM and DMARC.
- A from address such as `events@<domain>`; exact address **TBD**.
- API key stored server-side only.
- Rate limits understood; outbox worker throttles sends.
- Bounce/complaint handling policy **TBD**.
- Templates must be transactional and accessible.
- Resend is not used from the browser.

### 4.4 Payment method

- No payment method is approved. UPI is not assumed.
- No payment-provider integration is designed. The application remains method-neutral.
- The approved configuration must define the collection reference, public instructions, required reference field, optional evidence requirements and verification mode.
- UTR and screenshot fields are conditional. If the approved method does not use a UTR or evidence upload, those fields remain unused and nullable.
- The collection account, reference format, fees, currency and reconciliation owner are **TBD**.
- Payment instructions and verification are disabled until BD-07, BD-08 and BD-09 are approved.

---

## 5. Required but not installed

### 5.1 Database and migration tooling

| Dependency | Purpose | When |
|---|---|---|
| Supabase CLI | Local database, migrations, type generation, RLS testing | Phase 3 |
| PostgreSQL client (optional) | Inspection and psql-based tests | Phase 3 |
| `pgTAP` | Database constraint, RLS and RPC tests | Phase 3/6 |
| Supabase local stack (Docker) | Reproducible local database | Phase 3 |

### 5.2 Application packages

| Dependency | Purpose | Decision |
|---|---|---|
| QR generation library (for example `qrcode`) | Render pass QR | Choose in Phase 3 |
| QR scanning library (for example `@zxing/browser` or `html5-qrcode`) | Browser camera scanning | Choose in Phase 3; verify iOS/Android support |
| Server-side file type detection (for example `file-type`) | Verify screenshot magic bytes | Recommended |
| Date/timezone helpers | Event timezone display | Prefer built-in `Intl`; add a library only if needed |
| CSV export helper | Admin exports | Can be implemented without a dependency |
| Rate limiter | Abuse protection | Provider or database-backed; TBD |
| Email template renderer | HTML emails | Resend can send HTML; React Email is optional and not installed |
| Error tracking SDK | Production errors | Sentry or equivalent; TBD |
| Analytics SDK | Product analytics | Optional; privacy review required |

### 5.3 Testing packages

| Dependency | Purpose |
|---|---|
| `vitest` | Unit tests |
| `@testing-library/react` | Component tests |
| `@testing-library/jest-dom` | DOM assertions |
| `jsdom` or `happy-dom` | Test environment |
| `@playwright/test` | End-to-end and security flows |
| `pgTAP` | Database/RLS tests |
| `supabase` CLI | Local database for integration tests |

**No test framework is installed. No test has been run. Phase 2 claims no test coverage.**

---

## 6. Environment variables

### 6.1 Current placeholders

`.env.example` contains infrastructure placeholders only:

- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `CRON_SECRET`

Event business values are stored in the database, not environment variables. `NEXT_PUBLIC_EVENT_NAME` and `NEXT_PUBLIC_MAX_CAPACITY` are removed.

### 6.2 Required variables for Phase 3

| Variable | Scope | Secret | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_APP_URL` | Public | No | Canonical URL for links and emails |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | No | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | No | Browser/server anon client |
| `SUPABASE_SERVICE_ROLE_KEY` | Server | **Yes** | Cron/system jobs only; never client |
| `RESEND_API_KEY` | Server | **Yes** | Email sending |
| `RESEND_FROM_EMAIL` | Server | No | Verified from address |
| `CRON_SECRET` | Server | **Yes** | Protects Vercel cron routes |
| `IP_HASH_SALT` | Server | **Yes** | Hashes IP addresses for audit/rate limits |
| `SUPPORT_EMAIL` | Server/public | No | Contact and reply-to address |
| `PAYMENT_EVIDENCE_BUCKET` | Server | No | Private bucket name, used only if evidence upload is approved |
| `SENTRY_DSN` | Server/public | No | Error tracking, if selected |
| `UPSTASH_REDIS_REST_URL` / `TOKEN` | Server | **Yes** | Only if Upstash rate limiting is selected |
| `ADMIN_BOOTSTRAP_EMAIL` | Server | No | Initial Super Administrator, used once |
| `EVENT_TIMEZONE` | Server | No | Fallback display timezone if DB unset; **TBD** |

### 6.3 Rules

- No secret is prefixed `NEXT_PUBLIC_`.
- `.env.local` and `.env.production` are git-ignored.
- `.env.example` contains names and empty values only.
- Vercel environment scopes: development, preview, production.
- The service-role key is available only to server runtime and cron jobs.
- Rotate keys after any suspected exposure; rotation procedure is **TBD**.
- The `CRON_SECRET` must be high entropy and compared in constant time.
- Do not log environment values.

### 6.4 Missing configuration behaviour

- Missing Supabase variables: the app fails fast at startup or on first data access with a clear server-side error; it does not fall back to a fake database.
- Missing Resend variables: email events remain queued; the app does not silently drop them.
- Missing `CRON_SECRET`: cron routes return 503 and log an alert.
- Missing approved payment configuration: the payment page and verification actions are disabled; registration continues only if the owner explicitly allows a payment-later path.

---

## 7. Next.js 16 dependencies and constraints

The project’s generated `AGENTS.md` warns that Next.js 16 has breaking changes. The following version-matched constraints are adopted:

| Constraint | Implication |
|---|---|
| Turbopack is the default bundler | Do not add webpack-only configuration without review |
| `middleware` renamed to `proxy` | Use `src/proxy.ts`; do not create `middleware.ts` |
| `cookies()`, `headers()`, `params`, `searchParams` are async | All server code must `await` them |
| Route handler `context.params` is async | Await before use |
| `cacheComponents: true` | Dynamic data streams behind `<Suspense>`; `use cache` is explicit |
| `partialPrefetching: true` | Prefetch behaviour differs from Next.js 15 |
| Cache Components requires Node.js runtime | No edge runtime for data routes |
| Server Actions are public POST endpoints | Authenticate, authorize, validate every action |
| Route Handlers are not cached by default | Suitable for cron and webhooks |
| `after()` runs after the response | Not a transaction; do not use for critical state |
| React 19.3 | Use current `useActionState`/`useFormStatus` patterns |
| Tailwind 4.3 | CSS-first config; no legacy `tailwind.config.js` assumption |
| `@supabase/ssr` 0.12.7 | Cookie adapter must use async `cookies()` correctly |

### 7.1 Documentation to re-read before implementation

- `01-app/02-guides/upgrading/version-16.md`
- `01-app/02-guides/migrating-to-cache-components.md`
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

### 7.2 Known integration risks

| Risk | Mitigation |
|---|---|
| Supabase SSR cookie writes from Server Components | Only mutate cookies in Server Actions/Route Handlers; read-only in Server Components |
| Browser-readable auth cookie | The installed browser client uses `document.cookie`; the cookie cannot be `HttpOnly`. Mitigate XSS with CSP, encoding and dependency hygiene; do not repeat the unsupported HttpOnly claim. |
| Caching authenticated data | Never use `use cache` for session-derived data; use request-time reads |
| Proxy doing authorization | Proxy only refreshes session and redirects; DAL/RPC enforce |
| Server Action origin checks behind proxies | Verify allowed origins and deployment domain |
| `cacheComponents` build errors on dynamic data | Wrap dynamic reads in `<Suspense>`; test build early |
| Tailwind 4 + shadcn component drift | Validate generated components against the installed preset |
| React 19 form libraries | Verify RHF resolver compatibility with Zod 4 |
| Node 20 types vs Node 22 runtime | Align `@types/node` in Phase 3 |

---

## 8. Database and Supabase dependencies

### 8.1 Extensions

| Extension | Purpose | Status |
|---|---|---|
| `pgcrypto` | `gen_random_uuid()`, hashing helpers | Available; not enabled |
| `citext` | Case-insensitive email/team/SKU | Available; not enabled |
| `pg_cron` | Reservation expiry and outbox recovery | Must be enabled in Supabase |
| `pg_net` (optional) | Outbound HTTP from database | Not required if Vercel worker sends email |
| `pgtap` (test only) | Database tests | Not installed |

No extension is enabled in Phase 2.

### 8.2 Supabase configuration

| Setting | Required value | Status |
|---|---|---|
| Email confirmation | Enabled | TBD |
| Password minimum length | At least 8; policy TBD | TBD |
| JWT expiry | Short enough for admin sessions; TBD | TBD |
| Refresh token rotation | Enabled | TBD |
| Redirect URLs | Local, preview, production | TBD |
| Custom SMTP | Resend | TBD |
| Storage bucket | Private `payment-evidence` | TBD |
| Storage size limit | 10 MB per file (proposal) | TBD |
| RLS | Enabled on all application tables | Phase 3 |
| Backups | Daily + PITR if approved | TBD |
| Connection pooling | Transaction mode for serverless | TBD |
| Region | Close to users/organisers | TBD |

### 8.3 Storage

- Storage is required only if the approved payment method requires evidence upload.
- The bucket is private.
- Upload path is scoped by registration and payment ID.
- Allowed MIME types and maximum size remain unresolved (BD-07).
- Signed URL lifetime is short and configurable.
- No public bucket, no permanent URL and no directory listing.
- Orphaned uploads are cleaned by a controlled, audited job whose retention rule is unresolved (BD-24).
- The object path is unique when present and must belong to the submitting registration.

### 8.4 Database limits

- Supabase row and connection limits depend on plan.
- Serverless functions must use pooling; no long-lived direct connections per request.
- Cron jobs must be bounded to avoid long transactions.
- Storage and database growth from screenshots and audit logs must be monitored.

---

## 9. Email dependencies

| Item | Requirement | Status |
|---|---|---|
| Provider | Resend | Package installed; account not configured |
| Sending domain | Verified with SPF/DKIM/DMARC | TBD |
| From address | `events@<domain>` (proposal) | TBD |
| Reply-to | Support inbox | TBD |
| Templates | Transactional, accessible, plain text + HTML | Phase 4 |
| Rate limits | Respect provider limits; throttle outbox | Design ready |
| Bounce handling | Policy and suppression list | TBD |
| Unsubscribe | Not required for transactional email; legal review TBD | TBD |
| Delivery monitoring | Outbox status + admin alerts | Design ready |

**Dependency:** Supabase Auth email (verification, password reset) should use the same verified domain via custom SMTP. Default Supabase email is not suitable for production volume.

---

## 10. Security dependencies

| Dependency | Requirement | Status |
|---|---|---|
| TLS | HTTPS everywhere; HSTS | Vercel provides TLS; config TBD |
| Domain | Production domain and DNS control | TBD |
| Secret storage | Vercel env vars; no repo secrets | Partially prepared (`.env.example`) |
| Key rotation | Procedure for Supabase, Resend, cron | TBD |
| MFA | Supabase MFA for admins | TBD |
| WAF / rate limiting | Vercel or Upstash | TBD |
| CSP | Content Security Policy compatible with Next.js and Supabase | Phase 4 |
| Backup restore drill | Documented and tested | TBD |
| Access review | Periodic review of admin permissions | TBD |
| Audit retention | Policy and storage | TBD |
| Incident response | Contact tree and rollback plan | TBD |

---

## 11. Operational dependencies

These are not software packages but are required for the event to run.

| Dependency | Requirement | Status |
|---|---|---|
| Event date and venue | Confirmed by organiser | **TBD** |
| Participant capacity | Confirmed number | **TBD** |
| Phase capacities | Confirmed numbers | **TBD** |
| Registration prices | Confirmed amounts and currency | **TBD** |
| Refund deadline and percentages | Confirmed policy | **TBD** |
| Bootcamp price and capacity | Confirmed terms | **TBD** |
| Payment collection account | UPI/bank account and reconciliation owner | **TBD** |
| Support inbox and response owner | Monitored during registration | **TBD** |
| Scanner devices | Phones/tablets with cameras, chargers | **TBD** |
| Venue Wi-Fi / connectivity | Reliable coverage at desks | **TBD** |
| Backup manual check-in | Paper/offline list and process | **TBD** |
| Volunteers | Count, shifts, training | **TBD** |
| Inventory quantities | Items, quantities, reorder levels | **TBD** |
| Procurement approver | Named role/person | **TBD** |
| Financial reconciliation | Daily reconciliation owner | **TBD** |
| Legal/privacy review | Consent, data retention, minors | **TBD** |

### 11.1 Event-day fallback

- If the network fails, manual check-in uses a pre-exported confirmed list.
- If email fails, the dashboard remains the source of truth.
- If the scheduler fails, deadlines are still enforced by database time on the next request; cleanup is delayed.
- If payment verification is backlogged, seats remain held for timely evidence.
- A printed escalation contact list is available.

---

## 12. Dependency order for Phase 3

Implementation must proceed in this order; each step depends on the previous one.

1. **Approve Phase 2 documents** and resolve blocking decisions.
2. **Provision Supabase** project, region, plan, backups and credentials.
3. **Configure Auth** (email confirmation, SMTP, redirect URLs, password policy).
4. **Enable extensions** (`pgcrypto`, `citext`, `pg_cron`) and create the schema.
5. **Implement constraints, indexes, RLS and helper functions.**
6. **Implement transactional RPCs** for registration, capacity, waitlist, payments, refunds, Bootcamp, passes and inventory.
7. **Configure Storage** bucket and policies.
8. **Implement the DAL, Server Actions and Route Handlers.**
9. **Implement cron jobs and the notification outbox.**
10. **Add test frameworks** and write unit, database, concurrency, security and E2E tests.
11. **Configure Vercel**, environment variables, domain and preview deployments.
12. **Run a staging rehearsal** with seeded, non-production data.
13. **Approve production launch.**

Steps 2–13 are not authorised by this document.

---

## 13. Blockers

| # | Blocker | Impact | Owner |
|---|---|---|---|
| 1 | No Supabase project or credentials | Cannot create schema, RLS or run database tests | Project owner |
| 2 | No Resend account/domain | Cannot send verification or transactional email | Project owner |
| 3 | No Vercel project/domain | Cannot deploy or test cron fallback | Project owner |
| 4 | No payment provider decision | Online payments unavailable; manual UTR flow only | Project owner |
| 5 | No event date, venue, capacity, prices | Registration cannot open with real values | Event organiser |
| 6 | No refund/Bootcamp policy | Those workflows cannot be finalised | Event organiser |
| 7 | No test framework or database | Concurrency and RLS claims cannot be verified | Engineering |
| 8 | No Git remote/CI | No review or deployment pipeline | Engineering |
| 9 | Supabase/Vercel plan not chosen | Cron frequency, backups and PITR uncertain | Project owner |
| 10 | shadcn `cn` convention unverified | Component generation may produce inconsistent code | Engineering |

---

## 14. Validation performed

- Inspected `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json` and `components.json`.
- Confirmed Node.js v22.14.0 and npm 10.9.2 locally.
- Confirmed the Git working tree contains only the new `docs/` directory; no dependency or configuration change was made.
- Read the version-matched Next.js 16 documentation listed in section 7.1.
- Did **not** install, upgrade, connect to or configure any dependency or service.
- Did **not** run a build, test, migration or deployment in Phase 2.
- No test result is claimed.

---

## 15. Phase 2 boundary

- No package installed or removed.
- No Supabase, Resend, Vercel or payment provider contacted.
- No environment file created or modified.
- No deployment.
- This document is a dependency specification for review before Phase 3.

**End of technical dependencies.**
