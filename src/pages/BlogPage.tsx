import { useEffect } from 'react';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import LazyImage from '../components/LazyImage';
import { blogPosts } from '../data/blogPosts';
import { getAssetPath } from '../utils/assetPath';
import { getSiteUrl } from '../utils/siteConfig';
import { generateBreadcrumbStructuredData, generateItemListStructuredData } from '../utils/seoUtils';

const formatRoDate = (isoDate: string) => {
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' });
};

const BlogPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const structuredData = `[${generateBreadcrumbStructuredData([
    { name: 'Acasă', url: getSiteUrl('/') },
    { name: 'Blog & Ghiduri', url: getSiteUrl('/blog') },
  ])},${generateItemListStructuredData(
    'Blog & Ghiduri Ceară Perlată din Soia — Atomra Home Romania',
    blogPosts.map((post) => ({
      name: post.title,
      url: getSiteUrl(`/blog/${post.slug}`),
      image: post.image,
    }))
  )}]`;

  return (
    <>
      <SEOHead
        title="Blog & Ghiduri Ceară Perlată din Soia | Atomra"
        description="Ghiduri despre ceara perlată 100% din soia: calcul ore de ardere, cantități pentru mese de nuntă, alegerea fitilelor și idei de decor fără fum."
        keywords="blog ceara perlata, ghid ceara de nisip, calcul lumanari nunta, fitile lumanari perlate, ceara naturala din soia"
        url={getSiteUrl('/blog')}
        structuredData={structuredData}
      />

      <div className="luxury-page-bg min-h-screen pt-28 sm:pt-36 md:pt-40 lg:pt-44">
        <section className="py-7 sm:py-10 luxury-section-light">
          <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 text-center">
            <p className="text-xs uppercase tracking-[0.22em] sm:tracking-[0.26em] text-slate-500 mb-3">Ghiduri practice &amp; inspirație</p>
            <h1 className="text-3xl sm:text-5xl font-extralight text-slate-900 mb-4 tracking-tight">
              Blog &amp; Ghiduri Ceară Perlată din Soia
            </h1>
            <p className="text-base sm:text-lg text-slate-600 font-light max-w-3xl mx-auto leading-relaxed">
              Calcule reale de consum, instrucțiuni pentru alegerea fitilului și sfaturi pentru mese festive sau nunți elegante cu lumânări perlate fără fum.
            </p>
          </div>
        </section>

        <section className="py-8 sm:py-14 luxury-section-dark">
          <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
              {blogPosts.map((item) => (
                <article
                  key={item.slug}
                  className="luxury-card rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow duration-300 hover:shadow-lg"
                >
                  <div>
                    <Link to={`/blog/${item.slug}`} className="block overflow-hidden">
                      <LazyImage
                        src={getAssetPath(item.image)}
                        alt={item.imageAlt}
                        aspectRatio="4/3"
                        objectFit="cover"
                        className="w-full transition-transform duration-500 hover:scale-105"
                      />
                    </Link>
                    <div className="p-4 sm:p-6">
                      <div className="flex items-center justify-between text-xs text-slate-500 mb-2.5 sm:mb-3">
                        <span className="uppercase tracking-wider font-medium text-slate-700">{item.category}</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={12} /> {item.readTimeMinutes} min
                        </span>
                      </div>
                      <h2 className="text-lg sm:text-xl font-light text-slate-900 mb-2.5 sm:mb-3 leading-snug">
                        <Link to={`/blog/${item.slug}`} className="hover:text-slate-700 transition-colors">
                          {item.title}
                        </Link>
                      </h2>
                      <p className="text-sm text-slate-600 font-light leading-relaxed mb-3 sm:mb-5 line-clamp-3">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-3 sm:px-6 sm:pb-6 sm:pt-3 flex items-center justify-between border-t border-slate-100">
                    <span className="inline-flex items-center text-xs text-slate-500">
                      <Calendar size={13} className="mr-1.5" />
                      {formatRoDate(item.updatedAt)}
                    </span>
                    <Link
                      to={`/blog/${item.slug}`}
                      className="inline-flex items-center text-sm text-slate-900 hover:text-slate-700 font-medium"
                    >
                      Citește ghidul
                      <ArrowRight size={15} className="ml-1.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default BlogPage;
