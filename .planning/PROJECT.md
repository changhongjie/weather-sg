# Weather Can

## What This Is

Weather Can is a mobile-first progressive web app for checking the next 24 hours of Singapore-area weather. It blends multiple live forecast sources into a simple phone-friendly view of current conditions, hourly temperature, UV, AQI, rain risk, and source health.

The app is for quick personal use on a phone: open the link, scan the next-day risks, and decide when to go outside or take precautions.

## Core Value

The app must make the next 24 hours of weather, UV, AQI, and rain risk understandable within a few seconds on a phone.

## Requirements

### Validated

- ✓ Static PWA shell renders current conditions, risk summaries, hourly cards, source status, and install affordance — existing
- ✓ Weather aggregation blends Open-Meteo Best Match, GFS, ECMWF, MET Norway, Open-Meteo Air Quality, and Singapore 24h forecast context — existing
- ✓ Mobile trend UI separates temperature, UV, and AQI into horizontally scrollable charts with independent y-axes and shared hourly x-axis labels — existing
- ✓ UI uses 12-hour time labels, Geist Sans, and an icon-only refresh control suitable for mobile — existing
- ✓ Offline fallback shows the last cached forecast when live APIs fail — existing
- ✓ Playwright tests cover desktop and mobile rendering with mocked APIs — existing
- ✓ Static PWA is deployed on Vercel and reachable at `https://weather-trend-sg.vercel.app` — validated in Phase 1
- ✓ Vercel serves the app from the repository root with `/sw.js` freshness headers and local Geist Sans assets — validated in Phase 1
- ✓ Production mobile behavior is verified for overflow, chart scrolling, 12-hour labels, refresh, NEA range, geolocation denial, cached fallback, and source health — validated in Phase 2
- ✓ User-facing app references use Weather Can while stable technical identifiers remain unchanged — validated in Phase 4
- ✓ Mobile UI follows the supplied dark Singapore dashboard mockup while preserving live data and fallback behavior — validated in Phase 5

### Active

- [ ] Preserve mobile data readability as the default design constraint for future changes.

### Out of Scope

- Native iOS or Android apps — the PWA is enough for current personal phone access.
- User accounts or saved preferences — no current need for identity or server state.
- Backend weather proxy — browser-side API calls are sufficient until CORS, rate limits, or reliability prove otherwise.
- Paid hosting or paid analytics — current goal is free access with fast static delivery.
- Historical weather analytics — the current product is about the next 24 hours.

## Context

- v1.0 MVP shipped on 2026-04-18.
- The app is a vanilla HTML/CSS/JavaScript static PWA.
- Local development runs with `python3 -m http.server 4173` through `npm run dev`.
- Tests use Playwright and mock all external weather/image APIs.
- The app defaults to Singapore coordinates and optionally uses browser geolocation.
- The current deployment recommendation is Vercel Hobby because the user already has a Vercel account and the app is static.
- `vercel.json` already contains static headers for service worker freshness and `X-Content-Type-Options`.
- `assets/fonts/Geist-Variable.woff2` vendors Geist Sans locally so the app does not rely on a runtime font CDN.
- Phase 2 production smoke checks passed on 2026-04-18 from the Vercel origin with all six live sources rendering.
- Phase 3 hardening decision completed on 2026-04-18. No v1 backend proxy, analytics, manual location selection, or install-guidance work is required before milestone completion.
- Current planning focus is post-v1.1 follow-up selection.

## Constraints

- **Tech stack**: Keep the app static and dependency-light — it is already fast, simple, and easy to deploy.
- **Hosting**: Prefer free hosting — the immediate goal is phone access without recurring cost.
- **Performance**: Optimize for mobile load and scan speed — the app is used in short outdoor planning moments.
- **Data reliability**: Live data depends on third-party APIs — cached fallback must remain intact.
- **Compatibility**: Browser APIs like geolocation and service workers should fail gracefully — the app must still show Singapore default data when permission or APIs fail.
- **Testing**: Preserve Playwright coverage for mobile and desktop — chart and fallback regressions are easy to miss visually.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Use Vercel Hobby for hosting | Free, fast CDN-backed static hosting; user already has an account | ✓ Validated in Phase 1 |
| Keep the app vanilla/static | Current scope does not need a framework or server runtime | ✓ Good |
| Vendor Geist Sans locally | Keeps typography consistent and deployable as static assets | ✓ Good |
| Separate temperature, UV, and AQI charts | Independent y-axes make mobile chart values readable | ✓ Good |
| Use browser-side weather API requests | Simplest implementation; production smoke checks loaded all six live sources from Vercel origin | ✓ Acceptable for now |
| Use `https://weather-trend-sg.vercel.app` for production verification | Vercel assigned this production alias after Phase 1 deployment | ✓ Validated in Phase 2 |
| Defer production hardening additions | Phase 2 found no production failures that justify adding runtime complexity before v1 completion | ✓ Decided in Phase 3 |
| Preserve `weather-trend-sg` technical identifiers during rename | Existing Vercel, package, cache, and localStorage identifiers are stable deployment/runtime contracts | ✓ Decided in Phase 4 |
| Keep the mockup refresh static and vanilla | The dark dashboard refresh did not require a framework or build pipeline | ✓ Validated in Phase 5 |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? -> Move to Out of Scope with reason
2. Requirements validated? -> Move to Validated with phase reference
3. New requirements emerged? -> Add to Active
4. Decisions to log? -> Add to Key Decisions
5. "What This Is" still accurate? -> Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-04-19 after Phase 5 mockup UI refresh*
