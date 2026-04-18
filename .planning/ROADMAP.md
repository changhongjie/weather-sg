# Roadmap: WeatherTrend SG

**Created:** 2026-04-17
**Granularity:** Coarse
**Mode:** YOLO

## Summary

| Phase | Status | Goal | Requirements |
|-------|--------|------|--------------|
| 1 | Complete | Deploy the static PWA to Vercel and make it reachable from a phone | DEPL-01, DEPL-02, DEPL-03, DEPL-04, RELY-04 |
| 2 | Complete | Verify the deployed mobile experience end-to-end | MOBL-01, MOBL-02, MOBL-03, MOBL-04, MOBL-05, RELY-01, RELY-02, RELY-03 |
| 3 | Complete | Decide whether production hardening is needed after real use | v2 discovery |

**Coverage:** 13/13 v1 requirements mapped.

## Phase 1: Vercel Static Deployment

- [x] Phase 1: Vercel Static Deployment (completed 2026-04-17)

**Status:** Complete

**Completed:** 2026-04-17

**Production URL:** https://weather-trend-sg.vercel.app

**Goal:** Deploy WeatherTrend SG to a public HTTPS Vercel URL with static hosting settings and passing tests.

**Requirements:** DEPL-01, DEPL-02, DEPL-03, DEPL-04, RELY-04

**UI hint:** no

**Success Criteria:**
1. `npm test` passes before deployment.
2. Vercel project deploys from the repository root without a build step.
3. Production URL serves `index.html`, `styles.css`, `app.js`, `sw.js`, manifest, icons, and Geist Sans assets.
4. `/sw.js` response includes the configured freshness header.
5. The production URL opens successfully on a phone.

**Likely Tasks:**
- Confirm `vercel.json` is compatible with static hosting.
- Deploy via Vercel CLI or dashboard.
- Record the production URL.
- Run a quick production smoke test.

## Phase 2: Production Mobile Verification

- [x] Phase 2: Production Mobile Verification (completed 2026-04-18)

**Status:** Complete

**Completed:** 2026-04-18

**Goal:** Confirm the deployed app delivers the intended mobile weather experience under real production conditions.

**Requirements:** MOBL-01, MOBL-02, MOBL-03, MOBL-04, MOBL-05, RELY-01, RELY-02, RELY-03

**UI hint:** yes

**Success Criteria:**
1. Mobile viewport has no page-level horizontal overflow.
2. Temperature, UV, and AQI charts scroll horizontally and keep readable independent y-axis values.
3. Hour labels use 12-hour format in both charts and hourly cards.
4. Top-right refresh icon triggers a forecast reload without layout shift.
5. Singapore local forecast range appears in the top condition card when available.
6. Denied geolocation still loads Singapore default forecast.
7. Simulated live API failure after one successful load shows saved forecast and source health context.

**Likely Tasks:**
- Test production URL in browser mobile emulation and on phone.
- Verify browser console has no app errors.
- Verify network requests succeed from production origin.
- Capture any production-only issues as follow-up tasks.

## Phase 3: Production Hardening Decision

- [x] Phase 3: Production Hardening Decision (completed 2026-04-18)

**Status:** Complete

**Completed:** 2026-04-18

**Goal:** Review real usage and decide whether to add observability, a backend proxy, manual location selection, or install guidance.

**Requirements:** v2 discovery only

**UI hint:** maybe

**Success Criteria:**
1. Production issues from Phase 2 are classified as must-fix, defer, or out of scope.
2. Owner decides whether browser-side API calls remain acceptable.
3. Any new v1 requirements are added to `REQUIREMENTS.md` before implementation.

**Likely Tasks:**
- Review mobile use after deployment.
- Decide if Vercel Web Analytics or another lightweight metric is needed.
- Decide if API proxying is justified.
- Decide if manual location selection is needed.

## Requirement Coverage

| Requirement | Phase | Status |
|-------------|-------|--------|
| DEPL-01 | Phase 1 | Complete |
| DEPL-02 | Phase 1 | Complete |
| DEPL-03 | Phase 1 | Complete |
| DEPL-04 | Phase 1 | Complete |
| RELY-04 | Phase 1 | Complete |
| MOBL-01 | Phase 2 | Complete |
| MOBL-02 | Phase 2 | Complete |
| MOBL-03 | Phase 2 | Complete |
| MOBL-04 | Phase 2 | Complete |
| MOBL-05 | Phase 2 | Complete |
| RELY-01 | Phase 2 | Complete |
| RELY-02 | Phase 2 | Complete |
| RELY-03 | Phase 2 | Complete |

---
*Roadmap created: 2026-04-17*
*Last updated: 2026-04-18 after Phase 3 completion*
