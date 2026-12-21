import React from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowLeft, 
  ArrowRight, 
  Share2, 
  CheckCircle2, 
  Phone,
  MessageSquare,
  Bookmark
} from 'lucide-react';
import { BlogPostItem } from '../types';
import { blogPostsData, siteConfig } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

interface BlogPostPageProps {
  post: BlogPostItem;
  onOpenQuote: () => void;
}

/** Related-article cards shown at the end of each post (slugs of other posts, in order). */
const RELATED_POST_SLUGS: Record<string, string[]> = {
  'how-to-choose-the-right-gate-for-your-home': [
    'latest-main-gate-designs-for-modern-homes',
    'how-to-maintain-gates-and-railings',
    'car-parking-shed-design-ideas'
  ],
  'top-10-modern-grill-designs-for-windows': [
    'stainless-steel-vs-ms-railings',
    'latest-main-gate-designs-for-modern-homes',
    'how-to-maintain-gates-and-railings'
  ],
  'stainless-steel-vs-ms-railings': [
    'space-saving-staircase-design-ideas',
    'how-to-maintain-gates-and-railings',
    'top-10-modern-grill-designs-for-windows'
  ],
  'car-parking-shed-design-ideas': [
    'how-to-choose-the-right-gate-for-your-home',
    'latest-main-gate-designs-for-modern-homes',
    'ms-structural-fabrication-commercial-projects'
  ],
  'latest-main-gate-designs-for-modern-homes': [
    'how-to-choose-the-right-gate-for-your-home',
    'top-10-modern-grill-designs-for-windows',
    'how-to-maintain-gates-and-railings'
  ],
  'space-saving-staircase-design-ideas': [
    'stainless-steel-vs-ms-railings',
    'ms-structural-fabrication-commercial-projects',
    'how-to-maintain-gates-and-railings'
  ],
  'ms-structural-fabrication-commercial-projects': [
    'car-parking-shed-design-ideas',
    'space-saving-staircase-design-ideas',
    'stainless-steel-vs-ms-railings'
  ],
  'how-to-maintain-gates-and-railings': [
    'stainless-steel-vs-ms-railings',
    'how-to-choose-the-right-gate-for-your-home',
    'latest-main-gate-designs-for-modern-homes'
  ]
};

/** One in-article "related reading" sentence per post, linking to the most relevant other posts. */
const RELATED_READING: Record<string, { lead: string; links: { slug: string; label: string }[] }> = {
  'how-to-choose-the-right-gate-for-your-home': {
    lead: 'Decided between sliding and swing? Browse',
    links: [
      { slug: 'latest-main-gate-designs-for-modern-homes', label: 'latest main gate designs for modern homes' },
      { slug: 'how-to-maintain-gates-and-railings', label: 'how to maintain your gates and railings' }
    ]
  },
  'top-10-modern-grill-designs-for-windows': {
    lead: 'Matching your grills to the rest of your metalwork? Read',
    links: [
      { slug: 'stainless-steel-vs-ms-railings', label: 'stainless steel vs MS railings' },
      { slug: 'latest-main-gate-designs-for-modern-homes', label: 'latest main gate designs' }
    ]
  },
  'stainless-steel-vs-ms-railings': {
    lead: 'Planning railings for a staircase or keeping them in shape? Read',
    links: [
      { slug: 'space-saving-staircase-design-ideas', label: 'space-saving staircase design ideas' },
      { slug: 'how-to-maintain-gates-and-railings', label: 'how to maintain your gates and railings' }
    ]
  },
  'car-parking-shed-design-ideas': {
    lead: 'Making sure the shed and gate work together? Read',
    links: [
      { slug: 'how-to-choose-the-right-gate-for-your-home', label: 'how to choose the right gate for your home' },
      { slug: 'latest-main-gate-designs-for-modern-homes', label: 'latest main gate designs' }
    ]
  },
  'latest-main-gate-designs-for-modern-homes': {
    lead: 'Still choosing how the gate should open? Read',
    links: [
      { slug: 'how-to-choose-the-right-gate-for-your-home', label: 'how to choose the right gate for your home' },
      { slug: 'top-10-modern-grill-designs-for-windows', label: 'modern window grill designs' }
    ]
  },
  'space-saving-staircase-design-ideas': {
    lead: 'Choosing the railing for your staircase? Read',
    links: [
      { slug: 'stainless-steel-vs-ms-railings', label: 'stainless steel vs MS railings' },
      { slug: 'how-to-maintain-gates-and-railings', label: 'how to maintain your gates and railings' }
    ]
  },
  'ms-structural-fabrication-commercial-projects': {
    lead: 'Looking at smaller steel structures? Read',
    links: [
      { slug: 'car-parking-shed-design-ideas', label: 'car parking shed design ideas' },
      { slug: 'space-saving-staircase-design-ideas', label: 'space-saving staircase design ideas' }
    ]
  },
  'how-to-maintain-gates-and-railings': {
    lead: 'Replacing an old gate or railing instead? Read',
    links: [
      { slug: 'how-to-choose-the-right-gate-for-your-home', label: 'how to choose the right gate for your home' },
      { slug: 'stainless-steel-vs-ms-railings', label: 'stainless steel vs MS railings' }
    ]
  }
};

export const BlogPostPage: React.FC<BlogPostPageProps> = ({ post, onOpenQuote }) => {
  // Hand-picked related articles per post, so readers move between genuinely related topics.
  const curatedRelated = (RELATED_POST_SLUGS[post.slug] ?? [])
    .map((slug) => blogPostsData.find((p) => p.slug === slug))
    .filter((p): p is BlogPostItem => Boolean(p));
  const relatedPosts = [
    ...curatedRelated,
    ...blogPostsData.filter((p) => p.id !== post.id && !curatedRelated.includes(p))
  ].slice(0, 3);
  const relatedReading = RELATED_READING[post.slug];

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: `https://samfabrication.in${post.image}`,
    datePublished: '2024-05-10T08:00:00+05:30',
    dateModified: '2026-10-30T12:00:00+05:30',
    author: {
      '@type': 'Organization',
      name: post.author.name,
      url: 'https://samfabrication.in/about-us/'
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      logo: {
        '@type': 'ImageObject',
        url: 'https://samfabrication.in/images/sam-logo.png'
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://samfabrication.in/blog/${post.slug}/`
    }
  };

  return (
    <>
      <SeoHead
        title={post.seoTitle ?? `${post.title} | SAM Fabrication Guide`}
        description={post.seoDescription ?? post.excerpt}
        canonical={`https://samfabrication.in/blog/${post.slug}/`}
        ogType="article"
        ogImage={`https://samfabrication.in${post.image}`}
        schema={articleSchema}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog/' },
          { label: post.title, href: `/blog/${post.slug}/` }
        ]}
      />

      {/* ARTICLE WRAPPER */}
      <article className="bg-[#F8FAFC] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Article Header Card */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-10 shadow-sm space-y-4">
            
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 rounded bg-[#FAF0D7] text-[#B77C26] font-bold text-xs tracking-wider uppercase">
                {post.category}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-serif-heading text-gray-950 leading-tight">
              {post.title}
            </h1>

            {/* Meta Row */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 pt-1 pb-4 border-b border-gray-100">
              <div className="flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#D49B37]" />
                <span>{post.date}</span>
              </div>
              <span>•</span>
              <div className="flex items-center space-x-1.5">
                <User className="w-3.5 h-3.5 text-[#D49B37]" />
                <span>{post.author.name}</span>
              </div>
              <span>•</span>
              <div className="flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-[#D49B37]" />
                <span>{post.readTime}</span>
              </div>
            </div>

            {/* Featured Image */}
            <div className="rounded-xl overflow-hidden bg-gray-100 shadow-md">
              <picture>
                <source srcSet={post.image} type="image/webp" />
                <img
                  src={post.image.replace('.webp', '.jpg')}
                  alt={post.imageAlt}
                  className="w-full h-auto max-h-[480px] object-cover"
                  width="1200"
                  height="800"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                />
              </picture>
            </div>

            {/* Main Content Body */}
            <div className="pt-6 prose prose-slate max-w-none text-xs sm:text-sm text-gray-700 leading-relaxed space-y-5">
              {post.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('### ')) {
                  return (
                    <h2 key={index} className="text-lg sm:text-xl font-bold font-serif-heading text-gray-950 mt-6 mb-2 border-l-3 border-[#D49B37] pl-3">
                      {paragraph.replace('### ', '')}
                    </h2>
                  );
                }

                if (paragraph.startsWith('| ')) {
                  // Render markdown table
                  const rows = paragraph.trim().split('\n');
                  const headers = rows[0].split('|').map(s => s.trim()).filter(Boolean);
                  const dataRows = rows.slice(2).map(r => r.split('|').map(s => s.trim()).filter(Boolean));

                  return (
                    <div key={index} className="border border-gray-200 rounded-lg overflow-x-auto my-4">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-[#F1F5F9] font-bold text-gray-900 border-b border-gray-200">
                          <tr>
                            {headers.map((h, i) => (
                              <th key={i} className="py-2.5 px-3">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {dataRows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-gray-50">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="py-2.5 px-3">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }

                return (
                  <p key={index} className="leading-relaxed">
                    {paragraph}
                  </p>
                );
              })}
            </div>

            {post.slug === 'top-10-modern-grill-designs-for-windows' && (
              <p className="mt-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Found a design you like? See our{' '}
                <a href="/services/window-grills/" className="text-[#B77C26] hover:underline font-semibold">
                  window grill work in Bangalore
                </a>
                , including balcony and safety door grills, made to measure.
              </p>
            )}
            {post.slug === 'stainless-steel-vs-ms-railings' && (
              <p className="mt-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Ready to choose? See our{' '}
                <a href="/services/ms-railings/" className="text-[#B77C26] hover:underline font-semibold">
                  MS railings
                </a>
                {' '}and{' '}
                <a href="/services/ss-railings/" className="text-[#B77C26] hover:underline font-semibold">
                  SS railings
                </a>
                {' '}for balconies, staircases and terraces in Bangalore.
              </p>
            )}

            {post.slug === 'car-parking-shed-design-ideas' && (
              <p className="mt-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Planning a shed for your home or office? See our{' '}
                <a href="/services/car-parking-sheds/" className="text-[#B77C26] hover:underline font-semibold">
                  car parking shed fabrication in Bangalore
                </a>
                , or our{' '}
                <a href="/services/metal-sheds/" className="text-[#B77C26] hover:underline font-semibold">
                  metal sheds and roofing
                </a>
                {' '}for terraces and larger spaces.
              </p>
            )}
            {(post.slug === 'latest-main-gate-designs-for-modern-homes' || post.slug === 'how-to-choose-the-right-gate-for-your-home') && (
              <p className="mt-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Ready to build your gate? See our{' '}
                <a href="/services/gate-fabrication/" className="text-[#B77C26] hover:underline font-semibold">
                  gate fabrication in Bangalore
                </a>
                {' '}for sliding, swing, compound and wicket gates, or our{' '}
                <a href="/services/ms-gates/" className="text-[#B77C26] hover:underline font-semibold">
                  MS gates
                </a>
                .
              </p>
            )}
            {post.slug === 'space-saving-staircase-design-ideas' && (
              <p className="mt-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Need a staircase made to fit your space? See our{' '}
                <a href="/services/staircase-fabrication/" className="text-[#B77C26] hover:underline font-semibold">
                  staircase fabrication in Bangalore
                </a>
                , and matching{' '}
                <a href="/services/ms-railings/" className="text-[#B77C26] hover:underline font-semibold">
                  MS staircase railings
                </a>
                .
              </p>
            )}
            {post.slug === 'how-to-maintain-gates-and-railings' && (
              <p className="mt-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Gate sagging or a weld cracked? See our{' '}
                <a href="/services/gate-fabrication/" className="text-[#B77C26] hover:underline font-semibold">
                  gate repair and welding
                </a>
                {' '}and{' '}
                <a href="/services/custom-welding-fabrication/" className="text-[#B77C26] hover:underline font-semibold">
                  welding services in Bangalore
                </a>
                .
              </p>
            )}
            {post.slug === 'ms-structural-fabrication-commercial-projects' && (
              <p className="mt-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
                See our{' '}
                <a href="/services/structural-steel-fabrication/" className="text-[#B77C26] hover:underline font-semibold">
                  structural steel fabrication in Bangalore
                </a>
                .
              </p>
            )}

            {relatedReading && (
              <p className="mt-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
                {relatedReading.lead}{' '}
                {relatedReading.links.map((l, i) => (
                  <React.Fragment key={l.slug}>
                    {i > 0 && (i === relatedReading.links.length - 1 ? ' and ' : ', ')}
                    <a href={`/blog/${l.slug}/`} className="text-[#B77C26] hover:underline font-semibold">
                      {l.label}
                    </a>
                  </React.Fragment>
                ))}
                .
              </p>
            )}

            {/* IN-ARTICLE CTA BOX */}
            <div className="mt-8 p-6 rounded-xl bg-[#0B0F15] text-white border border-[#222E3E] space-y-3">
              <span className="text-[10px] font-bold tracking-wider text-[#D49B37] uppercase">
                Expert Fabrication Consultation
              </span>
              <h3 className="text-base sm:text-lg font-bold font-serif-heading">
                Planning a Fabrication Project for Your Bangalore Property?
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Get advice from SAM Fabrication’s experienced engineers. We provide free site visits, 3D CAD design options, and transparent quotations anywhere in Bangalore.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={onOpenQuote}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-md gold-shimmer-btn text-xs font-bold text-gray-950 uppercase tracking-wider flex items-center justify-center cursor-pointer shadow-md"
                >
                  Request a Free Quote
                </button>
                <a
                  href={`tel:${siteConfig.phoneClean}`}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-md border border-gray-700 text-xs font-semibold text-white uppercase tracking-wider flex items-center justify-center hover:border-gray-400 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 mr-2 text-[#D49B37]" />
                  Call {siteConfig.phone}
                </a>
              </div>
            </div>

            {/* Author Biography Card */}
            <div className="mt-8 pt-6 border-t border-gray-200 flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-[#FAF0D7] border border-[#D49B37] flex items-center justify-center text-[#B77C26] shrink-0 font-bold font-serif-heading text-base">
                SF
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-950 font-serif-heading">{post.author.name}</h4>
                <p className="text-[11px] text-gray-500">{post.author.role} • SAM Fabrication Engineering Work, Bangalore</p>
              </div>
            </div>

          </div>

          {/* Related Articles Carousel / Grid */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold font-serif-heading text-gray-950">
              Related Articles &amp; Design Ideas
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedPosts.map((r) => (
                <a
                  key={r.id}
                  href={`/blog/${r.slug}/`}
                  className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all group block hover:-translate-y-1"
                >
                  <div className="h-32 w-full overflow-hidden bg-gray-100">
                    <picture>
                      <source srcSet={r.image} type="image/webp" />
                      <img
                        src={r.image.replace('.webp', '.jpg')}
                        alt={r.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        width="600"
                        height="400"
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </div>
                  <div className="p-3">
                    <span className="text-[10px] text-[#B77C26] font-bold uppercase tracking-wide block mb-1">
                      {r.category}
                    </span>
                    <h4 className="text-xs font-bold font-serif-heading text-gray-900 group-hover:text-[#B77C26] transition-colors line-clamp-2">
                      {r.title}
                    </h4>
                    <span className="text-[10px] text-gray-400 mt-2 block">{r.date}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>
      </article>
    </>
  );
};

