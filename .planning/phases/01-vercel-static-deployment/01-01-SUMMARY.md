---
phase: 01-vercel-static-deployment
plan: "01"
subsystem: infra
tags: [vercel, static-hosting, pwa, deployment]

requires: []
provides:
  - Public HTTPS Vercel production URL for WeatherTrend SG
  - Static deployment smoke-check record
  - Phase 2 production URL handoff
affects: [production-mobile-verification, deployment, pwa]

tech-stack:
  added: []
  patterns:
    - Static Vercel hosting from repository root
    - Service worker freshness verified through production response headers

key-files:
  created:
    - .planning/phases/01-vercel-static-deployment/01-DEPLOYMENT.md
  modified:
    - .gitignore
    - .planning/STATE.md

key-decisions:
  - "Deploy WeatherTrend SG to Vercel as a static site from the repository root."
  - "Use https://weather-trend-sg.vercel.app as the production URL for Phase 2 verification."
  - "Keep .vercel link metadata local and ignored."

patterns-established:
  - "Record production deployment settings and smoke checks in the phase deployment handoff."
  - "Verify /sw.js freshness headers after production deploy."

requirements-completed:
  - DEPL-01
  - DEPL-02
  - DEPL-03
  - DEPL-04
  - RELY-04

duration: 9 min
completed: 2026-04-17
---

# Phase 01 Plan 01: Vercel Static Deployment Summary

**Static Vercel production deployment with verified app shell, assets, Geist Sans, and service-worker freshness**

## Performance

- **Duration:** 9 min
- **Started:** 2026-04-17T13:50:23Z
- **Completed:** 2026-04-17T13:59:09Z
- **Tasks:** 4 completed
- **Files modified:** 3

## Accomplishments

- Deployed WeatherTrend SG to Vercel under the `changhongjies-projects` scope.
- Verified the production alias: https://weather-trend-sg.vercel.app
- Confirmed production responses for `/`, `/styles.css`, `/app.js`, `/manifest.json`, `/icon.svg`, `/assets/fonts/Geist-Variable.woff2`, and `/sw.js`.
- Confirmed `/sw.js` returns `Cache-Control: public, max-age=0, must-revalidate`.
- Recorded the production URL and smoke-check results for Phase 2.

## Task Commits

Each file-changing task was committed atomically:

1. **Task 1: Validate static deployment readiness** - no commit; verification-only task. `npm test` passed with 4 tests.
2. **Task 2: Deploy preview and production on Vercel** - `7e473b3` (chore)
3. **Task 3: Smoke-test production and record handoff URL** - `ef4286c` (docs)

**Plan metadata:** pending in final metadata commit.

## Files Created/Modified

- `.planning/phases/01-vercel-static-deployment/01-DEPLOYMENT.md` - Production URL, Vercel settings, smoke checks, and Phase 2 handoff.
- `.gitignore` - Ignores `.vercel` project link metadata.
- `.planning/STATE.md` - Updated by GSD phase execution tracking.

## Decisions Made

- Used the Vercel project `changhongjies-projects/weather-trend-sg`.
- Used `https://weather-trend-sg.vercel.app` as the canonical production URL because Vercel assigned it as a production alias.
- Kept `.vercel/project.json` local and untracked because it contains account-specific Vercel link metadata.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Used cached Vercel CLI after npm registry DNS failures**
- **Found during:** Task 2 (Deploy preview and production on Vercel)
- **Issue:** `npx vercel@latest` succeeded for authentication but later npm registry DNS resolution failed.
- **Fix:** Reused the locally downloaded Vercel CLI entrypoint at `/Users/hongjie/.npm/_npx/67eb4586ca667318/node_modules/vercel/dist/index.js`.
- **Files modified:** None.
- **Verification:** `vercel whoami` returned `changhongjie` when run through the cached CLI.
- **Committed in:** N/A, no file change.

**2. [Rule 3 - Blocking] Allowed Vercel CLI to add `.vercel` to `.gitignore`**
- **Found during:** Task 2 (Deploy preview and production on Vercel)
- **Issue:** `vercel link` generated local `.vercel/project.json`; committing it would expose account-specific project metadata.
- **Fix:** Kept the CLI-added `.vercel` ignore rule and did not commit `.vercel/project.json`.
- **Files modified:** `.gitignore`
- **Verification:** `git status --short -- .vercel/project.json` produced no staged or tracked file.
- **Committed in:** `7e473b3`

---

**Total deviations:** 2 auto-fixed (2 blocking)
**Impact on plan:** Both fixes preserved the intended deployment path without changing app behavior or architecture.

## Issues Encountered

- Vercel authentication required a browser device-flow login. Completed successfully, and `vercel whoami` returned `changhongjie`.
- The sandbox initially blocked DNS access to Vercel and npm in non-escalated commands. Re-running Vercel network operations with approved escalation resolved it.

## Authentication Gates

- Vercel login device flow completed successfully.
- Authenticated account: `changhongjie`
- Deployment scope: `changhongjies-projects`

## User Setup Required

None - Vercel authentication was completed during execution and no additional external service configuration is required.

## Next Phase Readiness

Phase 2 can use `https://weather-trend-sg.vercel.app` for production mobile verification.

---
*Phase: 01-vercel-static-deployment*
*Completed: 2026-04-17*

## Self-Check: PASSED

- `npm test` passed with 4 tests.
- Production URL starts with `https://`.
- Production app shell and required static assets returned HTTP 200.
- Production `/sw.js` returned `Cache-Control: public, max-age=0, must-revalidate`.
- `01-DEPLOYMENT.md` contains the Phase 2 production URL handoff.
