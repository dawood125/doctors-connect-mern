import { WHO_CARDS } from '../landingData';

function WhoWeAreSection() {
  return (
    <section className="lp-who" aria-label="Who We Are">
      <div className="lp-who-inner">
        <div className="lp-who-cards" aria-hidden="true">
          {WHO_CARDS.map((card, index) => (
            <article key={card.label} className={`lp-who-card lp-who-card-${index + 1}`}>
              <img src={card.image} alt="" width="188" height="126" loading="lazy" />
              <p>{card.label}</p>
            </article>
          ))}
        </div>

        <div className="lp-who-content">
          <h2>Who are We?</h2>
          <p>
            DoctorsConnect is the dedicated platform built exclusively for the Healthcare community. We understand
            the unique challenges and opportunities within healthcare. Whether you are a Doctor, Nurse, Hospital
            Administrator, Intern or any Healthcare Professional we provide a space where you can connect,
            collaborate, and grow your career.
          </p>
          <button type="button">Learn More</button>
        </div>
      </div>
    </section>
  );
}

export default WhoWeAreSection;
