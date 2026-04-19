import { HERO_CONTENT, LANDING_ASSETS } from '../landingData';

function HeroSection() {
  return (
    <section className="lp-hero" aria-label="Doctors Connect Hero">
      <img
        src={LANDING_ASSETS.heroDoctorsTeamBg}
        alt="Healthcare professionals"
        className="lp-hero-bg"
        width="1440"
        height="750"
        fetchPriority="high"
      />
      <div className="lp-hero-overlay" />

      <div className="lp-hero-content">
        <h1>{HERO_CONTENT.title}</h1>
        <p>{HERO_CONTENT.subtitle}</p>

        <form className="lp-hero-form" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="hero-email" className="lp-visually-hidden">
            Enter email address
          </label>
          <input
            id="hero-email"
            type="email"
            placeholder="Enter email address"
            autoComplete="email"
          />
          <button type="submit">{HERO_CONTENT.ctaLabel}</button>
        </form>

        <button type="button" className="lp-watch-demo">
          {HERO_CONTENT.secondaryCtaLabel}
        </button>
      </div>
    </section>
  );
}

export default HeroSection;
