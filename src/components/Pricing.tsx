import { Check, ChevronDown, Code2, Globe2, MessageSquare, Monitor, ReceiptText, Smartphone } from 'lucide-react';
import { pricingPlans, type PricingPlanId } from '@/config/pricing';

const fixedPricePackages = [
  {
    name: 'Websites',
    icon: Globe2,
    description: 'Launch a responsive business website you can update from your own admin panel.',
    plans: ['website-5', 'website-10'],
    includes: [
      'Admin panel and database setup',
      'SEO-friendly pages with basic on-page SEO',
      'Hosting setup, deployment and SSL',
      'Custom domain connection',
      'Contact form and WhatsApp inquiry links',
      '2 months of free maintenance support',
    ],
    extra: 'Extra website pages are ₹399 per page.',
  },
  {
    name: 'Mobile apps',
    icon: Smartphone,
    description: 'Build a focused starter app for one mobile platform.',
    plans: ['mobile-5', 'mobile-10'],
    includes: [
      'Mobile UI design and navigation',
      'Basic database and API setup',
      'Device testing and build handover',
      'App store submission guidance',
      '2 months of free maintenance support',
    ],
    extra: '',
  },
] as const;

const scopedPackages = [
  {
    id: 'desktop',
    name: 'Desktop applications',
    icon: Monitor,
    description: 'A focused desktop tool for tasks like data entry, reporting or offline workflows.',
    action: 'Discuss a desktop app',
  },
  {
    id: 'custom',
    name: 'Custom software',
    icon: Code2,
    description: 'Get a scoped estimate for dashboards, internal tools, SaaS products or projects with advanced integrations.',
    action: 'Request a custom quote',
  },
] as const;

function planHref(plan: PricingPlanId) {
  return `/?plan=${plan}#contact`;
}

const questions = [
  {
    question: 'What does free maintenance cover?',
    answer: 'For two months after launch or handover, we fix issues in the agreed website or mobile app and help with the setup we delivered. We quote new features and design changes separately.',
  },
  {
    question: 'Are hosting, domain and app store fees included?',
    answer: 'Website plans include configuring hosting, connecting your domain and deploying the site. Hosting subscriptions, domain registration or renewal, and app store developer fees are billed separately if applicable.',
  },
  {
    question: 'What if I need more than the package includes?',
    answer: 'Extra website pages cost ₹399 each. For additional app screens, a second platform, complex integrations or custom workflows, tell us what you need so we can quote the additional work.',
  },
];

export default function Pricing() {
  return (
    <>
      <section aria-labelledby="pricing-heading" className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 via-slate-50 to-white pt-28 dark:from-brand-950/45 dark:via-gray-950 dark:to-gray-950 sm:pt-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-grid mask-fade-b" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-12 -z-10 h-72 w-72 rounded-full bg-brand-200/65 blur-[95px] dark:bg-brand-900/40" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-20 -z-10 h-72 w-72 rounded-full bg-accent-100/65 blur-[95px] dark:bg-accent-900/20" />

        <div className="container-mw container-px">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-200">
              <ReceiptText aria-hidden="true" className="h-4 w-4" />
              Project pricing
            </p>
            <h1 id="pricing-heading" className="mt-5 text-balance font-display text-[clamp(2rem,7vw,4.5rem)] font-bold leading-[1.08] tracking-tight">
              Pricing for what<br className="hidden sm:block" /> <span className="text-brand-700 dark:text-brand-300">you’re building</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Compare one-time prices for websites, mobile apps and desktop tools, or request a quote for custom software.
            </p>
          </div>

          <div className="mt-9 grid gap-5 sm:mt-12 lg:grid-cols-2">
            {fixedPricePackages.map(({ name, icon: Icon, description, plans, includes, extra }) => (
              <article key={name} className="flex min-w-0 flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">{name}</h2>
                </div>
                <p className="mt-3 text-base leading-relaxed text-gray-600 dark:text-gray-300">{description}</p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {plans.map((id) => {
                    const { label, price, projectType } = pricingPlans[id];
                    return (
                      <div key={id} className="rounded-2xl border border-brand-100 bg-brand-50/70 p-4 dark:border-brand-900 dark:bg-brand-950/35">
                        <h3 className="text-sm font-semibold text-brand-800 dark:text-brand-200">{label}</h3>
                        <p className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">{price}</p>
                        <a href={planHref(id)} aria-label={`Enquire about ${projectType.toLowerCase()} with ${label.toLowerCase()}`} className="btn-primary mt-4 min-h-11 w-full px-3 shadow-none">
                          Enquire
                        </a>
                      </div>
                    );
                  })}
                </div>

                <h3 className="mt-6 text-sm font-semibold">Included in both plans</h3>
                <ul className="mt-3 grid gap-2.5">
                  {includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-5 text-gray-700 dark:text-gray-200">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-300" />
                      {item}
                    </li>
                  ))}
                </ul>
                {extra && <p className="mt-5 border-t border-slate-200 pt-4 text-sm font-semibold text-brand-800 dark:border-gray-800 dark:text-brand-200">{extra}</p>}
              </article>
            ))}
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {scopedPackages.map(({ id, name, icon: Icon, description, action }) => (
              <article key={id} className="flex min-w-0 flex-col items-start rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">{name}</h2>
                </div>
                <p className="mt-3 flex-1 text-base leading-relaxed text-gray-600 dark:text-gray-300">{description}</p>
                <p className="mt-4 font-display text-xl font-bold text-brand-800 dark:text-brand-200">
                  {id === 'desktop' ? `From ${pricingPlans.desktop.price}` : 'Tailored quote'}
                </p>
                <a href={planHref(id)} className="btn-secondary mt-4 min-h-11 w-full sm:w-auto">{action}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-faq" className="container-mw container-px py-12 sm:py-20">
        <div className="grid gap-6 border-t border-gray-200 pt-10 dark:border-gray-800 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 id="pricing-faq" className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Pricing FAQs</h2>
          <div className="space-y-3">
            {questions.map(({ question, answer }) => (
              <details key={question} className="group rounded-2xl border border-slate-200 bg-white dark:border-gray-800 dark:bg-gray-900">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-4 py-4 font-semibold marker:content-none sm:px-6 [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-600 transition-transform group-open:rotate-180 dark:text-brand-300" />
                </summary>
                <p className="px-4 pb-5 text-base leading-relaxed text-gray-600 dark:text-gray-300 sm:px-6">{answer}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl border border-brand-100 bg-brand-50 p-5 dark:border-brand-900 dark:bg-brand-950/40 sm:p-7 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-lg font-bold">Have a different project in mind?</h2>
            <p className="mt-2 text-base text-gray-600 dark:text-gray-300">Tell us what you need and we’ll help you scope it.</p>
          </div>
          <a href="/#contact" className="btn-primary min-h-12 w-full shrink-0 md:w-auto">
            <MessageSquare aria-hidden="true" className="h-4 w-4" />
            Talk to our team
          </a>
        </div>
      </section>
    </>
  );
}
