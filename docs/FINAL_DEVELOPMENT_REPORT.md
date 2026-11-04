# Final development report — 29 October 2026

> Current state: [release verification and launch checklist](RELEASE_PREPARATION.md) records 15 visible products, 442 remaining identity/photo candidates and 27 separate packaging-rights holds. Its fresh results supersede current counts and test totals below; this development report remains historical.

**Local acceptance passes after the repairs below. The entire commercial release is not complete:** photo curation/rights, Docker execution, approved cloud staging/restore, external delivery and any real online payment provider remain outstanding. No production resource, data, credential, external email/SMS or real payment was changed.

Work stayed on `feature/microservices-migration`, starting at `d8f98e2`. `main` remains `228475944356dcb36241e902000d9187b357360d`. The initial checkout had three user changes (Gateway CORS, frontend API base and Vite proxy); they were preserved. The two frontend changes were reviewed and extended with regression coverage. The existing Gateway tunnel/CORS edit remains uncommitted and unchanged by this task. No push or deployment was performed.

## Implemented repairs

- Product visibility is reversible: public listing/catalogue/search/recommendation feeds exclude hidden products; admin inventory includes them; Order quotes and Inventory reservations reject new purchases. Existing IDs, stock records, orders, payments and historical product reads remain available. Admin Products has working Hide/Restore controls.
- Product writes reject missing names/categories, invalid prices and negative stock. Brand/specifications updates persist, omitted fields remain preserved for older clients, and the catalogue includes recorded metadata for filters/comparison. Admin can edit specifications and clear a brand explicitly.
- Price history selects the latest 90 records, then presents them chronologically, with deterministic ID ordering for equal timestamps. A regression fixture with 95 changes verifies the window.
- Removed unsupported category specifications, manufacturer contacts/origin and blanket warranty promises from product detail. Q&A preserves negative waterproof wording instead of turning it into a positive claim. Assistant explanations no longer invent CPUs/SSD, performance or customer satisfaction; Gift Finder avoids substring collisions such as cat/category and generic kitchen gadget/tech. Rules mode is labelled. OTP email templates retain ShopEase branding.
- Photo lookup repairs 16 accented names, shares a curated → stored → placeholder chain across surfaces and visual retrieval, keeps useful original photos and excludes known generated seed tiles. Forty-five explicit reviewed corrections apply to 44 catalogue products. No unrelated/random replacement assets were downloaded.
- Route splitting reduced the main JavaScript file from approximately 1.33 MB to approximately **487 KB** (about 139 KB gzip); deferred admin chart code is approximately 363 KB. The build no longer reports a >500 KB JavaScript chunk warning. Catalogue renders 36 cards initially with Show more, rather than 1,222 card trees. Fashion no longer matches every product containing a subcategory.
- Fixed missing mobile guest sign-in, signed-in header overflow, mobile account navigation, staff Dashboard links and footer grocery category. Staff load/save failures now display errors and recovery controls instead of indefinite loading.
- Preserved the same-origin local Vite `/api` proxy, restricted optional development hosts, and retained strict production HTTPS API validation. The manual Netlify fallback now uses Node 22 and requires an explicit Gateway URL; optional keepalive is off without configuration and never defaults to the legacy host. Image-application tooling defaults to local plan-only operation. Added CI checks without deployment.
- Replaced stale README/architecture guidance and marked older documentation historical. Current feature and image audits state their evidence and limits.

## Fresh automated results

| Module / check | Final result |
| --- | --- |
| service-common | 4 Java tests; 0 failures, 0 errors, 0 skipped; packaged successfully |
| auth-service | 23 Java tests; 0 failures, 0 errors, 0 skipped; packaged successfully |
| product-service | 45 Java tests; 0 failures, 0 errors, 0 skipped; packaged successfully |
| order-service | 58 Java tests; 0 failures, 0 errors, 0 skipped; packaged successfully |
| payment-service | 5 Java tests; 0 failures, 0 errors, 0 skipped; packaged successfully |
| notification-service | 4 Java tests; 0 failures, 0 errors, 0 skipped; packaged successfully |
| recommendation-service | 57 Java tests; 0 failures, 0 errors, 0 skipped; packaged successfully |
| **Java total** | **196 tests passed** |
| Gateway / Eureka | Both compiled/packaged and test goals succeeded; these modules contain **zero Java test cases** |
| Frontend | **44 tests passed**, zero failed; lint exit 0; translation check passed; production build passed with an explicit HTTPS API URL |
| Frontend lint | **103 warnings**, no lint errors; primarily hook dependencies/effect usage and unused imports/variables remain as maintenance work |
| Gateway integration | **15 suites passed**, exit 0; **257 logged PASS checks** in the final combined run |
| Runtime | All eight components actuator UP; six business owners registered UP; frontend proxy reached Product; legacy 8087 unavailable |
| Images | 1,138 selected local paths returned image HTTP responses, exist in source/build and match build bytes; zero path failures |
| Deployment configuration | Current official Render schema and custom ownership/security checks passed; local production-profile dynamic-port/Eureka/CORS probe passed |
| Additive migration | Applied only to backed-up local Product schema; repeat plan was idempotent and made no changes |
| GitHub CI | Workflow prepared; **not run on GitHub** because no push occurred |
| Docker / real cloud staging | **Not run**; Docker absent and no approved staging resources provided |

Logged PASS checks include expected 401/403/404/409 responses and asynchronous polling, so they are not additional unit tests.

The exact final Gateway suite set:

| Suite | Result and exercised workflow |
| --- | --- |
| Auth | PASS: registration/OTP/login/profile, reset revocation, ordinary customer cannot self-create admin, downstream identity validation |
| Account cleanup | PASS: disposable account cleanup across owners; protected history retained |
| Staff lifecycle | PASS: application/admin notification/pending list/approval/rejection, assigned permissions, login/dashboard, immediate revocation and audit |
| Product | PASS: catalogue/fuzzy search/categories/reviews/images, admin writes, reservation retry/compensation and price approvals |
| Order | PASS: quote/checkout idempotency, receipt, order history/tracking/cancellation, stock restoration, addresses/wishlist |
| Group | PASS: two customer accounts, nonmember restrictions, invitation/join/remove/rejoin, shared cart, exact equal/custom split, confirmations/lock, host checkout and settlement/status notices |
| Cart parity | PASS: production frontend helpers vs actual Order quotes/orders, Payment totals and receipts, bundle/coupon/tax/shipping rounding |
| Payment | PASS: COD ledger, admin collection, fulfilment, paid return/refund and receipts |
| Unpaid return | PASS: unpaid COD return yields consistent CANCELLED ledger state, no refund of uncollected money |
| Notification | PASS: durable event replay once, owned inbox/read state and customer isolation |
| Wishlist alerts | PASS: price/restock pipeline and event ownership |
| Smart features | PASS: public compatibility/Q&A/history, preferences across logins, target thresholds/opt-outs and ownership |
| Recommendation | PASS: personalized/taste profile, assistant/gifts and original admin report contracts |
| Gateway routes/health | PASS: native owners and `/api/health`; no legacy fallback |
| Catalogue visibility/validation | PASS: admin-only hide/restore, real metadata, invalid write rejection, hidden search/checkout rejection; synthetic rows retained |

Initial failures were not hidden: the old frontend direct-Gateway expectation failed once against the existing `/api` proxy change and was corrected. Translation validation exposed missing/unused strings and passed after cleanup. A Recommendation package attempt failed because Windows held the running jar; tests had passed, and the package/restart succeeded after stopping the verified project process. A synthetic task setup used the wrong enum before retry; the unused test staff account was suspended. These are resolved execution/setup failures, not failed final acceptance suites.

## Browser evidence

Fresh React checks exercised typo search (ten results), actual file-chooser image retrieval (Earbuds first), product detail/warranty/Q&A/review digest, unknown compatibility, the real two-point price graph, bundle addition, coupon/budget totals, comparison/verdict, personalized rail, persisted wishlist settings, customer/admin/staff sign-in, admin dashboard/visibility controls and a staff task saved COMPLETED across a full refresh. The permission-restricted staff account could not open Approvals and was suspended after the test. No real employee was changed.

Observed amounts: three goods ₹3,597; original bundle preview saves ₹359.70; WELCOME10 quote totals **₹3,438.01**, with **₹561.99** left from ₹4,000. Wishlist target **₹1,000** and restock **Off** survived full reload. Price history showed recorded **₹100 → ₹80**, a 20% drop. Admin Hide → Restore → Hide was exercised on the hidden synthetic price-history product.

Widths checked: **390×844 mobile**, **768×1024 tablet**, **1280×900 desktop**. The originally observed 474px mobile document overflow was repaired; recheck document widths were 375px at 390px viewport and 753px at 768px viewport. The normal viewport override was cleared afterward. These are targeted checks, not every page/device/browser combination or an accessibility certification. Full customer order/return/group workflows were rerun through Gateway automation; not every final submit button was rerun manually in React.

Private screenshots: `.local/final-development/browser/` (`image-search-match`, `mobile-menu`, `mobile-product`, `recorded-price-history`, `comparison-verdict`, `coupon-budget-cart`, `wishlist-persisted`, `assistant-grounded`, `staff-task-complete`, `admin-hidden-catalogue`). No credentials/tokens are stored in tracked reports. The public catalogue tab remains available for review.

## Data preservation

A new consistent export of **all seven schemas**, 1,978,309 bytes, was created before changes in ignored `.local/final-development/backup/`; its SHA256 manifest was rechecked successfully. It contains private data/password hashes and still needs encryption/off-host retention before cutover. No restore, reset or production operation occurred.

Final read-only checks: 33 legacy source tables, 33 originally migrated tables, **zero missing original IDs**, unchanged original source aggregate fingerprint, **zero native Order/Payment mismatches**, **zero undelivered Product/Order/Payment outbox rows**, and all **11 relationship checks with zero orphans**. Full current inventory: **89 tables across seven schemas**. `staff_permissions` has no scalar-ID audit and had zero original source rows; this is not an invented row-level comparison.

All **1,317 final product rows** remain stored. Public catalogue has **1,222 products**; **95 explicitly named synthetic fixtures** are hidden. The original 76 retained verification products were hidden rather than deleted; additional local test financial/group/task/history records remain for audit. Only the additive `products.storefront_hidden` column was introduced by this task. Existing wishlist preference columns from earlier work were retained. A hidden fixture still resolves for history but cannot be newly purchased. Normal original customer/product/order/payment records were not deleted.

## Deployment preparation and remaining gates

The [managed MySQL guide](MANAGED_MYSQL_DEPLOYMENT.md) specifies the existing topology, per-schema credentials, private Eureka/business services, public Gateway, dynamic ports, TLS, exact CORS, health, backed-up restore/migration order and rollback without overwriting newer financial writes. Existing Render candidates are schema-valid; they were not applied. Vercel's exact public variable remains **`VITE_API_BASE_URL=https://<gateway-host>/api`**. Brevo uses backend-only `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`, `BREVO_SENDER_NAME` and REST HTTPS, not SMTP sockets. Local notification workers were explicitly paused and provider keys absent during tests.

The temporary production-profile probe on loopback 18180 verified Product through Eureka and health, accepted two configured HTTPS origins and rejected an unapproved Vercel origin and localhost with 403. It was stopped. Render private DNS, real provider MySQL TLS/grants/restore and public HTTPS browser acceptance remain untested. Approximate eight-service compute is $200/month plus managed database/backups/network/workspace/tax and any paid Vercel plan; obtain current quotes and billing approval before resource creation.

Remaining requirements and limits:

1. **Product images/data:** 63 placeholders still need suitable photos; all unreviewed exact-brand/variant matches, manufacturer accuracy and image usage rights need curation/approval. File/path success does not establish these. The feature audit deliberately marks full-catalogue image search partial.
2. **Permanent hosting:** approved provider/account/plan and isolated staging database are needed. Docker runtime is unavailable here. No live deployment, paid resource, DNS/credential change, restore or production cutover was performed. Encrypt/off-host the backup and test actual restore before release.
3. **External email/SMS:** provider credentials, approved recipients and explicit send approval are needed. In-app delivery is verified; provider acceptance/inbox delivery/rate-limit/retry behaviour is not. OTP templates now use ShopEase branding; actual delivered rendering still needs provider-stage review.
4. **Online payments:** CARD/UPI remain explicit demos, production-disabled by default. For a real provider, first choose it and obtain sandbox keys; create payments server-side from the stored order amount, verify signed webhooks/idempotency, reconcile captures/refunds and test failures before activation. No unverified adapter or fake real-charge status was added. COD and host-paid group debts remain supported; group shares are not independent real charges.
5. **AI:** current rules/statistics/pixel retrieval are verified. Optional model credentials and live grounding/quality tests remain untested; no trained-model capability is claimed.
6. **Maintainability/coverage:** 103 lint warnings remain; no load/HA, multi-instance worker, penetration, full accessibility or every-browser certification. CI is prepared but has not run remotely. Historical synthetic financial data is intentionally retained and not real commercial revenue.

Use the prioritized [checklist](FINAL_DEVELOPMENT_CHECKLIST.md), [15-feature evidence table](SMART_FEATURE_AUDIT.md) and [image audit](PRODUCT_IMAGE_AUDIT.md). Approval is still required before deploying, enabling real external delivery/payments or touching production. Local fixes/tests are completed to the scope recorded above; the unresolved release gates are not labelled complete.
