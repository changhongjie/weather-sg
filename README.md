# WeatherTrend SG

Lightweight weather PWA for the next 24 hours.

It blends condition forecasts from:

- Open-Meteo Best Match
- Open-Meteo GFS
- Open-Meteo ECMWF
- MET Norway Locationforecast

It adds UV and AQI trend data from Open-Meteo Air Quality. In Singapore, it also shows the local 24-hour forecast from data.gov.sg as context.

## Run Locally

```bash
npm install
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## Test

```bash
npm test
```

The Playwright suite starts the static server, mocks the weather APIs, and checks desktop and mobile rendering.

## Deploy On Vercel

This is a static app. Vercel can deploy it from the repository root with no build command.

Recommended Vercel settings:

- Framework Preset: Other
- Build Command: leave empty
- Output Directory: `.`

`vercel.json` keeps the service worker fresh and adds a basic content-type hardening header.
