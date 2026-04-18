# Phase 1: Vercel Static Deployment - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-17
**Phase:** 01-vercel-static-deployment
**Areas discussed:** Deployment Target, Pre-Deploy Validation, Production Smoke Check, Scope Boundaries

---

## Deployment Target

| Option | Description | Selected |
|--------|-------------|----------|
| Vercel Hobby static deploy | Free hosting, CDN-backed static delivery, user already has account | ✓ |
| Netlify or Cloudflare Pages | Also viable, but adds account/setup friction | |
| GitHub Pages | Free, but less aligned with current Vercel account and `vercel.json` | |

**User's choice:** Vercel account is available; earlier recommendation was Vercel.
**Notes:** Keep the app static and avoid framework migration.

---

## Pre-Deploy Validation

| Option | Description | Selected |
|--------|-------------|----------|
| Run existing Playwright tests before deploy | Ensures known desktop/mobile behavior still works | ✓ |
| Deploy without tests | Faster but risks shipping regressions | |
| Add new deployment tests first | More coverage, but unnecessary before initial static deploy | |

**User's choice:** Not explicitly re-asked; selected as the safe default from existing requirements.
**Notes:** `RELY-04` requires Playwright tests to pass before deployment.

---

## Production Smoke Check

| Option | Description | Selected |
|--------|-------------|----------|
| Verify production URL and static assets | Confirms deployment worked without expanding scope | ✓ |
| Full mobile QA | Valuable, but Phase 2 owns mobile verification | |
| Add observability immediately | Deferred until Phase 3 decision | |

**User's choice:** Not explicitly re-asked; selected to match Phase 1 success criteria.
**Notes:** Record production URL for Phase 2.

---

## Scope Boundaries

| Option | Description | Selected |
|--------|-------------|----------|
| Deployment only | Deploy current app and verify static serving | ✓ |
| Deploy plus UI changes | Out of scope; UI is already validated for current milestone | |
| Deploy plus backend proxy | Out of scope unless production cannot load without it | |

**User's choice:** Not explicitly re-asked; selected from roadmap boundary and PROJECT.md constraints.
**Notes:** Scope creep is deferred to later phases.

---

## the agent's Discretion

- Choose Vercel CLI or dashboard deployment path based on available auth.
- Use preview deployment first if useful.
- Add minimal deployment documentation if needed.

## Deferred Ideas

- Production mobile verification belongs to Phase 2.
- Analytics and API proxy decisions belong to Phase 3.

