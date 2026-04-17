# Phase 1 Deployment

## Vercel Settings

- Framework Preset: Other
- Root Directory: .
- Build Command: empty
- Output Directory: .
- Scope: changhongjies-projects
- Project: weather-trend-sg
- Builds: `.` [0ms]

## URLs

- Production URL: https://weather-trend-sg.vercel.app
- Production deployment URL: https://weather-trend-hmdqs52h0-changhongjies-projects.vercel.app
- Preview URL: https://weather-trend-qudzkv2uj-changhongjies-projects.vercel.app
- Production inspect URL: https://vercel.com/changhongjies-projects/weather-trend-sg/AE9UYDbWhyqQ91UDsJESSPU9MCjc
- Preview inspect URL: https://vercel.com/changhongjies-projects/weather-trend-sg/2YqizU6qBMU7MbkXgoW4KSQdZf5G

## Smoke Checks

Checked on 2026-04-17.

| Path | Result | Content-Type | Notes |
|------|--------|--------------|-------|
| `/` | PASS 200 | `text/html; charset=utf-8` | App shell served over HTTPS. |
| `/styles.css` | PASS 200 | `text/css; charset=utf-8` | Stylesheet served. |
| `/app.js` | PASS 200 | `application/javascript; charset=utf-8` | App script served. |
| `/manifest.json` | PASS 200 | `application/json; charset=utf-8` | PWA manifest served. |
| `/icon.svg` | PASS 200 | `image/svg+xml` | Icon served. |
| `/assets/fonts/Geist-Variable.woff2` | PASS 200 | `font/woff2` | Local Geist Sans asset served. |
| `/sw.js` | PASS 200 | `application/javascript; charset=utf-8` | Service worker served from root. |

`/sw.js` Cache-Control: public, max-age=0, must-revalidate

All checked responses included `x-content-type-options: nosniff`.

## Phase 2 Handoff

Use the Production URL above for production mobile verification.
