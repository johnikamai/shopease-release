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

# Docker migration verification and procedure — 1 November 2026

## Actual Docker acceptance — 1 November 2026, latest result

[Actual Docker acceptance and security decision](DOCKER_ACCEPTANCE_REPORT.md) supersedes the earlier missing-engine/not-run sections below. **All eight Java 21 images and isolated MySQL built, all nine became healthy, and six owners registered UP.** Final results: **463 automated cases, 17 Gateway suites, 23 catalog groups, 13 smart groups**, both 32-request networking modes, durable checkout/return recovery and live SIGTERM drain passed. Initial notification/readiness harness failures are documented, corrected and retained rather than hidden. An authenticated TCP MySQL health check and eight Java health checks fix actual container configuration gaps.

Both the initial backup restore and a new independent test-clone restore matched **89 tables/definitions/FKs**; MySQL and all eight services restarted successfully, followed by customer/admin/owner/role smoke checks. Original data/services/working files remain untouched. Task containers/frontend were deliberately stopped afterward; all images, volumes, logs and backups retained. No source image audit or framework migration was repeated.

**Security gate FAILED:** Maven OSV **0**, but the actual MySQL image has **273 reported findings (2 critical / 112 high)** and MySQL 8.0.46 is community-EOL. Each Java image has **43 low/medium findings with no listed fix**. No suppression or risk waiver was used. The candidate is **not staging-ready as packaged**; supported DB/image qualification, integration approval and provider staging remain required. Demo online payments and external delivery stayed disabled. No patches, commits, pushes, merges, deployment or paid infrastructure were performed.

See the [20-file matrix plus five new overlaps](INTEGRATION_CONFLICT_RESOLUTIONS.md) and current review-only package manifest `.local/docker-acceptance/integration-manifest.json`. Earlier patch pairs remain immutable historical packages and exclude later acceptance edits; do not apply them as if they were this final candidate.

## Current installation and release-mode policy

[Installation evidence and exact approval steps](INTEGRATION_DOCKER_LAUNCH_PLAN.md) confirm WSL2 suitability, but Docker remains absent at both per-user and all-users locations. No installation or system change was authorized/executed. **Keep demo online payments disabled throughout this handoff, including isolated rehearsals.** The former local mock-payment allowance is superseded. The three historical CARD-dependent Gateway fixtures require equivalent CASH assertions and disabled-CARD/UPI negative tests before full release-mode acceptance. Development-OTP fixtures also require approved provider-mailbox flows for staging. Do not simply run the historical sequence and count it as a production-mode pass.

## Executed result

**No Docker image build or container startup was executed.** Windows has no Docker/Podman CLI, standard Docker Desktop install or container service. The existing Ubuntu WSL distribution also has neither CLI; no local engine was available. Only native JDK 25 is installed. No engine, runtime, cloud resource or paid service was installed or provisioned.

| Required Java 21 image | Source/configuration review | Actual image build/start |
|---|---|---|
| Eureka | Passed | BLOCKED: no Docker engine |
| API Gateway | Passed, container CORS prefix corrected | BLOCKED |
| Auth | Passed | BLOCKED |
| Product | Passed | BLOCKED |
| Order | Passed, return/recovery fix tested natively | BLOCKED |
| Payment | Passed | BLOCKED |
| Notification | Passed, external delivery disabled | BLOCKED |
| Recommendation | Passed | BLOCKED |

All eleven Dockerfiles (root builder, eight module files, legacy backend and MySQL) and Compose/configuration files were inspected. Eight service files select Maven/Temurin 21 builders and Temurin 21 JRE, install the shared module, package the selected owner, run as UID 10001 and use an exec-based entrypoint. The unused legacy backend Dockerfile still selected Java 17 despite Java 21 application output; it now selects Java 21 too. It remains excluded from the eight-service deployment and was not removed.

[Boot 4.1.2 requirements](https://docs.spring.io/spring-boot/system-requirements.html) support Java 21 and Maven 3.9. All first-party application classes were verified as class version 65. Native JDK 25 tests do **not** establish Java 21 runtime/image correctness.

The corrected container profile passes native health/discovery and exact-origin CORS probes. The old profile admitted unapproved origins; the fixed one accepts only the configured origin. Static checks now cover the container namespace, all module Dockerfiles, the Java 21 legacy builder and test-only ports. Compose stop grace is 45 s for Java / 60 s for MySQL, and the container profile explicitly grants 30 s per Spring shutdown phase. These settings address a 10 s default stop-budget mismatch; actual graceful drain/restart remains unverified without Docker.

## Isolated future rehearsal

Run these steps only after a working local Linux Docker engine is available and the operator has reviewed the backup, free ports and fresh project/volume. No production or original local database may be selected. Keep the native rehearsal stopped first.

1. Prepare an **ignored** `.local/docker-migration.env` with new random `MYSQL_ROOT_PASSWORD`, six `{AUTH,PRODUCT,ORDER,PAYMENT,NOTIFICATION,RECOMMENDATION}_DB_PASSWORD` values, `JWT_SECRET` and `SERVICE_INTERNAL_KEY`. Owned passwords must satisfy the existing init script's generated-base64 character/length check. Use `GATEWAY_BIND_PORT=9080`, `CORS_ALLOWED_ORIGINS=http://localhost:5174`, and blank external provider keys. Notification delivery stays false. Set `DEMO_PAYMENTS=false`; never enable demo online payments to satisfy historical CARD fixtures. First align the release-mode acceptance cases described above. Do not reuse production credentials or print the file.
2. Use a new project name and verify it has no existing containers or volumes. `compose.migration-test.yaml` adds loopback-only MySQL 33306, Eureka 9761 and owners 9081–9086 for the guarded acceptance clients. The base Compose continues to publish only Gateway; its default 8080 is preserved, with 9080 selected explicitly for this rehearsal. Never use the test overlay in Render or on public interfaces.

```powershell
$ProjectName = 'shopease-migration-' + [guid]::NewGuid().ToString('N').Substring(0,8)
$dcArgs = @('compose','--project-name',$ProjectName,'--env-file','.local/docker-migration.env',
  '-f','docker-compose.yml','-f','compose.migration-test.yaml')
docker version
docker @dcArgs config --quiet
docker @dcArgs ps --all
docker volume ls --filter "label=com.docker.compose.project=$ProjectName"
# Both inventories must be empty; all rehearsal host ports must be free.
docker @dcArgs build
docker @dcArgs up -d mysql
```

3. Wait for the **new** MySQL container health check. Verify the SHA-256 of the selected `.sql` against its adjacent manifest under `.local/network-docker/source-backup/`. Restore only into that new project's MySQL container, before starting Java owners. The backup contains all seven schemas; the six fresh runtime users retain their own-schema grants. Do not initialize or restore over an existing volume.

```powershell
# $Backup is the reviewed exact backup path whose manifest hash was verified.
Get-Content -Raw -LiteralPath $Backup | docker @dcArgs exec -T mysql sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" exec mysql -uroot'
# Confirm all 89 table counts/fingerprints, columns and foreign keys before owners start.
docker @dcArgs up -d discovery-server
# Wait for Eureka, then start all Java owners and Gateway.
docker @dcArgs up -d
```

4. Start the temporary frontend on 5174 with `VITE_API_BASE_URL=http://localhost:9080/api`, using the same worktree. Create a private `.local/docker-migration/state/application.properties` with the **fresh clone's** root test password, internal key and JWT secret. Stateful suites create their own accounts; never reactivate original customer/admin accounts.

```powershell
$env:SHOPEASE_ISOLATED_TESTS='1'
$env:API_URL='http://localhost:9080'
$env:DB_HOST='127.0.0.1'; $env:DB_PORT='33306'; $env:DB_USERNAME='root'
$env:TEST_STATE_DIRECTORY=Join-Path (Get-Location) '.local/docker-migration/state'
# Load DB_PASSWORD privately from the new clone settings, without printing it.
# Run only after CASH/disabled-online-payment fixture alignment; do not skip coverage.
node run_integration_tests.js
node tools/image-audit/verify-gateway.mjs --release
node tools/tests/smart_readiness_gateway.cjs
python tools/security/verify_gateway_pipeline.py
python tools/security/verify_gateway_pipeline.py --close-last
python tools/migrations/verify_service_references.py
python tools/migrations/audit_migration_state.py --output .local/docker-migration/migration-audit.json
```

5. Check all eight component health endpoints, six UP Eureka registrations, owning-service headers and lack of legacy fallback. Inspect container logs and database TLS connections/grants. Run the saved schema/fingerprint comparison against the verified restore. Keep synthetic fixtures and audit history in the clone.
6. Exercise an in-flight request with controlled SIGTERM, verify response drain within the configured budget, restart Order and Gateway and repeat idempotent checkout, stock, cancellation, returns, payments and auth/role checks. Stop owners before a controlled MySQL restart, then confirm every row/reference and pending intent/outbox. No graceful-shutdown claim can be made from configuration alone.
7. Scan the actual built JDK/OS/MySQL/application images, record digests and assess image maintenance/support. Mutable base tags are not certified security artifacts. Verify provider networking, hostname-validated MySQL TLS, exact production CORS, resource limits and backup/rollback in approved staging.

Use `docker @dcArgs stop` to honor service-specific stop budgets and retain containers/volumes for review. **Do not run volume removal, `down -v`, prune, production restore or deployment commands.** These instructions were prepared and statically validated; their Docker execution is still blocked.

## Remaining approvals/infrastructure

Provide a working Docker engine before claiming Java 21 container success. Supplier/policy approval, verified staging email delivery, production smoke checks and explicit integration/deployment approval remain separate. Real online payments stay disabled. Keep Order single-instance until distributed coordination is verified.
