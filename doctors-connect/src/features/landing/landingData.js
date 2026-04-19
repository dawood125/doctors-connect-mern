import brandStripLogo from '../../assets/brand-strip-logo.png';
import contactBannerDoctors from '../../assets/contact-banner-doctors.png';
import heroDoctorsTeamBg from '../../assets/hero-doctors-team-bg.png';
import iconCommunityAccess from '../../assets/icon-community-access.svg';
import iconCustomProfile from '../../assets/icon-custom-profile.svg';
import iconDataPrivacy from '../../assets/icon-data-privacy.svg';
import iconInstantConnections from '../../assets/icon-instant-connections.svg';
import iconOtRentals from '../../assets/icon-ot-rentals.png';
import iconSmartJobMatching from '../../assets/icon-smart-job-matching.svg';
import iconVerifiedMembers from '../../assets/icon-verified-members.svg';
import logoDoctorsConnect from '../../assets/logo-doctors-connect.svg';
import whoCardDoctors from '../../assets/who-card-doctors.png';
import whoCardHospitals from '../../assets/who-card-hospitals.png';
import whoCardLabs from '../../assets/who-card-labs.png';

export const NAV_LINKS = [
  { label: 'Categories', href: '#' },
  { label: 'Locations', href: '#' },
  { label: 'Refer', href: '#' },
];

export const HERO_CONTENT = {
  title: 'Find Your Professional Circle',
  subtitle: 'Register today, connect with leading hospitals, and take your medical career forward.',
  ctaLabel: 'Sign-In',
  secondaryCtaLabel: 'Watch Demo',
};

export const WHO_CARDS = [
  { image: whoCardHospitals, label: '400+ Hospitals' },
  { image: whoCardDoctors, label: '1000+ Doctors' },
  { image: whoCardLabs, label: '150+ Labs' },
];

export const SERVICES = [
  {
    title: 'Smart Job Matching',
    description: 'List or rent Operation Theatres and Professional spaces securely within the community.',
    icon: iconSmartJobMatching,
  },
  {
    title: 'OT & Space Rentals',
    description: 'List or rent Operation Theatres and Professional spaces securely within the community.',
    icon: iconOtRentals,
  },
  {
    title: 'Instant Connections',
    description: 'List or rent Operation Theatres and Professional spaces securely within the community.',
    icon: iconInstantConnections,
  },
  {
    title: 'Verified Members Only',
    description: 'List or rent Operation Theatres and Professional spaces securely within the community.',
    icon: iconVerifiedMembers,
  },
  {
    title: 'Community Access',
    description: 'List or rent Operation Theatres and Professional spaces securely within the community.',
    icon: iconCommunityAccess,
  },
  {
    title: 'Data Privacy',
    description: 'List or rent Operation Theatres and Professional spaces securely within the community.',
    icon: iconDataPrivacy,
  },
  {
    title: 'Custom Profile',
    description: 'List or rent Operation Theatres and Professional spaces securely within the community.',
    icon: iconCustomProfile,
  },
];

export const PLANS = [
  {
    name: 'Pro',
    price: '$299',
    period: 'Per month, billed annually',
    featured: false,
    features: [
      { text: 'Covers Basic Plan', muted: false },
      { text: 'Priority Support', muted: false },
      { text: 'One to One support', muted: false },
      { text: 'Customization options', muted: true },
    ],
  },
  {
    name: 'Basic',
    price: '$29',
    period: 'Per month, billed annually',
    featured: true,
    features: [
      { text: 'Access to all Hospitals', muted: false },
      { text: 'Profile visibility', muted: false },
      { text: 'Direct Connections', muted: false },
      { text: 'Easy setup', muted: true },
      { text: 'Email support', muted: true },
    ],
  },
  {
    name: 'Exclusive',
    price: '$499',
    period: 'Per month, billed annually',
    featured: false,
    features: [
      { text: 'Complete Documentation', muted: false },
      { text: 'Covers Pro Plan', muted: false },
      { text: '24/7 Premium support', muted: false },
      { text: 'Dedicated Account Manager', muted: true },
    ],
  },
];

export const FOOTER_GROUPS = [
  {
    title: 'Company',
    links: ['About', 'Features', 'Works', 'Career'],
  },
  {
    title: 'Help',
    links: ['Customer Support', 'Delivery Details', 'Terms & Conditions', 'Privacy Policy'],
  },
];

export const LANDING_ASSETS = {
  logoDoctorsConnect,
  heroDoctorsTeamBg,
  brandStripLogo,
  contactBannerDoctors,
};
