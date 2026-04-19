# Scalability Notes

Last updated: 2026-04-19

## Current Scale Assumptions

- Frontend page count will expand quickly (landing + auth + discovery + profiles).
- Asset-heavy pages can impact bundle and LCP without optimization.
- Discovery APIs will become the first backend hot path.

## Frontend Guardrails (Now)

- Feature-based folders to prevent monolithic growth.
- Reusable section components and data-driven rendering.
- Keep large images lazy-loaded except above-the-fold hero.

## Backend Guardrails (Planned)

- Index strategy for search-critical fields (specialty, city, hospital type).
- Cursor or bounded pagination for listing endpoints.
- Cache common discovery queries if p95 latency grows.

## Trigger Points for Optimization

- p95 API latency > 400ms on discovery endpoints.
- LCP > 2.5s on landing under production-like throttling.
- JS bundle growth that increases initial page load noticeably.

## Next Scalability Tasks

1. Add route-level code splitting once multiple pages are wired.
2. Define search/index schema before backend discovery implementation.
3. Add metrics instrumentation with clear performance SLO targets.

