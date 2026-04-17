# Pitfalls Research: WeatherTrend SG

## Pitfalls

| Pitfall | Warning Signs | Prevention | Phase |
|---------|---------------|------------|-------|
| Static deploy misconfigured | Vercel serves source incorrectly or service worker has stale behavior | Use `Other` preset, no build command, output `.`, verify `/sw.js` headers | Phase 1 |
| Mobile chart overflow escapes page | Body scrolls horizontally instead of chart scroller | Keep `min-width: 0` on grid children and smoke test mobile viewport | Phase 1 |
| Third-party API outage looks like app failure | Blank data or uncaught fetch errors | Preserve cached snapshot fallback and source health display | Phase 2 |
| Service worker caches stale app shell | Phone shows old UI after deploy | Keep `/sw.js` revalidated and test after production deploy | Phase 1 |
| Geolocation denial blocks usage | User denies permission and sees no data | Keep Singapore default fallback | Phase 2 |
| Adding a framework slows iteration | Build/deploy complexity increases without product benefit | Keep vanilla until interaction complexity justifies change | Phase 3 |

## Watch Items

- Browser CORS behavior for all weather APIs on production domain.
- Font and service worker asset paths after Vercel deployment.
- Mobile readability under real phone text scaling.
- Whether API rate limits appear after sharing the URL.

