# Testing Strategy

Last updated: 2026-04-19

## Current State

- Frontend landing implementation validated with lint and production build checks.
- No formal automated test suite added yet.

## Frontend Testing Plan

1. Visual regression snapshots for landing sections at desktop and mobile breakpoints.
2. Component-level tests for critical render logic (services/plans/footer content mapping).
3. Accessibility smoke checks for form labels, contrast, and keyboard navigation.

## Backend Testing Plan (When Started)

1. Auth integration tests: signup/login/token refresh/fail paths.
2. Discovery integration tests: filtering, sorting, pagination edge cases.
3. Role-based authorization tests: doctor/hospital/admin boundaries.

## Milestone Release Gates

- Milestone 1 (Landing):
  - Lint passes
  - Build passes
  - Side-by-side visual check completed (desktop + mobile)

- Milestone 2 (Auth UI + API wiring):
  - Form validation and error states tested
  - Auth endpoint success/failure integration tests

- Milestone 3 (Discovery):
  - Search/filter correctness tests
  - Pagination and empty-state tests

