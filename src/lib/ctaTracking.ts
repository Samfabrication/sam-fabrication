/**
 * Call & WhatsApp click tracking (GA4).
 *
 * Sends two GA4 events:
 *   - click_to_call      (any tel: link)
 *   - click_to_whatsapp  (any wa.me / api.whatsapp.com link, plus form submits that open WhatsApp)
 *
 * Each event includes `cta_location` (header, footer, mobile_action_bar, quote_form, contact_form, page)
 * and `page_path`.
 *
 * Activation: set the Cloudflare build variable VITE_GA_MEASUREMENT_ID (e.g. G-XXXXXXXXXX)
 * and redeploy. Without it, events are still pushed to window.dataLayer but nothing is sent to Google.
 */

type CtaType = 'call' | 'whatsapp';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim();
let initialised = false;

const EVENT_NAMES: Record<CtaType, string> = {
  call: 'click_to_call',
  whatsapp: 'click_to_whatsapp',
};

function ensureGtag() {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params -- gtag.js needs the Arguments object
      window.dataLayer.push(arguments);
    };
  }
}

export function trackCtaClick(type: CtaType, location: string) {
  if (typeof window === 'undefined') return;
  ensureGtag();
  window.gtag!('event', EVENT_NAMES[type], {
    cta_type: type,
    cta_location: location,
    page_path: window.location.pathname,
    transport_type: 'beacon',
  });
}

function detectLocation(el: Element): string {
  const tagged = el.closest('[data-cta-location]') as HTMLElement | null;
  if (tagged?.dataset.ctaLocation) return tagged.dataset.ctaLocation;
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  return 'page';
}

function ctaTypeFromHref(href: string): CtaType | null {
  const h = href.toLowerCase();
  if (h.startsWith('tel:')) return 'call';
  if (h.includes('wa.me/') || h.includes('api.whatsapp.com') || h.startsWith('whatsapp:')) return 'whatsapp';
  return null;
}

export function initCtaTracking() {
  if (initialised || typeof window === 'undefined') return;
  initialised = true;
  ensureGtag();

  if (MEASUREMENT_ID && /^G-[A-Z0-9]+$/i.test(MEASUREMENT_ID)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
    document.head.appendChild(script);
    window.gtag!('js', new Date());
    window.gtag!('config', MEASUREMENT_ID);
  }

  document.addEventListener(
    'click',
    (event) => {
      const target = event.target as Element | null;
      const link = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      const type = ctaTypeFromHref(link.getAttribute('href') || '');
      if (type) trackCtaClick(type, detectLocation(link));
    },
    { capture: true }
  );
}
