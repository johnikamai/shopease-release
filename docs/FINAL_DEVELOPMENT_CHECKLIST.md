# Final development checklist — 29 October 2026

> Historical development checklist. The current [release verification and launch checklist](RELEASE_PREPARATION.md) supersedes counts, testing totals and remaining release gates. No commit/push/merge/deployment is authorized for the current uncommitted work.

Branch inspected: `feature/microservices-migration`, base `d8f98e2`. Existing uncommitted Gateway CORS, Vite proxy and API-base changes are preserved. No main-branch changes, data deletion or cloud deployment is authorized by this work.

## Audit before implementation

Read the README, architecture, final verification, smart feature and managed/alternative deployment documentation; inspected frontend routes/pages, all service modules, security, owner clients, configuration, tests, migrations and image assets. Earlier verification is historical evidence, not a fresh result.

- [x] Save a new consistent seven-schema backup and SHA256 manifest before data changes (`.local/final-development/backup/`).
- [x] Read-only baseline: 33 source tables, 33 migrated tables, zero missing original IDs, zero native payment mismatches, zero pending business outbox events.
- [x] Fresh frontend baseline: 34 passed, 1 failed (old direct-API expectation conflicts with the existing same-origin proxy).
- [x] Inspect 1,298 products: 76 retained synthetic verification products appear in the storefront; 16 legitimate accented food names do not match mojibake image-map keys. All 1,256 mapped image paths exist.
- [x] Inspect automotive assets visually: existing branded files are generated tiles, not real product photographs. Do not remap them as photos or replace them with unrelated products.

## Priority repairs and verification

- [x] P1: Hide explicitly identified synthetic catalogue fixtures reversibly; retain products and all order/payment references; provide admin restore controls and prevent new purchases of hidden products.
- [x] P1: Validate product writes; preserve/update brand and specifications; return those fields in catalogue responses so filters/comparison use actual data.
- [x] P1: Remove invented product-detail specifications, manufacturer contacts/origin and blanket warranty claims; display recorded facts or an explicit unknown.
- [x] P1: Repair image lookup encoding and the curated → stored → placeholder failure chain consistently, including visual search.
- [x] P2: Return the latest 90 price points in chronological order, including products with more than 90 changes.
- [x] P2: Keep the existing Vite proxy, add regression coverage, restrict development hosts to explicit configuration.
- [x] P2: Make staff loading and save failures visible and retryable.
- [x] P2: Split route bundles, preserve branding, and inspect desktop/mobile customer/admin/staff pages in the browser.
- [x] Rebuild/test all nine Java modules (six owners, common, Gateway, Eureka), frontend unit/lint/i18n/build, all Gateway suites, image assets and database references.
- [x] Refresh the 15-feature evidence table, current README, environment/migration instructions and final report with exact fresh outcomes.
- [x] Commit verified changes logically on the feature branch; preserve pre-existing edits and do not merge main or deploy.

## External release gates

- [ ] Docker runtime/image execution (Docker is absent on this workstation).
- [ ] Approved staging hosting and managed MySQL restore/TLS/grants/backups/recovery checks; no approved staging resource is supplied.
- [ ] Real email/SMS delivery to an approved recipient with backend provider credentials; no external messages authorized.
- [ ] Real payments require a provider sandbox and credentials; existing CARD/UPI remain labelled demos and production-disabled.
- [ ] Optional live LLM integration requires credentials and explicit provider testing. Current smart features must state their rules/statistics/image-retrieval mode.
- [ ] Exact missing product photos and asset usage rights require appropriate source assets; placeholders remain where no suitable existing real photograph is available.

Final status and evidence are recorded in `FINAL_DEVELOPMENT_REPORT.md`; unchecked items are not claims of completion.

Final local results: 196 Java tests, 44 frontend tests, 15 Gateway suites (257 logged PASS checks); all pass. Full photo curation and external release gates remain unchecked. See `FINAL_DEVELOPMENT_REPORT.md`.

Verified implementation commits: `16d9dce` (backend/data safeguards) and `8876bb1` (frontend/images). The documentation/CI commit follows these. The original Gateway CORS/tunnel edit is deliberately left uncommitted; main and production remain unchanged.
