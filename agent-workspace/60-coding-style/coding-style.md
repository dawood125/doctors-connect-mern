# Coding Style and Delivery Rules

Last updated: 2026-04-19

## Core Rules

- Prefer small, composable components over long monolithic files.
- Keep behavior, styling, and data organization separated by responsibility.
- Avoid unnecessary abstraction until repeated patterns are proven.
- Preserve public contracts when introducing refactors.

## Frontend Rules

- Use feature-first folders under src/features/<feature-name>/.
- Keep static content/config in data files instead of duplicating JSX literals.
- Use semantic HTML and accessible labels for forms and navigation.
- Keep responsive behavior explicit and test both desktop and mobile references.

## Security Rules

- Never use unsafe HTML rendering for user-provided data.
- Validate/sanitize all API payloads once backend integration starts.
- Do not expose secrets in client code or committed config.

## Performance Rules

- Lazy-load non-critical media by default.
- Keep above-the-fold assets optimized and intentionally chosen.
- Measure before optimizing; log results in performance-log.md.

## Commenting Rule

- Add comments only where intent is non-obvious.
- Avoid comment noise for self-explanatory code.

