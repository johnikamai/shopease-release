# Lint review — 1 November 2026

55 baseline warnings were reviewed. **17 warnings were resolved; 38 remain (29 effect-state suggestions and 9 mixed-export/Fast Refresh warnings), with zero errors.** No rule was disabled, severity reduced or suppression added.

Thirteen missing-dependency warnings were fixed with stable callbacks or complete dependencies, including customer ID/role and translation changes. Saved-theme initialization now handles blocked storage without a redundant state effect. Price history resets per product and cancels obsolete requests. Coupon recommendations reset per subtotal instead of displaying the prior cart’s suggestion.

The retained effect suggestions primarily flag explicit loading/reset updates around external asynchronous requests, URL synchronization, dialog resets and editable drafts. These are bounded updates; this review does not claim all possible UI races are eliminated. A broader data-loading/state design would affect working flows and is not required to make this dependency migration pass. Mixed exports affect development Fast Refresh; splitting all context/helper exports was not necessary for production correctness. All warnings remain visible.

Frontend tests cover existing utilities plus actual page initialization in three locales, theme storage boundaries and empty/populated carts. Server rendering does **not** execute browser effects or certify mounted-browser interactions; staging/browser smoke testing remains required.

| Baseline location | Rule | Disposition |
|---|---|---|
| `src/pages/staff/StaffProfile.jsx:16` | `react-hooks(exhaustive-deps)` | Resolved: dependency/state-lifetime correction |
| `src/components/ThemeSwitcher.jsx:128` | `react(only-export-components)` | Retained: development module/export organization |
| `src/components/ThemeSwitcher.jsx:46` | `react(set-state-in-effect)` | Resolved: dependency/state-lifetime correction |
| `src/pages/admin/AdminGroupOrders.jsx:61` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/admin/AdminStaffTasks.jsx:31` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/GroupOrders.jsx:66` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/admin/AdminPayments.jsx:53` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/admin/AdminPayments.jsx:53` | `react-hooks(exhaustive-deps)` | Resolved: dependency/state-lifetime correction |
| `src/pages/admin/AdminReports.jsx:34` | `react-hooks(exhaustive-deps)` | Resolved: dependency/state-lifetime correction |
| `src/pages/staff/StaffDashboard.jsx:28` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/staff/StaffDashboard.jsx:28` | `react-hooks(exhaustive-deps)` | Resolved: dependency/state-lifetime correction |
| `src/pages/admin/AdminStaffApprovals.jsx:22` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/context/LanguageContext.jsx:112` | `react(only-export-components)` | Retained: development module/export organization |
| `src/context/LanguageContext.jsx:124` | `react(only-export-components)` | Retained: development module/export organization |
| `src/pages/admin/AdminProducts.jsx:51` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/admin/AdminProducts.jsx:51` | `react-hooks(exhaustive-deps)` | Resolved: dependency/state-lifetime correction |
| `src/context/CompareContext.jsx:145` | `react(only-export-components)` | Retained: development module/export organization |
| `src/pages/admin/AdminDashboard.jsx:59` | `react-hooks(exhaustive-deps)` | Resolved: dependency/state-lifetime correction |
| `src/components/ReviewAiSummary.jsx:50` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/staff/StaffApprovals.jsx:28` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/staff/StaffApprovals.jsx:28` | `react-hooks(exhaustive-deps)` | Resolved: dependency/state-lifetime correction |
| `src/context/CartContext.jsx:3` | `react(only-export-components)` | Retained: development module/export organization |
| `src/context/CartContext.jsx:3` | `react(only-export-components)` | Retained: development module/export organization |
| `src/context/CartContext.jsx:134` | `react(only-export-components)` | Retained: development module/export organization |
| `src/components/ReceiptModal.jsx:27` | `react(only-export-components)` | Retained: development module/export organization |
| `src/components/ReceiptModal.jsx:44` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/admin/AdminOrders.jsx:58` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/admin/AdminOrders.jsx:59` | `react-hooks(exhaustive-deps)` | Resolved: dependency/state-lifetime correction |
| `src/components/BudgetMode.jsx:27` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/Compare.jsx:151` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/components/PriceHistoryChart.jsx:17` | `react(set-state-in-effect)` | Resolved: dependency/state-lifetime correction |
| `src/pages/Cart.jsx:92` | `react(set-state-in-effect)` | Resolved: dependency/state-lifetime correction |
| `src/pages/Cart.jsx:101` | `react(set-state-in-effect)` | Resolved: dependency/state-lifetime correction |
| `src/components/BillSplitModal.jsx:74` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/components/ProductImage.jsx:4` | `react(only-export-components)` | Retained: development module/export organization |
| `src/pages/Account.jsx:95` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/Account.jsx:95` | `react-hooks(exhaustive-deps)` | Resolved: dependency/state-lifetime correction |
| `src/pages/admin/AdminCoupons.jsx:26` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/admin/AdminCustomers.jsx:45` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/admin/AdminCustomers.jsx:45` | `react-hooks(exhaustive-deps)` | Resolved: dependency/state-lifetime correction |
| `src/pages/admin/AdminStaff.jsx:73` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/WishlistPage.jsx:38` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/staff/StaffTasks.jsx:28` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/staff/StaffTasks.jsx:28` | `react-hooks(exhaustive-deps)` | Resolved: dependency/state-lifetime correction |
| `src/pages/admin/AdminCategories.jsx:30` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/admin/AdminCategories.jsx:30` | `react-hooks(exhaustive-deps)` | Resolved: dependency/state-lifetime correction |
| `src/pages/GroupOrderDetail.jsx:116` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/GroupOrderDetail.jsx:128` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/admin/AdminReviews.jsx:27` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/Orders.jsx:172` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/Orders.jsx:172` | `react-hooks(exhaustive-deps)` | Resolved: dependency/state-lifetime correction |
| `src/pages/ProductDetail.jsx:80` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/Products.jsx:156` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/Products.jsx:163` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
| `src/pages/Products.jsx:212` | `react(set-state-in-effect)` | Retained: bounded data-loading/reset effect; no suppression |
