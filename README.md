# AIW Website

Website for AI-Ready Workforce, a Cornell research initiative focused on simulation-based assessment, evidence traces, and human review for AI-ready skills.

The earlier concept and variant routes were removed. The canonical site is:

- `https://ai-ready-workforce.ai.cornell.edu/` (GitHub Pages)

The production Vercel deployment (`ai-ready-workforce.vercel.app`) permanently redirects every path to the Cornell domain, so search engines index one site. Vercel preview deployments stay browsable and send `X-Robots-Tag: noindex`.

## Deployment

`SITE_CANONICAL_ORIGIN` controls where the Vercel redirects point (default `https://ai-ready-workforce.ai.cornell.edu`).

## SEO

- `src/lib/site-meta.ts` holds the canonical origin, site name, description and the page list used by `sitemap.xml`.
- `src/app/robots.ts` and `src/app/sitemap.ts` generate `robots.txt` and `sitemap.xml` at build time. Add new pages to `sitePages`.
- `src/app/layout.tsx` sets the title template, Open Graph and Twitter cards (`public/images/og-image.jpg`) and the JSON-LD structured data. Each page sets its own `alternates.canonical`.

GitHub Pages deploys from `Cornell-AI-Ready-Workforce/ai-ready-workforce.github.io` through `.github/workflows/pages.yml`. Before the custom domain is active, the workflow builds with `GITHUB_PAGES_BASE_PATH=/ai-ready-workforce.github.io` so the project Pages URL can load assets. After `https://ai-ready-workforce.ai.cornell.edu` is configured in GitHub Pages and Cornell DNS, set the repository variable `PAGES_CUSTOM_DOMAIN=true` so future builds target the domain root.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. If that port is already in use:

```bash
npm run dev -- --port 3001
```

## Project Structure

- `src/app/page.tsx` renders the current website.
- `src/components/landing/landing-page.tsx` contains the landing page content, motion, and layout.
- `src/components/landing/simulations.ts` lists the Tryout scenarios and the demo videos. Add a YouTube or Vimeo embed URL to a video's `embed` field to replace its "Coming soon" tile with a player.
- `public/images/cases/` holds static copies of the scenario artwork from the platform repository (`apps/app/components/tryout-library/art`).
- `src/components/ui/` keeps only the UI primitives used by the site.
- `public/images/` contains the active hero, assessment, logo, and team portrait assets.

## Scripts

- `npm run dev` starts the local development server.
- `npm run build` creates a production build.
- `npm run lint` runs ESLint checks.
