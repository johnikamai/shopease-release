# ShopEase service architecture

Current architecture: six business owners plus Gateway/Eureka. See [the current report](docs/FINAL_DEVELOPMENT_REPORT.md) for actual acceptance and remaining release gates. Earlier diagrams describing two active services or a runtime monolith are historical.

| Gateway prefix | Owner |
| --- | --- |
| `/api/auth`, `/api/customers`, `/api/staff`, `/api/admin/staff` identity/tasks | Auth |
| `/api/products`, `/api/categories`, `/api/reviews`, `/api/restock-requests`, `/api/compatibility`, `/api/admin/catalog`, stock alerts and price approvals | Product |
| `/api/orders`, `/api/addresses`, `/api/wishlist`, `/api/returns`, `/api/group-orders`, `/api/admin/group-orders` | Order |
| `/api/payments`, `/api/coupons` | Payment; payment-status commands route to Order for coordination |
| `/api/notifications` | Notification |
| `/api/recommendations`, `/api/assistant`, `/api/gift-finder`, product recommendations and admin report aggregation | Recommendation |

Route ordering preserves overlapping product-recommendation, staff-approval and admin-report paths. `api-gateway/src/main/resources/application.yml` is authoritative; Gateway tests check native `X-ShopEase-Backend` ownership. `/internal/**` is never forwarded publicly. Shared internal keys are checked by the common filter; downstream services revalidate JWT identity and current permissions with Auth.

Each service owns one `shopease_*` schema, without cross-schema JPA joins. Scalar external IDs resolve through service DTOs. Internal HTTP clients use connection/read timeouts and Eureka names. Checkout coordinates idempotent inventory reservation, payment receipts and compensation; durable outboxes/inboxes deliver events with replay protection. The Windows runtime verifies eight health endpoints and all six Eureka registrations. Local legacy port 8087 stays stopped, with its code/data preserved.

Frontend routes are split into deferred page chunks; the catalogue renders 36 cards initially. Customer quotes and order/payment amounts are authoritative in Order/Payment, while browser bundle/budget previews use the same documented tiers and exact displayed paise. Hidden products remain retrievable for history; public listing/search/recommendation feeds exclude them, and Order/Inventory reject new purchases. Admin visibility changes lock the owned Product row and do not delete it.

See README for ports/startup and `docs/MANAGED_MYSQL_DEPLOYMENT.md` for persistent deployment. Docker/approved staging execution, real online payments and live provider delivery remain release gates, not properties inferred from controller presence.
