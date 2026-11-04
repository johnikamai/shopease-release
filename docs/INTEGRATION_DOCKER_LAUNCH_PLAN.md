## Latest container security qualification — 1 November 2026

> **Current local status — 1 November 2026:** the owner-approved working-file integration and three reviewed corrections are complete on `feature/microservices-migration`, with application commit `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc`. Two separately approved legacy-launcher path corrections are also included. The 26 overlap resolutions are preserved. Fresh canonical staged-tree verification passed all ten Java module builds, 466 automated tests, seven configuration guards, production frontend build and secret scanning (0 findings); lint remains 0 errors/38 warnings. OSV reports 0 findings across 257 dependency versions. The original 89-table database was checked read-only; all 1,938 archived files are excluded from new Git additions and hash-verified. Older tracked legacy copies/history still require separate review before any push. The 17/23/13 Gateway/catalog/smart runtime results and nine-image vulnerability results below are prior integration evidence, not newly repeated runtime/image scans. Historical claims below that the original branch is unintegrated, unchanged or awaiting local integration/commit approval are superseded by this paragraph. No push, merge, cloud deployment, live payment or external delivery has occurred; provider staging and public launch still require separate approval. See [the completed Git review](FINAL_GIT_COMMIT_REVIEW.md).


The [Docker security and MySQL qualification report](CONTAINER_SECURITY_MYSQL_QUALIFICATION.md) supersedes all earlier image-security, unsupported-MySQL and missing-Docker gates below. The isolated candidate uses pinned Temurin 21.0.13 UBI10 images and supported MySQL 8.4.13. All nine final runtime scans report **0 findings**, versus 617 earlier occurrences, using the same refreshed current Trivy database. Maven OSV separately reports 0. No suppressions or risk waivers were used. This is bounded scanner evidence, not proof that every possible vulnerability is eliminated.

Fresh results: **367 Java tests under Java 21 containers + 62 frontend + 17 maintenance/isolation + 17 scanner/network + 3 initializer regressions = 466 automated tests passed**, plus 7 production configuration guards. **17 Gateway suites, 23 catalog groups and 13 smart groups** passed, as did both networking modes, checkout/return recovery, live SIGTERM drain, the initial 89-table restore, an independent backup restore and full stack restart. Lint remains at 0 errors and 38 warnings; the frontend production build passed. All 1,317 original product records, 89 tables and 1,938 archived assets remain preserved. No original database writes were issued.

**Decision: local qualification passes; this isolated candidate is suitable for an explicitly approved private staging trial. The original branch is not integrated, provider staging is unverified and public production launch is not approved.** The official upgrade checker returned 0 errors, 24 changed-default warnings and 2 removed-privilege notices; all are assessed in the new report. The original 25 semantic overlaps remain; the new README update adds one documentation overlap, for 26 total, with no patch applied. Use one new security-reviewed package matching its documented baseline. Earlier packages remain immutable historical evidence.

- [x] Supported MySQL 8.4.13 restore, authentication, SQL, JDBC, ownership and backup recovery qualified locally.
- [x] Eight Java 21 runtime images rebuilt; all nine final runtime images scanned without suppressions.
- [x] Isolated Gateway, stateful, networking, lifecycle and frontend checks passed.
- [x] Original working contents and Gateway edits preserved; integration alternatives prepared without application.
- [ ] Owner approves the exact integration package and 26-path review, followed by the required commit/push approval. Recheck baseline hashes and patch context first.
- [ ] Owner approves provider accounts, costs and private staging deployment. Verify actual MySQL/TLS/networking/backups, secrets and resource sizing.
- [ ] Complete staging browser/mobile/customer/admin/staff flows, approved real email/OTP delivery, abuse/load checks, monitoring and rollback.
- [ ] Approve commerce/privacy/returns/notification policies and a separate public launch. Online payments stay disabled pending a separately approved implementation and tests.

No commit, push, merge, deployment, paid resource or external message occurred. Everything under the next historical heading records earlier stages; its old unchecked infrastructure/security boxes are not the current decision.

# Integration, Docker setup and launch handoff — 1 November 2026

## Actual Docker acceptance — 1 November 2026, latest result

[Actual Docker acceptance and security decision](DOCKER_ACCEPTANCE_REPORT.md) supersedes the earlier missing-engine/not-run sections below. **All eight Java 21 images and isolated MySQL built, all nine became healthy, and six owners registered UP.** Final results: **463 automated cases, 17 Gateway suites, 23 catalog groups, 13 smart groups**, both 32-request networking modes, durable checkout/return recovery and live SIGTERM drain passed. Initial notification/readiness harness failures are documented, corrected and retained rather than hidden. An authenticated TCP MySQL health check and eight Java health checks fix actual container configuration gaps.

Both the initial backup restore and a new independent test-clone restore matched **89 tables/definitions/FKs**; MySQL and all eight services restarted successfully, followed by customer/admin/owner/role smoke checks. Original data/services/working files remain untouched. Task containers/frontend were deliberately stopped afterward; all images, volumes, logs and backups retained. No source image audit or framework migration was repeated.

**Security gate FAILED:** Maven OSV **0**, but the actual MySQL image has **273 reported findings (2 critical / 112 high)** and MySQL 8.0.46 is community-EOL. Each Java image has **43 low/medium findings with no listed fix**. No suppression or risk waiver was used. The candidate is **not staging-ready as packaged**; supported DB/image qualification, integration approval and provider staging remain required. Demo online payments and external delivery stayed disabled. No patches, commits, pushes, merges, deployment or paid infrastructure were performed.

See the [20-file matrix plus five new overlaps](INTEGRATION_CONFLICT_RESOLUTIONS.md) and current review-only package manifest `.local/docker-acceptance/integration-manifest.json`. Earlier patch pairs remain immutable historical packages and exclude later acceptance edits; do not apply them as if they were this final candidate.

## Decision

The candidate is ready for a controlled integration review, **not for public release**. The two existing patches have no context conflicts against their exact working baselines. The original checkout is dirty and must not be treated as a clean commit. Docker is absent; no container, provider staging or production verification is claimed. This task changed documentation only, not application code, databases, installed software or system settings.

## Integration evidence and backup

Original checkout: `%USERPROFILE%/Downloads/ecommerce-store`, branch `feature/microservices-migration`, HEAD `525a051e4b7fc6e0a4dcf607fa06dc19f09647d4`. It has **85 modified, 1,909 deleted and 2,010 untracked paths**, all pre-existing. Its 3,994 current file hashes, 1,909 intentional absences and raw Git status match the saved baseline. The migration worktree remains detached at that HEAD; there is no migration commit to cherry-pick.

Both old review packages under `.local/network-docker/` were checked, not applied:

| Package | Matching baseline | Changed paths | SHA-256 |
|---|---|---:|---|
| supported-spring-cumulative.patch | Original accepted working contents | 151 | 8313c636e6b48d1f54e470c56e066a14e02a9bf1450726fb43c71ada073c9596 |
| networking-followup.patch | Saved 4,000-file earlier migration candidate | 32 | e9a5d799992e097792c1301365ed5a1bd15541cebca1b32933ce783de71d9325 |

They remain immutable. Refreshed packages in `.local/integration-preparation/integration-manifest.json` include this handoff's documentation. **Choose one package for its matching baseline, never both.** Forward applicability and added-line whitespace are checked; reverse applicability is checked without rewriting pre-existing whitespace. One original baseline extra EOF blank line prevents demanding new-line whitespace cleanliness of the reverse patch; it is not a context conflict.

The cumulative patch overlaps **20** existing uncommitted paths: the Gateway, backend, discovery and seven shared/business POMs; the existing final checklist/security report; ThemeSwitcher, Account, Cart, Orders and AdminDashboard; CheckoutCoordinator and its concurrency test; and deployment validation. Full paths and dispositions are in `.local/integration-preparation/overlap-review.csv`. Review the version/Jackson/JPA compatibility changes, checkout/return locking and frontend state fixes semantically even though context checks pass. A patch check cannot establish runtime compatibility.

**Gateway preservation:** both original Gateway source/configuration files are byte-identical, all nine ordered routes and owning-service headers remain intact, and the Render application profile is byte-identical. No route falls back to port 8087. Gateway POM alignment and the separate container CORS namespace correction are intentional review items. All 13 saved SQL, migration-tool and cart-calculation utility paths match the original baseline. CheckoutCoordinator differences are Jackson import/exception alignment; its existing concurrency locking is preserved. ReturnService intentionally adds the regression-tested lock through transaction commit.

A verified source backup exists at `.local/integration-preparation/backups/original-working-baseline.zip`: **3,994 entries / 102,742,837 bytes**, SHA-256 `6e5765cfe9932187ffe61ddf7e4870c8373a2b438113aac32e47462e90f01147`. Every archived file matches its baseline hash. The adjacent manifest records 1,909 intentional absences; staged/unstaged diffs are also saved. Keep this private, along with existing ignored secrets and database backups; the archive is not a complete machine/Git-history/database backup. Do not restore it over the original tree. First extract to a new approved integration worktree, verify hashes/absences and compare all extra files. Source rollback selects the previous verified tree/artifacts; database rollback must preserve transactions written since cutover.

## Laptop and Docker installation decision

| Read-only observation | Result |
|---|---|
| Windows | Windows 11 Home Single Language, 64-bit, reported 26H2 / build 26300.9711 |
| CPU / memory | x64, 8 cores / 16 logical processors; 15.42 GiB RAM |
| Disk | C: 169.67 GiB free of 475.35 GiB |
| Virtualization | Firmware virtualization enabled; hypervisor detected; VirtualMachinePlatform enabled |
| WSL | 2.6.3.0, Linux kernel 6.6.87.2-1; Ubuntu registered as WSL2, stopped |
| Server service | LanmanServer running, automatic |
| Docker | No CLI/engine/service or Desktop installation at either standard per-user/all-users location |

**Suitable in principle for the WSL2 Linux backend; successful installation and workload capacity are not verified.** Hypervisor-active CIM reports SLAT/monitor flags false and systeminfo masks its prerequisite details; that is not evidence that firmware virtualization must be disabled or reconfigured. The WSL1 warning concerns the disabled legacy WSL optional component; the registered modern WSL2 environment does not require enabling WSL1. Exact Windows servicing-channel support should be confirmed with the chosen installer if it rejects this build.

After explicit installation approval:

1. Download the **Windows x86_64** installer from [Docker's official installation page](https://docs.docker.com/desktop/setup/install/windows-install/). Verify its SHA-256 against the linked release notes and its valid Docker publisher signature with `Get-AuthenticodeSignature`.
2. Choose **per-user**, **WSL2**, **Linux containers**. Alternatively, from the downloaded installer's directory:

```powershell
# Approval required; not executed.
Start-Process '.\Docker Desktop Installer.exe' -Wait -ArgumentList 'install','--user','--backend=wsl-2'
```

3. Read and accept the [Docker agreement](https://docs.docker.com/subscription-billing/desktop-license/) yourself, then start Desktop. Personal use and qualifying small businesses are eligible for free use; commercial eligibility requires fewer than 250 employees AND less than $10M annual revenue. Government/larger organizations need an appropriate paid subscription.
4. Validate `docker version`, `docker compose version` and `docker info --format '{{.OSType}}'` (must be `linux`). These are pending, not recorded successes.

Current [permission requirements](https://docs.docker.com/desktop/setup/install/windows-permission-requirements/) permit per-user installation without administrator rights. All-users installation, missing Windows features or settings marked Requires password require separate administrator approval. No WSL reinstall, BIOS change, group membership change, public Docker socket or unencrypted port 2375 is proposed. Windows Home is sufficient for the Linux images used here. No installer was downloaded or launched.

## Docker acceptance gate

Use the [isolated Docker procedure](DOCKER_MIGRATION_VERIFICATION.md) with a new project/volume, new local secrets, free loopback ports and the verified seven-schema backup. Never attach an existing database volume. Build and inspect Java 21 Eureka, Gateway and all six owners, verify image/JDK versions and digests, scan the actual application/base/MySQL images, then restore and compare all **89 tables**, references and pre-test fingerprints before starting owners. Original services/databases stay untouched.

There are currently **0 Docker builds and 0 Docker runtime tests**. Reserve headroom for existing Windows applications before building serially and running all eight JVMs plus MySQL. Compose has no general memory limits: agree and apply caps in a separate local rehearsal override before full startup, then measure heap/container budgets and graceful drain. Do not assume production 2 GiB per service fits this 16 GB laptop alongside MySQL and Windows; container capacity remains a test gate.

A newly identified **test-policy gap** must be resolved before running the full suite in release mode: `order_gateway.cjs`, `cart_totals_gateway.cjs` and `group_gateway.cjs` assume successful mock CARD payments. Their historical native pass does not certify `DEMO_PAYMENTS=false`. Prepare equivalent CASH checkout/totals/cancellation/refund coverage and explicit CARD/UPI rejection checks with demo mode **false**, preserving all original business assertions. Some registration fixtures consume `devOtp`; staging must instead use approved test mailboxes and real OTP delivery, without exposing development OTPs. Do not skip these cases, enable demo payments or weaken production authentication to make tests pass. These changes/runtime results remain pending.

Acceptance must include all six UP registrations, nine ordered Gateway routes/owner headers, negative legacy fallback, login/customer/admin/staff authorization, browser cart and totals, concurrent/idempotent CASH checkout, inventory/stock reservations, orders/tracking/cancellation/returns, payment restrictions, notification outbox/delivery policy, recommendations and hidden-product direct-purchase rejection. Repeat keep-alive/final-close safe-read networking checks, exact-origin CORS, MySQL connection health, SIGTERM drain and restart/recovery with in-flight work. Keep external delivery disabled locally. In provider staging separately test hostname-verified TLS, ingress, HTTPS and approved email delivery. Preserve test fixtures/logs; stop containers with service grace periods, retaining volumes. No prune, volume deletion or restore over original data.

## Fresh quality results and limits

| Current preparation check | Actual result |
|---|---|
| All ten Maven modules | Tests and production JAR packaging succeeded; 367 Java cases, zero failures/errors/skips; no Maven warning lines in final package logs |
| Java artifacts | All first-party application classes target Java 21 (65); native JDK 25 build, not a Java 21 runtime pass |
| Deployment validation | Current official Render schema and existing topology/configuration guards passed |
| Frontend | 62 tests passed, translations passed, production build passed |
| Maintenance/isolation | 17 cases passed; no repeat full image audit |
| Scanner/network unit safeguards | 17 passed |
| Total automated cases | **463 passed** |
| Lint | **0 errors / 38 warnings**: 29 effect-state suggestions, 9 mixed-export/Fast Refresh |
| Dependency scan | Complete OSV re-query, 257 versions / ten unchanged resolved trees, 0 findings, no suppressions |
| Stateful Gateway suites in this task | **Not rerun**; prior native 16 suites / 23 catalog / 13 smart groups remain historical evidence |
| Docker / staging / production | **Not executed** |

Nine native package logs contain a non-fatal pre-launch `Access is denied` notice during Maven automatic base-directory discovery. A controlled version probe reproduces it with automatic discovery and removes it with process-local `MAVEN_BASEDIR` set to the module; both probes exit zero. All ten package commands end in BUILD SUCCESS with no Maven warning lines. Use an explicit module base directory in future restricted-environment runs; no machine setting or application change is needed.

All remaining lint dispositions were reviewed in [FINAL_LINT_REVIEW.md](FINAL_LINT_REVIEW.md); no new concrete defect justified broad lifecycle/export refactoring in this preparation task. No warnings were suppressed. The [official Spring advisory index](https://spring.io/security/) was reopened; its listed advisory families remain covered by the existing version/module assessment. This is not a new framework migration or a certification of build plugins, JDK, OS or container images. Evidence is private under `.local/integration-preparation/`; no database was started or mutated by this task. Product/archive preservation relies on unchanged baseline hashes and the prior recorded database/archive checks, not a new live database audit.

## Exact integration and release sequence

1. **Approve Docker installation/terms only**, then execute the isolated acceptance gate above on this candidate. Retain the backup and original checkout.
2. Review the refreshed patch manifest, the 20 overlaps and all already-uncommitted baseline changes. After Docker success, **approve integration explicitly**. Create a separate integration worktree and reconstruct the actual accepted working baseline, not just clean HEAD; validate hashes and intentional absences. Check the selected package hash and run `git apply --check --whitespace=error-all <selected-patch>`. Stop on drift; never force-apply or reset.
3. Only after approval apply that one patch in the integration worktree. Recheck Gateway preservation, tests/build/scan and container acceptance against its exact resulting contents. Review all staged paths; exclude `.local`, secrets, database dumps, compiled outputs and archived binary copies. Reconcile the original branch's uncommitted baseline explicitly; do not overwrite its working tree.
4. Obtain approval for reviewed commits and branch transfer, then separately for push. Before push inspect actual connected Render/Vercel/other auto-build settings: a push can trigger remote builds. Do not touch `main` or force-push. Record resulting commit IDs; no new migration commit IDs exist yet.
5. With approved provider accounts/budget, create **staging** from the approved pushed commit, external managed MySQL and a Vercel preview. Record artifact/image digests and restore verification. Run production-mode browser/stateful/provider acceptance, load/resource checks, backup restore and rollback rehearsal. Source integration can precede staging; public production cannot.
6. Only after all gates and owner approvals perform a separately approved production cutover with a consistent final backup, controlled writes, health verification and rollback observation window.

## Deployment checklist and cost decision

- [ ] **Revision:** `render.yaml` equals `render.managed.yaml`, with eight `1c-2g` services in Singapore, one instance each, auto-deploy off and Gateway maintenance mode enabled. Its current branch setting is `feature/microservices-migration`; that committed branch does **not** yet contain this candidate. Pin/verify the approved integrated revision before using the Blueprint. Use only the managed-MySQL topology, not both alternative Blueprints.
- [ ] **Network/health:** only Gateway is public HTTPS; Eureka plus six owners use same-region/workspace private DNS and dynamic `PORT=10000`. Verify actual Eureka addresses, owner routing, no localhost/8087 dependencies, and exact HTTPS CORS. Render private services use TCP platform checks; add operator-run application readiness/discovery probes and synthetic checkout monitoring. See [private networking](https://render.com/docs/private-network) and [health checks](https://render.com/docs/health-checks).
- [ ] **MySQL:** choose an approved managed provider/region. Verify six owner schemas/users with separate CRUD grants, InnoDB/collation compatibility, connection capacity (at least 30 pooled connections plus admin/headroom), hostname-verified TLS and trusted CA, outbound allowlisting, persistence, backups/PITR and tested restores. The preserved seventh legacy schema is archive-only, not a service dependency. External MySQL is not automatically on Render's private network. Keep Hibernate validate-only; no automatic DDL/seed overwrite. See [managed database runbook](MANAGED_MYSQL_DEPLOYMENT.md).
- [ ] **Secrets:** configure backend-only `SERVICE_INTERNAL_KEY`, Auth `JWT_SECRET`, each owner's `DB_HOST/DB_PORT/DB_NAME/DB_USERNAME/DB_PASSWORD`, `DB_SSL_MODE=VERIFY_IDENTITY`, `SPRING_PROFILES_ACTIVE=render`, private `SERVICE_HOST/DISCOVERY_HOST/DISCOVERY_PORT`, and exact `CORS_ALLOWED_ORIGINS`. Preserve approved existing keys where continuity requires it. No filled secret files or SQL exports enter Git. Keep `DEMO_PAYMENTS=false`, `NOTIFICATION_DELIVERY_ENABLED=false`, optional AI/SMS off until separately approved.
- [ ] **Email:** Auth/Notification support backend `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`, `BREVO_SENDER_NAME`. Obtain owner-approved Brevo account/sender/domain verification and test recipients, verify delivery/rate limits then explicitly approve enabling delivery. No email was sent here. See [deployment runbook](RENDER_VERCEL_DEPLOYMENT.md).
- [ ] **Vercel:** root `frontend`, `npm ci`, `npm run build`, output `dist`, existing SPA rewrites. Exact public build-time variable: **`VITE_API_BASE_URL=https://<approved-gateway>/api`**. Set preview and production separately and rebuild; never place database/JWT/Brevo secrets in `VITE_*`. Verify HTTPS/custom domain/deep links and approved origin. [Environment documentation](https://vercel.com/docs/deployments/environments).
- [ ] **Backups/rollback:** encrypt and restrict off-host backups; retain manifests, all 89 tables and logical financial/outbox relationships. Verify restore time/RPO/RTO. Use maintenance mode/quiesce writes for final consistent transfer. Roll back all eight application artifacts coherently and the compatible frontend/API URL; preserve post-cutover orders/payments. Never automatically rewind SQL over new transactions. Test durable serialization and downgrade compatibility in staging.
- [ ] **Monitoring:** assign alert ownership/retention. Observe Gateway 5xx/p95, six Eureka registrations, JVM CPU/RAM/restarts, database pool/storage/backups, pending intents/outboxes and stock/payment consistency. Redact tokens, keys, OTPs and customer details. Verify restart/recovery alerts and a synthetic order with approved test identities.
- [ ] **Commerce approval:** owner confirms suppliers, product rights/stock/variants, tax/shipping/returns/privacy policies and COD fulfillment before accepting real orders. Existing catalog holds remain unchanged. No real or demo online payments; enabling a real processor is a separate project and approval.

At 1 November listed prices, eight configured Render app instances are **8 × $25 = $200/month** ([Render pricing](https://render.com/pricing), [compute plan names](https://render.com/docs/compute-plans-update)). Java sizing is not proven by free/512 MB plans. Private services have [no free instance tier](https://render.com/docs/free). Vercel Pro starts at **$20/month per developer** ([pricing](https://vercel.com/pricing)); [Hobby is personal/non-commercial](https://vercel.com/docs/plans/hobby). Thus budget **$220/month + managed MySQL + usage/tax/domain/email**, before any paid workspace. Optional Render Pro workspace adds $25/month ([workspace pricing explanation](https://render.com/blog/better-pricing-for-fast-growing-teams)). MySQL requires an actual provider quote/capability review; [Aiven lists](https://aiven.io/pricing/mysql) $5 Developer, from $19 Hobbyist and from $75 Startup, none certified suitable here. An illustrative $75 database plus $25 workspace makes **$320/month before extras**, not a purchase recommendation. Do not provision or downsize without approval and load/restore evidence.

**Shortest safe path:** approve local Docker → pass isolated Java 21/release-mode acceptance → approve reviewed integration/commit/push → approve staging accounts and budget → pass provider/browser/restore/rollback gates → approve public COD-only launch. Missing infrastructure and owner decisions are separate from application defects. ShopEase is not yet production-ready.
