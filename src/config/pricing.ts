export const pricingPlans = {
  'website-5': { label: 'Up to 5 pages', price: '₹2,399', projectType: 'Business Website' },
  'website-10': { label: 'Up to 10 pages', price: '₹3,999', projectType: 'Business Website' },
  'mobile-5': { label: 'Up to 5 screens', price: '₹4,399', projectType: 'Mobile App' },
  'mobile-10': { label: 'Up to 10 screens', price: '₹5,399', projectType: 'Mobile App' },
  desktop: { label: '', price: '₹4,999', projectType: 'Desktop Application' },
  custom: { label: '', price: '', projectType: 'Custom Software' },
} as const;

export type PricingPlanId = keyof typeof pricingPlans;
