import React, { useState } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Wrench, 
  Clock, 
  Cog, 
  Plus, 
  Minus, 
  Layers, 
  Phone,
  MessageSquare
} from 'lucide-react';
import { ServiceItem } from '../types';
import { projectsData, siteConfig, weldingCapabilitiesData, servicesData, relatedServiceClusters } from '../data/siteData';
import { CtaBanner } from '../components/CtaBanner';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { WorkPhotoGallery } from '../components/WorkPhotoGallery';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onOpenQuote: () => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ service, onOpenQuote }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Compute contextual cluster services
  const clusterItems = relatedServiceClusters[service.slug] || [];
  const relatedClusterServices = clusterItems.map((item) => {
    const srv = servicesData.find((s) => s.slug === item.slug);
    return {
      ...item,
      service: srv
    };
  }).filter((item) => item.service !== undefined);

  // Filter relevant projects for this service (matched first, fallback to fill 3)
  const matchedProjects = projectsData.filter((p) => {
    if (service.id.includes('gate') && p.category === 'gates') return true;
    if (service.id.includes('grill') && p.category === 'grills') return true;
    if (service.id.includes('railing') && p.category === 'railings') return true;
    if (service.id.includes('staircase') && p.category === 'staircases') return true;
    if (service.id.includes('shed') && (p.category === 'car-parking-sheds' || p.category === 'ss-ms-structures')) return true;
    if ((service.id.includes('structural') || service.id.includes('event') || service.id.includes('welding')) && p.category === 'ss-ms-structures') return true;
    return false;
  });
  const relatedProjects = (matchedProjects.length >= 3
    ? matchedProjects
    : [...matchedProjects, ...projectsData.filter((p) => !matchedProjects.includes(p))]
  ).slice(0, 3);

  const seoTitle =
    service.slug === 'custom-welding-fabrication'
      ? 'Welding Shop in Bangalore | Doorstep & Same-Day Welding | SAM Fabrication'
      : service.slug === 'structural-steel-fabrication'
        ? 'Heavy Structural Steel Fabrication in Bangalore | Beams, Mezzanines & Trusses'
        : service.slug === 'event-fabrication'
          ? 'Event Fabrication Vendors in Bangalore | Stage Truss, Booths & Arches | SAM Fabrication'
          : service.slug === 'staircase-fabrication'
            ? 'Metal Staircase Fabrication in Bangalore | Spiral & MS Stairs'
            : service.slug === 'window-grills'
              ? 'Window Grill Work in Bangalore | Balcony & Safety Door Grills'
              : `${service.title} in Bangalore | SAM Fabrication Engineering Work`;

  // Keep the client-side meta description in sync with the prerendered registry value.
  const seoDescription =
    service.slug === 'staircase-fabrication'
      ? 'Spiral, floating and straight MS staircases for homes, terraces and factories, made at our Dasarahalli workshop. Call or WhatsApp +91 94533 44824.'
      : service.slug === 'window-grills'
        ? 'MS window grills, balcony grills, planter box grills and safety door grills for Bangalore homes, made to measure. Call or WhatsApp +91 94533 44824.'
        : service.shortDescription;

  return (
    <>
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        canonical={`https://samfabrication.in/services/${service.slug}/`}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services/' },
          { label: service.title, href: `/services/${service.slug}/` }
        ]}
      />

      {/* 1. SERVICE HERO SECTION */}
      <section className="relative min-h-[440px] lg:min-h-[480px] flex items-center bg-[#0B0F15] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <picture>
            <source srcSet={service.image} type="image/webp" />
            <img
              src={service.image.replace('.webp', '.jpg')}
              alt={service.imageAlt}
              className="w-full h-full object-cover object-center brightness-[0.7]"
              fetchPriority="high"
              loading="eager"
              decoding="async"
              width="1200"
              height="750"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F15]/95 via-[#0B0F15]/85 to-transparent lg:w-3/5" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F15] via-transparent to-black/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 w-full">
          <div className="max-w-2xl space-y-4">
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#D49B37] uppercase">
              FABRICATION SERVICES • BANGALORE
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif-heading text-white tracking-tight leading-[1.15]">
              {service.title} <span className="gold-gradient-text">in Bangalore</span>
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xl">
              {service.shortDescription}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenQuote}
                className="gold-shimmer-btn px-6 py-3 rounded-md text-xs font-bold text-gray-950 uppercase tracking-wider shadow-lg flex items-center justify-center cursor-pointer transition-all active:scale-95"
              >
                <span>Request {service.title} Quote</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20SAM%20Fabrication,%20I%20am%20interested%20in%20${encodeURIComponent(service.title)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-md bg-[#1FAF38] hover:bg-[#1C9D32] text-white text-xs font-bold uppercase tracking-wider flex items-center transition-all shadow-md"
              >
                <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                WhatsApp Inquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IN-DEPTH TECHNICAL CONTENT & SPECIFICATIONS */}
      <section className="bg-white text-gray-900 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Content Area (8 Cols) */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Detailed Overview */}
              <div>
                <span className="text-[11px] font-bold tracking-[0.2em] text-[#B77C26] uppercase">
                  ENGINEERING OVERVIEW
                </span>
                <h2 className="text-2xl font-bold font-serif-heading text-gray-950 mt-1 mb-4">
                  Precision Fabricated {service.title} Tailored for Bangalore Properties
                </h2>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {service.fullDescription}
                </p>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-3">
                  Delivered as part of our specialized{' '}
                  <a href="/" className="text-[#B77C26] hover:underline font-semibold">
                    fabrication works in Bangalore
                  </a>
                  , every installation is engineered at our Dasarahalli workshop for verified durability and structural safety.
                </p>
                {service.slug === 'window-grills' && (
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-3">
                    Enclosing a balcony? We make balcony grills here and matching{' '}
                    <a href="/services/ms-railings/" className="text-[#B77C26] hover:underline font-semibold">
                      MS balcony railings
                    </a>
                    {' '}for the parapet. For the main entrance, compare an open safety door grill with a full{' '}
                    <a href="/services/safety-doors/" className="text-[#B77C26] hover:underline font-semibold">
                      MS, SS or laser-cut safety door
                    </a>
                    .
                  </p>
                )}
                {service.slug === 'safety-doors' && (
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-3">
                    Securing the whole home? We also make{' '}
                    <a href="/services/window-grills/" className="text-[#B77C26] hover:underline font-semibold">
                      window grills and balcony grills
                    </a>
                    {' '}that can match your safety door's design and finish.
                  </p>
                )}
                {service.slug === 'ms-railings' && (
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-3">
                    Want to fully enclose an open balcony or utility area instead of fitting a railing? See our{' '}
                    <a href="/services/window-grills/" className="text-[#B77C26] hover:underline font-semibold">
                      balcony grills
                    </a>
                    , made to match your railing pattern.
                  </p>
                )}
                {service.slug === 'ms-railings' && (
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-3">
                    Not sure whether MS or SS suits your balcony or staircase? Read our{' '}
                    <a href="/blog/stainless-steel-vs-ms-railings/" className="text-[#B77C26] hover:underline font-semibold">
                      MS vs SS railing comparison
                    </a>
                    {' '}or see our{' '}
                    <a href="/services/ss-railings/" className="text-[#B77C26] hover:underline font-semibold">
                      stainless steel railings
                    </a>
                    .
                  </p>
                )}
                {service.slug === 'staircase-fabrication' && (
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-3">
                    Planning a duplex or terrace staircase in a tight space? Compare spiral, floating and straight-flight layouts in our{' '}
                    <a href="/blog/space-saving-staircase-design-ideas/" className="text-[#B77C26] hover:underline font-semibold">
                      space-saving staircase design guide
                    </a>
                    , and see staircase railing prices on our{' '}
                    <a href="/fabrication-rates-bangalore/" className="text-[#B77C26] hover:underline font-semibold">
                      fabrication rates page
                    </a>
                    .
                  </p>
                )}
              </div>

              {/* Key Features */}
              <div className="bg-[#F8FAFC] border border-gray-200 rounded-xl p-6 space-y-3">
                <h3 className="text-base font-bold font-serif-heading text-gray-950">
                  Key Engineering Features &amp; Capabilities
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start text-xs text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-[#B77C26] mr-2 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Materials & Metallurgy */}
              <div>
                <h3 className="text-base font-bold font-serif-heading text-gray-950 mb-3">
                  Materials &amp; Protective Finishes Available
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.materials.map((mat, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-full bg-[#FAF3E0] border border-[#D49B37]/60 text-xs font-semibold text-[#8E5B1C]"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Specialized Welding Capabilities Hub (Shown on Welding Service Page) */}
              {service.slug === 'custom-welding-fabrication' && (
                <div className="space-y-4 pt-2">
                  <div className="rounded-xl bg-[#0B0F15] text-white p-5 border border-[#1E2735] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Open Now: Mon – Sat, 9:00 AM – 8:00 PM</span>
                      </div>
                      <h3 className="text-base font-bold font-serif-heading text-white">
                        Mobile Welding Van Dispatch Within 16+ km of Dasarahalli Main Road (560024)
                      </h3>
                      <p className="text-xs text-gray-300">
                        Workshop near Sobha Moonstone, Dasarahalli Main Road, Hebbal — direct doorstep welding across North, East, Central &amp; West Bangalore.
                      </p>
                    </div>
                    <a
                      href={`tel:${siteConfig.phoneClean}`}
                      className="shrink-0 px-4 py-2.5 rounded-md bg-[#D49B37] hover:bg-[#C28B2B] text-gray-950 text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 mr-1.5" />
                      <span>Call {siteConfig.phone}</span>
                    </a>
                  </div>

                  <h3 className="text-lg font-bold font-serif-heading text-gray-950">
                    Specialized Welding Capabilities: Home Service, Aluminium, Gas &amp; Fiber Laser
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {weldingCapabilitiesData.map((cap, idx) => (
                      <div key={idx} className="bg-[#F8FAFC] border border-gray-200 rounded-xl p-5 space-y-2.5">
                        <span className="inline-block px-2.5 py-0.5 rounded bg-[#FAF3E0] border border-[#D49B37]/50 text-[10px] font-bold uppercase tracking-wider text-[#8E5B1C]">
                          {cap.badge}
                        </span>
                        <h4 className="text-sm font-bold font-serif-heading text-gray-950">{cap.title}</h4>
                        <p className="text-xs text-gray-600 leading-relaxed">{cap.description}</p>
                        <ul className="space-y-1 pt-1 border-t border-gray-200/70">
                          {cap.highlights.map((hl, hIdx) => (
                            <li key={hIdx} className="flex items-start text-[11px] text-gray-700">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#B77C26] mr-1.5 shrink-0 mt-0.5" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technical Specifications Table */}
              <div>
                <h3 className="text-base font-bold font-serif-heading text-gray-950 mb-3">
                  Technical Specifications Summary
                </h3>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F1F5F9] text-gray-900 border-b border-gray-200 font-semibold">
                      <tr>
                        <th className="py-2.5 px-4">Parameter</th>
                        <th className="py-2.5 px-4">Standard Specification</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-700">
                      {service.specs.map((spec, i) => (
                        <tr key={i} className="hover:bg-gray-50">
                          <td className="py-2.5 px-4 font-semibold text-gray-900">{spec.label}</td>
                          <td className="py-2.5 px-4">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Real site photos supplied by SAM Fabrication */}
              <div className="pt-4 border-t border-gray-200">
                <WorkPhotoGallery
                  serviceSlug={service.slug}
                  heading="Real Photos From Our Recent Jobs"
                />
              </div>

              {/* Related Projects Showcase */}
              {relatedProjects.length > 0 && (
                <div className="space-y-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold font-serif-heading text-gray-950">
                      Recent {service.title} Installations in Bangalore
                    </h3>
                    <a href="/our-work/" className="text-xs font-semibold text-[#B77C26] hover:text-[#8E5B1C]">
                      View Full Portfolio →
                    </a>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {relatedProjects.map((p) => (
                      <div key={p.id} className="rounded-lg overflow-hidden border border-gray-200 bg-[#F8FAFC]">
                        <div className="h-32 w-full overflow-hidden bg-gray-100">
                          <picture>
                            <source srcSet={p.image} type="image/webp" />
                            <img
                              src={p.image.replace('.webp', '.jpg')}
                              alt={p.imageAlt}
                              className="w-full h-full object-cover"
                              width="600"
                              height="400"
                              loading="lazy"
                              decoding="async"
                            />
                          </picture>
                        </div>
                        <div className="p-2.5">
                          <h4 className="text-xs font-bold text-gray-950 truncate font-serif-heading">{p.title}</h4>
                          <span className="text-[10px] text-gray-500">{p.location}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Contextual Related Services Cluster Section */}
              <div className="space-y-6 pt-6 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold tracking-[0.2em] text-[#B77C26] uppercase block">
                      PROJECT SYNERGY &amp; RELATED SERVICES
                    </span>
                    <h3 className="text-xl font-bold font-serif-heading text-gray-950 mt-1">
                      Complementary Fabrication Services for {service.title} in Bangalore
                    </h3>
                  </div>
                  <a
                    href="/services/"
                    className="text-xs font-bold text-[#8E5B1C] hover:text-[#B77C26] inline-flex items-center shrink-0"
                  >
                    <span>View All 12 Services</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </a>
                </div>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
                  Bangalore residential and commercial metalwork projects frequently involve multiple interlinked fabrication requirements. When executing {service.title.toLowerCase()}, clients and architects regularly coordinate with these complementary fabrication services:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedClusterServices.map((item) => {
                    const srv = item.service!;
                    return (
                      <div
                        key={srv.slug}
                        className="bg-[#F8FAFC] border border-gray-200 hover:border-[#D49B37] p-5 rounded-xl transition-all group hover:shadow-md flex flex-col justify-between"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8E5B1C] bg-[#FAF3E0] border border-[#D49B37]/30 px-2 py-0.5 rounded">
                              {item.tag}
                            </span>
                            <span className="text-[10px] font-semibold text-gray-500 uppercase">
                              {srv.category}
                            </span>
                          </div>

                          <h4 className="text-sm sm:text-base font-bold font-serif-heading text-gray-950 group-hover:text-[#B77C26] transition-colors">
                            <a href={`/services/${srv.slug}/`}>
                              {srv.title}
                            </a>
                          </h4>

                          <p className="text-xs text-gray-600 leading-relaxed">
                            {item.relationship}
                          </p>

                          <div className="pt-2 border-t border-gray-200/60 text-[11px] text-gray-500 font-medium truncate">
                            Materials: {srv.materials.slice(0, 2).join(' • ')}
                          </div>
                        </div>

                        <div className="pt-3 mt-2">
                          <a
                            href={`/services/${srv.slug}/`}
                            className="inline-flex items-center text-xs font-bold text-[#8E5B1C] group-hover:text-[#B77C26] transition-colors"
                          >
                            <span>Explore {srv.title} Specifications</span>
                            <ArrowRight className="w-3 h-3 ml-1 transition-transform group-hover:translate-x-1" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bangalore Service Clusters Cross-Navigator */}
                <div className="p-4 sm:p-5 rounded-xl bg-[#FAF3E0]/50 border border-[#D49B37]/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-950 uppercase tracking-wider block text-[#8E5B1C]">
                      Bangalore Metalwork Project Clusters
                    </span>
                    <a href="/fabrication-rates-bangalore/" className="text-[11px] font-bold text-[#8E5B1C] hover:underline">
                      View 2026 Price List →
                    </a>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                    <div className="bg-white p-2.5 rounded-lg border border-gray-200 space-y-1">
                      <strong className="text-gray-900 block font-semibold">1. Gates &amp; Security:</strong>
                      <div className="flex flex-col space-y-0.5 text-gray-600">
                        <a href="/services/gate-fabrication/" className="hover:text-[#B77C26]">• Main Gates</a>
                        <a href="/services/window-grills/" className="hover:text-[#B77C26]">• Safety Grills</a>
                        <a href="/services/safety-doors/" className="hover:text-[#B77C26]">• Safety Doors</a>
                        <a href="/services/rolling-shutters/" className="hover:text-[#B77C26]">• Rolling Shutters</a>
                        <a href="/services/ms-gates/" className="hover:text-[#B77C26]">• MS Gates</a>
                      </div>
                    </div>
                    <div className="bg-white p-2.5 rounded-lg border border-gray-200 space-y-1">
                      <strong className="text-gray-900 block font-semibold">2. Railings &amp; Stairs:</strong>
                      <div className="flex flex-col space-y-0.5 text-gray-600">
                        <a href="/services/ss-railings/" className="hover:text-[#B77C26]">• SS 304 Railings</a>
                        <a href="/services/ms-railings/" className="hover:text-[#B77C26]">• MS Railings</a>
                        <a href="/services/staircase-fabrication/" className="hover:text-[#B77C26]">• Metal Stairs</a>
                      </div>
                    </div>
                    <div className="bg-white p-2.5 rounded-lg border border-gray-200 space-y-1">
                      <strong className="text-gray-900 block font-semibold">3. Sheds &amp; Canopies:</strong>
                      <div className="flex flex-col space-y-0.5 text-gray-600">
                        <a href="/services/car-parking-sheds/" className="hover:text-[#B77C26]">• Car Sheds</a>
                        <a href="/services/metal-sheds/" className="hover:text-[#B77C26]">• Metal Sheds</a>
                        <a href="/services/canopy-fabrication/" className="hover:text-[#B77C26]">• Canopies</a>
                      </div>
                    </div>
                    <div className="bg-white p-2.5 rounded-lg border border-gray-200 space-y-1">
                      <strong className="text-gray-900 block font-semibold">4. Structural &amp; Welding:</strong>
                      <div className="flex flex-col space-y-0.5 text-gray-600">
                        <a href="/services/structural-steel-fabrication/" className="hover:text-[#B77C26]">• Heavy Steel</a>
                        <a href="/services/custom-welding-fabrication/" className="hover:text-[#B77C26]">• Doorstep Welding</a>
                        <a href="/services/event-fabrication/" className="hover:text-[#B77C26]">• Event Trusses</a>
                        <a href="/services/sheet-metal-fabrication/" className="hover:text-[#B77C26]">• Sheet Metal</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service FAQs */}
              <div className="space-y-4 pt-4 border-t border-gray-200">
                <h3 className="text-base font-bold font-serif-heading text-gray-950">
                  Frequently Asked Questions About {service.title}
                </h3>
                <div className="space-y-2">
                  {service.faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={idx} className="border border-gray-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          className="w-full px-4 py-3 text-left flex items-center justify-between text-xs sm:text-sm font-semibold text-gray-900 hover:text-[#B77C26] transition-colors"
                        >
                          <span>{faq.question}</span>
                          <span className="text-[#D49B37] ml-2 shrink-0">
                            {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                          </span>
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-3 pt-1 text-xs text-gray-600 leading-relaxed border-t border-gray-100">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Right Sidebar Quick Inquiry Card (4 Cols) */}
            <div className="lg:col-span-4 sticky top-28 space-y-6">
              
              <div className="bg-[#121820] text-white rounded-xl p-6 border border-[#222E3E] shadow-xl space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D49B37]">
                  Instant Bangalore Quotation
                </span>
                <h3 className="text-lg font-bold font-serif-heading leading-snug">
                  Get a Free Estimate for Your {service.title}
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Book a free site measurement anywhere in Bangalore. Our engineers will visit your site with design catalogs and material samples.
                </p>

                <div className="space-y-2.5 pt-2">
                  <button
                    onClick={onOpenQuote}
                    className="w-full gold-shimmer-btn py-3 rounded-md text-xs font-bold text-gray-950 uppercase tracking-wider shadow-md flex items-center justify-center cursor-pointer"
                  >
                    <span>Request Free Site Visit</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </button>

                  <a
                    href={`tel:${siteConfig.phoneClean}`}
                    className="w-full py-2.5 rounded-md border border-gray-700 hover:border-gray-400 text-xs font-semibold text-white uppercase tracking-wider flex items-center justify-center transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 mr-2 text-[#D49B37]" />
                    <span>Call {siteConfig.phone}</span>
                  </a>
                </div>

                <div className="pt-3 border-t border-gray-800 text-[11px] text-gray-400 space-y-1.5">
                  <div className="flex items-center text-gray-300">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D49B37] mr-1.5 shrink-0" />
                    <span>100% Guaranteed Genuine Materials</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Clock className="w-3.5 h-3.5 text-[#D49B37] mr-1.5 shrink-0" />
                    <span>7 - 12 Days Delivery Guarantee</span>
                  </div>
                </div>
              </div>

              {/* Dynamic Related Services Cluster Navigation Box */}
              <div className="bg-[#F8FAFC] border border-gray-200 rounded-xl p-5 space-y-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B77C26] block">
                    PROJECT CLUSTER
                  </span>
                  <h4 className="text-xs font-bold text-gray-950 font-serif-heading uppercase tracking-wider mt-0.5">
                    Related to {service.title}
                  </h4>
                </div>
                
                <ul className="space-y-2 text-xs">
                  {relatedClusterServices.map((item) => {
                    const srv = item.service!;
                    return (
                      <li key={srv.slug} className="border-b border-gray-100 pb-1.5 last:border-0 last:pb-0">
                        <a
                          href={`/services/${srv.slug}/`}
                          className="font-semibold text-gray-900 hover:text-[#B77C26] transition-colors flex items-center justify-between group"
                        >
                          <span className="truncate">{srv.title}</span>
                          <ArrowRight className="w-3 h-3 text-[#B77C26] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-1" />
                        </a>
                        <span className="text-[10px] text-gray-500 block truncate">{item.tag}</span>
                      </li>
                    );
                  })}
                </ul>

                <div className="pt-3 border-t border-gray-200 space-y-1.5 text-xs">
                  <a
                    href="/services/"
                    className="text-[#8E5B1C] font-semibold hover:text-[#B77C26] transition-colors block py-0.5"
                  >
                    • Full 12-Service Capabilities Hub →
                  </a>
                  <a
                    href="/fabrication-rates-bangalore/"
                    className="text-[#8E5B1C] font-semibold hover:text-[#B77C26] transition-colors block py-0.5"
                  >
                    • Bangalore Fabrication Rate Card →
                  </a>
                  <a
                    href="/areas-we-serve/"
                    className="text-[#8E5B1C] font-semibold hover:text-[#B77C26] transition-colors block py-0.5"
                  >
                    • Service Coverage Across Bangalore →
                  </a>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 3. BOTTOM CTA BANNER */}
      <CtaBanner onOpenQuote={onOpenQuote} />
    </>
  );
};

