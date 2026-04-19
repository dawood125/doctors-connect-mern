import { SERVICES } from '../landingData';

function ServicesSection() {
  return (
    <section className="lp-services" aria-label="Our Services">
      <div className="lp-services-inner">
        <h2>Our Services</h2>
        <p>Find Your Professional Circle - Where Healthcare Meets Opportunity</p>

        <div className="lp-services-grid">
          {SERVICES.map((service) => (
            <article key={service.title} className="lp-service-card">
              <div className="lp-service-icon-wrap">
                <img src={service.icon} alt="" width="48" height="48" loading="lazy" />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
