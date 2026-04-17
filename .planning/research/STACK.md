# Stack Research: WeatherTrend SG

## Recommendation

Keep WeatherTrend SG as a static PWA deployed to Vercel Hobby.

## Current Stack

| Layer | Choice | Confidence | Rationale |
|-------|--------|------------|-----------|
| App shell | Vanilla HTML/CSS/JavaScript | High | Current app is small, fast, and does not need framework overhead. |
| Hosting | Vercel Hobby static deployment | High | Free personal hosting, automatic HTTPS, Git deploys, CDN delivery, and existing user account. |
| Styling | Hand-written CSS with shadcn-style tokens | High | Works with static app and avoids adding React/Tailwind only for visual conventions. |
| Font | Local Geist Sans variable font | High | Consistent interface typography with no runtime font CDN dependency. |
| Data APIs | Browser fetch to Open-Meteo, MET Norway, data.gov.sg | Medium | Simple and free, but reliability depends on third-party CORS and availability. |
| Offline support | Service worker plus localStorage forecast snapshot | High | Matches PWA use case and preserves useful last-known forecast. |
| Testing | Playwright | High | Existing test suite covers mocked API behavior on desktop and mobile. |

## What Not To Use Yet

- React/Next.js: not needed for the current interaction model and would add build complexity.
- Paid weather APIs: not needed until free data quality or rate limits become a real blocker.
- Backend proxy: defer until API reliability, caching, or secrets require it.
- Full analytics stack: defer until there is a concrete measurement question.

## Implementation Notes

- Vercel project settings should use Framework Preset `Other`, no build command, and output directory `.`.
- Keep static assets cacheable, but keep `/sw.js` fresh with `must-revalidate`.
- Any future API proxy should be a separate phase because it changes reliability, caching, and security boundaries.

