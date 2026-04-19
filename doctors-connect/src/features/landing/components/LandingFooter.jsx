import { FOOTER_GROUPS, LANDING_ASSETS } from '../landingData';

function LandingFooter() {
  return (
    <footer className="lp-footer">
      <div className="lp-footer-inner">
        <div className="lp-footer-brand">
          <img src={LANDING_ASSETS.logoDoctorsConnect} alt="Doctors Connect" width="168" height="28" loading="lazy" />
          <p>
            Connecting doctors with trusted hospitals through a simple and secure platform. © 2025 Doctor-Hospital
            Network. All rights reserved.
          </p>
        </div>

        {FOOTER_GROUPS.map((group) => (
          <div key={group.title} className="lp-footer-column">
            <h4>{group.title}</h4>
            <ul>
              {group.links.map((link) => (
                <li key={link}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="lp-footer-column lp-footer-subscribe">
          <h4>Sign-In</h4>
          <form onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="footer-email" className="lp-visually-hidden">
              Enter your email address
            </label>
            <input id="footer-email" type="email" placeholder="Enter your email address" autoComplete="email" />
            <button type="submit">Subscribe Now</button>
          </form>
        </div>
      </div>

      <p className="lp-footer-copyright">© Copyright 2022, All Rights Reserved by MediConnect</p>
    </footer>
  );
}

export default LandingFooter;
