# HACKASTRA — AUTHORIZATION MATRIX

**Document ID:** `HACKASTRA-AUTHZ-001`  
**Phase:** 2 — System Architecture  
**Status:** Phase 2D correction — awaiting second audit  
**Date:** 2026-11-30  
**Companion documents:** `ARCHITECTURE.md`, `DATABASE_DESIGN.md`, `WORKFLOW_SPECIFICATIONS.md`  
**Implementation status:** No policy, role, grant or RLS object exists. This is a specification only.

---

## 1. Principles

1. **Deny by default.** No access is granted unless a rule explicitly allows it.
2. **Least privilege.** Administrators start with zero permissions. Volunteers receive a fixed operational subset. Participants see only their own data.
3. **Three enforcement layers.** Route/UI gating, server-side Data Access Layer (DAL) checks, and database RLS/RPC checks. All three are required; none is sufficient alone.
4. **Server authority.** The browser never decides a role, permission, price, capacity, deadline or status.
5. **Explicit grants.** Administrator permissions are individual, revocable and audited.
6. **No role escalation through signup.** Public registration creates `PARTICIPANT` only.
7. **Sensitive reads are permissions too.** Viewing payment evidence, PII, audit logs and analytics requires an explicit permission.
8. **Cancellation is request/decision based.** There are no refunds. Approval of a cancellation does not by itself release a confirmed seat.
9. **Volunteers are operational, not administrative.** They scan, check in, view the minimum participant fields needed and record distributions. They do not verify payments, decide cancellations, change capacity or read audit logs.
10. **Super Administrator is not a shared account.** Each Super Administrator has an individual identity and every action is audited.
11. **RLS isolates rows, not columns.** Sensitive columns require narrow views, column grants or RPC-only access.

---

## 2. Role definitions

| Role | Code | Description | Assignment |
|---|---|---|---|
| Super Administrator | `SUPER_ADMIN` | Full system authority, user and permission management, configuration, all operational actions | Created manually by an existing Super Administrator or bootstrap procedure |
| Administrator | `ADMIN` | Operational authority limited to explicitly granted permissions | Invited by a Super Administrator; permissions granted individually |
| Volunteer | `VOLUNTEER` | Event-day operational role: scanning, check-in, distribution, limited participant lookup | Invited by a Super Administrator; delegation remains unresolved (BD-21) |
| Participant | `PARTICIPANT` | Own registration, team, payment status, cancellation request, Bootcamp entitlement and pass | Public signup |
| Public | (unauthenticated) | Published event information and token-scoped badge lookup | No account |

### 2.1 Role hierarchy is not implicit

`SUPER_ADMIN` is not simply “ADMIN plus everything” in the code path; it is a distinct role that passes every permission check. `ADMIN` does **not** inherit `VOLUNTEER` permissions automatically; an Administrator who needs scanner access must also hold the relevant operational permissions. This avoids surprising access from a role label.

### 2.2 One role per profile

A profile has exactly one role. A person who needs both administrative and volunteer duties receives the permissions, not two roles. Role changes are audited and take effect on the next request.

---

## 3. Permission catalogue

Permissions are stable keys stored in `admin_permissions.permission_key`. Unknown keys are rejected. The catalogue is code-owned and mirrored in the database check constraint.

### 3.1 Event and configuration

| Key | Meaning | Default holder |
|---|---|---|
| `settings.read` | View all event settings, including TBD fields | Super Admin |
| `settings.update` | Change general event settings. **Does not open or schedule registration.** | Super Admin |
| `registration.schedule.manage` | Open, close or schedule registration and set registration dates/timezone | Super Admin only |
| `phases.read` | View all phases and capacities | Super Admin; Admin with grant |
| `phases.activate` | Activate a configured phase | Super Admin; Admin with grant |
| `phases.close` | Close an active phase | Super Admin; Admin with grant |
| `phases.reopen` | Reopen a closed phase | Super Admin only |

### 3.2 Users, roles and permissions

| Key | Meaning | Default holder |
|---|---|---|
| `users.read` | View user accounts and roles | Super Admin; Admin with grant |
| `users.invite` | Invite users. Delegation and allowed role are unresolved; least-privilege default is Super Admin only, volunteers only if delegated. | Super Admin only until BD-21 is decided |
| `users.deactivate` | Deactivate an account | Super Admin; Admin with grant |
| `users.role_change` | Change a profile role | Super Admin only |
| `permissions.read` | View permission grants | Super Admin; Admin with grant |
| `permissions.grant` | Grant an administrator permission | Super Admin only |
| `permissions.revoke` | Revoke an administrator permission | Super Admin only |

### 3.3 Registrations and participants

| Key | Meaning | Default holder |
|---|---|---|
| `registrations.read` | View all registrations and members | Super Admin; Admin with grant |
| `registrations.read.assigned` | View registrations in an assigned operational scope | Volunteer (limited fields) |
| `registrations.update` | Correct registration or member data | Super Admin; Admin with grant |
| `registrations.cancel` | Cancel a registration | Super Admin; Admin with grant |
| `registrations.export` | Export registration data | Super Admin; Admin with grant |
| `members.pii.read` | View phone, email and restricted member fields | Super Admin; Admin with grant |
| `members.medical.read` | View medical/accessibility notes, if collected | Super Admin only until policy approved |

### 3.4 Payments

| Key | Meaning | Default holder |
|---|---|---|
| `payments.read` | View payment records and evidence, subject to approved field access | Super Admin; Admin with grant |
| `payments.verify` | Verify payment evidence and confirm registration | Super Admin; Admin with grant |
| `payments.reject` | Reject payment evidence with a reason | Super Admin; Admin with grant |
| `payments.export` | Export payment data | Super Admin; Admin with grant |

There are no refund permissions, actions, states or records.

### 3.5 Cancellations

| Key | Meaning | Default holder |
|---|---|---|
| `cancellations.read` | View cancellation requests and decisions | Super Admin; Admin with grant |
| `cancellations.decide` | Approve or reject a cancellation request; does not imply seat release | Super Admin; Admin with grant |
| `reservations.release` | Release a confirmed seat after an approved policy decision | Super Admin only until policy is approved |

Participant self-service cancellation request is ownership-based and does not require an administrative permission. Whether self-service is allowed at all remains unresolved (BD-10).

### 3.6 Bootcamp

| Key | Meaning | Default holder |
|---|---|---|
| `bootcamp.read` | View Bootcamp registrations | Super Admin; Admin with grant |
| `bootcamp.manage` | Confirm, reject or cancel Bootcamp registration | Super Admin; Admin with grant |

### 3.7 Passes and check-in

| Key | Meaning | Default holder |
|---|---|---|
| `passes.read` | View pass metadata (never raw tokens) | Super Admin; Admin with grant |
| `passes.issue` | Issue or replace a pass | Super Admin; Admin with grant |
| `passes.revoke` | Revoke a pass | Super Admin; Admin with grant |
| `checkin.scan` | Scan QR passes and check participants in | Super Admin; Admin with grant; Volunteer |
| `checkin.manual` | Manually check in without a pass | Super Admin; Admin with grant; Volunteer |
| `checkin.reverse` | Reverse a check-in | Super Admin; Admin with grant |
| `checkin.read` | View attendance records | Super Admin; Admin with grant; Volunteer (own scans/event summary) |

### 3.8 Inventory and distribution

| Key | Meaning | Default holder |
|---|---|---|
| `inventory.read` | View stock levels and item master | Super Admin; Admin with grant; Volunteer |
| `inventory.manage` | Create/edit items, record receipts and adjustments | Super Admin; Admin with grant |
| `inventory.adjust` | Record stock adjustments | Super Admin; Admin with grant |
| `inventory.distribute` | Record distribution to participants | Super Admin; Admin with grant; Volunteer |
| `distribution.correct` | Correct a distribution record | Super Admin; Admin with grant; Volunteer (own records, with reason) |
| `procurement.request` | Create a procurement request | Super Admin; Admin with grant |
| `procurement.approve` | Approve or reject a procurement request | Super Admin; Admin with grant |
| `procurement.receive` | Record receipt and link it to inventory | Super Admin; Admin with grant |

### 3.9 Audit, notifications and analytics

| Key | Meaning | Default holder |
|---|---|---|
| `audit.read` | View audit logs | Super Admin; Admin with grant |
| `audit.export` | Export audit logs | Super Admin only |
| `notifications.read` | View outbox status and failures | Super Admin; Admin with grant |
| `notifications.retry` | Retry a failed notification | Super Admin; Admin with grant |
| `analytics.read` | View dashboards and aggregate reports | Super Admin; Admin with grant |
| `analytics.export` | Export aggregate reports | Super Admin; Admin with grant |

### 3.10 Permission summary by role

| Role | Permissions |
|---|---|
| `SUPER_ADMIN` | All permissions, including `permissions.grant`, `permissions.revoke`, `users.role_change`, `registration.schedule.manage`, `phases.reopen`, `reservations.release`, `audit.export`, `members.medical.read` |
| `ADMIN` | Only the permissions explicitly granted in `admin_permissions`. Default: none. |
| `VOLUNTEER` | Fixed set: `checkin.scan`, `checkin.manual`, `checkin.read`, `inventory.read`, `inventory.distribute`, `distribution.correct`, `registrations.read.assigned` |
| `PARTICIPANT` | No administrative permissions; access is ownership-based (see section 6) |
| Public | No permissions; public views and token-scoped badge only |

---

## 4. Resource–action matrix

Legend: **✔** allowed; **—** denied; **Own** allowed only for the participant’s own registration/team; **Grant** requires the explicit permission; **Scope** limited fields or operational scope.

### 4.1 Public website and content

| Resource / action | Super Admin | Admin | Volunteer | Participant | Public |
|---|---|---|---|---|---|
| View published pages | ✔ | ✔ | ✔ | ✔ | ✔ |
| View event date/venue/FAQ | ✔ | ✔ | ✔ | ✔ | ✔ (when published) |
| View registration availability | ✔ | ✔ | ✔ | ✔ | ✔ |
| View public badge by token | ✔ | ✔ | ✔ | ✔ | ✔ (approved fields, rate limited) |
| View participant directory | ✔ | Grant | — | — | — |
| View another participant’s registration | ✔ | Grant | Scope | — | — |

### 4.2 Authentication and profile

| Resource / action | Super Admin | Admin | Volunteer | Participant | Public |
|---|---|---|---|---|---|
| Sign up | — | — | — | — | ✔ (creates Participant) |
| Log in / log out | ✔ | ✔ | ✔ | ✔ | ✔ |
| Verify email | ✔ | ✔ | ✔ | ✔ | ✔ |
| View own profile | ✔ | ✔ | ✔ | ✔ | — |
| Update own name/phone | ✔ | ✔ | ✔ | ✔ | — |
| Change own role | ✔ | — | — | — | — |
| View all profiles | ✔ | Grant (`users.read`) | — | — | — |
| Invite admin/volunteer | ✔ | Grant (`users.invite`) | — | — | — |
| Deactivate account | ✔ | Grant (`users.deactivate`) | — | — | — |
| Grant/revoke permission | ✔ | — | — | — | — |

### 4.3 Event settings and phases

| Resource / action | Super Admin | Admin | Volunteer | Participant | Public |
|---|---|---|---|---|---|
| View settings | ✔ | Grant (`settings.read`) | — | Public subset | Public subset |
| Update general settings | ✔ | Grant (`settings.update`) | — | — | — |
| Open/close/schedule registration | ✔ | — | — | — | — |
| View phases | ✔ | Grant (`phases.read`) | — | Active phase only | Active phase only |
| Activate phase | ✔ | Grant (`phases.activate`) | — | — | — |
| Close phase | ✔ | Grant (`phases.close`) | — | — | — |
| Reopen phase | ✔ | — | — | — | — |
| Change capacity | ✔ | Grant (`settings.update`) | — | — | — |

### 4.4 Registration and team

| Resource / action | Super Admin | Admin | Volunteer | Participant | Public |
|---|---|---|---|---|---|
| Create draft registration | ✔ | Grant | — | ✔ | — |
| Edit own draft | ✔ | Grant | — | Own | — |
| Submit registration | ✔ | Grant | — | Own | — |
| View own registration | ✔ | Grant | — | Own | — |
| View all registrations | ✔ | Grant (`registrations.read`) | Scope (`registrations.read.assigned`) | — | — |
| Correct registration | ✔ | Grant (`registrations.update`) | — | — | — |
| Request cancellation | ✔ | Grant | — | Own (policy permitting) | — |
| Decide cancellation | ✔ | Grant (`cancellations.decide`) | — | — | — |
| Release confirmed seat | ✔ | — | — | — | — |
| Export registrations | ✔ | Grant (`registrations.export`) | — | — | — |
| View member PII | ✔ | Grant (`members.pii.read`) | Scope (name, team, pass status) | Own team | — |
| View medical notes | ✔ | — | — | Own entry | — |

### 4.5 Payments

| Resource / action | Super Admin | Admin | Volunteer | Participant | Public |
|---|---|---|---|---|---|
| View own payment status/amount | ✔ | Grant | — | Own | — |
| Submit payment evidence when required | ✔ | Grant | — | Own | — |
| View all payments | ✔ | Grant (`payments.read`) | — | — | — |
| Verify payment | ✔ | Grant (`payments.verify`) | — | — | — |
| Reject payment | ✔ | Grant (`payments.reject`) | — | — | — |
| View payment evidence | ✔ | Grant (`payments.read`) | — | Own upload | — |
| Export payments | ✔ | Grant (`payments.export`) | — | — | — |

There is no refund action.

### 4.6 Cancellations

| Resource / action | Super Admin | Admin | Volunteer | Participant | Public |
|---|---|---|---|---|---|
| Request cancellation | ✔ | Grant | — | Own (policy permitting) | — |
| View own cancellation request | ✔ | Grant | — | Own | — |
| View all cancellation requests | ✔ | Grant (`cancellations.read`) | — | — | — |
| Approve/reject cancellation | ✔ | Grant (`cancellations.decide`) | — | — | — |
| Release seat after approval | ✔ | — | — | — | — |
| View cancellation history | ✔ | Grant (`cancellations.read`) | — | Own | — |

### 4.7 Bootcamp

| Resource / action | Super Admin | Admin | Volunteer | Participant | Public |
|---|---|---|---|---|---|
| View own per-member Bootcamp entitlement | ✔ | Grant | — | Own | — |
| Opt in per member | ✔ | Grant | — | Own | — |
| View all Bootcamp entitlements | ✔ | Grant (`bootcamp.read`) | — | — | — |
| Confirm/reject/cancel entitlement | ✔ | Grant (`bootcamp.manage`) | — | — | — |
| View Bootcamp capacity | ✔ | Grant (`bootcamp.read`) | — | Public if published | Public if published |

Bootcamp payment structure, price, capacity, schedule, eligibility and late enrolment remain unresolved. Bootcamp confirmation is disabled until the payment structure is approved.

### 4.8 Passes and check-in

| Resource / action | Super Admin | Admin | Volunteer | Participant | Public |
|---|---|---|---|---|---|
| View own pass | ✔ | Grant | — | Own | — |
| Issue/replace pass | ✔ | Grant (`passes.issue`) | — | — | — |
| Revoke pass | ✔ | Grant (`passes.revoke`) | — | — | — |
| Scan QR | ✔ | Grant (`checkin.scan`) | ✔ | — | — |
| Manual check-in | ✔ | Grant (`checkin.manual`) | ✔ | — | — |
| Reverse check-in | ✔ | Grant (`checkin.reverse`) | — | — | — |
| View all attendance | ✔ | Grant (`checkin.read`) | Scope | Own | — |
| View another participant’s pass | ✔ | Grant (`passes.read`) | — | — | — |

### 4.9 Inventory and distribution

| Resource / action | Super Admin | Admin | Volunteer | Participant | Public |
|---|---|---|---|---|---|
| View item master | ✔ | Grant (`inventory.read`) | ✔ | — | — |
| View stock levels | ✔ | Grant (`inventory.read`) | ✔ | — | — |
| Create/edit item | ✔ | Grant (`inventory.manage`) | — | — | — |
| Record receipt/adjustment | ✔ | Grant (`inventory.adjust`) | — | — | — |
| Distribute item | ✔ | Grant (`inventory.distribute`) | ✔ | — | — |
| Correct distribution | ✔ | Grant (`distribution.correct`) | Own records | — | — |
| View all distribution records | ✔ | Grant (`inventory.read`) | Own records | — | — |
| Create procurement request | ✔ | Grant (`procurement.request`) | — | — | — |
| Approve/reject procurement | ✔ | Grant (`procurement.approve`) | — | — | — |
| Receive procurement | ✔ | Grant (`procurement.receive`) | — | — | — |

### 4.10 Audit, notifications and analytics

| Resource / action | Super Admin | Admin | Volunteer | Participant | Public |
|---|---|---|---|---|---|
| View audit logs | ✔ | Grant (`audit.read`) | — | — | — |
| Export audit logs | ✔ | — | — | — | — |
| View notification outbox | ✔ | Grant (`notifications.read`) | — | — | — |
| Retry notification | ✔ | Grant (`notifications.retry`) | — | — | — |
| View analytics dashboard | ✔ | Grant (`analytics.read`) | — | — | — |
| Export analytics | ✔ | Grant (`analytics.export`) | — | — | — |
| View individual participant analytics | ✔ | Grant (`analytics.read` + `members.pii.read`) | — | — | — |

---

## 5. Server-side enforcement

### 5.1 Request path

Every protected request follows this path:

1. **Session validation** — `supabase.auth.getUser()` on the server. A decoded JWT alone is not trusted.
2. **Profile resolution** — load `profiles` by `auth.uid()`; reject inactive profiles.
3. **Permission resolution** — Super Administrator passes all; Administrator permissions loaded from active grants; Volunteer uses the fixed set; Participant uses ownership checks.
4. **Input validation** — Zod at the Server Action or Route Handler boundary.
5. **Domain authorization** — ownership (participant) or permission (admin/volunteer).
6. **Database call** — RPC or parameterized query. RLS and function guards re-check.
7. **Audit** — sensitive actions write an audit row in the same transaction.
8. **Narrow response** — only fields the caller may see.

### 5.2 DAL contract

| Function | Behaviour |
|---|---|
| `requireUser()` | Returns the authenticated profile or redirects/throws `UNAUTHENTICATED` |
| `requireRole(role)` | Throws `FORBIDDEN` if the role differs |
| `requirePermission(key)` | Throws `FORBIDDEN` unless Super Admin or an active grant exists |
| `requireAnyPermission(keys[])` | Passes if at least one key is held |
| `requireOwnRegistration(id)` | Throws `FORBIDDEN` unless leader or linked member |
| `requireConfirmedRegistration(id)` | Throws `CONFLICT` unless registration is confirmed |
| `getAdminContext()` | Returns role plus permission set for UI gating |
| `getVolunteerContext()` | Returns fixed operational scope |

The DAL is server-only (`import 'server-only'`). Client Components receive only booleans needed for rendering, never the permission set as an authorization source.

### 5.3 Route protection

| Route group | Unauthenticated | Participant | Volunteer | Admin | Super Admin |
|---|---|---|---|---|---|
| `/` public pages | Allow | Allow | Allow | Allow | Allow |
| `/login`, `/register` | Allow | Redirect to dashboard | Redirect | Redirect | Redirect |
| `/dashboard/**` | Redirect to login | Own data only | Deny | Deny unless also participant | Deny unless also participant |
| `/volunteer/**` | Redirect to login | Deny | Allow | Allow only with volunteer permissions | Allow |
| `/admin/**` | Redirect to login | Deny | Deny | Allow with permission per page | Allow |
| `/api/cron/**` | Deny | Deny | Deny | Deny | Deny (secret only) |
| `/api/webhooks/**` | Signature only | — | — | — | — |

Proxy performs only optimistic redirects. The page and every action re-check authorization server-side.

### 5.4 UI gating is not authorization

Hiding a button is usability, not security. Every mutation re-checks the permission and every read is filtered by RLS. A participant who manually posts to an admin action receives `FORBIDDEN`.

### 5.5 Permission freshness

- Permissions are read from the database per request or with a very short cache (seconds), never for the lifetime of a session cookie.
- Revocation takes effect on the next request.
- Role changes invalidate the user’s cached admin context.
- No permission decision is cached across users.

---

## 6. Participant ownership rules

A participant may access a registration when any of the following is true:

- They are the `leader_profile_id`.
- They are linked through `registration_members.profile_id`.

Ownership grants:

- Read the registration, team members, payment status, cancellation status, Bootcamp entitlement and pass metadata.
- Edit the registration only while `DRAFT`.
- Submit the registration once.
- Submit payment evidence for their own registration when the approved method requires it and a payment is due.
- Request cancellation when the approved policy permits it.
- Opt into Bootcamp per member when eligible and when Bootcamp terms are approved.
- View their own check-in status.

Ownership does **not** grant:

- Viewing another team’s data.
- Changing payment status, amounts or verification.
- Changing capacity, phase, deadlines or settings.
- Issuing or revoking passes.
- Reading audit logs.
- Exporting data.
- Bypassing deadlines, capacity checks or cancellation policy.

### 6.1 Team member visibility

A linked member sees the team registration but cannot edit it unless they are the leader. A non-linked member (added by email before creating an account) has no access until the account is linked by the leader or an administrator.

### 6.2 Leader transfer

Leader transfer is an administrative correction (`registrations.update`) with an audit event. It is not self-service in Phase 2.

---

## 7. Volunteer scope

Volunteers receive a fixed operational scope and no configurable grants in Phase 2.

### 7.1 Allowed

- Scan a QR pass and check in a participant.
- Manually check in with a reason when the pass is unavailable.
- View only these participant fields: name, team name, institution, pass status, check-in status and distribution eligibility.
- Search by participant name or team name. Phone-suffix search is denied until BD-23 approves it.
- View item master and stock levels.
- Record distribution for a confirmed participant.
- Correct their own distribution record with a reason.
- View their own scan history and an event attendance summary.
- Lookup and correction RPCs are rate-limited and audited.

### 7.2 Denied

- View payment amounts, UTRs, screenshots or payment evidence.
- Verify or reject payments.
- View guardian, medical, email, phone or other PII beyond the approved operational fields.
- Change capacity, phases, settings or prices.
- Issue, replace or revoke passes.
- Reverse another volunteer’s check-in.
- Read audit logs or export data.
- View or decide cancellation requests.
- Cancel registrations or release seats.

### 7.3 Volunteer data minimisation

Scanner RPCs return only the fields required for the check-in decision. They do not return the full registration row. A failed scan returns a generic “invalid or revoked pass” message, not the participant’s details.

---

## 8. Administrator permission rules

### 8.1 Granting

- Only a Super Administrator may grant or revoke permissions.
- A grant records grantor, grantee, key and timestamp.
- A grant takes effect immediately and is audited.
- Administrators cannot grant permissions to themselves or others.
- Administrators cannot change roles.
- The system must always retain at least one active Super Administrator. Demotion and deactivation operations are blocked under a lock when they would leave none.
- The recovery/bootstrap procedure is unresolved and must be defined and tested before launch (BD-22).
- Administrator invitation delegation is unresolved. The least-privilege default is Super Administrator only; if delegation is approved, it is limited to `VOLUNTEER` invitations (BD-21).

### 8.2 Sensitive permission combinations

The following combinations are powerful and should be granted deliberately:

| Combination | Risk | Mitigation |
|---|---|---|
| `payments.verify` + `payments.reject` | Financial control | Audit every action; periodic review |
| `users.invite` + `permissions.grant` | Privilege escalation | `permissions.grant` is Super Admin only; delegation unresolved |
| `registrations.update` + `cancellations.decide` | Registration manipulation | Audit with reason; seat release is Super Admin only until policy is approved |
| `audit.read` + `audit.export` | Data exfiltration | Export is Super Admin only |
| `members.pii.read` + `analytics.export` | Privacy exposure | Aggregate-only analytics; export audited |

### 8.3 Separation that is required

- A participant can never hold an administrative permission.
- A volunteer can never verify payments, decide cancellations or read audit logs.
- An administrator cannot grant permissions or change roles.
- The service role is never available to any interactive user.
- Only a Super Administrator may release a confirmed seat until the cancellation policy is approved.

### 8.4 Separation that is not required

- Payment verification and rejection may be performed by the same authorized administrator, subject to audit.
- Phase activation does not require dual approval.
- Check-in reversal may be performed by an authorized administrator without a second approver.

---

## 9. RLS policy mapping

Each table’s policy intent is defined in `DATABASE_DESIGN.md` section 7. This section maps the authorization rules to policy behaviour.

| Table | SELECT | INSERT | UPDATE | DELETE |
|---|---|---|---|---|
| `profiles` | Own row; admins with `users.read`; volunteers get a restricted view | Trigger on auth signup | Own non-role fields; Super Admin all | None |
| `admin_permissions` | Own grants; Super Admin all | Super Admin only | Super Admin only (revoke) | None |
| `event_settings` | Public-safe view; admins with `settings.read` | System seed only | Super Admin; Admin with `settings.update` | None |
| `phases` | Public active phase; admins with `phases.read` | Super Admin | Super Admin; Admin with `phases.activate`/`close` | None |
| `registrations` | Owner; admins with `registrations.read`; volunteers scoped | Participant own draft; system | Owner draft fields; admins with `registrations.update` | None |
| `registration_members` | Owner; admins; volunteers scoped | Owner draft | Owner draft; admins with `registrations.update` | Owner draft only |
| `payments` | Owner status view; admins with `payments.read` | RPC only | RPC only | None |
| `cancellation_requests` | Owner; admins with `cancellations.read` | RPC only | RPC only | None |
| `price_rules` | Public-safe active rule via RPC; admins with `settings.read` | RPC only | RPC only | None |
| `seat_reservations` | Admins with `registrations.read`; owner sees own reservation metadata only | RPC only | RPC only | None |
| `capacity_counters` | Admins with `settings.read` | System seed | RPC only | None |
| `phase_threshold_events` | Admins with `phases.read` | System | None | None |
| `bootcamp_registrations` | Owner; admins with `bootcamp.read` | RPC only | RPC only | None |
| `qr_passes` | Owner metadata; admins with `passes.read` | RPC only | RPC only | None |
| `check_ins` | Owner; admins with `checkin.read`; volunteer own scans | RPC only | RPC only (reversal inserts) | None |
| `inventory_items` | Admins/volunteers with `inventory.read` | Admins with `inventory.manage` | Admins with `inventory.manage` | None |
| `inventory_transactions` | Admins with `inventory.read`; volunteers aggregate only | RPC only | None | None |
| `distribution_records` | Owner; admins; volunteer own | RPC only | RPC only | None |
| `procurement_requests` | Admins with `procurement.request`/`approve`/`receive` | RPC only | RPC only | None |
| `audit_logs` | Admins with `audit.read`; Super Admin | System/RPC | None | None |
| `notification_outbox` | Admins with `notifications.read` | System/RPC | System worker only | None |
| `idempotency_keys` | Super Admin only | RPC only | None | System cleanup only |
| `analytics_daily_snapshots` | Admins with `analytics.read` | System | None | System rebuild only |
| `rate_limit_events` | Super Admin only | System | None | System cleanup only |

### 9.1 Policy rules

- Every policy uses `TO authenticated` or `TO anon` explicitly; no policy applies to `PUBLIC` by accident.
- Helper functions are `security definer` with pinned `search_path`.
- Policies that call `has_permission()` must not allow the user to influence the permission key.
- Storage policies for payment evidence, when the approved method requires it: insert by the owning registration, select by `payments.read` holders, no public read, short-lived signed URLs.
- A table with RLS enabled and no policy denies all access, which is the desired default for system tables.

---

## 10. Action-level enforcement summary

| Action | Route gate | DAL check | RPC check | RLS |
|---|---|---|---|---|
| Submit registration | Participant session | `requireOwnRegistration` | Owner + draft + capacity | Owner update |
| Submit payment | Participant session | `requireOwnRegistration` | Owner + deadline + server-derived amount + conditional reference | Owner insert via RPC |
| Verify payment | Admin session | `requirePermission('payments.verify')` | Permission + state + capacity | Admin update via RPC |
| Request cancellation | Participant session | `requireOwnRegistration` | Owner + approved cancellation policy | Owner insert via RPC |
| Decide cancellation | Admin session | `requirePermission('cancellations.decide')` | Permission + open request | Admin update via RPC |
| Release seat | Super Admin session | `requirePermission('reservations.release')` | Approved policy + audited reason | Admin update via RPC |
| Open/schedule registration | Super Admin session | `requirePermission('registration.schedule.manage')` | Permission + configured schedule | Admin update |
| Activate phase | Admin session | `requirePermission('phases.activate')` | Permission + capacity set | Admin update |
| Scan QR | Volunteer session | `requirePermission('checkin.scan')` | Active pass + confirmed | Volunteer insert via RPC |
| Adjust inventory | Admin session | `requirePermission('inventory.adjust')` | Permission + non-negative stock | Admin insert |
| Read audit | Admin session | `requirePermission('audit.read')` | Permission | Admin select |

---

## 11. Error and denial behaviour

| Situation | Response | Audit |
|---|---|---|
| No session | Redirect to login for pages; `UNAUTHENTICATED` for actions | No |
| Wrong role | Generic `FORBIDDEN` | Admin attempts yes |
| Missing permission | Generic `FORBIDDEN` | Yes for sensitive resources |
| Not owner | `NOT_FOUND` or `FORBIDDEN` without confirming existence | Optional |
| Expired deadline | `RESERVATION_EXPIRED` / `PAYMENT_WINDOW_CLOSED` | Yes |
| Capacity full | `CAPACITY_FULL` with registration-closed message | Yes |
| Duplicate reference | `DUPLICATE_REFERENCE` when the approved method uses one | Yes |
| Revoked pass | Generic invalid pass | Yes |
| Inactive account | `ACCOUNT_DISABLED` | Yes |

Denials must not leak whether another participant exists, their payment status or their cancellation details.

---

## 12. Audit requirements for authorization

The following are always audited:

- Role changes.
- Permission grants and revocations.
- Admin invitations and deactivations.
- Every payment verification or rejection.
- Every cancellation request, decision and seat-release operation.
- Every registration schedule or phase activation, closure or reopening.
- Pass issuance, replacement and revocation.
- Manual check-in and check-in reversal.
- Inventory adjustments and distribution corrections.
- Settings changes affecting capacity, price or deadlines.
- Audit log access and export.
- Data exports.

Audit rows record actor, role, action, entity, before/after (redacted), reason where required, request ID and timestamp.

---

## 13. Open authorization decisions

1. Whether MFA is mandatory for Administrators and Super Administrators (BD-22).
2. Whether Administrators may invite volunteers, administrators or no one (BD-21).
3. Whether a participant may cancel their own registration, and under what cutoff (BD-10).
4. Whether cancellation approval releases a seat, and who may release it (BD-11).
5. Whether individual-member cancellation is self-service and how the leader is replaced (BD-12).
6. Whether volunteers may manually check in without a second volunteer present.
7. Whether `members.medical.read` is needed at all; if collected, who may see it.
8. Whether audit log access requires separate approval and who may export (BD-28).
9. Whether permission grants expire automatically after the event.
10. Whether volunteers are scoped to specific desks/zones or see all check-ins (BD-23).
11. Whether an Administrator with `settings.update` may change capacity after registrations are confirmed.
12. Volunteer PII fields, phone-suffix search and lookup-reason requirements (BD-23).

These are recorded in `OPEN_DECISIONS.md`.

---

## 14. Phase 2 boundary

- No role, policy, grant, RLS predicate or auth configuration was created.
- No Supabase project exists.
- This matrix is a design artefact for review before Phase 3.

**End of authorization matrix.**
