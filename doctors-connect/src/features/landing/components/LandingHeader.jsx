import { NAV_LINKS, LANDING_ASSETS } from '../landingData';

function LandingHeader() {
  return (
    <header className="lp-header">
      <div className="lp-header-inner">
        <a href="#" className="lp-logo-link" aria-label="Doctors Connect Home">
          <img
            src={LANDING_ASSETS.logoDoctorsConnect}
            alt="Doctors Connect"
            className="lp-logo"
            width="230"
            height="38"
          />
        </a>

        <nav className="lp-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.label} href={item.href} className="lp-nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="lp-header-actions">
          <button type="button" className="lp-login-button">
            Login
          </button>
          <button type="button" className="lp-menu-button" aria-label="Open menu">
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export default LandingHeader;
