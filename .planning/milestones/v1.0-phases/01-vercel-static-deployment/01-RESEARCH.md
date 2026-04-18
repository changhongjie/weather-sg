# Phase 1: Vercel Static Deployment - Research

**Researched:** 2026-04-17
**Status:** Complete

## Research Question

What does the executor need to know to deploy the existing static WeatherTrend SG PWA to Vercel cleanly, without changing the app architecture?

## Findings

### Vercel CLI Deployment Path

- Vercel's current CLI deploy docs say `vercel` / `vercel deploy` can deploy from the project root, and stdout is the deployment URL.
- The current "Deploying a project from the CLI" guide recommends `vercel link`, `vercel deploy` for preview, verification with `vercel curl`, and `vercel deploy --prod` for production.
- Vercel project settings can also be configured through `vercel.json` at the repository root.

Official references checked:
- `https://vercel.com/docs/cli/deploy` — last updated January 13, 2026.
- `https://vercel.com/docs/cli/deploying-from-cli` — last updated January 13, 2026.
- `https://vercel.com/docs/projects/deploy-from-cli` — last updated March 12, 2026.
- `https://vercel.com/docs/project-configuration/project-settings` — last updated January 21, 2026.

### Static Site Settings

WeatherTrend SG should remain a static site:

- Framework Preset: `Other`
- Root Directory: `.`
- Build Command: empty / none
- Output Directory: `.`
- Install Command: default is acceptable because `package.json` has Playwright and Geist dependencies, but the app shell itself is static.

The deployment plan should not introduce Next.js, React, serverless functions, edge functions, analytics, or a backend proxy.

### Required Production Checks

Before production deploy:

- `npm test` must pass.
- Required root static files must exist: `index.html`, `styles.css`, `app.js`, `sw.js`, `manifest.json`, `icon.svg`.
- Required font asset must exist: `assets/fonts/Geist-Variable.woff2`.
- `vercel.json` must preserve `/sw.js` cache freshness:
  - `Cache-Control: public, max-age=0, must-revalidate`

After production deploy:

- The final URL must be HTTPS and phone-accessible.
- The app shell must return HTML.
- Root static assets must return successful responses.
- `/sw.js` must return the configured `Cache-Control` header.
- The production URL must be recorded for Phase 2 mobile verification.

## Security Notes

The deployment does not introduce secrets, server code, authentication, storage, payments, or a new data trust boundary. The main risks are deployment exposure and stale service worker behavior. The plan should verify that the static deployment is public intentionally and that `/sw.js` is always fresh.

## Planning Recommendation

Use one sequential plan:

1. Validate static deployment readiness locally.
2. Deploy preview and production through Vercel.
3. Smoke-test production and record the final URL.

This phase is small enough that splitting into multiple execution plans would add coordination overhead without reducing risk.
