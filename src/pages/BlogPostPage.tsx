import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Calendar, Clock, Sparkles } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import LazyImage from '../components/LazyImage';
import { blogPosts, getBlogPostBySlug } from '../data/blogPosts';
import { catalogProducts } from '../data/catalog';
import { getAssetPath } from '../utils/assetPath';
import { getSiteUrl } from '../utils/siteConfig';
import {
  generateArticleStructuredData,
  generateBreadcrumbStructuredData,
  generateFAQStructuredData,
} from '../utils/seoUtils';

const formatRoDate = (isoDate: string) => {
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' });
};

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!post) {
    return (
      <>
        <SEOHead
          title="Articol indisponibil | Blog Atomra Home Romania"
          description="Articolul căutat nu există sau a fost mutat. Descoperă ghidurile noastre despre ceara perlată naturală din soia."
          url={getSiteUrl('/blog')}
          noindex
        />
        <div className="min-h-screen bg-white pt-36 sm:pt-44 pb-20 px-3 sm:px-6 text-center">
          <div className="max-w-xl mx-auto">
            <h1 className="text-3xl font-extralight text-slate-900 mb-4">Articolul nu a fost găsit</h1>
            <p className="text-slate-600 font-light mb-8">
              Linkul accesat nu este valid. Poți răsfoi toate ghidurile noastre despre ceară perlată din soia în secțiunea Blog.
            </p>
            <Link
              to="/blog"
              className="inline-flex items-center rounded-full bg-slate-900 px-7 py-3 text-sm font-medium text-white hover:bg-slate-800 transition"
            >
              Înapoi la Blog
            </Link>
          </div>
        </div>
      </>
    );
  }

  const canonicalUrl = getSiteUrl(`/blog/${post.slug}`);
  const recommendedProducts = post.recommendedProductSlugs
    .map((productSlug) => catalogProducts.find((item) => item.slug === productSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const relatedPosts = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

  const structuredData = `[${generateArticleStructuredData({
    headline: post.title,
    description: post.description,
    url: canonicalUrl,
    image: post.image,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    keywords: post.keywords,
  })},${generateBreadcrumbStructuredData([
    { name: 'Acasă', url: getSiteUrl('/') },
    { name: 'Blog & Ghiduri', url: getSiteUrl('/blog') },
    { name: post.title, url: canonicalUrl },
  ])},${generateFAQStructuredData(post.faqs)}]`;

  return (
    <>
      <SEOHead
        title={post.seoTitle}
        description={post.description}
        keywords={post.keywords.join(', ')}
        image={post.image}
        url={canonicalUrl}
        type="article"
        structuredData={structuredData}
      />

      <article className="luxury-page-bg min-h-screen pt-32 sm:pt-36 md:pt-40 lg:pt-44 pb-20">
        <div className="max-w-4xl mx-auto px-3 sm:px-6">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 mb-6">
            <Link to="/" className="hover:text-slate-900 transition-colors">
              Acasă
            </Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-slate-900 transition-colors">
              Blog &amp; Ghiduri
            </Link>
            <span>/</span>
            <span className="text-slate-800 font-light line-clamp-1">{post.category}</span>
          </nav>

          {/* Back link */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-light text-slate-600 hover:text-slate-900 mb-6 transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Înapoi la toate articolele</span>
          </Link>

          {/* Article Header */}
          <header className="mb-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs uppercase tracking-wider text-slate-600 mb-4">
              <Sparkles size={13} />
              <span>{post.category}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extralight tracking-tight text-slate-900 leading-tight mb-5">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-slate-500 font-light">
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} />
                Actualizat: {formatRoDate(post.updatedAt)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} />
                Timp de citire: {post.readTimeMinutes} min
              </span>
            </div>
          </header>

          {/* Hero Image */}
          <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-200/70 mb-8 bg-white">
            <LazyImage
              src={getAssetPath(post.image)}
              alt={post.imageAlt}
              aspectRatio="16/9"
              objectFit="cover"
              priority
              className="w-full"
            />
          </div>

          {/* Direct GEO Answer Summary */}
          <div className="rounded-2xl border border-amber-200/70 bg-amber-50/50 p-4 sm:p-7 mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 mb-2">
              Pe scurt — Răspuns rapid
            </p>
            <p className="text-base sm:text-lg font-light leading-relaxed text-slate-800">
              {post.quickAnswer}
            </p>
          </div>

          {/* Article Sections */}
          <div className="space-y-10 bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-10 shadow-sm">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-light text-slate-900 tracking-tight">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-base font-light leading-8 text-slate-700">
                    {paragraph}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-3 rounded-xl bg-slate-50 p-5 border border-slate-100">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm sm:text-base font-light leading-7 text-slate-700">
                        <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-slate-800 flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header} className="py-3 px-4 font-medium text-slate-900">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {section.table.rows.map((row, rowIdx) => (
                          <tr key={rowIdx} className="hover:bg-slate-50/50">
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className={`py-3 px-4 font-light ${
                                  cellIdx === 0 ? 'font-medium text-slate-900' : 'text-slate-700'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            {/* Visible FAQ Block matching FAQPage JSON-LD */}
            <section className="pt-8 border-t border-slate-200 space-y-4">
              <h2 className="text-2xl font-light text-slate-900">Întrebări frecvente</h2>
              <div className="space-y-4">
                {post.faqs.map((faq) => (
                  <div key={faq.question} className="rounded-xl bg-slate-50 p-5 border border-slate-100">
                    <h3 className="text-base sm:text-lg font-medium text-slate-900 mb-2">{faq.question}</h3>
                    <p className="text-sm sm:text-base font-light leading-7 text-slate-700">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Recommended Products */}
          {recommendedProducts.length > 0 && (
            <section className="mt-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-extralight text-slate-900">Produse recomandate pentru acest ghid</h2>
                <Link
                  to="/toate-produsele"
                  className="text-sm font-medium text-slate-700 hover:text-slate-900 inline-flex items-center gap-1"
                >
                  <span>Tot catalogul</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {recommendedProducts.map((product) => (
                  <Link
                    key={product.slug}
                    to={`/product/${product.slug}`}
                    className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition"
                  >
                    <LazyImage
                      src={product.images[0]}
                      alt={product.image_alt_texts[0] || product.name}
                      aspectRatio="square"
                      objectFit="cover"
                      className="w-full"
                    />
                    <div className="p-4">
                      <h3 className="text-sm font-medium text-slate-900 line-clamp-2 group-hover:text-slate-700">
                        {product.name}
                      </h3>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-base font-medium text-slate-900">{product.price} Lei</span>
                        <span className="text-xs text-slate-600 group-hover:text-slate-900 inline-flex items-center gap-1">
                          Vezi produs <ArrowRight size={13} />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Related Guides */}
          <section className="mt-14 pt-10 border-t border-slate-200">
            <h2 className="text-2xl font-extralight text-slate-900 mb-6">Citește și alte ghiduri</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {relatedPosts.map((item) => (
                <Link
                  key={item.slug}
                  to={`/blog/${item.slug}`}
                  className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-slate-300 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-500 mb-2">{item.category}</div>
                    <h3 className="text-base font-medium text-slate-900 mb-2 group-hover:text-slate-700 leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-slate-800">
                    Citește articolul <ArrowRight size={13} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
};

export default BlogPostPage;
