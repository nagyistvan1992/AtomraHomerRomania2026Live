import React, { useEffect } from 'react';
import { getAbsoluteAssetUrl } from '../utils/assetPath';
import {
  BUSINESS_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SITE_LOGO_URL,
  SITE_NAME,
  SITE_OG_IMAGE_URL,
  SITE_URL,
  SOCIAL_LINKS,
} from '../utils/siteConfig';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  structuredData?: string;
  canonical?: string;
  noindex?: boolean;
  preloadImages?: string[];
  lang?: 'ro' | 'hu' | 'en';
}

const DEFAULT_TITLE = 'Ceară Perlată & Ceară de Nisip din Soia | Atomra Home';
const DEFAULT_DESCRIPTION =
  'Ceară perlată și granulată 100% din soia de la 39 Lei · fără fum și fără parfum. Fitile incluse, livrare 1–2 zile în România (gratuit peste 149 Lei).';
const DEFAULT_KEYWORDS =
  'ceara perlata, ceara de nisip, ceara granulata pentru lumanari, nisip pentru lumanari, candle sand Romania, lumanari perlate, ceara naturala din soia';
const PRELOAD_MARKER = 'data-atomra-seo-preload';

const buildDefaultStructuredData = (description: string, url: string, image: string) =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    description,
    url,
    logo: SITE_LOGO_URL,
    image,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    address: {
      '@type': 'PostalAddress',
      ...BUSINESS_ADDRESS,
    },
    sameAs: SOCIAL_LINKS,
  });

const upsertMeta = (attribute: 'name' | 'property', key: string, content: string) => {
  const selector = `meta[${attribute}="${key}"]`;
  const existing = Array.from(document.head.querySelectorAll<HTMLMetaElement>(selector));

  if (existing.length > 1) {
    existing.slice(1).forEach((node) => node.remove());
  }

  const meta = existing[0] ?? document.createElement('meta');
  meta.setAttribute(attribute, key);
  meta.content = content;

  if (!existing[0]) {
    document.head.appendChild(meta);
  }
};

const upsertLink = (selector: string, rel: string, href: string, extraAttributes?: Record<string, string>) => {
  if (!href || typeof href !== 'string' || href.trim().length === 0) {
    return;
  }

  const existing = Array.from(document.head.querySelectorAll<HTMLLinkElement>(selector));
  if (existing.length > 1) {
    existing.slice(1).forEach((node) => node.remove());
  }

  const link = existing[0] ?? document.createElement('link');
  link.rel = rel;
  link.href = href;

  if (extraAttributes) {
    Object.entries(extraAttributes).forEach(([attrKey, attrValue]) => {
      if (attrValue !== undefined && attrValue !== null) {
        link.setAttribute(attrKey, attrValue);
      }
    });
  }

  if (!existing[0]) {
    document.head.appendChild(link);
  }
};

const upsertStructuredData = (jsonLd: string) => {
  const existingScripts = Array.from(
    document.head.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]')
  );

  if (existingScripts.length > 1) {
    existingScripts.slice(1).forEach((node) => node.remove());
  }

  const script = existingScripts[0] ?? document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute('data-atomra-seo-ld', 'true');
  script.text = jsonLd;

  if (!existingScripts[0]) {
    document.head.appendChild(script);
  }
};

const SEOHead: React.FC<SEOHeadProps> = ({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  keywords = DEFAULT_KEYWORDS,
  image = SITE_OG_IMAGE_URL,
  url = `${SITE_URL}/`,
  type = 'website',
  structuredData,
  canonical,
  noindex = false,
  preloadImages = [],
  lang = 'ro',
}) => {
  const resolvedImage = getAbsoluteAssetUrl(image);
  const resolvedCanonical = canonical || url;
  const ogLocale = lang === 'hu' ? 'hu_RO' : lang === 'en' ? 'en_US' : 'ro_RO';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', keywords);
    upsertMeta('name', 'author', SITE_NAME);
    upsertMeta(
      'name',
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:image', resolvedImage);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:image:alt', title);
    upsertMeta('property', 'og:url', resolvedCanonical);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:locale', ogLocale);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedImage);
    upsertMeta('name', 'twitter:image:alt', title);

    upsertLink('link[rel="canonical"]', 'canonical', resolvedCanonical);

    if (lang === 'hu') {
      upsertLink('link[rel="alternate"][hreflang="hu"]', 'alternate', resolvedCanonical, { hreflang: 'hu' });
      upsertLink('link[rel="alternate"][hreflang="ro"]', 'alternate', `${SITE_URL}/`, { hreflang: 'ro' });
      upsertLink('link[rel="alternate"][hreflang="x-default"]', 'alternate', `${SITE_URL}/`, {
        hreflang: 'x-default',
      });
    } else if (resolvedCanonical === `${SITE_URL}/`) {
      upsertLink('link[rel="alternate"][hreflang="ro"]', 'alternate', `${SITE_URL}/`, { hreflang: 'ro' });
      upsertLink('link[rel="alternate"][hreflang="hu"]', 'alternate', `${SITE_URL}/homokgyertya-romania`, {
        hreflang: 'hu',
      });
      upsertLink('link[rel="alternate"][hreflang="x-default"]', 'alternate', `${SITE_URL}/`, {
        hreflang: 'x-default',
      });
    } else {
      upsertLink('link[rel="alternate"][hreflang="ro"]', 'alternate', resolvedCanonical, { hreflang: 'ro' });
      document.head
        .querySelectorAll('link[rel="alternate"][hreflang="hu"]')
        .forEach((node) => node.remove());
      upsertLink('link[rel="alternate"][hreflang="x-default"]', 'alternate', resolvedCanonical, {
        hreflang: 'x-default',
      });
    }

    upsertStructuredData(
      structuredData || buildDefaultStructuredData(description, resolvedCanonical, resolvedImage)
    );

    const createdPreloads: HTMLLinkElement[] = [];
    (preloadImages || [])
      .filter((imgSrc) => typeof imgSrc === 'string' && imgSrc.trim().length > 0)
      .forEach((imgSrc) => {
        const fullUrl = getAbsoluteAssetUrl(imgSrc.trim());
        if (!fullUrl) {
          return;
        }
        const alreadyPreloaded = document.head.querySelector(
          `link[rel="preload"][as="image"][href="${CSS.escape(fullUrl)}"]`
        );
        if (!alreadyPreloaded) {
          const link = document.createElement('link');
          link.rel = 'preload';
          link.as = 'image';
          link.href = fullUrl;
          link.setAttribute(PRELOAD_MARKER, 'true');
          document.head.appendChild(link);
          createdPreloads.push(link);
        }
      });

    return () => {
      createdPreloads.forEach((node) => node.remove());
    };
  }, [
    description,
    keywords,
    lang,
    noindex,
    ogLocale,
    preloadImages,
    resolvedCanonical,
    resolvedImage,
    structuredData,
    title,
    type,
  ]);

  return null;
};

export default SEOHead;
