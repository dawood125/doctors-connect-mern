# Decision Log

## 2026-04-19

Decision:
- Start with frontend-first execution and complete pixel-perfect UI milestone chain before backend implementation.

Reason:
- The learning goal is MERN practice with strong UI foundation first and predictable scope control.

Impact:
- Backend work is intentionally deferred until core frontend pages are stable and reusable.

---

Decision:
- Implement landing page using feature-based architecture (src/features/landing) instead of one large App component.

Reason:
- Keeps code scalable, easier to maintain, and ready for multi-page growth.

Impact:
- New pages can follow the same feature pattern and share reusable layout pieces.

---

Decision:
- Normalize exported asset names and file extensions before wiring imports.

Reason:
- Some exports used mismatched extensions that can cause rendering/build issues.

Impact:
- Stable and predictable asset pipeline for development and production builds.

---

Decision:
- Use data-driven section content (services/plans/navigation/footer) instead of hardcoded repeated JSX blocks.

Reason:
- Improves maintainability and lowers risk when copying structure to upcoming pages.

Impact:
- Content updates can be made in one place without structural edits.

---

Decision:
- Add global typography baseline and rendering defaults in index.css.

Reason:
- Pixel alignment requires consistent font stack and text rendering behavior.

Impact:
- Layout and spacing behave more consistently across sections and breakpoints.

---

Decision:
- Use explicit desktop/mobile frame constraints for strict pixel pass (desktop 1440x4043, mobile 412x6202).

Reason:
- Align implementation with exact Figma export frame geometry instead of only relative responsive tuning.

Impact:
- Landing structure now tracks source composition more closely across major sections.

---

Decision:
- Initialize git at workspace root and add portfolio-ready repository metadata files.

Reason:
- The project needs clean GitHub publishing setup and professional portfolio presentation.

Impact:
- Repository is ready for first commit and remote push with proper ignore rules and documentation.

