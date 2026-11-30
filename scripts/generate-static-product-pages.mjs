import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const compactText = (value) =>
  String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim();

const toAbsoluteUrl = (siteUrl, resourcePath) => {
  if (!resourcePath) {
    return siteUrl;
  }

  if (/^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(resourcePath)) {
    return resourcePath;
  }

  return new URL(resourcePath.replace(/^\//, ''), `${siteUrl}/`).href;
};

const loadTypeScriptModule = async (relativePath) => {
  const absolutePath = path.join(projectRoot, relativePath);
  const source = await readFile(absolutePath, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2020,
    },
    fileName: absolutePath,
  });

  const encoded = Buffer.from(transpiled.outputText, 'utf8').toString('base64');
  return import(`data:text/javascript;base64,${encoded}`);
};

const { catalogProducts } = await loadTypeScriptModule('src/data/catalog.ts');
const { blogPosts } = await loadTypeScriptModule('src/data/blogPosts.ts');
const { SITE_NAME, SITE_URL, SITE_LOGO_URL, SITE_OG_IMAGE_URL } = await loadTypeScriptModule('src/utils/siteConfig.ts');

const baseIndexHtml = await readFile(path.join(distDir, 'index.html'), 'utf8');
const nextYear = new Date().getFullYear() + 1;

const createBreadcrumbData = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: item.name,
    item: item.url,
  })),
});

const createProductStructuredData = (product, description, productUrl) => {
  const categoryNameMap = {
    'home-collection': 'Colecția pentru acasă',
    'events-collection': 'Colecția pentru evenimente',
    accessories: 'Accesorii',
  };
  const categoryPathMap = {
    'home-collection': '/home-collection',
    'events-collection': '/events-collection',
    accessories: '/accesorii',
  };

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description,
    image: (product.images || []).map((image) => toAbsoluteUrl(SITE_URL, image)),
    url: productUrl,
    sku: product.id,
    mpn: product.slug,
    category: categoryNameMap[product.category_slug] ?? product.category,
    brand: {
      '@type': 'Brand',
      name: SITE_NAME,
    },
    offers: {
      '@type': 'Offer',
      url: productUrl,
      price: product.price,
      priceCurrency: 'RON',
      priceValidUntil: `${nextYear}-12-31`,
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
          currency: 'RON',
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
    ...(product.reviews > 0 && product.rating > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: product.rating,
            reviewCount: product.reviews,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  };

  const breadcrumbSchema = createBreadcrumbData([
    { name: 'Acasă', url: `${SITE_URL}/` },
    {
      name: categoryNameMap[product.category_slug] ?? product.category,
      url: toAbsoluteUrl(SITE_URL, categoryPathMap[product.category_slug] ?? '/toate-produsele'),
    },
    { name: product.name, url: productUrl },
  ]);

  return JSON.stringify([productSchema, breadcrumbSchema]);
};

const createBlogPostStructuredData = (post, postUrl) => {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: [toAbsoluteUrl(SITE_URL, post.image)],
    url: postUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    inLanguage: 'ro-RO',
    keywords: (post.keywords || []).join(', '),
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
  };

  const breadcrumbSchema = createBreadcrumbData([
    { name: 'Acasă', url: `${SITE_URL}/` },
    { name: 'Blog & Ghiduri', url: toAbsoluteUrl(SITE_URL, '/blog') },
    { name: post.title, url: postUrl },
  ]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (post.faqs || []).map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return JSON.stringify([articleSchema, breadcrumbSchema, faqSchema]);
};

const renderStaticEntryHtml = ({
  title,
  description,
  canonicalUrl,
  imageUrl = SITE_OG_IMAGE_URL,
  ogType = 'website',
  structuredData,
  preloadImageUrl,
  bodyHtml = '',
  lang = 'ro',
}) => {
  let html = baseIndexHtml;

  if (lang !== 'ro') {
    html = html.replace(/<html\s+lang="ro"/i, `<html lang="${escapeHtml(lang)}"`);
    html = html.replace(
      /<meta\s+property="og:locale"\s+content="ro_RO"\s*\/?>/i,
      `<meta property="og:locale" content="${lang === 'hu' ? 'hu_RO' : 'en_US'}" />`
    );
  }

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/?>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/?>/i,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/?>/i,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/?>/i,
    `<meta property="og:image" content="${escapeHtml(imageUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"[\s\S]*?\/?>/i,
    `<meta property="og:image:alt" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"[\s\S]*?\/?>/i,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image:alt"[\s\S]*?\/?>/i,
    `<meta name="twitter:image:alt" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );

  if (lang === 'hu') {
    html = html.replace(
      /<link\s+rel="alternate"\s+hreflang="ro"[\s\S]*?\/?>/i,
      `<link rel="alternate" hreflang="ro" href="${SITE_URL}/" />`
    );
    html = html.replace(
      /<link\s+rel="alternate"\s+hreflang="hu"[\s\S]*?\/?>/i,
      `<link rel="alternate" hreflang="hu" href="${escapeHtml(canonicalUrl)}" />`
    );
    html = html.replace(
      /<link\s+rel="alternate"\s+hreflang="x-default"[\s\S]*?\/?>/i,
      `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`
    );
  } else {
    html = html.replace(
      /<link\s+rel="alternate"\s+hreflang="ro"[\s\S]*?\/?>/i,
      `<link rel="alternate" hreflang="ro" href="${escapeHtml(canonicalUrl)}" />`
    );
    html = html.replace(/\s*<link\s+rel="alternate"\s+hreflang="hu"[\s\S]*?\/?>/i, '');
    html = html.replace(
      /<link\s+rel="alternate"\s+hreflang="x-default"[\s\S]*?\/?>/i,
      `<link rel="alternate" hreflang="x-default" href="${escapeHtml(canonicalUrl)}" />`
    );
  }

  if (structuredData) {
    html = html.replace(
      /<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/i,
      `<script type="application/ld+json" data-atomra-seo-ld="true">${structuredData}</script>`
    );
  }

  // Strip homepage-only hero preloads from inner static pages
  html = html.replace(/\s*<link[^>]*href="\/hero-(?:mobile|desktop)\.webp"[^>]*\/?>/gi, '');

  // Safely inject image preload WITHOUT touching Vite's stylesheet preload link
  if (preloadImageUrl) {
    const ext = preloadImageUrl.toLowerCase().endsWith('.webp') ? ' type="image/webp"' : '';
    const preloadTag = `    <link rel="preload" href="${escapeHtml(preloadImageUrl)}" as="image"${ext} fetchpriority="high" />\n  </head>`;
    html = html.replace(/<\/head>/i, preloadTag);
  }

  // Inject initial crawler-readable semantic HTML inside #root (cleanly replaced by React createRoot on load)
  if (bodyHtml) {
    html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
  }

  return html;
};

// 0. Enrich root dist/index.html with zero-CLS hero shell + below-the-fold semantic links for crawlers & AI agents
const homeBodyHtml = `<main>
  <section style="min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:128px 24px 64px;text-align:center;background:#1e1b18;color:#ffffff">
    <h1 style="font-size:2.25rem;line-height:1.1;font-weight:300;max-width:780px;margin-bottom:20px">Lumânări Perlate din Ceară Naturală de Soia</h1>
    <p style="font-size:1.05rem;line-height:1.6;max-width:640px;color:rgba(255,255,255,0.88)">Ceară perlată, ceară de nisip și ceară granulată 100% naturală din soia, fără parfum și fără fum — de la 39 Lei, cu fitile incluse și livrare în 1–2 zile în România.</p>
  </section>
  <section style="max-width:1080px;margin:0 auto;padding:48px 24px">
    <h2 style="font-size:1.5rem;font-weight:400;margin-bottom:12px">Produse populare Atomra Home Romania</h2>
    <ul style="margin-bottom:24px">${catalogProducts
      .filter((p) => p.in_stock)
      .map(
        (p) =>
          `<li style="margin-bottom:6px"><a href="/product/${escapeHtml(p.slug)}">${escapeHtml(p.name)} — ${Number(p.price).toFixed(0)} Lei</a></li>`
      )
      .join('')}</ul>
    <h2 style="font-size:1.5rem;font-weight:400;margin-bottom:12px">Ghiduri despre ceara perlată din soia</h2>
    <ul style="margin-bottom:20px">${blogPosts
      .map((post) => `<li style="margin-bottom:6px"><a href="/blog/${escapeHtml(post.slug)}">${escapeHtml(post.title)}</a></li>`)
      .join('')}</ul>
    <p><a href="/homokgyertya-romania">Homokgyertya &amp; gyöngygyertya Romániában (Magyar oldal)</a></p>
  </section>
</main>`;

await writeFile(
  path.join(distDir, 'index.html'),
  baseIndexHtml.replace('<div id="root"></div>', `<div id="root">${homeBodyHtml}</div>`),
  'utf8'
);

// 1. Static route-specific HTML entry pages for all indexable non-product pages
const staticRouteMeta = [
  {
    route: '/toate-produsele',
    title: 'Toate Produsele | Ceară Perlată din Soia & Fitile | Atomra',
    description:
      'Întreaga gamă Atomra: ceară de nisip 100% din soia, seturi cadou cu pahar, sac 4.5 kg pentru evenimente și fitile din bumbac. Livrare 1–2 zile.',
  },
  {
    route: '/home-collection',
    title: 'Colecția pentru Acasă | Lumânări Perlate din Soia | Atomra',
    description:
      'Ceară perlată 100% din soia și seturi cu pahar (Essenza 150g, Splendore 250g, Granule Box 750g). Fără parfum, reîncărcabile, livrare rapidă.',
    image: '/home-category-home.webp',
  },
  {
    route: '/events-collection',
    title: 'Lumânări Perlate Evenimente & Nunți | Atomra Home',
    description:
      'Sac profesional 4.5 kg ceară perlată din soia + 60 fitile cadou pentru nunți, botezuri și restaurante. Fără fum, fără parfum, transport gratuit.',
    image: '/home-category-events.webp',
  },
  {
    route: '/accesorii',
    title: 'Fitile Bumbac & Accesorii Lumânări Perlate | Atomra',
    description:
      'Fitile pre-cerate din bumbac (mici, medii, mari — seturi de 20 buc) pentru lumânări perlate din ceară de soia. Ardere stabilă 15–20 ore per fitil.',
    image: '/accessories-category.webp',
  },
  {
    route: '/ceara-de-nisip',
    title: 'Ceară de Nisip & Nisip pentru Lumânări | 100% Soia | Atomra',
    description:
      'Ceară de nisip (ceară granulată / candle sand) 100% din soia de la 39 Lei. Fără fum, cu fitile incluse, pentru casă și evenimente. Livrare 1–2 zile.',
  },
  {
    route: '/homokgyertya-romania',
    lang: 'hu',
    title: 'Homokgyertya & Gyöngygyertya Romániában | 100% Szója | Atomra',
    description:
      'Homokgyertya (gyöngygyertya) 100% természetes szójaviaszból Romániában, 39 Leitől. Füst- és illatmentes, 1–2 napos kiszállítással (149 Lei felett ingyenes).',
    image: '/products/granule-box/granule-box-01-principal.webp',
  },
  {
    route: '/lumanari-refillabile',
    title: 'Lumânări Perlate Reîncărcabile în România | Atomra',
    description:
      'Lumânări perlate reîncărcabile din ceară naturală de soia. Refolosește recipientele preferate fără risipă, fără fum și fără parfum sintetic.',
  },
  {
    route: '/lumanari-pentru-evenimente',
    title: 'Decor Lumânări Nuntă și Evenimente | Ceară Perlată | Atomra',
    description:
      'Decor elegant pentru mese de nuntă, botez și evenimente corporate cu lumânări perlate fără fum și fără miros din ceară naturală de soia.',
  },
  {
    route: '/lumanari-ceara-naturala',
    title: 'Lumânări din Ceară Naturală de Soia 100% | Atomra',
    description:
      'Alege lumânări din ceară 100% naturală de soia fără parafină, fără toxine și fără fum negru. Ideale pentru casă, mese festive și cadouri.',
  },
  {
    route: '/cadouri-lumanari-premium',
    title: 'Idei Cadou Lumânare Perlată | Seturi Cadou | Atomra',
    description:
      'Seturi cadou rafinate cu ceară perlată naturală din soia, fitile și pahar decorativ. Ideale pentru casă nouă, aniversări și cadouri corporate.',
  },
  {
    route: '/lumanari-handmade',
    title: 'Lumânări Artizanale din Ceară Perlată | Atomra Home',
    description:
      'Creează-ți propria lumânare cu aspect artizanal în vasele preferate folosind ceară perlată 100% naturală din soia și fitile din bumbac.',
  },
  {
    route: '/ghid/cum-functioneaza-lumanarile-refillabile',
    title: 'Cum Funcționează Lumânările Perlate | Ghid Atomra',
    description:
      'Ghid pas cu pas despre cum folosești ceara perlată din soia: alegerea vasului, a grosimii fitilului, aprinderea și reîmprospătarea lumânării.',
  },
  {
    route: '/comparatie/lumanari-refillabile-vs-clasice',
    title: 'Lumânări Perlate vs. Lumânări Clasice | Atomra',
    description:
      'Comparație clară între lumânările perlate din soia și lumânările clasice din parafină: curățenie, siguranță, cost pe oră și reutilizare.',
  },
  {
    route: '/comparatie/ceara-de-soia-vs-ceara-de-nisip',
    title: 'Ceară de Soia Turnată vs. Ceară Perlată | Atomra',
    description:
      'Înțelege diferența dintre lumânările turnate și formatul granulat (ceară de nisip din soia) pentru decor de casă și evenimente.',
  },
  {
    route: '/comparatie/decor-eveniment-cu-lumanari-refillabile',
    title: 'Decor de Eveniment: Lumânări Perlate vs. Clasice | Atomra',
    description:
      'Analiză practică pentru organizatori de nunți și restaurante: timp de pregătire, curățarea vazelor și reutilizarea cerii perlate.',
  },
  {
    route: '/blog',
    title: 'Blog & Ghiduri Ceară Perlată din Soia | Atomra',
    description:
      'Ghiduri despre ceara perlată 100% din soia: calcul ore de ardere, cantități pentru mese de nuntă, alegerea fitilelor și idei de decor fără fum.',
  },
  {
    route: '/ideas',
    title: 'Idei de Decor cu Lumânări Perlate | Inspirație Atomra',
    description:
      'Descoperă idei creative de aranjamente interioare și decoruri festive folosind perle de ceară naturală din soia în vase din sticlă sau ceramică.',
  },
  {
    route: '/about',
    title: 'Despre Noi | Povestea Atomra Home Romania',
    description:
      'Află povestea Atomra Home Romania și misiunea noastră de a oferi lumânări perlate curate, reîncărcabile și 100% naturale din soia.',
  },
  {
    route: '/contact',
    title: 'Contact & Comenzi | Atomra Home Romania',
    description:
      'Contactează echipa Atomra Home Romania din Satu Mare pentru comenzi, recomandări de cantitate pentru evenimente sau colaborări HoReCa.',
  },
  {
    route: '/wholesale',
    title: 'Vânzări Angro, Nunți & HoReCa | Atomra Home Romania',
    description:
      'Ofertă dedicată pentru organizatori de evenimente, restaurante, hoteluri și florării: ceară perlată din soia la sac și fitile în cantități mari.',
  },
  {
    route: '/why-atomra',
    title: 'De Ce Atomra? | Ceară Perlată Naturală din Soia',
    description:
      'Descoperă avantajele sistemului Atomra: 100% ceară de soia, ardere fără fum, fără parfum sintetic, siguranță sporită și zero risipă de vase.',
  },
  {
    route: '/instructions',
    title: 'Instrucțiuni de Utilizare Ceară Perlată | Atomra Home',
    description:
      'Cum se folosește corect ceara perlată și cum alegi fitilul potrivit (8 cm, 10 cm, 13 cm) pentru o ardere sigură și curată.',
  },
  {
    route: '/how-much',
    title: 'Câtă Ceară Perlată Am Nevoie? | Calculator Atomra',
    description:
      'Calculează exact cantitatea de ceară perlată necesară în funcție de dimensiunea și numărul recipientelor tale pentru acasă sau nuntă.',
  },
  {
    route: '/scents',
    title: 'Lumânări Fără Parfum & Personalizare cu Uleiuri | Atomra',
    description:
      'De ce ceara noastră perlată este 100% inodoră și cum o poți personaliza opțional cu uleiuri esențiale atunci când dorești aromă.',
  },
  {
    route: '/plant-based',
    title: '100% Ceară Vegetală Naturală din Soia | Atomra Home',
    description:
      'Detalii despre ceara naturală din soia folosită de Atomra: fără parafină, biodegradabilă, hipoalergenică și cu ardere curată.',
  },
  {
    route: '/refillable',
    title: 'Sistem Reîncărcabil pentru Lumânări | Atomra Home',
    description:
      'Cum funcționează sistemul reîncărcabil Atomra care transformă orice vas din casa ta într-o lumânare elegantă de fiecare dată.',
  },
  {
    route: '/refund-policy',
    title: 'Politica de Retur și Livrare | Atomra Home Romania',
    description:
      'Informații complete despre livrarea prin curier în România, transportul gratuit peste 149 Lei și dreptul de retur în 14 zile calendaristice.',
  },
];

let generatedStaticCount = 0;

for (const meta of staticRouteMeta) {
  const canonicalUrl = toAbsoluteUrl(SITE_URL, meta.route);
  const imageUrl = meta.image ? toAbsoluteUrl(SITE_URL, meta.image) : SITE_OG_IMAGE_URL;
  const heading = meta.title.split('|')[0].trim();
  const isHu = meta.lang === 'hu';

  const huFaqs = [
    {
      question: 'Hol kapható homokgyertya (gyöngygyertya) Romániában?',
      answer:
        'Az Atomra Home Romania webáruházból közvetlenül, romániai raktárról rendelhetsz 100% természetes szójaviasz homokgyertyát, 1–2 munkanapos kiszállítással Erdélybe és egész Romániába.',
    },
    {
      question: 'Miből készül az Atomra homokgyertya, van-e illata vagy füstje?',
      answer:
        '100%-ban természetes, növényi szójaviaszból készül paraffin és szintetikus illatanyag nélkül, teljesen füst- és illatmentesen ég.',
    },
    {
      question: 'Mennyibe kerül a szállítás Romániában és Erdélyben?',
      answer:
        'A szállítás 1–2 munkanap alatt érkezik meg futárral; 149 Lei feletti rendelés esetén teljesen ingyenes (alatta 25 Lei).',
    },
  ];

  const breadcrumbSchema = createBreadcrumbData([
    { name: isHu ? 'Főoldal' : 'Acasă', url: `${SITE_URL}/` },
    { name: heading, url: canonicalUrl },
  ]);

  const structuredDataForRoute = isHu
    ? JSON.stringify([
        breadcrumbSchema,
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: huFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
      ])
    : JSON.stringify(breadcrumbSchema);

  const extraLinks =
    meta.route === '/blog'
      ? `<ul>${blogPosts
          .map(
            (post) =>
              `<li><a href="/blog/${escapeHtml(post.slug)}">${escapeHtml(post.title)}</a> — ${escapeHtml(post.description)}</li>`
          )
          .join('')}</ul>`
      : isHu
        ? `<h2>Homokgyertya csomagok és árak (raktárról, 1–2 napos kiszállítással)</h2>
          <ul>
            <li><a href="/product/pachet-essenza-150g">Essenza csomag 150 g + 3 kanóc + üvegpohár — 39 Lei</a></li>
            <li><a href="/product/pachet-splendore-250g">Splendore csomag 250 g + 5 kanóc + dekorpohár — 59 Lei</a></li>
            <li><a href="/product/granule-box-750g">Granule Box 750 g homokgyertya + 10 kanóc (120–160 óra) — 98 Lei</a></li>
            <li><a href="/product/ceara-nisip-4-5kg-evenimente">Esküvői &amp; rendezvény csomag 4,5 kg + 60 kanóc (ingyenes szállítás) — 380 Lei</a></li>
          </ul>
          <h2>Gyakori kérdések</h2>
          ${huFaqs.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`).join('')}`
        : `<ul>${catalogProducts
            .filter((p) => p.in_stock)
            .map(
              (p) =>
                `<li><a href="/product/${escapeHtml(p.slug)}">${escapeHtml(p.name)} — ${Number(p.price).toFixed(0)} Lei</a></li>`
            )
            .join('')}</ul>`;

  const routeBodyHtml = `<main style="max-width:1040px;margin:0 auto;padding:48px 24px;font-family:Inter,system-ui,sans-serif">
    <nav aria-label="Breadcrumb"><a href="/">${isHu ? 'Főoldal' : 'Acasă'}</a> / <span>${escapeHtml(heading)}</span></nav>
    <h1>${escapeHtml(heading)}</h1>
    <p>${escapeHtml(meta.description)}</p>
    ${extraLinks}
  </main>`;

  const routeHtml = renderStaticEntryHtml({
    title: meta.title,
    description: meta.description,
    canonicalUrl,
    imageUrl,
    structuredData: structuredDataForRoute,
    bodyHtml: routeBodyHtml,
    lang: meta.lang || 'ro',
  });

  const targetDir = path.join(distDir, meta.route.replace(/^\//, ''));
  await mkdir(targetDir, { recursive: true });
  await writeFile(path.join(targetDir, 'index.html'), routeHtml, 'utf8');
  generatedStaticCount += 1;
}

// 2. Static product entry pages with full pre-rendered product semantic body
let generatedProductCount = 0;

for (const product of catalogProducts.filter((entry) => entry.in_stock)) {
  const productPath = `/product/${product.slug}`;
  const productUrl = toAbsoluteUrl(SITE_URL, productPath);
  const primaryImageUrl = toAbsoluteUrl(SITE_URL, product.images?.[0] || '/placeholder-image.jpg');
  const fullDescription = compactText(product.description);
  const metaDescription = compactText(product.seo_description || product.description);
  const title = compactText(product.seo_title || `${product.name} | Atomra Home`);
  const structuredData = createProductStructuredData(product, fullDescription, productUrl);

  const productBodyHtml = `<main style="max-width:1040px;margin:0 auto;padding:48px 24px;font-family:Inter,system-ui,sans-serif">
    <nav aria-label="Breadcrumb"><a href="/">Acasă</a> / <a href="/toate-produsele">Toate produsele</a> / <span>${escapeHtml(product.name)}</span></nav>
    <h1>${escapeHtml(product.name)}</h1>
    <p><strong>Preț:</strong> ${Number(product.price).toFixed(0)} Lei (TVA inclus) · ${product.in_stock ? 'În stoc' : 'Stoc epuizat'}</p>
    <p>${escapeHtml(fullDescription)}</p>
    <h2>Caracteristici</h2>
    <ul>${(product.features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>
    <h2>Despre produs</h2>
    <p>${escapeHtml(compactText(product.long_description))}</p>
  </main>`;

  const productHtml = renderStaticEntryHtml({
    title,
    description: metaDescription,
    canonicalUrl: productUrl,
    imageUrl: primaryImageUrl,
    ogType: 'product',
    structuredData,
    preloadImageUrl: primaryImageUrl,
    bodyHtml: productBodyHtml,
  });

  const targetDir = path.join(distDir, 'product', product.slug);
  await mkdir(targetDir, { recursive: true });
  await writeFile(path.join(targetDir, 'index.html'), productHtml, 'utf8');
  generatedProductCount += 1;
}

// 3. Static blog article entry pages with full pre-rendered article HTML & Article/FAQ JSON-LD
let generatedBlogCount = 0;

for (const post of blogPosts) {
  const postPath = `/blog/${post.slug}`;
  const postUrl = toAbsoluteUrl(SITE_URL, postPath);
  const imageUrl = toAbsoluteUrl(SITE_URL, post.image);
  const structuredData = createBlogPostStructuredData(post, postUrl);

  const sectionsHtml = (post.sections || [])
    .map(
      (sec) => `<section>
      <h2>${escapeHtml(sec.heading)}</h2>
      ${(sec.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
      ${sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}
    </section>`
    )
    .join('');

  const faqsHtml = (post.faqs || [])
    .map((faq) => `<div><h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p></div>`)
    .join('');

  const blogBodyHtml = `<article style="max-width:860px;margin:0 auto;padding:48px 24px;font-family:Inter,system-ui,sans-serif">
    <nav aria-label="Breadcrumb"><a href="/">Acasă</a> / <a href="/blog">Blog &amp; Ghiduri</a> / <span>${escapeHtml(post.category)}</span></nav>
    <h1>${escapeHtml(post.title)}</h1>
    <p><strong>Pe scurt:</strong> ${escapeHtml(post.quickAnswer)}</p>
    ${sectionsHtml}
    <section><h2>Întrebări frecvente</h2>${faqsHtml}</section>
  </article>`;

  const postHtml = renderStaticEntryHtml({
    title: post.seoTitle,
    description: post.description,
    canonicalUrl: postUrl,
    imageUrl,
    ogType: 'article',
    structuredData,
    preloadImageUrl: imageUrl,
    bodyHtml: blogBodyHtml,
  });

  const targetDir = path.join(distDir, 'blog', post.slug);
  await mkdir(targetDir, { recursive: true });
  await writeFile(path.join(targetDir, 'index.html'), postHtml, 'utf8');
  generatedBlogCount += 1;
}

console.log(
  `Generated ${generatedStaticCount} static route pages, ${generatedProductCount} product pages, and ${generatedBlogCount} blog article pages (total: ${generatedStaticCount + generatedProductCount + generatedBlogCount} + root).`
);
