## Latest local completion handoff — 3 November 2026

See [the concrete final report](docs/SHOPEASE_FINAL_COMPLETION.md) for the 470-test candidate, final 17/23/13 results, exact quarantined-image scope and clean private publication alternative. The original branch is **NOT SAFE TO PUSH as-is**; current OS-feed freshness and provider approval/verification remain open. No history rewrite, push or deployment is performed. Earlier dated sections are historical evidence, not the current permission state.

# ShopEase

> **Pre-push review — 1 November 2026:** Local integration commits exist, but publication is blocked pending the credential and image-rights decisions in [the pre-push security review](docs/PRE_PUSH_SECURITY_REVIEW.md). No push, history rewrite or credential rotation has occurred.


1 November 2026 local integration: Boot 4.1.2 / Cloud 2025.1.4, Java 21 UBI10 and supported MySQL 8.4.13 qualification are preserved in application commit `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc` on `feature/microservices-migration`. **466 automated tests, seven configuration guards, all ten Java module builds and the production frontend build passed from the staged application tree.** Secret scanning and the Maven OSV scan reported 0 findings; lint has 0 errors and 38 warnings. Prior integration runtime verification passed 17 Gateway suites, 23 catalog groups and 13 smart-feature groups, with 0 findings in the nine qualified runtime images. See [completed Git review](docs/FINAL_GIT_COMMIT_REVIEW.md) and [security/database qualification](docs/CONTAINER_SECURITY_MYSQL_QUALIFICATION.md). Integration is local; no remote push or deployment has occurred. Private staging and public launch require separate approval. Online payments remain disabled.


ShopEase is an existing React storefront backed by six independently owned Spring Boot services, Spring Cloud Gateway and Eureka. Continue development on `feature/microservices-migration`; do not reset or reseed the existing databases.

[Final release checklist](docs/FINAL_RELEASE_CHECKLIST.md) · [Catalog evidence](docs/RELEASE_PREPARATION.md) · [Historical development report](docs/FINAL_DEVELOPMENT_REPORT.md) · [15-feature audit](docs/SMART_FEATURE_AUDIT.md) · [Managed MySQL deployment](docs/MANAGED_MYSQL_DEPLOYMENT.md)

30 October 2026 local release candidate: **1,317 preserved product records; 15 visible and 1,302 hidden**. One Realme C35 was recovered with a verified licensed photograph; 27 food products/photos were reversibly withheld because separate packaging-use evidence remains unresolved. The other 442 candidates retain explicit evidence requirements. No cloud deployment or production readiness is claimed.

31 October Java follow-up: compatible Boot 3.5.16 / Cloud 2025.0.3 plus targeted patches passed 426 automated cases and all isolated Gateway checks. OSV matches fell from 167 to 3; **security launch blockers remain**, including Reactor Netty pipelining and the unsupported Spring line. See [dependency changes, unresolved advisories and reproduction](docs/JAVA_SECURITY_UPDATE.md). Existing development listeners were not replaced.

Local verification covers the customer, admin and staff workflows described in the report. Permanent hosting, external delivery, a real online payment provider and complete product-photo curation still have release gates. Nothing was deployed by this development task. CARD/UPI are labelled demonstrations; COD is supported. Smart shopping primarily uses catalogue rules, statistics and pixel retrieval, with no verified live LLM response.

## Components and ownership

| Component | Local port | Owned data / responsibility |
| --- | ---: | --- |
| Eureka | 8761 | Registration and discovery |
| Gateway | 8080 | Public API routing, exact production CORS and health |
| Auth | 8081 | `shopease_auth`: users, OTP, profiles, staff, permissions, tasks and rewards |
| Product | 8082 | `shopease_product`: products/categories, visibility, stock, reviews, price history/approvals |
| Order | 8083 | `shopease_order`: quotes, checkout, orders/tracking, addresses, wishlist, returns and group splits |
| Payment | 8084 | `shopease_payment`: ledger, coupons, refunds, contribution receipts |
| Notification | 8085 | `shopease_notification`: in-app inbox, watchers, delivery queues |
| Recommendation | 8086 | `shopease_recommendation`: query history, assistant/gifts/recommendations, admin aggregation |

React runs at [localhost:5173/products](http://localhost:5173/products), forwarding `/api` to Gateway. Business routes use Eureka service names. Internal APIs require a service key and are not Gateway routes. No service executes the legacy application on 8087; its source and the original `ecommerce_db` remain preserved.

## Local setup on Windows

Requirements: Java 21+, Node 22.12+, Python and MySQL 8. Java 25 was used for the local checks. The existing Maven wrapper is `backend/mvnw.cmd`.

1. Install frontend dependencies with `npm ci` in `frontend`.
2. Use the existing migrated database. For a new machine, restore an approved seven-schema backup into an empty destination following the migration guide. Never overwrite native service writes with the old monolith-only dataset.
3. Supply local credentials through ignored `.local/application.properties` or environment variables. At minimum configure the datasource username/password and `services.internal-key` / `SERVICE_INTERNAL_KEY` (random, at least 32 bytes). The launcher persists a random JWT signing key when absent; retain the existing key when sessions should survive.
4. Before starting this revision against an older schema, back up all seven schemas and review the additive migrations:

```powershell
python tools/migrations/add_wishlist_preferences.py
python tools/migrations/add_catalog_visibility.py
# After reviewing the destination and backup, apply the required additive columns:
python tools/migrations/add_wishlist_preferences.py --apply
python tools/migrations/add_catalog_visibility.py --apply
./start-services.ps1 -Build
```

The launcher compiles with tests skipped; run the tests below separately. It leaves existing listeners running and verifies readiness. After changing a jar, stop only that verified project process before rebuilding/restarting it; Windows locks running jars. Logs, local credentials, backups and synthetic fixtures stay in ignored `.local/`.

Customers sign in at `/login`; admins/staff select **Admin / Staff**. There is no committed working default password. Bootstrap admin settings (`ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_EMAIL`) only create a new account when the username does not exist; never use them to overwrite a customer's credentials.

Development needs no `VITE_API_BASE_URL`: Vite proxies `/api` to port 8080. If an explicitly approved temporary tunnel is used for local preview, set `VITE_DEV_ALLOWED_HOSTS` to its exact hostname. A temporary tunnel is not permanent hosting.

## Verification

```powershell
# Run from the repository root; Java tests use isolated H2 fixtures.
foreach ($module in 'service-common','auth-service','product-service','order-service','payment-service','notification-service','recommendation-service') {
    ./backend/mvnw.cmd -B -f "services/$module/pom.xml" install
    if ($LASTEXITCODE -ne 0) { throw "Failed: $module" }
}
./backend/mvnw.cmd -B -f discovery-server/pom.xml test
./backend/mvnw.cmd -B -f api-gateway/pom.xml test
# Stateful Gateway tests require the separately restored rehearsal below.
python tools/migrations/verify_service_references.py
python tools/migrations/audit_migration_state.py --output .local/migration-audit.json
```

In `frontend`, run `npm test`, `npm run lint`, `npm run check:i18n` and `npm run build` with an explicit HTTPS Gateway API URL for the build. Existing lint warnings are tracked in the current report. `.github/workflows/verify.yml` prepares the same frontend/Java checks without deployment; it has not yet run on GitHub.

Gateway acceptance now refuses the preserved development database. Follow [the isolated rehearsal procedure](docs/ISOLATED_RELEASE_REHEARSAL.md): restore a separate MySQL instance on 33306 and run all eight components on 9080–9086/9761, with a dedicated private fixture directory. Acceptance creates synthetic accounts, staff applications and financial history only there, with external delivery and AI credentials disabled. The local catalogue suite reversibly hides explicitly named synthetic products, retains their IDs/history, and verifies restoration and purchase rejection. Admin Products provides Hide/Restore. Do not run these fixture suites against production.

## Images and catalogue maintenance

`ProductImage` accepts only exact reviewed identities from `frontend/src/utils/reviewedProductPhotos.json`. It does not guess product families, fall through to obsolete database URLs, or substitute generated product tiles. Failed or withheld images show an explicit unavailable state for historical/admin views; unverified products remain hidden from public listing and new purchases. All customer surfaces share this resolver.

[Release review](docs/RELEASE_PREPARATION.md), [historical recovery](docs/PRODUCT_CATALOG_RECOVERY.md), [rights register](tools/image-audit/image-rights-review.json) and [maintenance instructions](tools/image-audit/README.md) record decisions, sources, attribution and guarded rollback. `npm run build` checks the frontend publication policy first. Run `node tools/image-audit/check-images.mjs --commercial` and `node tools/image-audit/verify-gateway.mjs --release` for the current local candidate. The retired image-fetch/application scripts must not be replayed. All 1,938 archived image hashes are preserved; public Gateway legacy static-image aliases are closed while the 1,248 legacy backend files remain intact.

## Permanent deployment

Use the external managed-MySQL `render.yaml` / `render.managed.yaml` candidate for eight Java services. `render.self-hosted.yaml` is a separate alternative, not an additional Blueprint to apply to the same stack. Vercel uses root `frontend`, output `dist` and **`VITE_API_BASE_URL=https://<public-gateway-host>/api`**. Keep database, JWT, service keys and Brevo credentials backend-only. Brevo uses REST over HTTPS, not SMTP sockets.

See [managed deployment order, TLS, backup/restore and recovery](docs/MANAGED_MYSQL_DEPLOYMENT.md). Production uses validate-only schemas, private business services, exact HTTPS CORS, maintenance mode and paused external notification delivery. A native MySQL isolated restore and all eight Java processes were verified locally; Docker execution and an approved managed restore/staging test remain unverified. Do not create paid resources, cut over production, enable external sends or activate real payments without approval.

The retained Netlify fallback is manual-only, now requires an explicit approved Gateway URL, and uses Node 22. Its optional keepalive does nothing unless `GATEWAY_HEALTH_URL` is configured. It never defaults to the legacy hosted backend. Existing live hosting settings were not changed.
