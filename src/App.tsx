import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import Process from '@/components/Process';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import CookieBanner from '@/components/CookieBanner';
import Pricing from '@/components/Pricing';
import { pricingPath } from '@/config/navigation';
import { useVisitorTracking } from '@/hooks/useVisitorTracking';

function App() {
  const { showBanner, onAccept, onDecline } = useVisitorTracking();
  const isPricing = window.location.pathname.replace(/\/$/, '') === pricingPath;

  useEffect(() => {
    if (isPricing) {
      document.title = 'Project Pricing | Atlantiz Technology';
      return;
    }

    const section = document.getElementById(window.location.hash.slice(1));
    section?.scrollIntoView({ behavior: 'instant' });
  }, [isPricing]);

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
      <Navbar isPricing={isPricing} />
      <main>
        {isPricing ? <Pricing /> : (
          <>
            <Hero />
            <TrustStrip />
            <Services />
            <Projects />
            <Process />
            <About />
            <Contact />
          </>
        )}
      </main>
      <Footer />

      {/* Cookie / Analytics consent banner */}
      {showBanner && (
        <CookieBanner onAccept={onAccept} onDecline={onDecline} />
      )}
    </div>
  );
}

export default App;
