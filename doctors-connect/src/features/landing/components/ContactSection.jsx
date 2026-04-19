import { LANDING_ASSETS } from '../landingData';

function ContactSection() {
  return (
    <section className="lp-contact" aria-label="Contact">
      <div className="lp-contact-inner">
        <article className="lp-contact-banner">
          <img
            src={LANDING_ASSETS.contactBannerDoctors}
            alt="Doctors team"
            width="655"
            height="430"
            loading="lazy"
          />
          <div className="lp-contact-banner-overlay">
            <h3>Get in touch</h3>
            <p>We&apos;d love to hear from you. Please fill out this form.</p>
          </div>
        </article>

        <form className="lp-contact-form" onSubmit={(event) => event.preventDefault()}>
          <h3>Get in Touch</h3>
          <div className="lp-contact-fields">
            <input type="text" name="fullName" placeholder="Full Name" autoComplete="name" />
            <input type="email" name="email" placeholder="Email" autoComplete="email" />
            <input type="tel" name="phone" placeholder="Phone" autoComplete="tel" />
            <input type="text" name="profession" placeholder="Profession" autoComplete="organization-title" />
          </div>
          <button type="submit">Get in Touch</button>
        </form>
      </div>
    </section>
  );
}

export default ContactSection;
