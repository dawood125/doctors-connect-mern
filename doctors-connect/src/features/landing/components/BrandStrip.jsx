import { LANDING_ASSETS } from '../landingData';

const REPEATED_BRANDS = new Array(7).fill(null);

function BrandStrip() {
  return (
    <section className="lp-brand-strip" aria-label="Partner network">
      <div className="lp-brand-track">
        {REPEATED_BRANDS.map((_, index) => (
          <img
            key={`brand-${index}`}
            src={LANDING_ASSETS.brandStripLogo}
            alt="Doctors Connect brand"
            width="316"
            height="59"
            loading="lazy"
          />
        ))}
      </div>
    </section>
  );
}

export default BrandStrip;
