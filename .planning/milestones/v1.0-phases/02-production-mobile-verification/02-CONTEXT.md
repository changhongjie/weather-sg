# Phase 2: Production Mobile Verification - Context

**Gathered:** 2026-04-18
**Status:** Ready for planning

<domain>
## Phase Boundary

Phase 2 verifies the already-deployed WeatherTrend SG mobile experience under production conditions. It confirms the production URL loads on mobile, charts remain readable and scrollable, refresh works without layout shift, Singapore local context appears when available, geolocation denial falls back to Singapore, and saved forecasts plus source health context remain understandable when live APIs fail. This phase may capture bugs and small verification-blocking fixes, but it does not rename the app, redesign the UI, add analytics, introduce a backend proxy, or add new product capabilities.

</domain>

<decisions>
## Implementation Decisions

### Verification Scope
- **D-01:** Treat Phase 2 as production verification first. The planner should prioritize tests and checks against `https://weather-trend-sg.vercel.app`.
- **D-02:** Confirm all Phase 2 roadmap success criteria directly: no mobile horizontal overflow, independent horizontal chart scrolling, 12-hour labels, refresh icon behavior, NEA temperature range in the condition card, denied geolocation fallback, and cached forecast behavior after live API failure.
- **D-03:** Do not fold product-change todos into this phase. The pending rename and mockup UI refresh todos were reviewed and deferred because they change the product rather than verify the deployed experience.

### Test Method
- **D-04:** Use Playwright as the primary repeatable verification tool because the repository already has desktop and mobile projects with mocked API coverage.
- **D-05:** Add or extend tests only where they directly prove Phase 2 requirements. Avoid broad refactors or framework changes.
- **D-06:** Manual or browser-assisted production checks are appropriate for real deployed behavior that mocked tests cannot prove, especially service worker registration, production static assets, live API access from the Vercel origin, and console errors.

### Mobile Experience Checks
- **D-07:** Mobile readability remains the default design constraint. Verification should explicitly inspect the mobile viewport before desktop polish.
- **D-08:** Chart verification should check each trend chart independently, including horizontal scroll behavior and visible y-axis values.
- **D-09:** Refresh verification should check the icon button can reload forecast data and that loading state does not cause meaningful layout shift.

### Reliability Checks
- **D-10:** Geolocation denial should not block the app; Singapore default coordinates and forecast should still load.
- **D-11:** Simulated API failure after a successful forecast should show saved forecast content and source health context rather than a blank or generic failure state.
- **D-12:** Source health should remain visible enough to explain which sources are live, skipped, or offline.

### the agent's Discretion
- The agent may decide the exact split between automated Playwright tests and manual production smoke checks.
- The agent may make minimal app fixes if verification exposes a regression that blocks Phase 2 success criteria.
- The agent may capture production-only issues as follow-up todos if they are outside the Phase 2 boundary.

### Reviewed Todos
- **Rename app to Weather Can:** Reviewed for Phase 2 relevance, but deferred. Renaming affects user-facing metadata and copy and is not needed to verify production mobile behavior.
- **Update UI based on mockup:** Reviewed for Phase 2 relevance, but deferred. The mockup-driven redesign is UI implementation work and should not be folded into production verification unless the user explicitly changes Phase 2 scope.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Scope
- `.planning/PROJECT.md` — Core value, static PWA constraints, mobile-first purpose, and production URL handoff.
- `.planning/REQUIREMENTS.md` — Phase 2 requirements: MOBL-01 through MOBL-05 and RELY-01 through RELY-03.
- `.planning/ROADMAP.md` — Phase 2 goal, success criteria, and boundary from Phase 1 to Phase 3.
- `.planning/phases/01-vercel-static-deployment/01-CONTEXT.md` — Prior deployment decisions and explicit deferral of full production mobile verification to Phase 2.
- `.planning/phases/01-vercel-static-deployment/01-VERIFICATION.md` — Phase 1 production smoke status and deployed URL context.

### App and Test Files
- `index.html` — App shell structure, refresh button, current condition card, trend panels, hourly forecast, and source health sections.
- `app.js` — Live data fetching, geolocation fallback, aggregation, chart rendering, cached snapshot fallback, refresh behavior, and service worker registration.
- `styles.css` — Mobile layout, chart scrolling, risk cards, and responsive constraints.
- `sw.js` — Service worker caching behavior that should be checked on production.
- `tests/weather.spec.js` — Existing mocked Playwright coverage for blended forecast rendering and saved forecast fallback.
- `playwright.config.js` — Desktop and Pixel 5 mobile test projects plus static dev server setup.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `tests/weather.spec.js`: Already mocks Open-Meteo, MET Norway, data.gov.sg, weather image requests, and validates desktop/mobile rendering paths.
- `playwright.config.js`: Already defines `chromium` and `mobile` projects, so Phase 2 can extend the current suite instead of adding a new test framework.
- `app.js`: Centralizes forecast loading in `loadForecast()`, geolocation fallback in `getPosition()` handling, cached snapshot fallback in `readSnapshot()`, and source health rendering in `renderSource()`.
- `styles.css`: Provides existing responsive breakpoints, horizontally scrollable charts, and mobile card/grid behavior to inspect for overflow and readability.

### Established Patterns
- The app is vanilla HTML/CSS/JavaScript and should remain static and dependency-light.
- External weather APIs are fetched directly from the browser; Phase 2 verifies whether this remains acceptable in production.
- Playwright tests mock external APIs for deterministic checks, while production smoke checks should inspect real-origin behavior.
- Service worker registration is fail-soft: unsupported or failed registration should not block app rendering.

### Integration Points
- Production verification starts from `https://weather-trend-sg.vercel.app`.
- The refresh control is `#refresh`; loading state is managed through button disabled state and `body.is-loading`.
- Mobile chart scroll containers are `.chart-scroll`, with SVG chart output generated by `renderMetricChart()`.
- Cached fallback relies on the `weather-trend-snapshot` localStorage key.
- Source health is rendered into `#source-list` using `state.sources`.

</code_context>

<specifics>
## Specific Ideas

- Prioritize phone-like verification because the product is used in short outdoor planning moments.
- Keep the production check practical: prove the deployed app works, then capture any larger improvements as follow-up todos instead of expanding Phase 2.
- The latest pending mockup should inform a future UI phase, not this verification phase.

</specifics>

<deferred>
## Deferred Ideas

### Reviewed Todos
- **Rename app to Weather Can:** Deferred because it changes product naming and metadata. Keep as a separate pending todo.
- **Update UI based on mockup:** Deferred because it is a redesign task. Keep as a separate pending todo unless the roadmap is updated.

### Future Phase Candidates
- Production analytics or health metrics remain a Phase 3 hardening decision.
- Backend weather proxy remains a Phase 3 hardening decision if production browser API access proves unreliable.

</deferred>

---

*Phase: 02-production-mobile-verification*
*Context gathered: 2026-04-18*
