import { useEffect, useRef, useState } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { navLinks, pricingPath, sectionIds } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { useTheme } from '@/hooks/useTheme';
import { useActiveSection } from '@/hooks/useActiveSection';

const projectLink = '/#contact';

export default function Navbar({ isPricing }: { isPricing: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    if (!mobileOpen) return;

    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButton.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    desktop.addEventListener('change', closeOnDesktop);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener('change', closeOnDesktop);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [mobileOpen]);

  const currentPage = (href: string) => {
    if (isPricing) return href === pricingPath ? 'page' : undefined;
    return href.startsWith('/#') && href.slice(2) === activeId ? 'location' : undefined;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-200/80 bg-white/95 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-950/95">
      <nav aria-label="Main navigation" className="container-mw container-px flex h-16 items-center justify-between gap-2">
        <a href="/#home" onClick={() => setMobileOpen(false)} className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white p-1 ring-1 ring-gray-200">
            <img src="/logo.png" alt="" className="h-full w-full object-contain" />
          </span>
          <span className="font-display text-sm font-bold leading-tight tracking-tight sm:text-base">
            {siteConfig.name}
          </span>
        </a>

        <div className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={currentPage(href)}
              className="rounded-lg px-2.5 py-2 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 aria-[current]:bg-brand-50 aria-[current]:text-brand-700 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white dark:aria-[current]:bg-brand-950/60 dark:aria-[current]:text-brand-300 xl:px-3"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            className="grid h-11 w-11 place-items-center rounded-xl border border-gray-200 text-gray-700 transition-colors hover:bg-gray-100 dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-800"
          >
            {theme === 'light' ? <Moon className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}
          </button>

          <a href={projectLink} className="btn-primary hidden px-4 lg:inline-flex">
            Start a Project
          </a>

          <button
            ref={menuButton}
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="grid h-11 w-11 place-items-center rounded-xl border border-gray-200 text-gray-700 transition-colors hover:bg-gray-100 dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-800 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] bg-gray-950/35 lg:hidden"
        />
      )}

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!mobileOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-gray-200 bg-white shadow-lg dark:border-gray-800 dark:bg-gray-950 lg:hidden"
      >
        <div className="container-mw container-px flex flex-col gap-1 pb-5 pt-3">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              aria-current={currentPage(href)}
              className="flex min-h-11 items-center rounded-xl px-4 text-base font-semibold text-gray-700 transition-colors hover:bg-gray-100 aria-[current]:bg-brand-50 aria-[current]:text-brand-700 dark:text-gray-200 dark:hover:bg-gray-800 dark:aria-[current]:bg-brand-950/60 dark:aria-[current]:text-brand-300"
            >
              {label}
            </a>
          ))}
          <a href={projectLink} onClick={() => setMobileOpen(false)} className="btn-primary mt-2 min-h-11">
            Start a Project
          </a>
        </div>
      </nav>
    </header>
  );
}
