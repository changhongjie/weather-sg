# Phase 5 UI Spec: Mockup-Based Mobile UI Refresh

## Verdict

PASS — use this UI contract for planning and execution.

## Design Contract

### Visual Thesis

Weather Can should feel like a focused night-mode Singapore weather instrument: dark graphite shell, precise cyan signal, compact safety cards, and readable live data.

### Required Hierarchy

1. Header: `SINGAPORE` as the first scannable location label, with `Weather Can` as product identity and refresh/install actions.
2. Current condition: large temperature, condition icon/text, feels-like value, source confidence, NEA range, status, and updated time in one dominant panel.
3. Risk summary: exactly three compact cards for UV, AQI, and Rain near the top of the mobile viewport.
4. 24-hour trend: prominent chart section styled like the mockup, preserving scrollable SVG chart behavior.
5. Details below: hourly cards and source-health list remain available after the primary dashboard.
6. Bottom navigation: fixed or sticky mobile chrome with Home, Hourly, Sources, and Refresh labels; no route behavior required.

### Layout Rules

- Mobile first: the main dashboard should fit a 390-430px phone width without page-level horizontal overflow.
- Desktop: center the mobile dashboard and do not stretch cards into a generic dashboard grid.
- Stable dimensions: risk cards, refresh button, bottom navigation, chart areas, and hourly cards must not resize when data refreshes.
- Do not place the whole primary experience inside a decorative preview card on mobile; the app itself may use the mockup-inspired rounded shell.
- Text must not use viewport-width font scaling and letter spacing must remain non-negative.

### Color and Material

- Base: near-black graphite, not a pure black void.
- Primary accent: luminous cyan for current temperature, chart line, and active navigation.
- Secondary neutrals: mist gray for labels, slate-gray borders, and muted metadata.
- Semantic accents may remain for risk tone, but cyan should dominate only key weather signal, not every text element.
- Borders should be thin cyan/teal strokes with restrained glow.

### Accessibility and Copy

- Keep existing semantic headings and ARIA labels.
- Keep refresh accessible name `Refresh forecast`.
- Current condition text should remain readable without relying on icon alone.
- Product copy should be utility copy only.

### Data Preservation

- Do not remove or rename `#trend-chart`, `#hourly`, `#source-list`, or the current condition IDs used by `app.js`.
- Keep `weather-trend-snapshot` fallback behavior unchanged.
- Keep source health visible somewhere on the page.
- Keep Playwright coverage passing on mobile and desktop.

### Verification Targets

- `npm test` passes.
- Mobile no-overflow assertion passes.
- `.chart-scroll` still has exactly three scrollable chart containers.
- Header contains `SINGAPORE` and `Weather Can`.
- Bottom navigation renders with Home, Hourly, Sources, and Refresh.
