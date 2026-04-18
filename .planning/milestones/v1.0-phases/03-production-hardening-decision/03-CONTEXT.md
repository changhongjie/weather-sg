# Phase 3: Production Hardening Decision - Context

**Gathered:** 2026-04-18
**Status:** Ready for planning
**Mode:** Autonomous smart discuss

<domain>
## Phase Boundary

Phase 3 reviews the Phase 2 production verification evidence and decides whether WeatherTrend SG needs production hardening now. The decision areas are observability, backend proxying, manual location selection, and install guidance. This phase records decisions and follow-up direction; it does not implement new product capabilities unless the decision document reveals a must-fix issue.

</domain>

<decisions>
## Implementation Decisions

### Hardening Classification
- Use the Phase 2 verification report as the primary evidence source.
- Classify potential hardening items as `must-fix now`, `defer to v2`, or `not needed`.
- Preserve the static, dependency-light architecture unless production evidence shows reliability problems.

### Production Evidence
- Phase 2 production smoke checks loaded all six live sources from the Vercel origin.
- No console or page errors were captured in the production mobile smoke check.
- Browser-side API calls remain acceptable for now; a backend proxy should be deferred unless real use reveals recurring CORS, rate-limit, or source-availability failures.

### Product Enhancements
- Manual location selection and install guidance are v2 product enhancements, not v1 hardening blockers.
- Pending todos for app rename and mockup UI refresh remain separate product tasks and should not be folded into this phase.

### the agent's Discretion
- The agent may decide the exact format of the hardening decision document.
- The agent may add follow-up todo recommendations inside the decision document but should not create new roadmap phases unless a must-fix issue is found.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Scope
- `.planning/PROJECT.md` — Product constraints, static architecture, and Phase 2 validated state.
- `.planning/REQUIREMENTS.md` — v2 discovery requirements for observability, data quality, and product enhancements.
- `.planning/ROADMAP.md` — Phase 3 goal and success criteria.

### Phase Evidence
- `.planning/phases/02-production-mobile-verification/02-VERIFICATION.md` — Production smoke evidence and Phase 3 handoff.
- `.planning/phases/02-production-mobile-verification/02-01-SUMMARY.md` — Execution summary and decisions from Phase 2.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `02-VERIFICATION.md`: Evidence source for browser-side API viability and mobile production behavior.
- `REQUIREMENTS.md`: Already tracks v2 candidates: observability, backend proxy, stale-data prominence, install guidance, and manual location selection.

### Established Patterns
- Keep the app static and dependency-light.
- Prefer documentation and follow-up decisions over implementation unless a current v1 requirement is blocked.
- Preserve cached fallback and Singapore default behavior.

### Integration Points
- Phase 3 output should live in `.planning/phases/03-production-hardening-decision/03-HARDENING-DECISION.md`.
- If no must-fix hardening is required, roadmap and project docs should reflect that v1 is ready after Phase 3.

</code_context>

<specifics>
## Specific Ideas

- Treat the backend proxy as unnecessary for v1 because production browser API calls succeeded.
- Keep observability as a future option rather than a v1 blocker because no production failures were observed.
- Keep manual location selection and install guidance in v2 unless user feedback makes them urgent.

</specifics>

<deferred>
## Deferred Ideas

- Rename app to Weather Can — pending todo, separate product change.
- Update UI based on mockup — pending todo, separate UI implementation task.
- Add Vercel Web Analytics or another lightweight production signal — v2 observability candidate.
- Add backend proxy or edge function — v2 data-quality candidate if browser-side API access degrades.
- Add manual location selection and install guidance — v2 product enhancements.

</deferred>

---

*Phase: 03-production-hardening-decision*
*Context gathered: 2026-04-18*
