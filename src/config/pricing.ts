export const pricingPlans = {
  'website-5': { label: 'Up to 5 pages', price: 3999, projectType: 'Business Website' },
  'website-10': { label: 'Up to 10 pages', price: 5999, projectType: 'Business Website' },
  'mobile-5': { label: 'Up to 5 screens', price: 4999, projectType: 'Mobile App' },
  'mobile-10': { label: 'Up to 10 screens', price: 5999, projectType: 'Mobile App' },
  desktop: { label: '', price: 4999, projectType: 'Desktop Application' },
  custom: { label: '', price: null, projectType: 'Custom Software' },
} as const;

export type PricingPlanId = keyof typeof pricingPlans;

export const offerDiscount = 30;

export const formatPrice = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format;

export function getListPrice(offerPrice: number) {
  const listPrice = offerPrice / (1 - offerDiscount / 100);
  return Math.round(listPrice / 100) * 100;
}
