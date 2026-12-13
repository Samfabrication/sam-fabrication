import React, { useState } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  ShieldCheck, 
  Wrench, 
  Clock, 
  Cog 
} from 'lucide-react';
import { servicesData, siteConfig } from '../data/siteData';
import { CtaBanner } from '../components/CtaBanner';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

interface ServicesIndexPageProps {
  onOpenQuote: () => void;
}

export const ServicesIndexPage: React.FC<ServicesIndexPageProps> = ({ onOpenQuote }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'gates', label: 'Gates' },
    { id: 'grills', label: 'Window Grills' },
    { id: 'railings', label: 'Railings' },
    { id: 'sheds', label: 'Sheds & Canopies' },
    { id: 'structural', label: 'Structural Steel' },
    { id: 'custom', label: 'Custom Welding' },
  ];

  const filteredServices = activeCategory === 'all'
    ? servicesData
    : servicesData.filter((s) => s.category === activeCategory);

  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Metal Fabricator in Bangalore: Fabrication Services & Capabilities | SAM Fabrication Engineering Work',
    url: 'https://samfabrication.in/services/',
    description: 'Metal fabricator in Bangalore, workshop on Dasarahalli Main Road. MS & SS gates, grills, railings, staircases, sheds & structural steel fabrication.',
    publisher: {
      '@id': 'https://samfabrication.in/#entity'
    }
  };

  return (
    <>
      <SeoHead
        title="Metal Fabricator in Bangalore | Fabrication Services | SAM Fabrication"
        description="Metal fabricator in Bangalore, workshop on Dasarahalli Main Road. MS & SS gates, grills, railings, staircases, sheds & structural steel fabrication."
        canonical="https://samfabrication.in/services/"
        schema={servicesSchema}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services/' }
        ]}
      />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[420px] lg:min-h-[460px] flex items-center bg-[#0B0F15] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <picture>
            <source srcSet="/images/hero-home.webp" type="image/webp" />
            <img
              src="/images/hero-home.jpg"
              alt="Complete architectural metal and steel fabrication services in Bangalore"
              className="w-full h-full object-cover object-center brightness-[0.7]"
              fetchPriority="high"
              width="682"
              height="360"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F15]/95 via-[#0B0F15]/85 to-transparent lg:w-3/5" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F15] via-transparent to-black/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 w-full">
          <div className="max-w-2xl space-y-4">
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#D49B37] uppercase">
              OUR SERVICES
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif-heading text-white tracking-tight leading-[1.15]">
              Metal Fabrication<br />
              <span className="gold-gradient-text">Services &amp; Capabilities</span>
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xl">
              SAM Fabrication is a metal fabricator in Bangalore working from our workshop on Dasarahalli Main Road. As MS and SS fabricators, we handle{' '}
              <a href="/" className="text-[#D49B37] hover:underline font-semibold">
                fabrication works in Bangalore
              </a>
              {' '}from gates and window grills to railings, staircases, sheds, and structural steel, plus{' '}
              <a href="/services/custom-welding-fabrication/" className="text-[#D49B37] hover:underline font-semibold">
                doorstep welding
              </a>
              {' '}for homes and businesses across the city.
            </p>
          </div>

          <div className="hidden lg:block absolute right-16 bottom-14 text-right pointer-events-none select-none">
            <span className="font-script-accent text-5xl xl:text-6xl text-[#E5A83B] opacity-90 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] block">
              Precision<br />Metalwork
            </span>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY FILTER TABS */}
      <section className="bg-white border-b border-gray-200 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#D49B37] text-gray-950 font-bold shadow-sm'
                      : 'bg-[#F1F5F9] text-gray-700 hover:bg-[#E2E8F0]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          <a
            href="/fabrication-rates-bangalore/"
            className="inline-flex items-center px-3.5 py-2 rounded-md bg-[#FAF3E0] border border-[#D49B37]/60 text-xs font-bold text-[#8E5B1C] hover:bg-[#D49B37] hover:text-gray-950 transition-colors whitespace-nowrap"
          >
            <span>View Bangalore Rate Card</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
          </a>
        </div>
      </section>

      {/* 3. ALL 11 SERVICES GRID */}
      <section className="bg-[#F8FAFC] py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  {/* Image */}
                  <a href={`/services/${service.slug}/`} className="h-52 w-full overflow-hidden bg-gray-100 block relative">
                    <picture>
                      <source srcSet={service.image} type="image/webp" />
                      <img
                        src={service.image.replace('.webp', '.jpg')}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        width="1200"
                        height="750"
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded bg-[#0B0F15]/80 backdrop-blur-md text-[#D49B37] text-[10px] font-bold tracking-wider uppercase">
                        {service.category.toUpperCase()}
                      </span>
                    </div>
                  </a>

                  {/* Body Content */}
                  <div className="p-6 space-y-3">
                    <h2 className="text-lg font-bold font-serif-heading text-gray-950 group-hover:text-[#B77C26] transition-colors">
                      <a href={`/services/${service.slug}/`}>
                        {service.title}
                      </a>
                    </h2>

                    <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                      {service.shortDescription}
                    </p>

                    {/* Features Snippet */}
                    <ul className="space-y-1.5 pt-2 border-t border-gray-100">
                      {service.features.slice(0, 2).map((feat, i) => (
                        <li key={i} className="flex items-start text-[11px] text-gray-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#B77C26] mr-1.5 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-6 pt-0">
                  <a
                    href={`/services/${service.slug}/`}
                    className="w-full py-2.5 rounded-lg border border-gray-300 hover:border-[#D49B37] hover:bg-[#FAF3E0] text-xs font-bold text-gray-900 hover:text-[#B77C26] flex items-center justify-center transition-colors"
                  >
                    <span>View Specifications &amp; Designs</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* 3b. Contextual Service Clusters Directory */}
          <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold tracking-[0.2em] text-[#B77C26] uppercase block">
                  PROJECT CLUSTER DIRECTORY
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-serif-heading text-gray-950 mt-1">
                  Bangalore Fabrication Service Clusters &amp; Project Workflows
                </h3>
              </div>
              <a
                href="/fabrication-rates-bangalore/"
                className="text-xs font-bold text-[#8E5B1C] hover:text-[#B77C26] inline-flex items-center shrink-0"
              >
                <span>View Complete Rate Card</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </a>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
              Metalwork projects in Bangalore are typically engineered in integrated clusters. Discover how our 12 specialized services interconnect across residential, commercial, and industrial scopes:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-gray-200 space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-gray-950 uppercase tracking-wide block text-[#B77C26] border-b border-gray-200 pb-1.5">
                    1. Gates &amp; Perimeter Security
                  </span>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Integrated residential entrance and perimeter solutions for villas, apartments, and layouts.
                  </p>
                </div>
                <ul className="space-y-1.5 text-xs pt-2 border-t border-gray-200/60">
                  <li>
                    <a href="/services/gate-fabrication/" className="font-semibold text-gray-900 hover:text-[#B77C26] flex items-center justify-between">
                      <span>• Custom Gate Fabrication</span>
                      <ArrowRight className="w-3 h-3 text-[#B77C26]" />
                    </a>
                  </li>
                  <li>
                    <a href="/services/window-grills/" className="font-semibold text-gray-900 hover:text-[#B77C26] flex items-center justify-between">
                      <span>• Window Safety Grills</span>
                      <ArrowRight className="w-3 h-3 text-[#B77C26]" />
                    </a>
                  </li>
                  <li>
                    <a href="/services/safety-doors/" className="font-semibold text-gray-900 hover:text-[#B77C26] flex items-center justify-between">
                      <span>• Safety Doors</span>
                      <ArrowRight className="w-3 h-3 text-[#B77C26]" />
                    </a>
                  </li>
                  <li>
                    <a href="/services/rolling-shutters/" className="font-semibold text-gray-900 hover:text-[#B77C26] flex items-center justify-between">
                      <span>• Rolling Shutters</span>
                      <ArrowRight className="w-3 h-3 text-[#B77C26]" />
                    </a>
                  </li>
                  <li>
                    <a href="/services/ms-gates/" className="font-semibold text-gray-900 hover:text-[#B77C26] flex items-center justify-between">
                      <span>• Mild Steel (MS) Gates</span>
                      <ArrowRight className="w-3 h-3 text-[#B77C26]" />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-gray-200 space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-gray-950 uppercase tracking-wide block text-[#B77C26] border-b border-gray-200 pb-1.5">
                    2. Railings &amp; Access Stairs
                  </span>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Architectural safety barriers and vertical access systems for duplexes, terraces, and buildings.
                  </p>
                </div>
                <ul className="space-y-1.5 text-xs pt-2 border-t border-gray-200/60">
                  <li>
                    <a href="/services/ss-railings/" className="font-semibold text-gray-900 hover:text-[#B77C26] flex items-center justify-between">
                      <span>• SS 304 Balcony Railings</span>
                      <ArrowRight className="w-3 h-3 text-[#B77C26]" />
                    </a>
                  </li>
                  <li>
                    <a href="/services/ms-railings/" className="font-semibold text-gray-900 hover:text-[#B77C26] flex items-center justify-between">
                      <span>• Modern MS Safety Railings</span>
                      <ArrowRight className="w-3 h-3 text-[#B77C26]" />
                    </a>
                  </li>
                  <li>
                    <a href="/services/staircase-fabrication/" className="font-semibold text-gray-900 hover:text-[#B77C26] flex items-center justify-between">
                      <span>• Metal Staircase Fabrication</span>
                      <ArrowRight className="w-3 h-3 text-[#B77C26]" />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-gray-200 space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-gray-950 uppercase tracking-wide block text-[#B77C26] border-b border-gray-200 pb-1.5">
                    3. Outdoor Sheds &amp; Shelters
                  </span>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    All-weather sun and monsoon protection for parking spaces, rooftops, and entryways.
                  </p>
                </div>
                <ul className="space-y-1.5 text-xs pt-2 border-t border-gray-200/60">
                  <li>
                    <a href="/services/car-parking-sheds/" className="font-semibold text-gray-900 hover:text-[#B77C26] flex items-center justify-between">
                      <span>• Car Parking Sheds</span>
                      <ArrowRight className="w-3 h-3 text-[#B77C26]" />
                    </a>
                  </li>
                  <li>
                    <a href="/services/metal-sheds/" className="font-semibold text-gray-900 hover:text-[#B77C26] flex items-center justify-between">
                      <span>• Rooftop Metal Sheds</span>
                      <ArrowRight className="w-3 h-3 text-[#B77C26]" />
                    </a>
                  </li>
                  <li>
                    <a href="/services/canopy-fabrication/" className="font-semibold text-gray-900 hover:text-[#B77C26] flex items-center justify-between">
                      <span>• Architectural Canopies</span>
                      <ArrowRight className="w-3 h-3 text-[#B77C26]" />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-gray-200 space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-gray-950 uppercase tracking-wide block text-[#B77C26] border-b border-gray-200 pb-1.5">
                    4. Structural &amp; Mobile Welding
                  </span>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Heavy industrial engineering, rapid on-site mobile van repairs, and commercial event framing.
                  </p>
                </div>
                <ul className="space-y-1.5 text-xs pt-2 border-t border-gray-200/60">
                  <li>
                    <a href="/services/structural-steel-fabrication/" className="font-semibold text-gray-900 hover:text-[#B77C26] flex items-center justify-between">
                      <span>• Heavy Structural Steel</span>
                      <ArrowRight className="w-3 h-3 text-[#B77C26]" />
                    </a>
                  </li>
                  <li>
                    <a href="/services/custom-welding-fabrication/" className="font-semibold text-gray-900 hover:text-[#B77C26] flex items-center justify-between">
                      <span>• Doorstep Mobile Welding</span>
                      <ArrowRight className="w-3 h-3 text-[#B77C26]" />
                    </a>
                  </li>
                  <li>
                    <a href="/services/event-fabrication/" className="font-semibold text-gray-900 hover:text-[#B77C26] flex items-center justify-between">
                      <span>• Event Fabrication &amp; Trusses</span>
                      <ArrowRight className="w-3 h-3 text-[#B77C26]" />
                    </a>
                  </li>
                  <li>
                    <a href="/services/sheet-metal-fabrication/" className="font-semibold text-gray-900 hover:text-[#B77C26] flex items-center justify-between">
                      <span>• Sheet Metal Fabrication</span>
                      <ArrowRight className="w-3 h-3 text-[#B77C26]" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3c. CHOOSING A METAL FABRICATOR */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-4xl mx-auto space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold font-serif-heading text-gray-950">
            Choosing a Metal Fabricator in Bangalore
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Most metalwork jobs come down to three things: the right material, accurate site measurements, and clean welding and finishing. As steel fabricators for homes, shops, and commercial buildings, we work in mild steel (MS) and stainless steel (SS).
          </p>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Before you contact any fabricator, it helps to have a few photos of the area, rough dimensions, and an idea of the finish you want. You can compare typical costs on our{' '}
            <a href="/fabrication-rates-bangalore/" className="text-[#8E5B1C] hover:underline font-semibold">Bangalore fabrication rate card</a>
            , see the{' '}
            <a href="/areas-we-serve/" className="text-[#8E5B1C] hover:underline font-semibold">areas we serve</a>
            , or call {siteConfig.phone} to talk through your requirement.
          </p>
        </div>
      </section>

      {/* 4. TURNKEY FABRICATION STANDARDS */}
      <section className="bg-[#0B0F15] text-white py-14 px-4 sm:px-6 lg:px-8 border-t border-[#1C2533]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#D49B37] uppercase">
              QUALITY ASSURANCE
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-serif-heading text-white mt-1">
              What You Receive with Every SAM Fabrication Service
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-[#121820] border border-[#222E3E]">
              <ShieldCheck className="w-6 h-6 text-[#D49B37] mb-2" />
              <h3 className="text-xs font-bold text-white font-serif-heading">Free On-Site Measurement</h3>
              <p className="text-[11px] text-gray-400 mt-1">Our engineers inspect site clearances and take laser measurements anywhere in Bangalore.</p>
            </div>
            <div className="p-4 rounded-lg bg-[#121820] border border-[#222E3E]">
              <Cog className="w-6 h-6 text-[#D49B37] mb-2" />
              <h3 className="text-xs font-bold text-white font-serif-heading">Custom CAD Design</h3>
              <p className="text-[11px] text-gray-400 mt-1">We prepare 2D/3D fabrication drawings for approval before cutting metal.</p>
            </div>
            <div className="p-4 rounded-lg bg-[#121820] border border-[#222E3E]">
              <Wrench className="w-6 h-6 text-[#D49B37] mb-2" />
              <h3 className="text-xs font-bold text-white font-serif-heading">Certified Welders</h3>
              <p className="text-[11px] text-gray-400 mt-1">Precision TIG and MIG welding ensures full penetration and seamless grinding.</p>
            </div>
            <div className="p-4 rounded-lg bg-[#121820] border border-[#222E3E]">
              <Clock className="w-6 h-6 text-[#D49B37] mb-2" />
              <h3 className="text-xs font-bold text-white font-serif-heading">Milestone Tracking</h3>
              <p className="text-[11px] text-gray-400 mt-1">Progress updates with photos during workshop fabrication and prompt site installation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA BANNER */}
      <CtaBanner onOpenQuote={onOpenQuote} />
    </>
  );
};

