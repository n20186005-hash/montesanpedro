# Monte de San Pedro — independent visitor guide

Three static Astro routes: Galician `/`, Spanish `/es/`, English `/en/`. Existing exact package versions and pnpm lock are retained. Node 24.21.0 / pnpm 12.4.2.

```sh
pnpm install --frozen-lockfile
pnpm check
npm run build
npx wrangler@4.144.0 deploy --dry-run
```

Cloudflare project `montesanpedro`; original static Astro/ASSETS Worker architecture. The Worker normalizes established HTTP/www entrances to HTTPS apex while retaining path/query, then delegates to ASSETS. Unknown URLs and explicit error aliases must remain HTTP 404/noindex. Sitemaps include only the three normal language routes.

Maps figures are a manual dated snapshot, never automatic synchronization or locally collected reviews. No individual review is reproduced. Park access, the closed lift and Cúpula Atlántica require separate checks. Current admission tariffs and facility schedules were not verified.

Two historical Commons photographs are served locally. Visible captions link exact sources and licences, dates and changes. Vickers guns: Contando Estrelas, 2015-08-02, CC BY-SA 2.0. Cúpula Atlántica: Diego Delso / delso.photo, 2015-09-25, CC BY-SA 4.0. Resized/recompressed derivatives retain their respective licences. No endorsement or blanket clearance of all depicted rights is claimed. The original social card is a stylised illustration.

Automatic GA4 and potential independent hosting measurement are disclosed. Maps is an outbound link. Previous offline caches retire when the browser receives the new service worker; no current offline guarantee is made.

Local validation is distinct from independent review, deployment and production acceptance. See `docs/QA-STATUS.md`.
