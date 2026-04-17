# Architecture Research: WeatherTrend SG

## Current Architecture

```mermaid
flowchart TD
  Browser["Mobile browser / PWA"] --> App["Static app shell"]
  App --> Geo["Geolocation API"]
  App --> Weather["Open-Meteo + MET Norway"]
  App --> Air["Open-Meteo Air Quality"]
  App --> SG["data.gov.sg 24h forecast"]
  App --> Cache["localStorage snapshot"]
  App --> SW["Service worker static cache"]
  Weather --> Render["Aggregated hourly model"]
  Air --> Render
  SG --> Render
  Cache --> Render
  Render --> UI["Hero, risk cards, charts, hourly cards"]
```

## Component Boundaries

- `index.html`: static document structure and semantic sections.
- `styles.css`: visual system, responsive layout, chart sizing, Geist Sans.
- `app.js`: API fetching, parsing, aggregation, rendering, caching, install prompt.
- `sw.js`: PWA shell cache.
- `tests/weather.spec.js`: browser-level behavior tests with mocked APIs.
- `vercel.json`: hosting headers.

## Data Flow

1. App starts and asks for geolocation.
2. If geolocation fails, Singapore default coordinates are used.
3. Weather, air quality, and Singapore context APIs are fetched in parallel.
4. Rows are normalized by hour and blended into 24 hourly records.
5. UI renders current condition, risk cards, metric charts, hourly cards, source list.
6. Successful state is saved to localStorage.
7. On live failure, saved state renders with a fallback status.

## Suggested Build Order

1. Stabilize production deployment.
2. Verify the full mobile production flow.
3. Add observability only if there is a clear need.
4. Consider an API proxy only if direct browser API calls fail in production.

