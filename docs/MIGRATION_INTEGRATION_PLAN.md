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

# Migration integration plan — 1 November 2026

## Actual Docker acceptance — 1 November 2026, latest result

[Actual Docker acceptance and security decision](DOCKER_ACCEPTANCE_REPORT.md) supersedes the earlier missing-engine/not-run sections below. **All eight Java 21 images and isolated MySQL built, all nine became healthy, and six owners registered UP.** Final results: **463 automated cases, 17 Gateway suites, 23 catalog groups, 13 smart groups**, both 32-request networking modes, durable checkout/return recovery and live SIGTERM drain passed. Initial notification/readiness harness failures are documented, corrected and retained rather than hidden. An authenticated TCP MySQL health check and eight Java health checks fix actual container configuration gaps.

Both the initial backup restore and a new independent test-clone restore matched **89 tables/definitions/FKs**; MySQL and all eight services restarted successfully, followed by customer/admin/owner/role smoke checks. Original data/services/working files remain untouched. Task containers/frontend were deliberately stopped afterward; all images, volumes, logs and backups retained. No source image audit or framework migration was repeated.

**Security gate FAILED:** Maven OSV **0**, but the actual MySQL image has **273 reported findings (2 critical / 112 high)** and MySQL 8.0.46 is community-EOL. Each Java image has **43 low/medium findings with no listed fix**. No suppression or risk waiver was used. The candidate is **not staging-ready as packaged**; supported DB/image qualification, integration approval and provider staging remain required. Demo online payments and external delivery stayed disabled. No patches, commits, pushes, merges, deployment or paid infrastructure were performed.

See the [20-file matrix plus five new overlaps](INTEGRATION_CONFLICT_RESOLUTIONS.md) and current review-only package manifest `.local/docker-acceptance/integration-manifest.json`. Earlier patch pairs remain immutable historical packages and exclude later acceptance edits; do not apply them as if they were this final candidate.

## Current preparation review

See [the exact integration, Docker installation and launch handoff](INTEGRATION_DOCKER_LAUNCH_PLAN.md). Both original packages were rechecked, with no context conflicts. The original remains dirty: **85 modified / 1,909 deleted / 2,010 untracked paths**. **20 overlapping paths require semantic review**, although the patches use their actual working contents. Both Gateway source files, nine ordered routes and the Render profile are preserved byte-for-byte. A verified 3,994-file private source backup and absence/diff records now exist; no restore or integration was performed.

The old packages below remain immutable. Use the refreshed review pair and exact SHA-256/file list in `.local/integration-preparation/integration-manifest.json` for this candidate including the final preparation documents; select one matching baseline only. The original package checks remain useful historical evidence. Docker is suitable in principle but absent. Release-mode CASH/online-payment rejection and staging OTP test fixtures need alignment before claiming full Docker/provider acceptance. No demo payment enablement is authorized.

## Current state and blockers

The original checkout `%USERPROFILE%/Downloads/ecommerce-store` remains on `feature/microservices-migration` at **525a051e4b7fc6e0a4dcf607fa06dc19f09647d4**, with its existing uncommitted work intact. The managed migration worktree is detached at that same commit but contains the copied accepted working baseline plus uncommitted migration/follow-up edits. **There is no new migration commit to cherry-pick.** No commit/push/merge/deployment is authorized or performed.

Docker Java 21 execution and staging remain blocked, so this is a concrete review handoff, not approval to integrate or launch. Original source hashes, its 1,909 baseline-missing paths and NUL-separated Git status are checked against the saved 3,994-file manifest. Database fingerprints are checked separately; no data is transferred by these source patches.

## Exact transfer packages

Ignored `.local/network-docker/integration-manifest.json` records exact SHA-256, byte size, file counts and applicability results for:

- **`supported-spring-cumulative.patch`**: all supported-stack and final networking/Docker/UI/return fixes relative to the original accepted **working baseline**, including its already uncommitted Boot 3 changes. This patch excludes the pre-existing changes themselves and binary images. It applies only when the original baseline hashes still match.
- **`networking-followup.patch`**: only this follow-up relative to the saved **4,000-file prior migration candidate**, for use if that exact earlier candidate has already been copied elsewhere. It is not a patch against clean commit 525a051.

**Choose one package for its matching baseline. Do not apply both.** The earlier `.local/supported-spring-migration/migration-only.patch` is superseded by these packages. The current cumulative patch is checked against the original checkout without applying it; the follow-up is checked against a separately materialized, hash-verified fixture of the touched prior-candidate files. Both undergo whitespace/applicability validation. Checksums are kept outside the patches to avoid circular self-hashes.

The cumulative patch deliberately overlaps files already modified in the original working tree: it is based on their actual saved contents, not an assumption that they are clean. A normal merge/cherry-pick against HEAD would not account for those uncommitted edits. No Git conflict markers or patch-context conflicts were found in the verified baseline; any later source change invalidates that conclusion and must be reviewed.

## Safe procedure after approval and remaining verification

1. After installation approval, finish isolated Java 21 Docker gates and review the migration, network/return fix, frontend behavior and existing baseline changes. Verify protected backups independently. Provider staging follows approved source integration/commit/push; it remains mandatory before public launch. Follow the exact phased approval sequence in the linked handoff.
2. Recheck original branch/HEAD, source-file hashes and missing-path list, plus the selected patch SHA-256. If any original file has changed, stop and compare the new edit; do not reset, force-apply, auto-resolve or overwrite it.
3. Prefer a new managed integration worktree. Reproduce the accepted working baseline there from its saved file manifest/copies, preserving the 1,909 intentional absences and quarantining extra HEAD-only copies instead of deleting assets. A clean checkout of 525a051 alone is **not** this baseline. Do not use an automatic stash/reset on the original tree.
4. Run `git apply --check --whitespace=error-all <selected-patch>` against the matching baseline. Review all changed files and ensure private credentials, SQL dumps, journals, node_modules, compiled targets and archived binary copies are not staged. Only after explicit approval apply the patch to that integration worktree.
5. Re-run all module tests, frontend tests/lint/i18n/build, unsuppressed dependency scan, native/Docker guarded Gateway suites, checkout/return races, discovery/CORS, restore/reference/financial checks and actual staging smoke tests. The recorded successful local tests do not authorize skipping the unavailable Docker checks.
6. With approval, commit reviewed logical changes, identifying the preserved baseline work separately from the supported-stack migration and final follow-up where practical. Record the actual new hashes then. Only after review/verification and explicit approval transfer/merge into `feature/microservices-migration`; do not modify `main`, force-push or discard original uncommitted work.
7. Keep the original checkout, legacy backend, protected dumps, both clone datadirs and asset archives until verified release and separately approved cleanup. Rollback is source/artifact selection plus a validated operational plan; never blindly restore an old SQL dump over later transactions.

## Follow-up contents

The supported stack remains Boot 4.1.2 / Cloud 2025.1.4. This follow-up adds the RFC-correct safe-read networking oracle and negative safeguards; fixes return approval/refund versus recovery through transaction completion; corrects container CORS and legacy Java 21 build settings; aligns stop grace; adds strictly loopback Docker acceptance mappings; fixes stale frontend dependencies/theme/price-history/coupon state; and documents all remaining lint/infrastructure gates. No business price, inventory formula, schema, real payment processor or customer image was replaced.

All approval-dependent actions above remain **unexecuted**. The review package and detailed evidence make the next decision concrete without modifying the original branch.
