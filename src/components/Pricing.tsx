import { useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown, Globe2, MessageSquare, Monitor, ReceiptText, Smartphone } from 'lucide-react';
import { formatPrice, getListPrice, offerDiscount, pricingPlans, type PricingPlanId } from '@/config/pricing';

const extraWebsitePage = formatPrice(399);
const extraMobileScreen = formatPrice(499);

const pricingTabs = [
  {
    id: 'website',
    tab: 'Website',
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
    extra: `Extra website pages are ${extraWebsitePage} per page.`,
  },
  {
    id: 'mobile',
    tab: 'Mobile',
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
    extra: `Extra mobile app screens are ${extraMobileScreen} per screen.`,
  },
  {
    id: 'desktop',
    tab: 'Desktop',
    name: 'Desktop applications',
    icon: Monitor,
    description: 'A focused desktop tool for tasks like data entry, reporting or offline workflows.',
    plans: ['desktop'],
    includes: [],
    extra: '',
  },
] as const;

type PricingTab = (typeof pricingTabs)[number]['id'];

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
    answer: `Extra website pages cost ${extraWebsitePage} each and extra mobile app screens cost ${extraMobileScreen} each. We quote additional platforms, complex integrations and custom workflows separately.`,
  },
];

export default function Pricing() {
  const [activeTab, setActiveTab] = useState<PricingTab>('website');
  const tabButtons = useRef<(HTMLButtonElement | null)[]>([]);

  const handleTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = pricingTabs.length - 1;
    let nextIndex: number;

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = index === last ? 0 : index + 1;
        break;
      case 'ArrowLeft':
        nextIndex = index === 0 ? last : index - 1;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = last;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveTab(pricingTabs[nextIndex].id);
    tabButtons.current[nextIndex]?.focus();
  };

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

          <div className="mx-auto mt-8 max-w-3xl pb-4 sm:mt-10">
            <div role="tablist" aria-label="Project type" className="grid grid-cols-3 gap-1.5 rounded-2xl border border-brand-100 bg-white/90 p-1.5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              {pricingTabs.map(({ id, tab, icon: Icon }, index) => (
                <button
                  key={id}
                  ref={(button) => { tabButtons.current[index] = button; }}
                  id={`pricing-tab-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === id}
                  aria-controls={`pricing-panel-${id}`}
                  tabIndex={activeTab === id ? 0 : -1}
                  onClick={() => setActiveTab(id)}
                  onKeyDown={(event) => handleTabKey(event, index)}
                  className="flex min-h-12 min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-sm font-semibold text-gray-600 transition-colors hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 aria-selected:bg-brand-700 aria-selected:text-white dark:text-gray-200 dark:hover:bg-gray-800 dark:aria-selected:bg-brand-700 sm:flex-row sm:gap-2"
                >
                  <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                  {tab}
                </button>
              ))}
            </div>

            {pricingTabs.map(({ id, name, icon: Icon, description, plans, includes, extra }) => (
              <div
                key={id}
                id={`pricing-panel-${id}`}
                role="tabpanel"
                aria-labelledby={`pricing-tab-${id}`}
                hidden={activeTab !== id}
                tabIndex={0}
                className="mt-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500 dark:border-gray-800 dark:bg-gray-900 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">{name}</h2>
                </div>
                <p className="mt-3 text-base leading-relaxed text-gray-600 dark:text-gray-300">{description}</p>

                <div className={`mt-5 grid gap-3 ${plans.length > 1 ? 'sm:grid-cols-2' : ''}`}>
                  {plans.map((planId) => {
                    const { label, price, projectType } = pricingPlans[planId];
                    const isDesktop = planId === 'desktop';
                    return (
                      <div key={planId} className="rounded-2xl border border-brand-100 bg-brand-50/70 p-4 dark:border-brand-900 dark:bg-brand-950/35 sm:p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-sm font-semibold text-brand-800 dark:text-brand-200">{label || 'Starting price'}</h3>
                          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">About {offerDiscount}% off</span>
                        </div>
                        <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <p className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                            <span className="sr-only">Offer price </span>
                            {isDesktop && <span className="mr-2 text-base font-semibold">From</span>}
                            {formatPrice(price)}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            <span className="sr-only">List price </span>
                            <s>{formatPrice(getListPrice(price))}</s>
                          </p>
                        </div>
                        <a href={planHref(planId)} aria-label={`Enquire about ${projectType.toLowerCase()}${label ? ` with ${label.toLowerCase()}` : ''}`} className="btn-primary mt-4 min-h-11 w-full px-3 shadow-none">
                          {isDesktop ? 'Discuss a desktop app' : 'Enquire'}
                        </a>
                      </div>
                    );
                  })}
                </div>

                {includes.length > 0 && (
                  <>
                    <h3 className="mt-6 text-sm font-semibold">Included in both plans</h3>
                    <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm leading-5 text-gray-700 dark:text-gray-200">
                          <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-300" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {extra && <p className="mt-5 border-t border-slate-200 pt-4 text-sm font-semibold text-brand-800 dark:border-gray-800 dark:text-brand-200">{extra}</p>}
              </div>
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
            <h2 className="font-display text-lg font-bold">Custom software</h2>
            <p className="mt-2 text-base text-gray-600 dark:text-gray-300">Get a tailored quote for dashboards, internal tools, SaaS products or advanced integrations.</p>
          </div>
          <a href={planHref('custom')} className="btn-primary min-h-12 w-full shrink-0 md:w-auto">
            <MessageSquare aria-hidden="true" className="h-4 w-4" />
            Request a custom quote
          </a>
        </div>
      </section>
    </>
  );
}
