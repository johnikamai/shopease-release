# Final integration approval and staging handoff — 1 November 2026

> **Current local status — 1 November 2026:** the owner-approved working-file integration and three reviewed corrections are complete on `feature/microservices-migration`, with application commit `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc`. Two separately approved legacy-launcher path corrections are also included. The 26 overlap resolutions are preserved. Fresh canonical staged-tree verification passed all ten Java module builds, 466 automated tests, seven configuration guards, production frontend build and secret scanning (0 findings); lint remains 0 errors/38 warnings. OSV reports 0 findings across 257 dependency versions. The original 89-table database was checked read-only; all 1,938 archived files are excluded from new Git additions and hash-verified. Older tracked legacy copies/history still require separate review before any push. The 17/23/13 Gateway/catalog/smart runtime results and nine-image vulnerability results below are prior integration evidence, not newly repeated runtime/image scans. Historical claims below that the original branch is unintegrated, unchanged or awaiting local integration/commit approval are superseded by this paragraph. No push, merge, cloud deployment, live payment or external delivery has occurred; provider staging and public launch still require separate approval. See [the completed Git review](FINAL_GIT_COMMIT_REVIEW.md).


## Approval decision

**Recommend the cumulative alternative for code transfer after explicit owner approval. The proposed combined version passed isolated local acceptance. No integration patch has been applied, the original worktree is unchanged, and public deployment is not approved.**

| Alternative | Exact SHA256 | Decision |
|---|---|---|
| `supported-spring-cumulative-security-reviewed.patch` — 177 files | `90a035930369e36fd2285649a2c6ec4b10f0281a1db1df06546c6d40af638c32` | Recommended: based on the original accepted dirty 3,994-file working contents. |
| `networking-followup-security-reviewed.patch` — 58 files | `45da7e0dbcc0d4a7ed769649faa0075f4291913f960c3c3c48b0c53bdb591653` | Not appropriate for the original: requires the separate earlier 4,000-file migrated baseline. Use only if that exact baseline is already present. |

Both still pass forward checks against their own documented baselines. They are alternatives: **never apply both**. Neither is a patch against clean HEAD. Source migration and destination are at commit `525a051e4b7fc6e0a4dcf607fa06dc19f09647d4`; the migration source is detached and all fixes are uncommitted. The original branch is `feature/microservices-migration`; no migration commit exists to cherry-pick. `main` was not changed.

The original contains 85 modified files, 1,909 intentional deletions and 2,010 untracked files (20 collapsed untracked status entries). Every 3,994 baseline file, the full existing path set, intentional absences and raw Git status were rechecked. Nothing was stashed, reset, staged, committed, merged, pushed or deployed.

See [the individual 26-path review](INTEGRATION_OVERLAP_REVIEW_26.md). Preserve the accepted working file, then transfer only its verified migration delta. README retains the original content and adds a dated paragraph that marks older results historical. Existing cart calculations, licensed images, customer catalog, identity/checkout locks and original Gateway routes remain preserved. Original two Gateway source files, nine ordered routes, Render profile and cart utility are byte-identical. The container CORS namespace remains the verified corrected version. Supported Spring Boot 4.1.2/Cloud 2025.1.4, Java 21 UBI10 and MySQL 8.4.13 fixes are retained.

## What was tested, rather than merely checked for patch context

A managed disposable checkout was created at `%USERPROFILE%/.codex/worktrees/integration-acceptance/ecommerce-store`. Its accepted original working baseline was recreated from the SHA256-verified source ZIP. The 1,909 HEAD-only copies were moved to ignored quarantine, not deleted. The 177 proposed files were reconstructed from individually hash-verified candidate targets; **no patch was applied**, even in this test checkout. All 4,017 public project files matched the verified candidate before testing. Reversible file replacement resolved an initial Windows mapped-file write limitation; final hashes and forward/reverse checks confirm the exact result.

Fresh project `shopease-integrate-20261101-df2fd6` used new database volumes/credentials and loopback-only test ports. Only a dependency-download cache and copied verified Node modules were reused. Application build-stage caching was explicitly bypassed, so Java compilation/tests ran afresh on Temurin 21.0.13 with Maven 3.9.16. No system software was installed and the legacy runtime was not started. Runtime images were separately scanned by exact image ID.

| Required local check | Actual final result |
|---|---|
| Java 21 build/tests |367 passed: common 4, Auth 24, Product 54, Order 62, Payment 5, Notification 4, Recommendation 59, legacy 155. Gateway/Eureka packaged; no test classes; 0 skipped. |
| Frontend |62 passed; translations and production build passed;0 lint errors/38 existing warnings. Build used an explicit HTTPS fixture API URL, not a deployed staging domain. |
| Other regression tests |17 maintenance/isolation +17 scanner/network harness +3 initializer tests passed. 7 production startup guards passed separately. |
| Total automated cases |**466 unique cases passed**, plus 7 configuration guard cases. Repeated common-module executions are not counted as different tests. |
| Gateway |**17 suites passed**, including registration/login/revocation, account ownership, admin/staff lifecycle/approval, products/inventory, totals, checkout, orders, refunds, group orders, notifications, wishlist and release-mode payments/OTP. |
| Catalog/smart features |**23 catalog groups and 13 smart groups passed**. All 15 approved published images loaded and matched hashes in served/build assets. No live LLM claim is inferred. |
| Networking |32/32 logical responses for keepalive and close-last modes. Reconnects replay safe GETs only; no mutating retry is used to hide an outage. |
| Stateful recovery |Eight concurrent same-key checkout pairs produced one order/stock deduction each. Payment outage recovered a durable pending operation once; cancellation and four concurrent paid CASH return/refund cycles restored stock/ledger consistently. Order replay after restart did not duplicate stock/refund. |
| Shutdown/restart |Four held safe requests completed after a live Gateway SIGTERM and delayed upstream release; exit 143, no forced 137/OOM. MySQL and all eight owners restarted; login, roles and owner routing recovered. |
| Database |Initial fresh restore and independent backup roundtrip matched89 tables, counts/fingerprints, columns and FKs. All 1,317 original product IDs/prices/inventory remained unchanged after tests. Cross-owner reads were denied; JDBC sessions used TLS. |
| Original data/assets |No original DB connections/writes were used for stateful tests. Source backup hashes and working contents unchanged; all 1,938 archive hashes verified. |
| Security |Fresh complete OSV query:257 versions/10 module trees/0 findings. All 9 executed final runtime images:0 reported Trivy findings at every severity; no suppressions or ignored-unfixed filter. |
| Final failures |**0 required local acceptance checks failed**. Provider staging, real email, cloud TLS identity, browser/mobile/load tests are not executed and are not counted as passes. |

Trivy 0.76.1 used refreshed vulnerability data updated 2026-11-01T01:13:06Z and Java data2026-11-01T00:58:32Z. Local Docker API scans named only this project's images, mounted the socket read-only and disabled ignore-file loading; raw JSON/logs and metadata remain private under the test worktree's `.local/integration-test/`. This is bounded coverage, not proof of absence of every native/JDK/build-plugin/host vulnerability. Maven alone is not image clearance.

| Final runtime | Image ID | Findings |
|---|---|---:|
| mysql | `sha256:daa31d228ae62203076668fe90f75f56eaf50a25a9aab102a57e089e33766a93` |0|
| discovery-server | `sha256:e17be0e703d08333bc06715ea9cb281da1b5957f20ac0014c133d931823ba68e` |0|
| api-gateway | `sha256:85f6b7a342610117e01b9b649c6d3b38a8909fcf05bb4bf7c6a662545a64a9d2` |0|
| auth-service | `sha256:7cbcc79058975a4be01bd9fa64f66ff5f7ff4ed7f146da3a8ca8b1aa079ffb5c` |0|
| product-service | `sha256:edbac0e75196790291390fd0c20089ae80e5d084757940a5342297ceafe5896a` |0|
| order-service | `sha256:45163c5b8dbdefb6577f9bab6a03b1dd8b94c4b16c1bafa2a58c279bce363e19` |0|
| payment-service | `sha256:ed1735093c44bf58cd44e5882f70ef7b8150beb2b77f1b0366ccd6a221936b3b` |0|
| notification-service | `sha256:40683a077f7f86e90bc7a9e2e45df428e7cd6eda89e7edc9d4443ba2939f278b` |0|
| recommendation-service | `sha256:0ceaad8ea5f11fae62cdd7cb9ade29fb2d26319fd3fe669d0f3f13b8cb3d8909` |0|

The test clone ended with 1329 products: 1,317 originals and 12 retained synthetic fixtures. Never use its backup as a production seed. The original database was not altered. All nine application/database test containers were healthy before deliberate shutdown; volumes, images, backups and logs are retained. The test checkout remains available for review; do not delete the original, legacy backend or archives.

## Exact integration, commit and rollback boundaries

1. Before any approved transfer, recheck original branch/HEAD, every baseline file AND the full path set, raw status and absence list. Verify cumulative SHA256 above and `git apply --check --whitespace=error-all` against that dirty working baseline. Stop on drift; do not force/three-way-apply/reset or choose ours/theirs wholesale.
2. After explicit approval only, transfer the cumulative delta and the separately reviewed additive staging/docs supplement. This approval is for working-file integration, not a commit, service restart, database update or cloud deployment. Existing development watchers may react to approved source edits; coordinate the integration window without stopping existing services now.
3. Verify all 177 target hashes, all untouched baseline files and the new review artifacts. Re-run checks in isolation against the approved source. Keep original databases and volumes disconnected from acceptance tests.
4. **Commit boundary:** a fully tested release snapshot depends on original uncommitted work as well as the migration. Staging an overlapping file would include its original edits too. Do not silently commit those changes, create a migration-only commit against clean HEAD, or assume a cherry-pick preserves them. Obtain explicit approval for a reviewed baseline-plus-migration commit sequence or combined snapshot before any commit/push. The current user work remains uncommitted.
5. Original source ZIP: `.local/integration-preparation/backups/original-working-baseline.zip`, SHA256 `6e5765cfe9932187ffe61ddf7e4870c8373a2b438113aac32e47462e90f01147`;3,994 files plus staged/unstaged diff and absence/status manifests. Original staged patch is empty; do not create staging changes as a side effect. Reconstruct rollback in a separate checkout; never reset the dirty original.
6. Verified original SQL backup SHA256 `150503d343aa1feb68ff7a9ee62849a3c205df05beab9f33612653ed43221107` is historical local evidence; actual provider cutover needs a fresh approved backup. Restore to a NEW supported volume/instance, check89 tables/references, preserve newer transactions and retain old data. Never attach 8.0data to 8.4 or attempt an unqualified downgrade.

The existing 177/58-file alternatives remain immutable. This task adds only three review artifacts: this handoff, the 26-path matrix and `render.staging.yaml`. A separate additive supplement and approval-bundle manifest under `.local/integration-handoff/` record their hashes. It is not the 58-file follow-up alternative. No integration approval is inferred from the supplement's clean check.

## Approval checklist

- [x] Both alternatives inspected and checked; cumulative recommended for the current original baseline.
- [x] All 26 overlaps individually reviewed; exact reconstructed combined version accepted locally.
- [x] Data preservation, Java/frontend/Gateway/stateful tests and current image/Maven scans passed.
- [x] Separate staging Blueprint and actionable provider procedure prepared and statically validated.
- [ ] Owner approves the exact cumulative transfer and three additive review files; recheck baseline immediately before execution.
- [ ] Owner approves how original baseline work will be represented in commits; separately approve commit/push after reviewing the tested snapshot.
- [ ] Approve staging accounts, dataset, access restrictions, actual quote, secrets and deployment.
- [ ] Complete actual managedTLS/backup/browser/approved-email/load/monitoring/rollback acceptance.
- [ ] Approve commerce/policy/operations readiness and a separate public launch. No live payment or real purchase is authorized.

**Public launch remains blocked.** The 38 existing lint warnings, test-only Mockito agent warnings and bounded discovery convergence are recorded; no new application defect was found by these local checks. Actual hosting/account access, provider certificate validation, real approved delivery and measured staging capacity are external gates, not silently waived software tests.

The first additive review-patch check rejected Windows CRLF generation as trailing whitespace. The supplement was regenerated with canonical LF and checked again; no whitespace/security rule was disabled. This packaging correction does not change the tested application files.

Actual integration is still unexecuted. The current proof covers exact reconstructed target bytes plus patch forward/reverse checks. After approved transfer, verify the manifest contents and qualified LF bytes for shell scripts/Dockerfiles, account for Git line-ending policy without changing global settings, and rebuild before committing. A clean context check does not certify an unexecuted patch application.

# Staging execution plan — approval required

This is a procedure and a review-only Blueprint, not a deployed environment. Use [render.staging.yaml](../render.staging.yaml), not the generic production service names. Do not import a Blueprint or connect hosting to a branch before account, budget, integration and deployment approval: an initial import can create resources and start builds even when later automatic deployment is off.

## Hosting and network layout

| Component | Proposed staging configuration |
|---|---|
| Frontend | Separate Vercel project; root `frontend`, Vite, `npm ci` then `npm run build`, output `dist`; use existing SPA rewrites in `frontend/vercel.json`. Use an owner-approved fixed staging domain and restricted preview access. |
| Gateway | One Render web service `shopease-staging-gateway`, Java 21 Dockerfile, `PORT=10000`, HTTPS, `/actuator/health`, maintenance initially enabled. Only public API entry point. |
| Discovery | Render private service `shopease-staging-discovery`; Eureka on its private hostname/port, never a public dashboard. |
| Business owners | Six Render private services `shopease-staging-{auth,product,order,payment,notification,recommendation}`; service discovery IDs remain `auth-service`, etc. No legacy 8087 service is deployed. |
| Database | A NEW managed MySQL 8.4 cluster, 8.4.13 or a vendor-documented equivalent security patch level. Check actual `VERSION()` and advisory coverage after approval. Seven restored schemas/89 tables; six distinct CRUD-only runtime users. Never reuse the original server, production credentials or an 8.0 Docker volume. |

Place Render services in one workspace and Singapore region. Pro-level environment isolation can block staging-to-production private traffic; separate namespaces and credentials are still mandatory. Internal hostnames come from `fromService`, not public `.onrender.com` URLs. [Render private-network rules](https://render.com/docs/private-network) require the same workspace/region. Private services have TCP platform checks; also poll their actual Actuator health and owner routes before accepting traffic.

DigitalOcean is a concrete managed MySQL 8.4 option, not provisioned or guaranteed qualified here. Its [availability matrix](https://docs.digitalocean.com/products/databases/mysql/details/availability/) lists Singapore SGP1; verify the chosen account/plan capacity before approval. It [advertises 8.4 and latest supported minor provisioning](https://docs.digitalocean.com/products/databases/mysql/how-to/create/). A DigitalOcean private-VPC address is not reachable from Render's private network. For this cross-provider proposal, use the managed PUBLIC TLS hostname/actual port and restrict [trusted sources](https://docs.digitalocean.com/products/databases/mysql/how-to/secure/) to the approved [Render outbound ranges](https://render.com/docs/outbound-ip-addresses) plus temporary operator access. Do not allow `0.0.0.0/0`. Shared egress ranges are not an identity boundary; use distinct credentials and certificate/hostname verification. Dedicated outbound IPs are an optional separately priced approval.

The prepared Blueprint does not silently assume 3306: `DB_PORT` requires input, since managed providers may use 25060. It keeps `autoDeployTrigger: off`, preview generation off, Gateway maintenance on, demo payments false and notification delivery false. It creates no database itself. Verify the source branch contains the approved integrated commit and deploy that exact commit; the current original branch is not yet migrated.

This is a source-build Blueprint: a cloud rebuild is not automatically the same artifact as the locally tested image. Scan the actual cloud-built image before opening traffic. If that artifact cannot be retrieved for scanning, use an explicitly approved prebuilt-image variant instead: build and scan `linux/amd64` images from the approved commit, publish them only after push/registry approval, then configure each Render web/private service to use its immutable registry digest. [Render supports digest-pinned prebuilt images](https://render.com/docs/deploying-an-image). Keep pull credentials read-only and retain old secure digests in the registry for rollback; Render does not retain them for you. No registry account, image publication or prebuilt-image deployment has occurred. The exact provider artifact chain remains a staging gate.

## Secrets, TLS and CORS

| Location | Required values |
|---|---|
| Vercel | `VITE_API_BASE_URL=https://<approved-staging-gateway>/api` only. This is public build-time configuration. Never put provider keys, DB passwords, JWT or internal keys in any `VITE_` variable. Rebuild after changing it. |
| Shared backend group | `SPRING_PROFILES_ACTIVE=render`, `PORT=10000`, `DISCOVERY_PORT=10000`, actual `DB_PORT`, `DB_SSL_MODE=VERIFY_IDENTITY`, generated `SERVICE_INTERNAL_KEY` of at least 32 bytes, `DEMO_PAYMENTS=false`, `NOTIFICATION_DELIVERY_ENABLED=false`. |
| Each owner | Private `SERVICE_HOST`, `DISCOVERY_HOST`, staging-only `DB_HOST`, its existing `DB_NAME`, unique `DB_USERNAME` and `DB_PASSWORD`. Never use the import administrator or cross-schema privileges at runtime. |
| Auth | Strong unique `JWT_SECRET` of at least 32 bytes; approved `BREVO_API_KEY`, verified `BREVO_SENDER_EMAIL`, `BREVO_SENDER_NAME`; exact HTTPS `CORS_ALLOWED_ORIGINS`. |
| Notification | Approved Brevo values, still delivery-disabled until the separate email gate is satisfied. No Twilio/SMS or optional AI keys are needed for the verified local feature set. |
| Gateway | Exact HTTPS `CORS_ALLOWED_ORIGINS`, matching Auth. No wildcard preview domains or localhost production origins. |

Use host secret managers/secret files, not repository files or command-line password arguments. Do not reuse local rehearsal secrets. CORS must allow the exact approved frontend origin and reject an unrelated origin; CORS is not authentication or a staging access restriction. Test unauthenticated and wrong-role requests directly against the API.

For managed MySQL, download the provider CA through the approved account and verify its fingerprint. `VERIFY_IDENTITY` must validate both chain and hostname. If it is a private CA absent from the JRE trust roots, prepare a **combined** Java truststore retaining the pinned JRE public roots and adding that CA, then mount it read-only as a secret file for all six owners and configure the JVM truststore path/type. Do not replace public roots with only the database CA, which could break Brevo HTTPS. A certificate-only truststore integrity password is not a DB credential; never embed DB passwords in `JAVA_TOOL_OPTIONS` because the JVM prints its options. Verify `CURRENT_USER()`, actual TLS cipher and JDBC startup; a wrong CA and wrong hostname must fail. Do not downgrade to `REQUIRED` or disable certificate checks to make staging connect.

The actual provider CA, port, connection capacity and private/public networking are **not locally certified**. The laptop acceptance used self-signed local TLS with `REQUIRED`, not provider identity verification.

## Restore and data ownership

1. Owner approves the staging dataset and access policy before any upload. Use a fresh approved backup, not a test-clone backup containing synthetic admin accounts. Preserve original data and records. Any privacy masking must be explicitly approved and performed only on a copy.
2. Record backup time, source version/configuration, schema list, SHA256 and sizes. Keep encrypted copies and restore credentials separately. Run the official upgrade checker against the actual source settings; review all 24 default warnings and 2 privilege notices, not just its error count.
3. Restore only the seven application schemas into a NEW supported instance. Do not import `mysql` system users or overwrite any existing cloud database. Check provider permissions and any routine/trigger DEFINER before import; do not blindly strip security definitions.
4. Use a temporary import administrator for DDL, then provision six separate runtime users with SELECT/INSERT/UPDATE/DELETE only on their own schema. Keep `ddl-auto=validate` and catalog reseeding disabled. Prove own-schema reads and cross-owner denials.
5. Run `tools/deployment/mysql-snapshot.py --include-legacy` from the authorized operator workstation against the staging host with identity-verified TLS. Compare89 tables, counts, fingerprints, columns, collations and foreign keys with the approved backup snapshot. Run `tools/migrations/verify_service_references.py` and `audit_migration_state.py`. The snapshot's aggregate CRC comparisons do not constitute cryptographic per-row tamper proofing.
6. Record all 1,317 original product IDs, prices and inventory before any synthetic checkout tests. Keep all 1,938 archived assets and 15 approved public photographs. Customers must not see or purchase hidden records through direct IDs. Never delete records to simplify verification.

## Email and OTP gate

The implementation uses **Brevo REST HTTPS**, `POST /v3/smtp/email` with an `api-key` header; the URL's `smtp` segment does not mean an SMTP transport is implemented. [Brevo's API reference](https://developers.brevo.com/reference/send-transac-email) describes the request/response. No SMTP fallback is assumed.

The restored snapshot contains **506 email-delivery rows and 506 SMS-delivery rows**. Counts alone do not reveal which are pending. The scheduled worker polls pending jobs every 5 seconds when enabled and has no recipient allowlist. Do not enable it on an unreviewed imported queue. Review states, pending recipients and future test-event recipients; preserve the original and keep historical jobs unchanged unless a separate copy-only change is approved. If the restored dataset is unsuitable, use an approved separate email-test dataset containing only test recipients. Never assume a provider sandbox or recipient allowlist exists.

**Auth OTP sending is independent of the Notification worker flag.** The render startup guard requires nonempty Brevo settings even with notification delivery disabled. Configure an approved staging key only after controlling API access. Do not open public registration with an active key merely because `NOTIFICATION_DELIVERY_ENABLED=false`.

Start with Gateway maintenance enabled and use authorized internal operator tests. For public browser staging, approve and implement a real access restriction covering BOTH the custom Gateway domain and its default Render URL. Render's native web-service inbound IP rules require Scale/Enterprise; a cheaper proxy solution must demonstrably block origin bypass and be separately reviewed, not assumed. Vercel preview protection alone does not protect the Gateway.

After explicit delivery approval, use the named approved customer/admin/staff inboxes. Verify domain/sender authentication, provider acceptance/message ID AND actual inbox receipt; test OTP expiry, replay, rate limits, wrong-code attempts, reset, role boundaries and absence of production `devOtp` exposure. Test Notification separately with reviewed queues and approved recipients, record delivery once/retry/failure behavior, then disable delivery when the test window closes. No unauthorized messages or SMS are part of this handoff.

## Ordered acceptance and browser checks

1. Before traffic: import verified data, verify CA/users/DDL, start Eureka, then owners, then Gateway. Require all six owners UP using private hostnames; test safe GET owner routes until discovery converges. Do not retry a mutating request to hide a transient routing failure.
2. Repeat fresh image scans and Maven OSV checks for the exact deployed commit/image IDs; inspect official advisories and managed MySQL patch level. Do not infer image clearance from Maven alone.
3. Check Gateway HTTPS/health, exact CORS allow/reject, registration/login/logout/token revocation, customer ownership, anonymous denial and customer/staff/admin separation.
4. Desktop and 375px/768px mobile browsers: homepage, catalog, detail, comparison, cart, wishlist, login, customer checkout/tracking/returns, admin and staff dashboards. Confirm approved photos load, totals/coupon/bundle/tax/shipping match Gateway quotes, and CARD/UPI remain disabled. Test staff pending/approved/rejected lifecycle and admin approval boundaries. Record screenshots and pass/fail evidence per role; local tests do not replace these browser checks.
5. On approved synthetic records only: concurrent same-key checkout creates one order/reservation; cancellation restores stock exactly once; paid/unpaid CASH refund/return consistency; dependency outage and durable recovery; group-order splits/receipts; notifications and recommendations. Do not place a real purchase or call a live payment processor. Synthetic cash collection must be clearly labeled in the staging ledger.
6. Run smart feature checks while retaining the documented rule-based/demo/live-provider distinctions. Do not claim live AI merely because endpoints return data. Confirm hidden products cannot be purchased directly and admin catalog counts preserve hidden records.
7. Prove graceful Gateway drain with in-flight safe requests, controlled owner restarts, MySQL recovery, six registrations and fresh login after restart. Monitor error logs/outbox/backlog and cross-service financial consistency.

The existing full stateful runner is deliberately guarded to loopback 9080/database 33306 and local fixture storage. **Do not bypass that guard or point it at a public/production URL.** For cloud staging, run the same suites through an explicitly approved isolated tunnel/rehearsal with those loopback endpoints and approved cloud test credentials, or implement/review a dedicated staging-only allowlist runner first. Only use synthetic fixtures with external delivery off; provider OTP gets its separate approved manual test. This tunnel/runner is a remaining staging prerequisite, not a completed tool in the current package.

## Performance, monitoring and rollback

Proposed initial performance targets require owner acceptance: safe-read warmup at 5 concurrent users, then 10 and 25 for 10 minutes each; p95 catalog/quote under 1 second and synthetic checkout under 2 seconds; HTTP 5xx below 1%; zero stock/financial inconsistencies. Capture cold startup, JVM heap/direct memory, GC, CPU, DB connections/locks/slow queries, Eureka convergence and outbox age. Stop on errors, reserve headroom and tune from measured results. These are test criteria, **not achieved benchmarks**. Use existing approved tooling; do not install load tools or run uncontrolled load against public services without approval.

Use Render process/CPU/memory/restart metrics and HTTPS health checks, Vercel deployment/browser error evidence, MySQL capacity/slow-query/backup alerts, owner logs and outbox/delivery retries. Alert on Gateway 5xx spikes, owner discovery loss, DB/TLS failure, repeated restarts/OOM, checkout recovery stuck, refunds mismatched, queue age and backup failure. Health/info are the currently exposed management endpoints; a Prometheus exporter, central trace system or JSON log pipeline is not claimed to exist. Restrict log access/retention and redact tokens, OTPs, passwords, provider response bodies and customer addresses before sharing logs.

Proposed staging RPO is 24 hours and RTO 60 minutes, subject to a measured restore drill and owner approval; production needs its own targets. Enable provider backups/PITR where the selected plan supports them, plus an encrypted logical backup with SHA256. Quiesce distributed writers and settle/reconcile operation journals/outboxes before the cross-schema snapshot; do not treat every legitimately unpaid CASH order as a failed checkout. Restore to a second new instance, compare all89 tables/references, restart owners and verify login/stock/ledger again. Record measured recovery time; a provider backup checkbox alone is not a restore test.

Retain the secure approved app/image digests and the supported 8.4 database. On failure, keep Gateway maintenance/access restrictions on, stop new writes, preserve logs/journals/new orders and select the last qualified **secure** artifact. Never deploy the old vulnerable Boot 3/MySQL 8.0 stack as a public rollback, attach incompatible volumes, or restore an old dump over later transactions. If this is the first staging deployment, the safe fallback is disabled traffic and retained data while reconstructing the verified secure candidate. Source rollback uses the protected original ZIP/status/absence manifest in a separate checkout, never a destructive reset of the dirty original.

## Verifiable budget — USD per month, checked 1 November 2026

| Item | Planning amount / limits |
|---|---|
| Render eight Java services | 8×$25=$200 for `1c-2g` web/private service compute. This is the Services/Workers price, not the similarly named Postgres tier. [Official pricing](https://render.com/pricing), corroborated by the [Render hosting guide](https://render.com/articles/production-rails-hosting-guide). Do not assume 512 MiB/free plans can run this complete Java fleet. |
| Render workspace | Pro $25 for isolated environments; Scale $499 instead if using native web-service inbound IP restrictions. Compute is additional. [Workspace pricing](https://render.com/pricing), [inbound IP plan requirements](https://render.com/docs/inbound-ip-rules). |
| Vercel | Pro starts $20; Hobby is personal/non-commercial, so it is not assumed eligible for this commerce project. Usage/seat/tax charges may apply. [Pricing](https://vercel.com/pricing), [Hobby eligibility](https://vercel.com/docs/plans/hobby). |
| Managed MySQL example | DigitalOcean lists 2 GiB/1 vCPU at $30.45/month and storage at $0.215/GiB/month with 30 GiB minimum for this size. Reserve up to $6.45 for that minimum storage pending the actual account quote/inclusion rules. This is a single-node staging estimate, not HA. [Managed database prices](https://www.digitalocean.com/pricing/managed-databases). |
| Optional dedicated Render egress | Additional $100/month/IP set, Pro or higher; not provisioned or mandatory if approved shared-range allowlisting is acceptable. [Official announcement](https://render.com/changelog/add-dedicated-outbound-ips-to-your-workspace). |
| Other | Domain, email quota, backup storage, tax, bandwidth/egress, seat/add-on and load-test overage are excluded and require account quotes/budget limits. No free allowance or provider credit is assumed. |

An inferred planning range is **about $275–282/month** with Pro workspace, before extras; this covers operator/private preparation but does not itself provide native inbound protection for full public browser staging. The native Scale inbound-rule option is **about $749–756/month** before extras (replace $25 workspace with $499). A cheaper access architecture needs separate validation/budget approval. These are estimates derived from public rates, not account quotes or an approved purchase. Confirm current dashboard totals and spending alerts before provision. Single-node DB resilience and measured Java sizing remain acceptance gates.

## Approval order and public launch blockers

- Approve the exact cumulative application alternative and review-only supplemental docs/staging Blueprint. Original baseline drift must be rechecked first. No integration approval is inferred from this local acceptance.
- After approved integration and review, obtain the required commit/push approval; verify disabled automatic deploys and that no connected hosting builds unexpectedly.
- Approve providers, region, staging access design, dataset, accounts, budget, secrets and deployment. Then run the actual provider/TLS/restore/browser/load/monitoring/rollback gates above.
- Separately approve test-recipient email/OTP delivery. Keep demo/real online payments and real purchases disabled.
- Public launch remains blocked until provider acceptance, policy/commerce/email readiness, operations ownership and a separate go-live approval. Locally passing tests do not close these external gates.
