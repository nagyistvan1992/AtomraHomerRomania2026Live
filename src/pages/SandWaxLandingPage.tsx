import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import LandingProductShowcase from '../components/LandingProductShowcase';
import { getSiteUrl } from '../utils/siteConfig';
import { generateBreadcrumbStructuredData, generateFAQStructuredData } from '../utils/seoUtils';

const faqItems = [
  {
    question: 'Ce este ceara de nisip?',
    answer:
      'Ceara de nisip (ceara perlată) este ceară 100% naturală din soia în formă granulată care se toarnă direct într-un recipient termorezistent, împreună cu un fitil din bumbac. Oferă ardere curată, fără fum și fără parfum sintetic.',
  },
  {
    question: 'Este bună pentru decor de eveniment?',
    answer:
      'Da. Ceara de nisip din soia este ideală pentru mese festive, nunți, botezuri și setup-uri ample deoarece se pregătește rapid, nu scoate fum și poate fi reutilizată după eveniment.',
  },
  {
    question: 'Se poate folosi și acasă?',
    answer:
      'Absolut. Pentru acasă oferă control vizual, întreținere simplă și libertatea de a folosi orice recipient termorezistent (cu diametrul de minimum 8 cm) care se potrivește cu interiorul tău.',
  },
];

const SandWaxLandingPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const structuredData = `[${generateBreadcrumbStructuredData([
    { name: 'Acasă', url: getSiteUrl('/') },
    { name: 'Ceară de nisip', url: getSiteUrl('/ceara-de-nisip') },
  ])},${generateFAQStructuredData(faqItems)}]`;

  return (
    <>
      <SEOHead
        title="Ceară de Nisip & Nisip pentru Lumânări | 100% Soia | Atomra"
        description="Ceară de nisip (ceară granulată / candle sand) 100% din soia de la 39 Lei. Fără fum, cu fitile incluse, pentru casă și evenimente. Livrare 1–2 zile."
        keywords="ceară de nisip, nisip pentru lumânări, ceară granulată pentru lumânări, candle sand România, ceară perlată din soia"
        url={getSiteUrl('/ceara-de-nisip')}
        structuredData={structuredData}
      />

      <div className="luxury-page-bg min-h-screen pt-32 sm:pt-36 md:pt-40">
        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-10 text-center">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-500">Ceară de nisip · Ceară granulată · Candle Sand</p>
            <h1 className="mb-6 text-4xl font-extralight tracking-tight text-slate-900 sm:text-5xl">
              Ceară de nisip și nisip pentru lumânări 100% din soia — decor elegant, ușor de refăcut
            </h1>
            <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-slate-600">
              Cunoscută și ca ceară granulată pentru lumânări, nisip pentru lumânări sau candle sand, ceara perlată 100%
              naturală din soia Atomra îți oferă o ardere curată fără fum, în orice vas termorezistent — pornind de la 39 Lei,
              cu livrare rapidă în 1–2 zile în România.
            </p>
          </div>
        </section>

        <section className="luxury-section-dark py-12 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 px-3 sm:px-6 lg:grid-cols-2 lg:px-10">
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">De ce caută oamenii ceară de nisip</h2>
              <p className="font-light leading-7 text-slate-600">
                Pentru că oferă libertate deplină. Poți alege orice vas termorezistent, controlezi volumul, înlocuiești doar fitilul
                și refaci rapid decorul fără să pornești de la zero. Este un format curat pentru acasă și excelent pentru evenimente.
              </p>
            </article>

            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Cum o folosești corect</h2>
              <p className="font-light leading-7 text-slate-600">
                Torni granulele într-un vas cu diametrul de cel puțin 8 cm, poziționezi fitilul din bumbac în centru și aprinzi.
                După răcire, îndepărtezi discul solidificat din jurul fitilului, completezi cu câteva perle și ai o lumânare ca nouă.
              </p>
            </article>
          </div>
        </section>

        <LandingProductShowcase
          heading="Pachete de ceară de nisip & ceară granulată 100% din soia"
          subtitle="Alege gramajul potrivit — de la seturi cu pahar inclus (39–59 Lei) până la cutia Granule Box 750g (98 Lei) sau sacul de 4,5 kg pentru evenimente."
          productSlugs={['granule-box-750g', 'pachet-splendore-250g', 'ceara-nisip-4-5kg-evenimente']}
          blogSlugs={[
            'ceara-granulata-si-nisip-pentru-lumanari-candle-sand-romania',
            'cum-alegi-fitilul-si-vasul-potrivit-pentru-ceara-de-nisip',
          ]}
        />

        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-10">
            <div className="luxury-card rounded-lg p-5 sm:p-10">
              <h2 className="mb-6 text-3xl font-extralight text-slate-900">Când merită cel mai mult</h2>
              <div className="grid gap-6 md:grid-cols-3">
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Evenimente</h3>
                  <p className="font-light leading-7 text-slate-600">
                    Pentru mese lungi, decor repetitiv și setup-uri elegante unde ai nevoie de consistență vizuală și zero fum.
                  </p>
                </div>
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Spații de acasă</h3>
                  <p className="font-light leading-7 text-slate-600">
                    Pentru tavă decorativă, dining sau colțuri ambientale în care vrei să schimbi ușor compoziția.
                  </p>
                </div>
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Cadouri premium</h3>
                  <p className="font-light leading-7 text-slate-600">
                    Pentru că arată diferit, transmite grijă și oferă o experiență memorabilă, nu doar un obiect de unică folosință.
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
                Ce trebuie să știi înainte să alegi ceară de nisip din soia pentru lumânări.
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
            <h2 className="mb-4 text-3xl font-extralight text-slate-900">Vezi varianta Atomra</h2>
            <p className="mb-8 font-light leading-7 text-slate-600">
              Dacă vrei să vezi un exemplu concret de ceară de nisip din soia pregătită pentru acasă sau eveniment, începe
              cu produsul Granule Box sau cu colecția de evenimente.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/product/granule-box-750g"
                className="rounded-full bg-slate-900 px-8 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Vezi Granule Box
              </Link>
              <Link
                to="/events-collection"
                className="rounded-full border border-slate-300 px-8 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
              >
                Vezi colecția pentru evenimente
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default SandWaxLandingPage;
