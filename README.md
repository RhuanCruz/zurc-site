# zurc-site

Personal site of Rhuan Cruz, live at https://zurc.app. Next.js (App Router) + Tailwind, exported as static files and served by a Cloudflare Worker (`wrangler.jsonc`). Every push to `main` deploys through `.github/workflows/deploy.yml`, which needs the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repo secrets.

Project previews in `public/previews` are static WebP screenshots generated with Playwright.

```
npm install
npm run dev
```
