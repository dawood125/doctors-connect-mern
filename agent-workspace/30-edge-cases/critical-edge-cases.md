# Critical Edge Cases

Last updated: 2026-04-19

## Landing / UI

- Extremely long text labels causing card overflow.
- Missing or renamed assets causing broken layout.
- Mobile viewport width under 360px causing CTA overlap.

## Authentication (Upcoming)

- Login retries with wrong credentials and lockout policy.
- Signup with duplicate email/phone.
- OTP resend spam and race between old/new OTP verification.

## Discovery (Upcoming)

- Empty result state for doctor/hospital search filters.
- Slow or partial API responses during filter changes.
- Pagination mismatch when filters change between page loads.

## Role/Access (Upcoming)

- Doctor trying to access hospital-only profile actions.
- Stale token role mismatch after account role updates.

## Data Quality

- Profiles missing required media/contact fields.
- Inconsistent specialty/location metadata affecting search quality.

