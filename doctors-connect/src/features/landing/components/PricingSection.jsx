import { PLANS } from '../landingData';

function PricingSection() {
  return (
    <section className="lp-pricing" aria-label="Pricing Plans">
      <div className="lp-pricing-inner">
        <div className="lp-pricing-content">
          <h2>
            Simple Plans,
            <br />
            Designed for
            <br />
            Doctors
          </h2>
          <p>
            Choose a subscription that fits your needs. Pay monthly or yearly and get full access to hospital
            listings, profiles, and connection features.
          </p>
        </div>

        <div className="lp-pricing-cards">
          {PLANS.map((plan) => (
            <article key={plan.name} className={`lp-plan-card ${plan.featured ? 'lp-plan-card-featured' : ''}`}>
              <p className="lp-plan-name">{plan.name}</p>
              <h3>{plan.price}</h3>
              <p className="lp-plan-period">{plan.period}</p>
              <button type="button">Subscribe</button>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature.text} className={feature.muted ? 'muted' : ''}>
                    {feature.text}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PricingSection;
