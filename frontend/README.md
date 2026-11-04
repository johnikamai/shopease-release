# ShopEase storefront

React 19 and Vite storefront for the six-service ShopEase API. Run `npm ci`, then `npm run dev`; `/api` is proxied to the local Gateway on port 8080. Node 22.12+ is required. Run `npm test`, `npm run lint`, `npm run check:i18n`, and `npm run build` before release.

Vercel: use repository root directory `frontend`, Vite, output `dist`, and `VITE_API_BASE_URL=https://<approved-public-gateway>/api`. This value is public build-time configuration; never put database, JWT, internal service, Brevo or payment secrets in any `VITE_*` variable. Rebuild after changing the API address. `vercel.json` preserves SPA deep links.

The build's `prebuild` step validates every published photo's reviewed rights status, attribution and hash and rejects extra photo files. The active manifest has 15 exact identities. Rights-held and retired images stay outside `public` and `dist`; do not restore them without new evidence. ProductImage is shared by detail, cards, cart, comparison, wishlist and recommendation views.

See [release verification and launch checklist](../docs/RELEASE_PREPARATION.md) and [repository setup](../README.md). CARD/UPI are demos when explicitly enabled in a test environment; production defaults to CASH only. Smart features use documented catalogue rules/statistics/retrieval, with no verified live LLM integration. Hosting and real transactions need owner approval.

## Original template notes

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
