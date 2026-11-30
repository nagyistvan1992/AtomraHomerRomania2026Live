import React from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { getSiteUrl } from '../utils/siteConfig';

const NotFoundPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Pagina nu a fost găsită (404) | Atomra Home Romania"
        description="Pagina pe care o cauți nu există sau a fost mutată. Descoperă colecția noastră de ceară perlată naturală din soia și lumânări reîncărcabile."
        url={getSiteUrl('/')}
        noindex
      />

      <div className="min-h-screen bg-white pt-36 sm:pt-44 pb-20 px-3 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500 mb-3">Eroare 404</p>
          <h1 className="text-3xl sm:text-5xl font-extralight text-slate-900 tracking-tight mb-5">
            Pagina nu a fost găsită
          </h1>
          <p className="text-base sm:text-lg font-light text-slate-600 mb-10 leading-relaxed">
            Linkul accesat nu mai este disponibil sau a fost mutat. Poți reveni la pagina principală sau poți
            explora direct colecțiile noastre de lumânări perlate din ceară naturală de soia.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/toate-produsele"
              className="rounded-full bg-slate-900 px-8 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Vezi toate produsele
            </Link>
            <Link
              to="/"
              className="rounded-full border border-slate-300 px-8 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Înapoi acasă
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFoundPage;
