import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.join(projectRoot, 'public');

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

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

const formatPrice = (price) => `${Number(price).toFixed(2)} RON`;

const googleProductCategoryMap = {
  'home-collection': 'Home & Garden > Decor > Candles',
  'events-collection': 'Home & Garden > Decor > Candles',
  accessories: 'Home & Garden > Decor > Candles > Candle Making Kits',
};

const productTypeMap = {
  'home-collection': 'Casă și Decor > Lumânări Perlate > Ceară Naturală din Soia',
  'events-collection': 'Evenimente și Nunți > Decor Mese > Lumânări Perlate din Soia',
  accessories: 'Casă și Decor > Accesorii Lumânări > Fitile Bumbac',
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

const { catalogCategories, catalogProducts } = await loadTypeScriptModule('src/data/catalog.ts');
const { blogPosts } = await loadTypeScriptModule('src/data/blogPosts.ts');
const { SITE_NAME, SITE_URL } = await loadTypeScriptModule('src/utils/siteConfig.ts');
const today = new Date().toISOString().slice(0, 10);

// Only indexable canonical routes (excludes noindex /privacy-policy and /terms)
const staticRoutes = [
  { path: '/', changefreq: 'weekly', priority: '1.0', lastmod: today },
  { path: '/toate-produsele', changefreq: 'weekly', priority: '0.95', lastmod: today },
  { path: '/why-atomra', changefreq: 'monthly', priority: '0.82', lastmod: today },
  { path: '/lumanari-refillabile', changefreq: 'weekly', priority: '0.92', lastmod: today },
  { path: '/ceara-de-nisip', changefreq: 'weekly', priority: '0.92', lastmod: today },
  { path: '/homokgyertya-romania', changefreq: 'weekly', priority: '0.88', lastmod: today },
  { path: '/lumanari-pentru-evenimente', changefreq: 'weekly', priority: '0.92', lastmod: today },
  { path: '/lumanari-ceara-naturala', changefreq: 'weekly', priority: '0.9', lastmod: today },
  { path: '/cadouri-lumanari-premium', changefreq: 'weekly', priority: '0.88', lastmod: today },
  { path: '/lumanari-handmade', changefreq: 'weekly', priority: '0.88', lastmod: today },
  { path: '/ghid/cum-functioneaza-lumanarile-refillabile', changefreq: 'monthly', priority: '0.78', lastmod: today },
  { path: '/comparatie/lumanari-refillabile-vs-clasice', changefreq: 'monthly', priority: '0.8', lastmod: today },
  { path: '/comparatie/ceara-de-soia-vs-ceara-de-nisip', changefreq: 'monthly', priority: '0.8', lastmod: today },
  { path: '/comparatie/decor-eveniment-cu-lumanari-refillabile', changefreq: 'monthly', priority: '0.8', lastmod: today },
  { path: '/blog', changefreq: 'weekly', priority: '0.85', lastmod: today },
  { path: '/ideas', changefreq: 'weekly', priority: '0.8', lastmod: today },
  { path: '/about', changefreq: 'monthly', priority: '0.74', lastmod: today },
  { path: '/contact', changefreq: 'monthly', priority: '0.76', lastmod: today },
  { path: '/wholesale', changefreq: 'monthly', priority: '0.72', lastmod: today },
  { path: '/instructions', changefreq: 'monthly', priority: '0.7', lastmod: today },
  { path: '/scents', changefreq: 'monthly', priority: '0.68', lastmod: today },
  { path: '/plant-based', changefreq: 'monthly', priority: '0.68', lastmod: today },
  { path: '/refillable', changefreq: 'monthly', priority: '0.68', lastmod: today },
  { path: '/how-much', changefreq: 'monthly', priority: '0.68', lastmod: today },
  { path: '/refund-policy', changefreq: 'yearly', priority: '0.32', lastmod: today },
];

const categorySlugMap = {
  accessories: '/accesorii',
};

const categoryRoutes = catalogCategories.map((category) => ({
  path: categorySlugMap[category.slug] ?? `/${category.slug}`,
  changefreq: 'weekly',
  priority: category.slug === 'accessories' ? '0.85' : '0.9',
  lastmod: String(category.updated_at || today).slice(0, 10),
}));

const productRoutes = catalogProducts
  .filter((product) => product.in_stock)
  .map((product) => ({
    path: `/product/${product.slug}`,
    changefreq: 'weekly',
    priority: product.category_slug === 'accessories' ? '0.76' : '0.88',
    lastmod: String(product.updated_at || product.created_at || today).slice(0, 10),
  }));

const blogRoutes = blogPosts.map((post) => ({
  path: `/blog/${post.slug}`,
  changefreq: 'monthly',
  priority: '0.82',
  lastmod: String(post.updatedAt || post.publishedAt || today).slice(0, 10),
}));

const routeMap = new Map();
for (const route of [...staticRoutes, ...categoryRoutes, ...productRoutes, ...blogRoutes]) {
  routeMap.set(route.path, route);
}

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...routeMap.values()]
  .sort((a, b) => a.path.localeCompare(b.path))
  .map(
    (route) => `  <url>
    <loc>${escapeXml(new URL(route.path.replace(/^\//, ''), `${SITE_URL}/`).href)}</loc>
    <lastmod>${escapeXml(route.lastmod)}</lastmod>
    <changefreq>${escapeXml(route.changefreq)}</changefreq>
    <priority>${escapeXml(route.priority)}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const merchantFeedXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${escapeXml(SITE_URL)}</link>
    <description>${escapeXml('Catalogul oficial de produse Atomra Home Romania — ceară perlată 100% naturală din soia și accesorii pentru lumânări.')}</description>
${catalogProducts
  .filter((product) => product.in_stock)
  .map((product) => {
    const link = toAbsoluteUrl(SITE_URL, `/product/${product.slug}`);
    const images = Array.isArray(product.images) ? product.images.filter(Boolean) : [];
    const primaryImage = toAbsoluteUrl(SITE_URL, images[0] || '/placeholder-image.jpg');
    const additionalImages = images.slice(1, 10).map((image) => toAbsoluteUrl(SITE_URL, image));
    const productType = productTypeMap[product.category_slug] ?? 'Casă și Decor > Lumânări Perlate';
    const googleProductCategory =
      googleProductCategoryMap[product.category_slug] ?? 'Home & Garden > Decor > Candles';
    const shippingCost = Number(product.price) > 149 ? '0.00 RON' : '25.00 RON';
    const richDescription = compactText(
      [product.description, ...(product.features || []).slice(0, 4)].filter(Boolean).join(' ')
    );

    return `    <item>
      <g:id>${escapeXml(product.id)}</g:id>
      <title>${escapeXml(compactText(product.name))}</title>
      <description>${escapeXml(richDescription)}</description>
      <link>${escapeXml(link)}</link>
      <g:image_link>${escapeXml(primaryImage)}</g:image_link>
${additionalImages.map((image) => `      <g:additional_image_link>${escapeXml(image)}</g:additional_image_link>`).join('\n')}
      <g:condition>new</g:condition>
      <g:availability>${product.in_stock ? 'in_stock' : 'out_of_stock'}</g:availability>
      <g:price>${escapeXml(formatPrice(product.price))}</g:price>
      <g:brand>${escapeXml(SITE_NAME)}</g:brand>
      <g:identifier_exists>no</g:identifier_exists>
      <g:google_product_category>${escapeXml(googleProductCategory)}</g:google_product_category>
      <g:product_type>${escapeXml(productType)}</g:product_type>
      <g:shipping>
        <g:country>RO</g:country>
        <g:service>Curier Rapid România (1-2 zile)</g:service>
        <g:price>${escapeXml(shippingCost)}</g:price>
      </g:shipping>
      <g:custom_label_0>${escapeXml(product.category_slug)}</g:custom_label_0>
    </item>`;
  })
  .join('\n')}
  </channel>
</rss>
`;

await writeFile(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
await writeFile(path.join(publicDir, 'google-merchant-feed.xml'), merchantFeedXml, 'utf8');

console.log(`Generated sitemap.xml with ${routeMap.size} canonical indexable routes.`);
console.log(
  `Generated google-merchant-feed.xml with ${catalogProducts.filter((product) => product.in_stock).length} products.`
);
