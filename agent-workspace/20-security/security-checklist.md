# Security Checklist

Last updated: 2026-04-19

## Frontend Baseline

- [x] No dangerous HTML injection usage (no innerHTML-based rendering).
- [x] Forms are local-only for now (no insecure data transport yet).
- [x] Inputs use semantic types and autocomplete hints.
- [ ] Add centralized client-side validation schema once auth APIs are integrated.
- [ ] Add CSP/security headers at deployment layer.

## Authentication and Session (Planned Backend)

- [ ] Password hashing with strong algorithm (bcrypt/argon2).
- [ ] Access token expiration and refresh strategy.
- [ ] Brute-force and rate limit protection on auth endpoints.
- [ ] Account recovery flow with replay-safe tokens.

## API Authorization (Planned Backend)

- [ ] Role checks for doctor/hospital/admin protected actions.
- [ ] Object ownership checks on all update/delete endpoints.
- [ ] Input validation and sanitization at API boundary.

## Privacy and Data Safety

- [ ] Avoid storing sensitive patient data unless strictly required.
- [ ] Define data classification and retention policy before production data use.
- [ ] Ensure sensitive fields are excluded from API responses/logs.

## Infrastructure

- [ ] HTTPS-only in all environments beyond local development.
- [ ] Environment secrets in secure store (no plaintext commits).
- [ ] Audit logging for auth and critical operations.

