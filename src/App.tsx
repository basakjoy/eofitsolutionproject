import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutAndInnovation } from './components/AboutAndInnovation';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessAndIntegrations } from './components/ProcessAndIntegrations';
import { TrustAndComparison } from './components/TrustAndComparison';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { ProjectModal } from './components/ProjectModal';
import { AmbientBackground } from './components/MotionPrimitives';
import { FAQ_ITEMS } from './data/agencyData';
import { getServicePage } from './data/servicePages';
import { ServicePage } from './components/ServicePage';

interface AppProps {
  pathname?: string;
}

const faqStructuredData = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer,
    },
  })),
}).replace(/</g, '\\u003c');

export function App({ pathname = typeof window === 'undefined' ? '/' : window.location.pathname }: AppProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined
  );

  const handleOpenModal = (service?: string) => {
    setPreselectedService(service);
    setModalOpen(true);
  };
  const service = getServicePage(pathname);

  useEffect(() => {
    if (service) {
      document.title = service.metaTitle;
      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = `https://www.eofitsolution.com/services/${service.slug}/`;
    }
  }, [service]);

  if (service) {
    return (
      <div className="light-site relative min-h-screen bg-white text-slate-900">
        <Navbar onOpenModal={handleOpenModal} />
        <div className="relative z-10">
          <ServicePage service={service} onOpenModal={handleOpenModal} />
          <FinalCtaAndFooter onOpenModal={handleOpenModal} />
        </div>
        <ProjectModal isOpen={modalOpen} initialService={preselectedService} onClose={() => setModalOpen(false)} />
        <a href="https://wa.me/8801759189951?text=Hello%20EOF%20IT%20Solution%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer" aria-label="Chat with EOF IT Solution on WhatsApp" title="Chat on WhatsApp" className="fixed bottom-5 right-5 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.38)] sm:bottom-6 sm:right-6">
          <svg aria-hidden="true" viewBox="0 0 32 32" className="h-8 w-8 fill-current"><path d="M16.01 3C8.84 3 3.02 8.82 3.02 15.99c0 2.29.61 4.53 1.77 6.5L3 29l6.67-1.75a12.94 12.94 0 0 0 6.34 1.64h.01C23.18 28.89 29 23.07 29 15.99S23.18 3 16.01 3Z" /></svg>
        </a>
      </div>
    );
  }

  return (
    <div className="light-site relative min-h-screen bg-white text-slate-900 selection:bg-blue-600/20 selection:text-blue-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqStructuredData }}
      />
      <AmbientBackground />

      <div className="relative z-10">
        <Navbar onOpenModal={handleOpenModal} />

        <main>
          <Hero onOpenModal={handleOpenModal} />
          <AboutAndInnovation onOpenModal={handleOpenModal} />
          <ServicesSection onOpenModal={handleOpenModal} />
          <PortfolioSection onOpenModal={handleOpenModal} />
          <ProcessAndIntegrations onOpenModal={handleOpenModal} />
          <TrustAndComparison />
        </main>

        <FinalCtaAndFooter onOpenModal={handleOpenModal} />
      </div>

      <ProjectModal
        isOpen={modalOpen}
        initialService={preselectedService}
        onClose={() => setModalOpen(false)}
      />

      <a
        href="https://wa.me/8801759189951?text=Hello%20EOF%20IT%20Solution%2C%20I%20would%20like%20to%20discuss%20a%20project."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with EOF IT Solution on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.38)] transition duration-200 hover:-translate-y-1 hover:bg-[#20bd5a] hover:shadow-[0_12px_30px_rgba(37,211,102,0.48)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:bottom-6 sm:right-6"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          className="h-8 w-8 fill-current"
        >
          <path d="M16.01 3C8.84 3 3.02 8.82 3.02 15.99c0 2.29.61 4.53 1.77 6.5L3 29l6.67-1.75a12.94 12.94 0 0 0 6.34 1.64h.01C23.18 28.89 29 23.07 29 15.99S23.18 3 16.01 3Zm7.62 18.32c-.34.96-2 1.84-2.76 1.96-.71.11-1.62.16-2.62-.16-.61-.19-1.39-.45-2.39-.89-4.2-1.81-6.94-6.03-7.15-6.31-.21-.28-1.71-2.27-1.71-4.33 0-2.06 1.08-3.07 1.47-3.49.39-.42.85-.52 1.13-.52.28 0 .57 0 .82.01.26.01.61-.1.96.73.35.84 1.19 2.9 1.29 3.11.11.21.18.46.04.74-.14.28-.21.46-.42.71-.21.25-.45.56-.64.75-.21.21-.43.44-.18.86.25.42 1.11 1.83 2.39 2.96 1.64 1.46 3.02 1.91 3.45 2.12.43.21.68.18.93-.11.25-.28 1.08-1.26 1.37-1.69.29-.42.57-.35.96-.21.39.14 2.47 1.17 2.9 1.38.42.21.71.32.82.5.11.18.11 1.02-.23 1.98Z" />
        </svg>
      </a>
    </div>
  );
}

export default App;
