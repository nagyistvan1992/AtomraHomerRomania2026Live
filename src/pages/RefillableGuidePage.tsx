import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import LandingProductShowcase from '../components/LandingProductShowcase';
import { getSiteUrl } from '../utils/siteConfig';
import { generateBreadcrumbStructuredData, generateFAQStructuredData } from '../utils/seoUtils';

const faqItems = [
  {
    question: 'Cum funcționează lumânările perlate reîncărcabile?',
    answer:
      'Torni perlele de ceară 100% naturală din soia într-un vas termorezistent (minimum 8 cm diametru), inserezi fitilul din bumbac în centru și aprinzi. După răcire, scoți discul solidificat și refolosești granulele rămase.',
  },
  {
    question: 'Este greu de folosit prima dată?',
    answer:
      'Deloc — durează sub 30 de secunde și nu necesită topire sau ustensile speciale. Ai nevoie doar de un recipient termorezistent, perle de soia și fitilul potrivit diametrului vasului.',
  },
  {
    question: 'De ce preferă oamenii acest sistem?',
    answer:
      'Pentru arderea curată fără fum, lipsa parfumului sintetic, reutilizarea recipientelor preferate și siguranța sporită (granulele sting rapid flacăra la răsturnare).',
  },
];

const RefillableGuidePage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const structuredData = `[${generateBreadcrumbStructuredData([
    { name: 'Acasă', url: getSiteUrl('/') },
    { name: 'Ghid', url: getSiteUrl('/ghid/cum-functioneaza-lumanarile-refillabile') },
    {
      name: 'Cum funcționează lumânările perlate',
      url: getSiteUrl('/ghid/cum-functioneaza-lumanarile-refillabile'),
    },
  ])},${generateFAQStructuredData(faqItems)}]`;

  return (
    <>
      <SEOHead
        title="Cum Funcționează Lumânările Perlate | Ghid Atomra"
        description="Ghid pas cu pas despre cum folosești ceara perlată din soia: alegerea vasului, a grosimii fitilului, aprinderea și reîmprospătarea lumânării."
        keywords="cum funcționează lumânările perlate, ghid lumânări reîncărcabile, cum folosești ceara de nisip, perle de ceară din soia"
        url={getSiteUrl('/ghid/cum-functioneaza-lumanarile-refillabile')}
        structuredData={structuredData}
      />

      <div className="luxury-page-bg min-h-screen pt-32 sm:pt-36 md:pt-40">
        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 text-center sm:px-6 lg:px-10">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-500">Ghid practic pas cu pas</p>
            <h1 className="mb-6 text-4xl font-extralight tracking-tight text-slate-900 sm:text-5xl">
              Cum funcționează lumânările perlate reîncărcabile
            </h1>
            <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-slate-600">
              Păstrezi recipientul preferat, torni ceara perlată 100% naturală din soia, fixezi fitilul din bumbac și aprinzi.
              Când vrei o lumânare ca nouă, reîmprospătezi suprafața în câteva secunde.
            </p>
          </div>
        </section>

        <section className="luxury-section-dark py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-10">
            <div className="grid gap-8 md:grid-cols-3">
              <article className="luxury-card rounded-lg p-5 sm:p-8">
                <h2 className="mb-4 text-2xl font-light text-slate-900">1. Alegi vasul</h2>
                <p className="font-light leading-7 text-slate-600">
                  Alege orice recipient termorezistent din sticlă, ceramică sau piatră cu diametrul de cel puțin 8 cm (pentru
                  fitile mici), 10 cm (medii) sau 13+ cm (mari).
                </p>
              </article>
              <article className="luxury-card rounded-lg p-5 sm:p-8">
                <h2 className="mb-4 text-2xl font-light text-slate-900">2. Adaugi ceara și fitilul</h2>
                <p className="font-light leading-7 text-slate-600">
                  Torni perlele de ceară din soia și introduci fitilul vertical în centru, lăsând 5–8 mm din capăt deasupra
                  granulelor. Fiecare fitil arde aproximativ 15–20 de ore.
                </p>
              </article>
              <article className="luxury-card rounded-lg p-5 sm:p-8">
                <h2 className="mb-4 text-2xl font-light text-slate-900">3. Reîmprospătezi când vrei</h2>
                <p className="font-light leading-7 text-slate-600">
                  După stingere și răcire, ridici discul solidificat din jurul fitilului, completezi cu câteva perle proaspete
                  și ai din nou un decor impecabil.
                </p>
              </article>
            </div>
          </div>
        </section>

        <LandingProductShowcase
          heading="Tot ce ai nevoie ca să începi imediat"
          subtitle="Alege un set de pornire cu pahar inclus, cutia Granule Box 750g sau fitile din bumbac pre-cerate în 3 grosimi."
          productSlugs={['granule-box-750g', 'pachet-essenza-150g', 'fitile-mici-20-buc']}
          blogSlugs={[
            'cum-alegi-fitilul-si-vasul-potrivit-pentru-ceara-de-nisip',
            'cat-dureaza-750g-ceara-perlata-calcul-ore-ardere',
          ]}
        />

        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-10">
            <div className="luxury-card rounded-lg p-5 sm:p-10">
              <h2 className="mb-6 text-3xl font-extralight text-slate-900">De ce sistemul este atât de apreciat</h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Mai mult control vizual</h3>
                  <p className="font-light leading-7 text-slate-600">
                    Poți schimba recipientul în funcție de sezon, adaptezi volumul și păstrezi sticla curată fără ceară
                    lipită pe pereți.
                  </p>
                </div>
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Reutilizare simplă</h3>
                  <p className="font-light leading-7 text-slate-600">
                    Vasul rămâne intact și refaci doar conținutul — fără risipă și fără fum negru în interior.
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
                Cele mai comune întrebări despre folosirea lumânărilor perlate reîncărcabile.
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
            <h2 className="mb-4 text-3xl font-extralight text-slate-900">Vezi un exemplu concret</h2>
            <p className="mb-8 font-light leading-7 text-slate-600">
              Începe cu Granule Box 750g sau explorează detaliile complete despre sistemul reîncărcabil Atomra.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/product/granule-box-750g"
                className="rounded-full bg-slate-900 px-8 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Vezi Granule Box
              </Link>
              <Link
                to="/refillable"
                className="rounded-full border border-slate-300 px-8 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
              >
                Vezi pagina sistemului reîncărcabil
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default RefillableGuidePage;
