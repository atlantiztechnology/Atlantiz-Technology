export const pricingPath = '/pricing';

export const homeLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'Services', href: '/#services' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Process', href: '/#process' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

export const sectionIds = homeLinks.map(({ href }) => href.slice(2));

export const navLinks = [
  ...homeLinks.slice(0, 4),
  { label: 'Pricing', href: pricingPath },
  ...homeLinks.slice(4),
];
