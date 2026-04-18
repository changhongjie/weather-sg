# Phase 5: Mockup-Based Mobile UI Refresh - Context

**Gathered:** 2026-04-19
**Status:** Ready for planning

<domain>
## Phase Boundary

Phase 5 refreshes the static Weather Can mobile UI to follow the supplied dark Singapore weather dashboard mockup. It changes layout, spacing, color, icons, and hierarchy, while preserving the existing vanilla HTML/CSS/JavaScript architecture and all live weather, fallback, refresh, source-health, chart, and geolocation behavior.

</domain>

<decisions>
## Implementation Decisions

### Visual Thesis
- Build a compact dark Singapore dashboard with luminous cyan weather data, soft graphite surfaces, and enough neutral contrast that the app remains readable outdoors.
- Follow the mockup hierarchy: Singapore header, large current-condition card, compact UV/AQI/rain cards, 24-hour trend area, and bottom navigation.
- Use the mockup as direction, not a Tailwind dependency; keep hand-written CSS and local Geist Sans.
- Avoid adding marketing copy, landing-page framing, or a hero section; this is an app surface.

### Data Preservation
- Preserve current data source aggregation and all browser fetch behavior in `app.js`.
- Keep cached fallback through `weather-trend-snapshot`.
- Keep source-health rendering available, but move it lower in the layout so the first scan focuses on current risk.
- Keep hourly detail cards so the full v1 data experience remains available below the primary dashboard.

### Interaction and Layout
- Keep the refresh button visible in the header and preserve its existing accessible name.
- Add a bottom navigation bar as static app chrome for Home, Hourly, Sources, and Refresh/Status orientation; it should not introduce routing.
- Maintain mobile no-overflow behavior and horizontally scrollable chart/hourly regions where the existing tests require them.
- On desktop, center the mobile dashboard in a wider dark page instead of stretching the mobile design into a sparse desktop layout.

### Verification
- Run the full Playwright suite after changes.
- Add or adjust tests to assert the refreshed scan hierarchy: Singapore heading, Weather Can product identity, bottom navigation, and three compact risk cards.
- Visually verify the local app at mobile and desktop sizes if a dev server can be started.
- Confirm no new runtime dependencies or framework build step are introduced.

### the agent's Discretion
The agent may simplify mockup details that conflict with the live app, such as using the existing SVG chart system instead of hard-coded chart art, and using semantic text/icons that preserve accessibility.

</decisions>

<code_context>
## Existing Code Insights

### Reusable Assets
- `index.html` provides the static shell and stable data targets.
- `styles.css` owns all layout and visual styling with local Geist Sans.
- `app.js` renders current conditions, risk cards, trend charts, hourly cards, source health, refresh, geolocation, and cached fallback.
- `tests/weather.spec.js` already covers desktop/mobile rendering, no page overflow, chart scroll, refresh stability, cached fallback, and geolocation fallback.

### Established Patterns
- Vanilla static app with no build step.
- Data rendering is string-template based in `app.js`.
- Charts are generated as SVG and wrapped in horizontally scrollable `.chart-scroll` containers.
- Mobile behavior is verified through Playwright projects rather than snapshot tests.

### Integration Points
- `#current-temp`, `#current-condition`, `#current-meta`, `#status`, `#updated`, `#risk-grid`, `#trend-chart`, `#hourly`, and `#source-list` must remain connected to `app.js`.
- `.app-shell` width stability is tested around refresh.
- `.chart-scroll` count and horizontal scrolling are tested on mobile.

</code_context>

<specifics>
## Specific Ideas

- Reference mockup image: `/Users/hongjie/Downloads/stitch/screen.png`.
- Reference implementation inspiration: `/Users/hongjie/Downloads/stitch/code.html`.
- Exact visible location heading should be `Singapore`.
- Use luminous cyan for primary weather values, but retain secondary status colors for weather/UV/AQI/rain meaning.

</specifics>

<deferred>
## Deferred Ideas

- No Tailwind CDN or framework migration.
- No maps/settings routes behind the bottom navigation.
- No backend proxy, analytics, or new data source work.

</deferred>
