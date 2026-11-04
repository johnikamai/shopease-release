# Isolated release rehearsal

> **Current local status — 1 November 2026:** the owner-approved working-file integration and three reviewed corrections are complete on `feature/microservices-migration`, with application commit `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc`. Two separately approved legacy-launcher path corrections are also included. The 26 overlap resolutions are preserved. Fresh canonical staged-tree verification passed all ten Java module builds, 466 automated tests, seven configuration guards, production frontend build and secret scanning (0 findings); lint remains 0 errors/38 warnings. OSV reports 0 findings across 257 dependency versions. The original 89-table database was checked read-only; all 1,938 archived files are excluded from new Git additions and hash-verified. Older tracked legacy copies/history still require separate review before any push. The 17/23/13 Gateway/catalog/smart runtime results and nine-image vulnerability results below are prior integration evidence, not newly repeated runtime/image scans. Historical claims below that the original branch is unintegrated, unchanged or awaiting local integration/commit approval are superseded by this paragraph. No push, merge, cloud deployment, live payment or external delivery has occurred; provider staging and public launch still require separate approval. See [the completed Git review](FINAL_GIT_COMMIT_REVIEW.md).


Verified locally on 30 October 2026. Never point stateful fixture suites at the preserved database or production.

## Boundaries

| Component | Preserved development | Separate rehearsal |
|---|---:|---:|
| MySQL | 3306 | 33306 |
| Eureka | 8761 | 9761 |
| Gateway | 8080 | 9080 |
| Auth / Product / Order / Payment / Notification / Recommendation | 8081–8086 | 9081–9086 |
| Frontend | 5173 | 5174 |

Bind every rehearsal listener to loopback. Keep its data, configuration, credentials, fixtures and logs in a new ignored subdirectory of `.local/`. Do not reuse the preserved `.local/auth-phase-fixtures.json`. The original services must remain running unchanged. Docker is not required for the native procedure, but a Docker rehearsal remains a separate release gate.

1. Pause source writes while exporting all seven schemas with `tools/deployment/backup-mysql.ps1`; save a source snapshot with `tools/deployment/mysql-snapshot.py --include-legacy`. Check the dump SHA-256 against its manifest. Keep an encrypted off-host copy for an actual release.
2. Initialize **a new empty MySQL data directory**, assign an independent random administrator password, bind port 33306 to 127.0.0.1, and disable the extra mysqlx listener. Refuse an existing directory; never initialize, restore into, or stop the source server. The native rehearsal used the installed MySQL 8 server executable.
3. Import the verified seven-schema export with the MySQL client into that new instance. Do not restore MySQL system users. Use environment-based credentials, never command-line passwords. Set `DB_HOST=127.0.0.1`, `DB_PORT=33306`, `DB_USERNAME` and `DB_PASSWORD` in the auditor's private session. Capture another snapshot with `--compare <source-snapshot>` **before starting services**. Require matching table fingerprints, counts, columns and foreign keys.
4. Create six independent runtime accounts, each limited to SELECT/INSERT/UPDATE/DELETE on its owning `shopease_*` schema. Restore already includes schema objects; runtime DDL privileges are unnecessary. Verify own-schema access succeeds and cross-schema reads fail.
5. Build/test the current source and copy artifacts to a new private stack directory. Run the actual JDK executable rather than the Windows Oracle launcher shim. On Java 25, use a short writable temporary path (for example `.local/tmp`) for `TEMP`, `TMP` and `java.io.tmpdir`; a deeply nested temporary path caused selector initialization errors in this environment.
6. Start Eureka on 9761. Start each owner on 9081–9086 with its own JDBC URL/account, independent random JWT/internal-service keys, validate-only DDL, discovery URL pointing to 9761 and loopback registration. Configure Order/Recommendation clients for the **rehearsal** owner ports; never inherit original 808x targets. Start Gateway on 9080 with the rehearsal discovery URL and exact local CORS origins. Start frontend on 5174 with `VITE_API_BASE_URL=http://localhost:9080/api`.
7. Explicitly disable Notification/Brevo/Twilio/SMS delivery, blank external API credentials and `openai.api.key`, and enable development OTP only in this isolated configuration. Mock payments may be enabled **only here** to exercise existing demonstration contracts; the Render production entrypoint rejects that setting. Do not use a production profile with test OTP/mock payments.
8. Wait for all eight `/actuator/health` responses, all six owner registrations and a Gateway product request reporting `x-shopease-backend: product-service`. A listening port alone is insufficient. Ensure the Gateway exposes exactly the 15 approved identities before running acceptance.

## Acceptance

In the same private auditor session, after the above isolation is verified:

```powershell
$env:SHOPEASE_ISOLATED_TESTS = '1'
$env:API_URL = 'http://localhost:9080'
$env:DB_PORT = '33306'
$env:TEST_STATE_DIRECTORY = Join-Path $PWD '.local/final-release-readiness/state'
# DB_HOST, DB_USERNAME and DB_PASSWORD are private clone-only values.
node run_integration_tests.js
node tools/tests/smart_readiness_gateway.cjs
node tools/image-audit/verify-gateway.mjs --release
python tools/migrations/verify_service_references.py
python tools/migrations/audit_migration_state.py --output .local/final-release-readiness/clone-migration-audit.json
```

The runner refuses a missing isolation flag, non-loopback Gateway, Gateway port other than 9080, database port other than 33306, or a shared/non-private fixture directory. These guards supplement verified service configuration; they cannot prove that an independently misconfigured service uses the intended database. Authentication acceptance generates new accounts and privately saves fixtures. The admin-promotion helper accepts only the newly generated test administrator name/email, never an existing suspended account.

The catalog suite hides new synthetic products while retaining their IDs and financial history. Its all-product clone count can therefore exceed 1,317. The release verifier compares the original 1,317 records to their saved baseline, requires every extra clone product to be hidden, and verifies exactly 15 visible identities. Do not confuse clone fixture counts with source catalog counts. Historical `hybrid_smoke.cjs` expects the retired monolith-compatibility routing and is not the migration acceptance runner; the current sixteen suites supersede it.

Finish with a second **source** snapshot using the original 3306 auditor connection and compare with its original snapshot. No source row, column or reference should change. Retain the clone and evidence privately; it contains copies of customer data. After browser checks, stop only processes whose executable/command line and artifact paths are proven to belong to this separate rehearsal. Shut down only the MySQL instance on 33306 cleanly. Never delete its files or the original database as part of cleanup.

Current execution evidence is indexed in [the final release checklist](FINAL_RELEASE_CHECKLIST.md). The private helper scripts and secrets under `.local/final-release-readiness/` record this workstation's run; initialization/restoration helpers must not be replayed over an existing instance.
