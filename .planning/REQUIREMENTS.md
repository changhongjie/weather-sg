# Requirements: WeatherTrend SG

**Defined:** 2026-04-17
**Core Value:** The app must make the next 24 hours of weather, UV, AQI, and rain risk understandable within a few seconds on a phone.

## v1 Requirements

Requirements for the next release. Existing app capabilities are captured as validated in `PROJECT.md`; these requirements focus on making the current app accessible and trustworthy from a phone.

### Deployment

- [x] **DEPL-01**: User can access WeatherTrend SG from a public HTTPS URL on a phone.
- [x] **DEPL-02**: Vercel serves the app as a static site from the repository root with no unnecessary build step.
- [x] **DEPL-03**: Static assets, including Geist Sans and weather icon fallbacks, load correctly on the production URL.
- [x] **DEPL-04**: `/sw.js` is served with a freshness policy that prevents stale service worker behavior after deploys.

### Mobile Verification

- [x] **MOBL-01**: User can load the production URL on a mobile viewport without page-level horizontal overflow.
- [x] **MOBL-02**: User can horizontally scroll each 24-hour temperature, UV, and AQI chart independently.
- [x] **MOBL-03**: Hour labels in charts and hourly cards use 12-hour time format.
- [x] **MOBL-04**: User can refresh the forecast from the top-right icon button.
- [x] **MOBL-05**: User can see the NEA temperature range in the top condition card when Singapore local context is available.

### Reliability

- [x] **RELY-01**: User sees a saved forecast when live weather APIs fail after a previous successful load.
- [x] **RELY-02**: Source health remains visible so API failures are understandable.
- [x] **RELY-03**: The app falls back to Singapore default coordinates when geolocation is denied or unavailable.
- [x] **RELY-04**: Playwright tests pass for desktop and mobile projects before deployment.

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Observability

- **OBSV-01**: Owner can see basic production usage or health metrics without adding user friction.
- **OBSV-02**: Owner can detect client-side API failures from production sessions.

### Data Quality

- **DATA-01**: App can use a backend proxy or edge function if browser-side API access becomes unreliable.
- **DATA-02**: App can show stale-data age more prominently when relying on cached forecasts.

### Product Enhancements

- **PROD-01**: User can save the app to the phone home screen with clear install guidance.
- **PROD-02**: User can choose a location manually without granting geolocation permission.

## Out of Scope

| Feature | Reason |
|---------|--------|
| Native mobile app | PWA is sufficient for current phone access goal. |
| User accounts | No current need for identity or personalization. |
| Paid hosting | Free Vercel Hobby deployment satisfies current constraints. |
| Historical weather analytics | Not part of next-24-hour decision support. |
| Framework migration | Vanilla static app already satisfies current scope. |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| DEPL-01 | Phase 1 | Complete |
| DEPL-02 | Phase 1 | Complete |
| DEPL-03 | Phase 1 | Complete |
| DEPL-04 | Phase 1 | Complete |
| MOBL-01 | Phase 2 | Complete |
| MOBL-02 | Phase 2 | Complete |
| MOBL-03 | Phase 2 | Complete |
| MOBL-04 | Phase 2 | Complete |
| MOBL-05 | Phase 2 | Complete |
| RELY-01 | Phase 2 | Complete |
| RELY-02 | Phase 2 | Complete |
| RELY-03 | Phase 2 | Complete |
| RELY-04 | Phase 1 | Complete |

**Coverage:**
- v1 requirements: 13 total
- Mapped to phases: 13
- Unmapped: 0

---
*Requirements defined: 2026-04-17*
*Last updated: 2026-04-17 after initialization*
