# System Map

Last updated: 2026-04-19

## High-Level Structure

- doctors-connect/: frontend React + Vite application
- Future backend (planned): Node.js + Express + MongoDB API (to be created after frontend milestones)

## Frontend Architecture (Current)

- Entry: src/main.jsx
- App shell: src/App.jsx
- Feature module: src/features/landing/
  - LandingPage.jsx (page composition)
  - landingData.js (content/config/data)
  - components/
    - LandingHeader.jsx
    - HeroSection.jsx
    - BrandStrip.jsx
    - WhoWeAreSection.jsx
    - ServicesSection.jsx
    - PricingSection.jsx
    - ContactSection.jsx
    - LandingFooter.jsx
  - LandingPage.css (feature-specific styling)
- Shared assets: src/assets/

## Architectural Principles

- Feature-first grouping for scalability.
- Data-driven UI sections for maintainability.
- Reusable layout pieces (header/footer) for cross-page consistency.
- Separation of page composition, content data, and styling.

## Backend Target Map (Planned)

- auth: login/signup/session/token lifecycle
- doctors: profile, specialties, searchable metadata
- hospitals: profile, facilities, location
- discovery: find doctors/hospitals filters + sorting
- appointments (optional phase): availability and booking
- notifications (optional phase): reminder and status updates

## Current Focus

1. Finish pixel-perfect landing QA pass.
2. Build authentication screens with same architecture pattern.
3. Introduce routing and page-level code splitting when page count increases.

