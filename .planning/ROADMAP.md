# Roadmap: WeatherTrend SG

**Created:** 2026-04-17
**Last updated:** 2026-04-19 after promoting pending todos

## Milestones

- [x] **v1.0 MVP** — Phases 1-3 shipped on 2026-04-18. Archive: `.planning/milestones/v1.0-ROADMAP.md`
- [ ] **v1.1 Brand and UI Refresh** — Phases 4-5 planned from pending todos.

## Completed Milestone Summary

<details>
<summary>v1.0 MVP (Phases 1-3) — shipped 2026-04-18</summary>

- [x] Phase 1: Vercel Static Deployment — completed 2026-04-17
- [x] Phase 2: Production Mobile Verification — completed 2026-04-18
- [x] Phase 3: Production Hardening Decision — completed 2026-04-18

All v1 requirements were satisfied and archived in `.planning/milestones/v1.0-REQUIREMENTS.md`.

</details>

## Next Milestone

v1.1 Brand and UI Refresh turns the pending rename and mockup UI todos into planned work while preserving the static, dependency-light architecture and production reliability from v1.0.

| Phase | Status | Goal | Source Todo |
|-------|--------|------|-------------|
| 4 | Planned | Rename the user-facing app from WeatherTrend SG to Weather Can without breaking stable technical identifiers | `2026-04-17-rename-app-to-weather-can.md` |
| 5 | Planned | Refresh the mobile UI to match the supplied dark Singapore weather mockup while preserving live data and fallback behavior | `2026-04-18-update-ui-based-on-mockup.md` |

## Phase 4: Weather Can Rename

- [ ] Phase 4: Weather Can Rename

**Status:** Planned

**Goal:** Rename user-facing app references from WeatherTrend SG to Weather Can while preserving technical identifiers that should remain stable.

**Requirements:** Brand-01

**UI hint:** no

**Source todo:** `.planning/todos/completed/2026-04-17-rename-app-to-weather-can.md`

**Success Criteria:**
1. User-facing app name references use `Weather Can` in the app shell, metadata, manifest, and documentation where appropriate.
2. Stable technical identifiers remain unchanged unless there is a deliberate reason to rename them, including the existing Vercel deployment URL and package/deployment identifiers.
3. Tests and static app behavior still pass after the rename.
4. Any remaining intentional `WeatherTrend SG` references are documented as technical or historical references.

**Likely Tasks:**
- Search for `WeatherTrend SG`, `weather-trend-sg`, and related title/metadata strings.
- Update user-facing text, PWA metadata, and documentation references.
- Preserve deployment and package identifiers unless explicitly changed.
- Run Playwright coverage after the rename.

## Phase 5: Mockup-Based Mobile UI Refresh

- [ ] Phase 5: Mockup-Based Mobile UI Refresh

**Status:** Planned

**Goal:** Update the static mobile UI to match the supplied dark Singapore weather dashboard mockup while preserving the v1 weather data experience.

**Requirements:** UI-01, UI-02, UI-03, UI-04

**UI hint:** yes

**Source todo:** `.planning/todos/completed/2026-04-18-update-ui-based-on-mockup.md`

**Reference files:**
- `/Users/hongjie/Downloads/stitch/screen.png`
- `/Users/hongjie/Downloads/stitch/code.html`

**Success Criteria:**
1. Mobile layout follows the mockup's dark dashboard hierarchy: Singapore heading, large current-condition card, compact UV/AQI/rain cards, 24-hour trend area, and bottom navigation.
2. The app remains vanilla HTML/CSS/JavaScript with no new framework dependency.
3. Live weather, cached fallback, source health, Singapore default geolocation fallback, refresh, and NEA temperature context still work.
4. Mobile and desktop Playwright coverage passes, including chart, fallback, and scan-friendly layout checks.
5. The refreshed UI has no page-level horizontal overflow on mobile.

**Likely Tasks:**
- Compare the current app against `/Users/hongjie/Downloads/stitch/screen.png`.
- Use `/Users/hongjie/Downloads/stitch/code.html` only as implementation inspiration where useful.
- Update static HTML/CSS/JS layout and styling to match the mockup's visual hierarchy.
- Preserve existing data bindings and fallback paths.
- Verify with Playwright on mobile and desktop.

## Follow-Up Candidates

- Consider v2 observability if production client-side API failures recur.
- Consider a backend proxy if CORS, rate-limit, or source availability becomes unreliable.
- Consider manual location selection and clearer install guidance.
