# Phase 3 Hardening Decision

## Evidence Reviewed

- `.planning/phases/02-production-mobile-verification/02-VERIFICATION.md`
- `.planning/phases/02-production-mobile-verification/02-01-SUMMARY.md`
- `.planning/PROJECT.md`
- `.planning/REQUIREMENTS.md`

Phase 2 verified the production URL `https://weather-trend-sg.vercel.app` with a Pixel 5 viewport. The app loaded without console or page errors, had no page-level mobile horizontal overflow, rendered three independently scrollable chart containers, preserved refresh layout stability, showed `NEA 24-34C`, and rendered all six live source-health entries.

## Decision Matrix

| Area | Classification | Decision | Rationale |
|------|----------------|----------|-----------|
| Observability | defer to v2 | Do not add analytics or production monitoring for v1. | Current goal is personal phone access with free static hosting. Phase 2 found no production errors. |
| Backend proxy | defer to v2 unless production failures recur | Do not add a backend proxy or edge function for v1. | Browser-side API calls loaded all six live sources from the Vercel origin. |
| Manual location selection | defer to v2 | Keep Singapore default plus optional geolocation for v1. | Geolocation denial fallback passed, and manual location selection is already tracked as a v2 product enhancement. |
| Install guidance | defer to v2 | Keep the existing install affordance for v1. | Current access goal is met by the production HTTPS URL. |
| Rename app to Weather Can | follow-up todo | Keep as a separate product todo. | Renaming is not a hardening requirement. |
| Update UI based on mockup | follow-up todo | Keep as a separate UI implementation todo. | Redesign work is not required for v1 production hardening. |

## Browser-side API Decision

Browser-side API decision: keep browser-side API calls for v1.

The production smoke check succeeded from the Vercel origin, including Open-Meteo Best Match, GFS, ECMWF, MET Norway, Open-Meteo Air Quality, and Singapore 24h Forecast. A backend proxy should be reconsidered only if real use shows recurring CORS failures, rate limits, source downtime that cached fallback cannot explain clearly, or a need for server-side normalization.

## v1 Readiness

v1 is ready for milestone completion.

No new v1 requirements are needed before closing this milestone. The current app meets the immediate goal: open the link on a phone, scan the next 24-hour weather, UV, AQI, and rain risk, and rely on cached fallback behavior when live APIs fail.

## v2 Candidates

- Observability: lightweight production health or usage signal if there is a concrete question to answer.
- Data quality: backend proxy or edge function if browser-side API reliability degrades.
- Product enhancement: manual location selection without geolocation permission.
- Product enhancement: clearer install guidance.
- Product polish: app rename to Weather Can.
- Product polish: mockup-driven UI refresh.

## Follow-up Todos

- Rename app to Weather Can.
- Update UI based on mockup.

No must-fix production hardening todo was created from Phase 3.
