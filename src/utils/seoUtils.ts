import { getAssetPath } from './assetPath';
import {
  BUSINESS_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SITE_LOGO_URL,
  SITE_NAME,
  SITE_OG_IMAGE_URL,
  SITE_URL,
  SOCIAL_LINKS,
} from './siteConfig';

interface StructuredData {
  [key: string]: unknown;
}

interface ProductSeoData {
  id?: string;
  slug?: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  in_stock: boolean;
  rating: number;
  reviews: number;
  url?: string;
  category?: string;
  currency?: string;
  tags?: string[];
}

const ABSOLUTE_URL_PATTERN = /^(?:[a-z][a-z\d+.-]*:|\/\/)/i;

const getPriceValidUntil = () => {
  const nextYear = new Date().getFullYear() + 1;
  return `${nextYear}-12-31`;
};

const toAbsoluteUrl = (path: string) => {
  if (!path) {
    return path;
  }

  const resolvedPath = getAssetPath(path);

  if (ABSOLUTE_URL_PATTERN.test(resolvedPath)) {
    return resolvedPath;
  }

  return new URL(resolvedPath.replace(/^\//, ''), `${SITE_URL}/`).href;
};

export const generateStructuredData = (type: string, data: StructuredData) => {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': type,
    ...data,
  });
};

export const generateProductStructuredData = (product: ProductSeoData) => {
  const productUrl = product.url || getAssetPath(`/product/${product.slug ?? product.id ?? ''}`);
  const absoluteProductUrl = ABSOLUTE_URL_PATTERN.test(productUrl)
    ? productUrl
    : new URL(productUrl.replace(/^\//, ''), `${SITE_URL}/`).href;
  const images = product.images.map(toAbsoluteUrl).filter(Boolean);

  const structuredProduct: StructuredData = {
    name: product.name,
    description: product.description,
    image: images,
    url: absoluteProductUrl,
    sku: product.id || product.slug || product.name,
    mpn: product.slug || product.id || product.name,
    category: product.category,
    brand: {
      '@type': 'Brand',
      name: SITE_NAME,
    },
    offers: {
      '@type': 'Offer',
      url: absoluteProductUrl,
      price: product.price,
      priceCurrency: product.currency || 'RON',
      priceValidUntil: getPriceValidUntil(),
      availability: product.in_stock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        name: SITE_NAME,
      },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: product.price > 149 ? 0 : 25,
          currency: product.currency || 'RON',
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'RO',
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: 0,
            maxValue: 1,
            unitCode: 'DAY',
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: 1,
            maxValue: 2,
            unitCode: 'DAY',
          },
        },
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'RO',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 14,
        returnMethod: 'https://schema.org/ReturnByMail',
        returnFees: 'https://schema.org/ReturnFeesCustomerPaying',
        merchantReturnLink: `${SITE_URL}/refund-policy`,
      },
    },
  };

  if (product.reviews > 0 && product.rating > 0) {
    structuredProduct.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviews,
      bestRating: 5,
      worstRating: 1,
    };
  }

  return generateStructuredData('Product', structuredProduct);
};

export const generateBreadcrumbStructuredData = (breadcrumbs: Array<{ name: string; url: string }>) => {
  return generateStructuredData('BreadcrumbList', {
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  });
};

export const generateFAQStructuredData = (items: Array<{ question: string; answer: string }>) => {
  return generateStructuredData('FAQPage', {
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  });
};

export const generateItemListStructuredData = (
  name: string,
  items: Array<{ name: string; url: string; image?: string }>
) => {
  return generateStructuredData('ItemList', {
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: item.url,
      ...(item.image ? { image: toAbsoluteUrl(item.image) } : {}),
    })),
  });
};

export const generateOrganizationStructuredData = () => {
  return generateStructuredData('Organization', {
    name: SITE_NAME,
    description: 'Ceară perlată 100% naturală din soia și lumânări perlate reîncărcabile pentru casă, cadouri și evenimente.',
    url: `${SITE_URL}/`,
    logo: SITE_LOGO_URL,
    image: SITE_OG_IMAGE_URL,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: CONTACT_PHONE,
      email: CONTACT_EMAIL,
      contactType: 'customer service',
      availableLanguage: ['Romanian', 'Hungarian', 'English'],
      areaServed: 'RO',
    },
    address: {
      '@type': 'PostalAddress',
      ...BUSINESS_ADDRESS,
    },
    sameAs: SOCIAL_LINKS,
  });
};

export const generateWebsiteStructuredData = () => {
  return generateStructuredData('WebSite', {
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    inLanguage: 'ro-RO',
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: SITE_LOGO_URL,
    },
  });
};

export const generateOnlineStoreStructuredData = () => {
  return generateStructuredData('OnlineStore', {
    name: SITE_NAME,
    description: 'Magazin online de ceară perlată naturală din soia și lumânări reîncărcabile fără parfum.',
    url: `${SITE_URL}/`,
    logo: SITE_LOGO_URL,
    image: SITE_OG_IMAGE_URL,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    currenciesAccepted: 'RON',
    paymentAccepted: 'Cash, Card',
    priceRange: '$$',
    areaServed: 'RO',
    address: {
      '@type': 'PostalAddress',
      ...BUSINESS_ADDRESS,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: CONTACT_PHONE,
      email: CONTACT_EMAIL,
      contactType: 'customer service',
      availableLanguage: ['Romanian', 'Hungarian', 'English'],
      areaServed: 'RO',
    },
    sameAs: SOCIAL_LINKS,
  });
};

export const generateContactPageStructuredData = (url: string) => {
  return generateStructuredData('ContactPage', {
    name: `Contact ${SITE_NAME}`,
    url,
    mainEntity: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      address: {
        '@type': 'PostalAddress',
        ...BUSINESS_ADDRESS,
      },
      sameAs: SOCIAL_LINKS,
    },
  });
};

export const generateArticleStructuredData = (article: {
  headline: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  keywords?: string[];
}) => {
  return generateStructuredData('Article', {
    headline: article.headline,
    description: article.description,
    image: [toAbsoluteUrl(article.image)],
    url: article.url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': article.url,
    },
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    inLanguage: 'ro-RO',
    ...(article.keywords?.length ? { keywords: article.keywords.join(', ') } : {}),
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: SITE_LOGO_URL,
      },
    },
  });
};
