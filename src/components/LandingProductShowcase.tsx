import React from 'react';
import { ArrowRight, CheckCircle2, Flame, Leaf, Star, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import LazyImage from './LazyImage';
import { catalogProducts } from '../data/catalog';
import { blogPosts } from '../data/blogPosts';
import { getPlaceholderImage, getPreferredImage } from '../utils/imageSources';

interface LandingProductShowcaseProps {
  heading?: string;
  subtitle?: string;
  productSlugs?: string[];
  blogSlugs?: string[];
}

const DEFAULT_PRODUCT_SLUGS = ['granule-box-750g', 'pachet-splendore-250g', 'ceara-nisip-4-5kg-evenimente'];
const DEFAULT_BLOG_SLUGS = [
  'ce-este-ceara-perlata-din-soia-si-cum-functioneaza',
  'cat-dureaza-750g-ceara-perlata-calcul-ore-ardere',
];

const LandingProductShowcase: React.FC<LandingProductShowcaseProps> = ({
  heading = 'Produse recomandate din ceară naturală de soia',
  subtitle = 'Toate pachetele Atomra sunt 100% din ceară naturală de soia, fără parfum sintetic și fără fum negru, cu livrare rapidă în 1–2 zile în România.',
  productSlugs = DEFAULT_PRODUCT_SLUGS,
  blogSlugs = DEFAULT_BLOG_SLUGS,
}) => {
  const products = productSlugs
    .map((slug) => catalogProducts.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const guides = blogSlugs
    .map((slug) => blogPosts.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section className="luxury-section-light py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12 space-y-10">
        {/* Heading & Trust Specs Bar */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="mb-3 text-3xl font-extralight tracking-tight text-slate-900">{heading}</h2>
          <p className="font-light leading-7 text-slate-600">{subtitle}</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-3">
            <Leaf size={18} className="text-emerald-700 flex-shrink-0" />
            <div className="text-xs sm:text-sm font-light text-slate-700">
              <strong className="block font-medium text-slate-900">100% Soia Naturală</strong>
              Fără parafină sau toxine
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-3">
            <Flame size={18} className="text-amber-600 flex-shrink-0" />
            <div className="text-xs sm:text-sm font-light text-slate-700">
              <strong className="block font-medium text-slate-900">Ardere Curată</strong>
              Fără fum &amp; fără parfum
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-3">
            <CheckCircle2 size={18} className="text-slate-800 flex-shrink-0" />
            <div className="text-xs sm:text-sm font-light text-slate-700">
              <strong className="block font-medium text-slate-900">15–20 ore / fitil</strong>
              Reîmprospătare rapidă
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-3">
            <Truck size={18} className="text-slate-800 flex-shrink-0" />
            <div className="text-xs sm:text-sm font-light text-slate-700">
              <strong className="block font-medium text-slate-900">Livrare 1–2 zile</strong>
              Gratuit peste 149 Lei
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        {products.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((product) => (
              <article
                key={product.slug}
                className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <Link to={`/product/${product.slug}`} className="block overflow-hidden">
                    <LazyImage
                      src={getPreferredImage(product.images, getPlaceholderImage())}
                      alt={product.image_alt_texts[0] || product.name}
                      aspectRatio="square"
                      objectFit="cover"
                      className="w-full transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                      <span>{product.category === 'Events Collection' ? 'Evenimente' : product.category === 'Accessories' ? 'Accesorii' : 'Home Collection'}</span>
                      {product.reviews > 0 && (
                        <span className="inline-flex items-center gap-1 text-slate-700">
                          <Star size={12} className="text-amber-500 fill-current" />
                          {product.rating.toFixed(1)} ({product.reviews})
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-medium text-slate-900 mb-2 leading-snug line-clamp-2">
                      <Link to={`/product/${product.slug}`} className="hover:text-slate-700 transition-colors">
                        {product.name}
                      </Link>
                    </h3>
                    <p className="text-xs sm:text-sm font-light text-slate-600 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-lg font-medium text-slate-900">{product.price} Lei</span>
                    <span className="ml-1.5 text-[11px] text-emerald-700">În stoc</span>
                  </div>
                  <Link
                    to={`/product/${product.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800 transition"
                  >
                    <span>Vezi detalii</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Related Blog Guides */}
        {guides.length > 0 && (
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
              <h3 className="text-lg font-medium text-slate-900">Ghiduri utile despre ceara perlată din soia</h3>
              <Link to="/blog" className="text-xs font-medium text-slate-700 hover:text-slate-900 inline-flex items-center gap-1">
                <span>Toate articolele</span>
                <ArrowRight size={13} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {guides.map((guide) => (
                <Link
                  key={guide.slug}
                  to={`/blog/${guide.slug}`}
                  className="group rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-300 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-500 mb-1">{guide.category}</div>
                    <div className="text-sm sm:text-base font-medium text-slate-900 group-hover:text-slate-700 leading-snug mb-1.5">
                      {guide.title}
                    </div>
                    <p className="text-xs text-slate-600 font-light line-clamp-2">{guide.description}</p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-slate-800">
                    Citește ghidul <ArrowRight size={12} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default LandingProductShowcase;
