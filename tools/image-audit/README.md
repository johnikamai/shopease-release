# Reviewed catalogue image maintenance

**Current release candidate — 30 October 2026:** [release verification and launch checklist](../../docs/RELEASE_PREPARATION.md). 15 visible / 1,302 hidden / 1,317 preserved. Realme C35 (1200) was restored from a new licensed exact photograph; 27 food products and images are reversibly withheld, not commercially cleared. `release-candidate-review.csv`/`.json` retain all 443 input decisions, with 442 still held for identity/photo evidence. Earlier 29/37/41 counts below are historical.

Current verification: `node tools/image-audit/check-images.mjs --commercial`, `node tools/image-audit/verify-gateway.mjs --release`, frontend tests/build, and `./tools/image-audit/restore-assets.ps1 -RightsHeldOnly` (read-only). Current assets comprise 15 published photos, 1,938 archived photos and 1,248 separately preserved legacy backend static files. The Gateway no longer routes legacy static-image aliases.

The applied `release-catalog-plan.json` must not be replayed. It records original exact identities/image/visibility and one restoration's source/license. Private rollback journal: `.local/release-preparation/image-journal.json`. Database rollback does not change the frontend policy. Before an explicitly approved rollback, review later edits and rights, use `restore-assets.ps1 -RightsHeldOnly` to validate the 27 files, then add `-Apply` only if intentionally republishing is lawful. Reconcile the saved frontend baseline/mapping/credits/source evidence and public-file list before rebuilding. The build rejects extra files, so retain any newly superseded Realme file outside public rather than deleting it. Do not republish the held package photos merely to reproduce a historical count. Both current seven-schema backups and the frontend originals are private under `.local/release-preparation/`.

**Previous recovery state:** [Product catalogue recovery](../../docs/PRODUCT_CATALOG_RECOVERY.md) records the historical 41-product batch, 12 cumulative restorations and then-443 held candidates. All 447 candidates remaining after the first recovery have explicit review dispositions; `release-candidate-review.csv`/`.json` now supersede their remaining dispositions. Do not replay applied plans against an already changed catalogue.

The audit is a record of decisions, not an instruction to replace real production data. `catalog-review.csv` lists every one of the 1,222 reviewed products, original image/visibility, selected photo, disposition and reason. `catalog-review.json` is the same machine-readable plan. The approved source/attribution/hash manifest is `frontend/src/utils/reviewedProductPhotos.json`.

The local operation on 29 October 2026 preserved all 1,317 products, hid 1,193 previously visible entries and fixed 29 visible image records. No product was deleted. The 95 already hidden fixtures were untouched. A seven-schema database backup with SHA-256 manifest and the full before snapshot are private under `.local/image-cleanup/`.

## Apply or inspect a plan

Use a short-lived existing administrator token in an environment variable or private JSON token file. Never put passwords or tokens in command arguments, source control, logs or this directory.

```powershell
$env:IMAGE_AUDIT_TOKEN_FILE = '.local/image-cleanup/session.json'
# Default is read-only. Requires the exact identities and original image/visibility.
node tools/image-audit/catalog-cleanup.mjs
# Explicit writes; persist a NEW private journal before changing anything.
node tools/image-audit/catalog-cleanup.mjs --apply --journal .local/image-cleanup/new-operation.json
```

The default API is `http://localhost:8080/api`. `API_URL` can select an explicitly approved destination. Responses must identify Product Service behind Gateway. The tool does not log tokens, reseed products, change stock/prices, delete records or submit orders. **Do not run the original plan again against an already cleaned catalogue:** its original-value preconditions will reject it. Re-audit a changed catalogue; never bypass the guards.

Run in a catalogue maintenance window. The tool checks all preconditions before its first write, hides rejected entries, applies image-only changes and verifies every product record and unrelated field afterward. It makes several API calls, so interruption can leave a partial operation; it is not one database transaction. The journal is written before the first mutation and records checkpoints. No startup, deployment or scheduled job automatically applies this plan. A separately reviewed follow-up plan can be selected explicitly with `--plan <file>`; the same guards and journal requirements apply.

Production writes still require the owner's explicit production approval. No production operation, deployment or credential change was performed for this task.

## Rollback

The initial local journal is `.local/image-cleanup/applied-journal.json`. A final packaging correction for ID 1247 is recorded separately in `.local/image-cleanup/packaging-followup-journal.json`. Roll back the follow-up first, then the initial journal. Both preserve their original before values. Preserve it and the original backup. A rollback restores the original image URL and visibility for the audited IDs, including a partially completed operation; it refuses an independent later image edit or changed identity. It never changes price, stock or financial history.

1. Review the original images/visibility in the private journal and assess later catalogue edits.
2. Restore physical assets first if reverting to old image paths. `retired-assets.json` records each original URL, archived file and SHA-256. The helper defaults to validation only:

```powershell
./tools/image-audit/restore-assets.ps1
# Copies only after all paths and checksums pass. Does not remove the archive.
./tools/image-audit/restore-assets.ps1 -Apply
```

3. Restore database image/visibility values through Gateway:

```powershell
$env:IMAGE_AUDIT_TOKEN_FILE = '.local/image-cleanup/session.json'
node tools/image-audit/catalog-cleanup.mjs --rollback --journal .local/image-cleanup/packaging-followup-journal.json
node tools/image-audit/catalog-cleanup.mjs --rollback --journal .local/image-cleanup/applied-journal.json
```

4. The reviewed frontend deliberately still refuses old unverified photos. A full UI rollback also requires reverting the image policy/mapping changes in Git. Do not re-enable misleading pictures just to fill the catalogue. Verify data and pages again after any rollback. Use the full SQL backup only for a separately approved database restore, accounting for transactions since the backup.

The 1,884 archived files are candidates/historical assets, **not approved photographs**. They were moved byte-for-byte outside `frontend/public` and are excluded from Docker contexts. Their old provenance is retained in root `CREDITS.md`; current approved Commons attribution is also shipped at `/catalog-verified/CREDITS.html`.

## Restoring individual products after manual review

Obtain the exact manufacturer/supplier/model photo, verify its subject, brand, variant, details and quality, and record attribution. Add the identity, source, image dimensions and SHA-256 to the approved manifest, update `productPhotos.json`, then set the product image URL and restore visibility using the admin tools. Publish the matching static asset before making the product visible. Retest the shared image resolver and the relevant customer pages. New names/IDs/brand/category mismatches are intentionally not guessed from an existing family photo. Keep demo seeding disabled.

At the initial audit, 455 other hidden entries required individual identity/photo review, and the 25 retained package photos had unconfirmed original attribution. The follow-up below records eight restorations and attributed source replacements for all 25. The 738 generated or fictional seed entries still require independent evidence of a genuine SKU before restoration.

### First licensed recovery follow-up (historical)

The later operation restored IDs 1045, 1193, 1194, 1195, 1243, 1261, 1355 and 1422. It replaced all 25 untraced active package assets with matching, attributed source downloads. Original file authorship was not retrospectively asserted. The old 25 files remain in `superseded-package-assets/`, with original paths and hashes in `superseded-package-assets.json`. The original 1,884-file archive remains intact. Open Food Facts photograph licensing and underlying packaging/trademark rights are separate; see the report before commercial publication.

Three manufacturer-verified specification changes are recorded in `specification-corrections.json`. The targeted admin endpoint changes only specifications, checks expected version/name/original value, and requires reviewer-supplied HTTPS source provenance. The CLI defaults to dry-run and preserves a separate private journal:

```powershell
$env:IMAGE_AUDIT_TOKEN_FILE = '.local/catalog-recovery/session.json'
node tools/image-audit/correct-specifications.mjs --plan tools/image-audit/specification-corrections.json
# For a NEW reviewed operation only; never overwrite the applied journal.
node tools/image-audit/correct-specifications.mjs --plan tools/image-audit/specification-corrections.json --apply --journal .local/catalog-recovery/new-specifications-journal.json
node tools/image-audit/catalog-cleanup.mjs --plan tools/image-audit/recovery-plan.json
```

For an intentional rollback of this follow-up, first validate the 25 old assets and, if their original public paths are needed, copy them back using the explicit apply switch. This helper copies and never removes either archive. Then roll back images/visibility and specifications using their independent original journals:

```powershell
./tools/image-audit/restore-assets.ps1 -SupersededPackagesOnly
# Only for a reviewed rollback of the original URLs:
./tools/image-audit/restore-assets.ps1 -SupersededPackagesOnly -Apply
node tools/image-audit/catalog-cleanup.mjs --rollback --journal .local/catalog-recovery/images-journal.json
node tools/image-audit/correct-specifications.mjs --rollback --journal .local/catalog-recovery/specifications-journal.json
```

Review any intervening edits first. Independent later image/specification changes stop rollback. Specification rollback also accepts untouched rows in an interrupted operation. Neither tool accepts or changes prices, stock, customers or orders. The database rollback does not automatically change the frontend's approved-photo manifest; a full policy rollback must deliberately update that manifest/mapping and public credits, then rebuild and verify. The original catalogue snapshot, historical audit and both image archives preserve the previous identities/URLs/assets. Do not republish the original untraced assets commercially merely to reproduce the earlier state.

First-recovery verification (the current final-review mode is below):

```powershell
npm --prefix frontend test
node --test --test-concurrency=1 tools/image-audit/catalog-cleanup.test.mjs tools/image-audit/correct-specifications.test.mjs
node tools/image-audit/verify-gateway.mjs --recovery
```

The first recovery run used `.local/catalog-recovery/catalogue-before.json`, permitted the three then-planned specification corrections and checked 37 public photos. The current `--recovery` option supports cumulative plans against that earlier baseline; `--final-review` below verifies the latest batch against its own baseline. Both verify HTTP/build image hashes, archives, authorization and five checkout quotes without creating orders or payments. Private journals/backups/token files stay under ignored `.local/`; no production application of these plans is authorized.

### Final review and quality recovery — 29–30 October 2026

`final-recovery-plan.json` records four additional restorations (1154, 1196, 1203, 1204) and two high-resolution source replacements (1259, 1263). `final-metadata-corrections.json` records 12 specification corrections, including eight still-hidden models, plus the Galaxy S24 description correction. The current cumulative 455-row recovery list preserves the first batch in `recovery-review-batch1.csv`/`.json`. `count-reconciliation.json` explains why 124 includes the 95 already-hidden fixtures and is not a demonstrated Gateway-visible count.

The targeted metadata endpoint also permits a description correction when its original string is supplied. It rejects stale version/name/specifications/description, rejects missing original descriptions and oversized replacements, and never accepts prices or stock. Journals retain original values; rollback protects independent later edits. Source URLs document the reviewer's evidence, not an automatic manufacturer-content verification.

The current private baseline, before/after database backups, 37-photo frontend backup, image journal and independent metadata journal are under `.local/catalog-final-review/`. The new quality archive preserves the two original low-resolution files, outside public/ and Docker contexts, with original URLs and hashes in `quality-superseded-assets.json`. All 1,884 original archive files and 25 previous superseded package files remain unchanged.

```powershell
$env:IMAGE_AUDIT_TOKEN_FILE = '.local/catalog-final-review/session.json'
# Read-only preflights for a NEW reviewed operation. The applied plans now reject stale originals.
node tools/image-audit/correct-specifications.mjs --plan tools/image-audit/final-metadata-corrections.json
node tools/image-audit/catalog-cleanup.mjs --plan tools/image-audit/final-recovery-plan.json

# Current verification; does not create orders or payments.
node tools/image-audit/check-images.mjs
node tools/image-audit/verify-gateway.mjs --final-review
node --test --test-concurrency=1 tools/image-audit/catalog-cleanup.test.mjs tools/image-audit/correct-specifications.test.mjs

# Explicit commercial-publication check: currently exits 2 for 27 unresolved packaging uses.
node tools/image-audit/check-images.mjs --commercial
```

`image-rights-review.json` and [the rights review](../../docs/PACKAGING_IMAGE_RIGHTS_REVIEW.md) separate licensed photographs from unresolved use of underlying packaging artwork/trademarks. No blanket packaging permission is claimed, and no permission requests were sent. This commercial check is read-only and is not an authorization or mechanism to deploy.

For an intended rollback of this batch, inspect later edits, validate/copy the two old photos if their original URLs are needed, then reverse the current journals before considering any earlier batch:

```powershell
./tools/image-audit/restore-assets.ps1 -QualityUpgradesOnly
# Only for an explicitly intended rollback of the earlier asset URLs:
./tools/image-audit/restore-assets.ps1 -QualityUpgradesOnly -Apply
node tools/image-audit/catalog-cleanup.mjs --rollback --journal .local/catalog-final-review/image-journal.json
node tools/image-audit/correct-specifications.mjs --rollback --journal .local/catalog-final-review/metadata-journal.json
```

The helper copies; it does not remove archives or overwrite an independent changed file. A complete frontend policy rollback also requires deliberately restoring/updating the saved reviewed manifest, mapping, source evidence and credits, preserving attribution for any remaining public files, then rebuilding and verifying. Database rollback alone does not change the shared frontend resolver. Never restore the entire SQL backup over subsequent customer transactions without separately approved restore planning.

## Verification

```powershell
npm --prefix frontend test
npm --prefix frontend run check:i18n
# Set the approved HTTPS Gateway URL for a production build.
$env:VITE_API_BASE_URL = 'https://your-approved-gateway.example/api'
npm --prefix frontend run build
./backend/mvnw.cmd -f services/product-service/pom.xml test
./backend/mvnw.cmd -f services/recommendation-service/pom.xml test
node --test tools/image-audit/catalog-cleanup.test.mjs
# Current local-only integration; uses existing private test fixtures and the release snapshot.
node tools/image-audit/verify-gateway.mjs --release
```

The current Gateway verifier checks the 15 visible identities/image URLs, all 1,317 original product fields, listing/search visibility, detail/HTTP/build image hashes, hidden-product quote rejection, recommendations, wishlist resolution, five checkout quote cases, authorization and disabled reseeding. It verifies the 27 additional rights holds and their exclusion from public/build assets. It creates no orders or payments. Current browser evidence is private under `.local/release-preparation/browser/`; older evidence directories are retained as history.
