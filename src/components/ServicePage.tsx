import { ArrowRight, Check } from 'lucide-react';
import type { ServicePageData } from '../data/servicePages';

interface ServicePageProps {
  service: ServicePageData;
  onOpenModal: (service?: string) => void;
}

export function ServicePage({ service, onOpenModal }: ServicePageProps) {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.eofitsolution.com/' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.eofitsolution.com/#services' },
      { '@type': 'ListItem', position: 3, name: service.title, item: `https://www.eofitsolution.com/services/${service.slug}/` },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.intro,
    url: `https://www.eofitsolution.com/services/${service.slug}/`,
    provider: {
      '@type': 'Organization',
      '@id': 'https://www.eofitsolution.com/#organization',
      name: 'EOF IT Solution',
    },
    areaServed: 'Worldwide',
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, '\\u003c') }} />
      <section className="relative overflow-hidden bg-[#020611] px-6 pb-20 pt-32 text-white md:pt-36">
        <div className="mx-auto max-w-[1200px]">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/60">
            <a href="/" className="hover:text-white">Home</a>
            <span className="mx-2" aria-hidden="true">/</span>
            <a href="/#services" className="hover:text-white">Services</a>
            <span className="mx-2" aria-hidden="true">/</span>
            <span aria-current="page">{service.title}</span>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="eyebrow-pill inline-flex">EOF IT Solution</p>
              <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">{service.h1}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">{service.intro}</p>
              <button type="button" onClick={() => onOpenModal(service.title)} className="btn-primary mt-8 inline-flex items-center gap-2 px-6 py-4 text-sm font-medium">
                Discuss this service <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <img src={service.image} alt={service.imageAlt} width="640" height="420" loading="eager" decoding="async" className="aspect-[3/2] w-full rounded-3xl object-cover shadow-2xl" />
          </div>
        </div>
      </section>
      <section className="px-6 py-20">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">What our {service.title.toLowerCase()} service includes</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {service.benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3 rounded-2xl border border-slate-200 p-5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600"><Check className="h-4 w-4" /></span>
                <p className="font-medium">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Our delivery process</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {service.process.map((step, index) => (
              <article key={step.title} className="rounded-3xl border border-slate-200 bg-white p-6">
                <span className="text-sm font-semibold text-blue-600">0{index + 1}</span>
                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
