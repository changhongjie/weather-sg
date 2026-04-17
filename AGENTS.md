## Local Instructions

Skip filler statements and expressions.

<!-- GSD:project-start source:PROJECT.md -->
## Project

**WeatherTrend SG**

WeatherTrend SG is a mobile-first progressive web app for checking the next 24 hours of Singapore-area weather. It blends multiple live forecast sources into a simple phone-friendly view of current conditions, hourly temperature, UV, AQI, rain risk, and source health.

The app is for quick personal use on a phone: open the link, scan the next-day risks, and decide when to go outside or take precautions.

**Core Value:** The app must make the next 24 hours of weather, UV, AQI, and rain risk understandable within a few seconds on a phone.

### Constraints

- **Tech stack**: Keep the app static and dependency-light — it is already fast, simple, and easy to deploy.
- **Hosting**: Prefer free hosting — the immediate goal is phone access without recurring cost.
- **Performance**: Optimize for mobile load and scan speed — the app is used in short outdoor planning moments.
- **Data reliability**: Live data depends on third-party APIs — cached fallback must remain intact.
- **Compatibility**: Browser APIs like geolocation and service workers should fail gracefully — the app must still show Singapore default data when permission or APIs fail.
- **Testing**: Preserve Playwright coverage for mobile and desktop — chart and fallback regressions are easy to miss visually.
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

## Recommendation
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
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->
## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, or `.github/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
