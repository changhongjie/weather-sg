# Phase 1: Vercel Static Deployment - Context

**Gathered:** 2026-04-17
**Status:** Ready for planning

<domain>
## Phase Boundary

Phase 1 delivers a public HTTPS deployment of the existing static WeatherTrend SG PWA on Vercel, with tests passing before deploy and static assets served correctly after deploy. It does not add product features, redesign mobile UI, introduce analytics, add a backend proxy, or validate the full production mobile experience; those are Phase 2 or later.

</domain>

<decisions>
## Implementation Decisions

### Deployment Target
- **D-01:** Deploy to Vercel Hobby because it is free for personal projects, fast for static assets, and the user already has a Vercel account.
- **D-02:** Treat the app as a static site, not a framework app. Use repository root as the output directory and avoid a build step unless Vercel requires a minimal command.
- **D-03:** Prefer Vercel CLI or dashboard deployment over changing app architecture. The deployment plan should not introduce Next.js, React, or server functions.

### Pre-Deploy Validation
- **D-04:** `npm test` must pass before deployment.
- **D-05:** Confirm `vercel.json` remains compatible with static hosting and preserves `/sw.js` freshness headers.
- **D-06:** Confirm required static assets exist before deploy: `index.html`, `styles.css`, `app.js`, `sw.js`, `manifest.json`, `icon.svg`, and `assets/fonts/Geist-Variable.woff2`.

### Production Smoke Check
- **D-07:** After deployment, verify the production URL returns the app shell over HTTPS.
- **D-08:** Verify static assets load from the production URL, especially Geist Sans and `/sw.js`.
- **D-09:** Verify `/sw.js` response includes `Cache-Control: public, max-age=0, must-revalidate`.
- **D-10:** Record the final production URL for Phase 2 mobile verification.

### Scope Boundaries
- **D-11:** Do not add analytics in Phase 1. Production health and usage tracking are Phase 3 decisions unless deployment fails without them.
- **D-12:** Do not add a backend weather proxy in Phase 1. Browser-side API calls remain the chosen architecture until production verification proves otherwise.
- **D-13:** Do not change UI behavior in Phase 1 unless a deployment-only bug prevents the app from loading.

### the agent's Discretion
- The agent may choose Vercel CLI or Vercel dashboard guidance depending on available authentication.
- The agent may use Vercel preview deployment first if production deploy needs confirmation.
- The agent may add minimal deployment documentation if it clarifies the final URL or exact Vercel settings.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Scope
- `.planning/PROJECT.md` — Product boundary, constraints, and Vercel Hobby hosting decision.
- `.planning/REQUIREMENTS.md` — Phase 1 requirements: DEPL-01 through DEPL-04 and RELY-04.
- `.planning/ROADMAP.md` — Phase 1 goal, success criteria, and handoff to Phase 2.
- `.planning/research/STACK.md` — Static PWA and Vercel deployment recommendation.
- `.planning/research/SUMMARY.md` — Deployment-first roadmap implication.

### Deployment Files
- `README.md` — Current local run/test instructions and recommended Vercel settings.
- `vercel.json` — Static headers for `/sw.js` freshness and `X-Content-Type-Options`.
- `package.json` — Test script and static dev server script.
- `sw.js` — Service worker registration target whose production cache behavior must be verified.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `vercel.json`: Already configures `/sw.js` with `Cache-Control: public, max-age=0, must-revalidate` and global `X-Content-Type-Options: nosniff`.
- `package.json`: Provides `npm test`, which runs the Playwright suite, and `npm run dev`, which starts a static server.
- `assets/fonts/Geist-Variable.woff2`: Local Geist Sans asset that must deploy with static files.
- `tests/weather.spec.js`: Existing mocked API browser tests cover desktop and mobile rendering before deployment.

### Established Patterns
- The app is static and framework-free; deployment should preserve that.
- External weather APIs are called from `app.js` in the browser.
- Service worker registration happens from `app.js` and depends on `/sw.js` being served at the site root.
- Static paths are root-relative (`/styles.css`, `/app.js`, `/assets/fonts/...`), so production must serve from domain root or compatible routing.

### Integration Points
- Vercel project settings connect at the repository root.
- Production verification should inspect the deployed URL, `/sw.js`, and static asset paths.
- Phase 2 starts from the production URL recorded in this phase.

</code_context>

<specifics>
## Specific Ideas

- Keep the deployment free and fast.
- Use Vercel because the user already has a Vercel account.
- Keep the app static; do not migrate to a framework for hosting.
- The final output of this phase should be a phone-accessible production URL.

</specifics>

<deferred>
## Deferred Ideas

- Production mobile flow verification — Phase 2.
- Basic production analytics or health metrics — Phase 3 decision.
- Backend weather proxy or edge function — Phase 3 decision if browser-side API access is unreliable.
- Manual location selection or install guidance improvements — v2 product enhancements.

</deferred>

---

*Phase: 01-vercel-static-deployment*
*Context gathered: 2026-04-17*

