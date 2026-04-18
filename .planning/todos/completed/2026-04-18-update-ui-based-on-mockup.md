---
created: 2026-04-18T11:34:28.074Z
title: Update UI based on mockup
area: ui
status: promoted
promoted_to: "Roadmap Phase 5: Mockup-Based Mobile UI Refresh"
files:
  - /Users/hongjie/Downloads/stitch/code.html
  - /Users/hongjie/Downloads/stitch/screen.png
---

## Problem

The current WeatherTrend SG interface should be refreshed to match the provided mobile mockup. The mockup shows a dark, phone-first Singapore weather dashboard with a rounded device-like layout, cyan accent strokes, a large current-condition card, compact UV/AQI/rain summary cards, a 24-hour trend chart, and a bottom navigation bar. The future implementation should preserve the project's static, dependency-light architecture and keep the core value intact: make the next 24 hours of weather, UV, AQI, and rain risk understandable within a few seconds on a phone.

## Solution

Use `/Users/hongjie/Downloads/stitch/screen.png` as the visual reference and `/Users/hongjie/Downloads/stitch/code.html` as implementation inspiration if useful. Update the existing static UI to match the mockup's mobile hierarchy, spacing, colors, card structure, typography, icons, trend chart treatment, and bottom navigation while preserving live data, cached fallback behavior, and graceful default Singapore data. Verify with Playwright on mobile and desktop so the chart, fallback state, and scan-friendly layout do not regress.

## Roadmap

Promoted on 2026-04-19 to Phase 5: Mockup-Based Mobile UI Refresh.
