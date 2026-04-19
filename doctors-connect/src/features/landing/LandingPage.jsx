import './LandingPage.css';
import BrandStrip from './components/BrandStrip';
import ContactSection from './components/ContactSection';
import LandingFooter from './components/LandingFooter';
import LandingHeader from './components/LandingHeader';
import HeroSection from './components/HeroSection';
import PricingSection from './components/PricingSection';
import ServicesSection from './components/ServicesSection';
import WhoWeAreSection from './components/WhoWeAreSection';

function LandingPage() {
  return (
    <main className="landing-page">
      <LandingHeader />
      <HeroSection />
      <BrandStrip />
      <WhoWeAreSection />
      <ServicesSection />
      <PricingSection />
      <ContactSection />
      <LandingFooter />
    </main>
  );
}

export default LandingPage;
