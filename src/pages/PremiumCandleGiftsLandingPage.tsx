import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import LandingProductShowcase from '../components/LandingProductShowcase';
import { getSiteUrl } from '../utils/siteConfig';
import { generateBreadcrumbStructuredData, generateFAQStructuredData } from '../utils/seoUtils';

const faqItems = [
  {
    question: 'De ce este o lumânare perlată din soia un cadou excelent?',
    answer:
      'Pentru că este 100% naturală din soia, fără parfum sintetic (deci nu riști să nu se potrivească gusturilor olfactive ale destinatarului), vine cu pahar reutilizabil și oferă o experiență vizuală memorabilă.',
  },
  {
    question: 'Pentru ce ocazii sunt potrivite aceste seturi cadou?',
    answer:
      'Sunt potrivite pentru casă nouă, aniversări, sărbători, gesturi elegante de mulțumire și cadouri corporate cu notă personală.',
  },
  {
    question: 'Ce pachet să aleg dacă nu cunosc bine preferințele persoanei?',
    answer:
      'Pachetul Splendore 250g (cu pahar decorativ și 5 fitile) sau Essenza 150g (cu pahar inclus și 3 fitile) sunt alegeri sigure, gata de aprins imediat după deschidere.',
  },
];

const PremiumCandleGiftsLandingPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const structuredData = `[${generateBreadcrumbStructuredData([
    { name: 'Acasă', url: getSiteUrl('/') },
    { name: 'Idei cadou lumânări premium', url: getSiteUrl('/cadouri-lumanari-premium') },
  ])},${generateFAQStructuredData(faqItems)}]`;

  return (
    <>
      <SEOHead
        title="Idei Cadou Lumânare Perlată | Seturi Cadou | Atomra"
        description="Seturi cadou rafinate cu ceară perlată naturală din soia, fitile și pahar decorativ. Ideale pentru casă nouă, aniversări și cadouri corporate."
        keywords="idei cadou lumânare, lumânare perlată cadou, set cadou lumânare din soia, cadou casă nouă, cadouri corporate"
        url={getSiteUrl('/cadouri-lumanari-premium')}
        structuredData={structuredData}
      />

      <div className="luxury-page-bg min-h-screen pt-32 sm:pt-36 md:pt-40">
        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 text-center sm:px-6 lg:px-10">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-500">Cadouri rafinate din soia</p>
            <h1 className="mb-6 text-4xl font-extralight tracking-tight text-slate-900 sm:text-5xl">
              Idei de cadouri rafinate cu lumânări perlate din ceară naturală de soia
            </h1>
            <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-slate-600">
              Când cauți un cadou cu gust, utilitate reală și prezență memorabilă, seturile Atomra din ceară 100% naturală de
              soia, fără parfum sintetic, se potrivesc armonios în orice interior.
            </p>
          </div>
        </section>

        <section className="luxury-section-dark py-12 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 px-3 sm:px-6 lg:grid-cols-3 lg:px-10">
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Cadou pentru casă nouă</h2>
              <p className="font-light leading-7 text-slate-600">
                O alegere sigură când vrei să oferi ceva elegant, natural și practic pentru un spațiu nou care abia începe să
                capete personalitate.
              </p>
            </article>
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Cadou pentru aniversări</h2>
              <p className="font-light leading-7 text-slate-600">
                Pentru momente speciale, o lumânare perlată reîncărcabilă este un cadou memorabil, ușor de oferit și de
                păstrat în decor ani la rând.
              </p>
            </article>
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Cadou corporate elegant</h2>
              <p className="font-light leading-7 text-slate-600">
                Pentru colaboratori, parteneri sau echipe, este o opțiune neutră, hipoalergenică și rafinată care transmite
                atenție și bun gust.
              </p>
            </article>
          </div>
        </section>

        <LandingProductShowcase
          heading="Cele mai apreciate seturi cadou Atomra"
          subtitle="Seturi complete gata de oferit — cu pahar decorativ inclus (Essenza și Splendore) sau cutia generoasă Granule Box 750g."
          productSlugs={['pachet-essenza-150g', 'pachet-splendore-250g', 'granule-box-750g']}
          blogSlugs={[
            'ce-este-ceara-perlata-din-soia-si-cum-functioneaza',
            'cat-dureaza-750g-ceara-perlata-calcul-ore-ardere',
          ]}
        />

        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-10">
            <div className="luxury-card rounded-lg p-5 sm:p-10">
              <h2 className="mb-6 text-3xl font-extralight text-slate-900">Ce alegi mai ușor</h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Essenza 150g</h3>
                  <p className="font-light leading-7 text-slate-600">
                    Potrivită când vrei un cadou elegant, discret și gata de aprins (pahar decorativ + 3 fitile incluse).
                  </p>
                </div>
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Splendore 250g</h3>
                  <p className="font-light leading-7 text-slate-600">
                    Alegerea ideală când vrei un cadou mai generos, cu prezență vizuală amplă (pahar decorativ + 5 fitile).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="luxury-section-dark py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-10">
            <div className="mb-10 text-center">
              <h2 className="mb-4 text-3xl font-extralight text-slate-900">Întrebări frecvente</h2>
              <p className="mx-auto max-w-3xl font-light leading-7 text-slate-600">
                Răspunsuri rapide pentru alegerea cadoului potrivit din ceară perlată de soia.
              </p>
            </div>
            <div className="space-y-4">
              {faqItems.map((item) => (
                <article key={item.question} className="luxury-card rounded-lg p-4 sm:p-6">
                  <h3 className="mb-3 text-lg font-light text-slate-900">{item.question}</h3>
                  <p className="font-light leading-7 text-slate-600">{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-3 text-center sm:px-6 lg:px-10">
            <h2 className="mb-4 text-3xl font-extralight text-slate-900">Vezi pachetele potrivite pentru cadou</h2>
            <p className="mb-8 font-light leading-7 text-slate-600">
              Începe cu pachetele complete Essenza și Splendore, livrate rapid în 1–2 zile oriunde în România.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/product/pachet-essenza-150g"
                className="rounded-full bg-slate-900 px-8 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Vezi Essenza
              </Link>
              <Link
                to="/product/pachet-splendore-250g"
                className="rounded-full border border-slate-300 px-8 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
              >
                Vezi Splendore
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default PremiumCandleGiftsLandingPage;
