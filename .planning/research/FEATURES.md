# Feature Research: WeatherTrend SG

## Table Stakes

| Feature | Complexity | Dependency | Notes |
|---------|------------|------------|-------|
| Current conditions | Low | Weather APIs | Must be visible immediately on mobile. |
| Next 24-hour hourly forecast | Medium | Weather aggregation | Core interaction for planning the day. |
| Temperature, UV, AQI trends | Medium | Chart rendering | Separate scales are required for readability. |
| Rain risk summary | Low | Precipitation probability or rainfall fallback | Useful in Singapore context. |
| Mobile-first layout | Medium | CSS and visual QA | Default device is a phone. |
| Refresh control | Low | Existing fetch pipeline | Must be reachable but not dominate the header. |
| Offline fallback | Medium | localStorage/service worker | Important when live APIs fail. |
| Deployable public URL | Low | Hosting setup | Required for phone access. |

## Differentiators

| Feature | Complexity | Why It Matters |
|---------|------------|----------------|
| Multi-source confidence | Medium | Helps users trust blended forecast quality. |
| Singapore local context | Low | NEA range adds regional familiarity. |
| Installable PWA | Low | Makes the app feel phone-native without an app store. |
| Source health list | Low | Makes outages understandable instead of mysterious. |

## Anti-Features

| Feature | Reason |
|---------|--------|
| Account system | Adds friction and no current user value. |
| Notifications | Requires permissions and stronger freshness guarantees. |
| Historical analytics | Distracts from quick next-24-hour decisions. |
| Heavy dashboard layout | Hurts mobile scan speed. |

