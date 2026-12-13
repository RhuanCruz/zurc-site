# zurc-site

Personal site of Rhuan Cruz, live at https://zurc.app. Next.js (App Router) + Tailwind, exported as static files and served by a Cloudflare Worker (`wrangler.jsonc`). Auto-deploy uses Cloudflare Workers Builds: in Workers & Pages › zurc-site › Settings › Build, connect `RhuanCruz/zurc-site` on `main` with build command `npm run build` and deploy command `npx wrangler deploy`. By hand: `npm run build && npx wrangler deploy`.

Project previews in `public/previews` are static WebP screenshots generated with Playwright.

```
npm install
npm run dev
```
