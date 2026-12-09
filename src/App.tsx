import { useState } from 'react';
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

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined
  );

  const handleOpenModal = (service?: string) => {
    setPreselectedService(service);
    setModalOpen(true);
  };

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
    </div>
  );
}

export default App;
