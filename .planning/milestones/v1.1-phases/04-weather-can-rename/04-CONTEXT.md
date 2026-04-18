# Phase 4: Weather Can Rename - Context

**Gathered:** 2026-04-19
**Status:** Ready for planning

<domain>
## Phase Boundary

Phase 4 renames user-facing app references from `WeatherTrend SG` to `Weather Can` in the app shell, browser metadata, PWA manifest, tests, and current documentation where appropriate. It preserves stable technical identifiers unless there is a deliberate compatibility reason to change them, including package/deployment names, the existing Vercel URL, service-worker cache names, and localStorage keys.

</domain>

<decisions>
## Implementation Decisions

### Rename Scope
- Change visible product name references in `index.html`, `manifest.json`, `README.md`, and user-facing test expectations to `Weather Can`.
- Keep descriptive weather copy focused on the next 24 hours of Singapore weather, UV, AQI, and rain risk; do not broaden the product positioning.
- Treat archived milestone artifacts and historical planning evidence as historical references unless an active v1.1 project document needs current product naming.
- Document any remaining `WeatherTrend SG` references as technical or historical references in the phase summary or verification.

### Stable Identifiers
- Preserve `package.json` name `weather-trend-sg` to avoid changing deployment/package identity during a brand-only phase.
- Preserve the production URL `https://weather-trend-sg.vercel.app` and Vercel project references because they are stable deployment identifiers from v1.0.
- Preserve the service worker cache name and `weather-trend-snapshot` localStorage key unless tests or runtime behavior require a migration.
- Do not rename source files, test files, or configuration files solely for branding.

### Verification
- Update Playwright expectations that assert the visible heading/title so tests match the new app name.
- Run the existing Playwright suite after the rename.
- Search for `WeatherTrend SG`, `WeatherTrend`, and `weather-trend-sg` after edits and classify all remaining hits as stable technical identifiers or historical archived references.
- Keep the app static and dependency-light; do not add a build step or new package for this rename.

### the agent's Discretion
The agent may update active planning/project documents when they describe the current user-facing app name, while leaving archived milestone evidence unchanged. The agent may make small copy adjustments if needed to keep the renamed text natural and concise.

</decisions>

<code_context>
## Existing Code Insights

### Reusable Assets
- `index.html` contains the browser title, visible heading, description meta tag, and static app shell.
- `manifest.json` contains PWA `name`, `short_name`, and description fields.
- `tests/weather.spec.js` asserts the visible app heading and uses stable weather data mocks.
- `README.md` contains current product documentation and Vercel deployment notes.

### Established Patterns
- The app is a vanilla static PWA with no build step.
- Runtime data bindings are managed by `app.js`; app naming is currently mostly static HTML/manifest/documentation.
- Tests use Playwright with mocked external APIs and should remain deterministic.

### Integration Points
- `sw.js` cache naming and `app.js` localStorage snapshot naming are technical identifiers that should remain stable.
- `package.json` and Vercel deployment references use `weather-trend-sg` as stable project identity.
- Active planning files track the v1.1 rename, while archived v1.0 artifacts provide historical evidence.

</code_context>

<specifics>
## Specific Ideas

Use `Weather Can` as the exact user-facing app name.

</specifics>

<deferred>
## Deferred Ideas

No deployment URL or package rename in this phase. Any future technical rename should be a separate phase because it affects deployment identity, cache migration, and production verification.

</deferred>
