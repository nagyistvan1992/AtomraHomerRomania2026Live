import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import LandingProductShowcase from '../components/LandingProductShowcase';
import { getSiteUrl } from '../utils/siteConfig';
import { generateBreadcrumbStructuredData, generateFAQStructuredData } from '../utils/seoUtils';

const faqItems = [
  {
    question: 'Ce înseamnă lumânări din ceară naturală de soia?',
    answer:
      'Înseamnă lumânări realizate 100% din ceară vegetală de soia, fără parafină derivată din petrol, fără parfum sintetic și fără fum negru — potrivite pentru un interior mai curat și mai sănătos.',
  },
  {
    question: 'Este ceara de soia o alegere bună pentru acasă?',
    answer:
      'Da. Ceara naturală din soia este biodegradabilă, hipoalergenică și arde curat și uniform, fiind ideală pentru living, dormitor, mese în familie și persoane sensibile la parfumuri artificiale.',
  },
  {
    question: 'Ce ar trebui să urmărești când alegi o lumânare naturală?',
    answer:
      'Urmărește compoziția (100% ceară de soia, fără amestecuri cu parafină), calitatea fitilului din bumbac fără plumb și posibilitatea de a refolosi recipientul pe termen lung.',
  },
];

const NaturalWaxCandlesLandingPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const structuredData = `[${generateBreadcrumbStructuredData([
    { name: 'Acasă', url: getSiteUrl('/') },
    { name: 'Lumânări din ceară naturală de soia', url: getSiteUrl('/lumanari-ceara-naturala') },
  ])},${generateFAQStructuredData(faqItems)}]`;

  return (
    <>
      <SEOHead
        title="Lumânări din Ceară Naturală de Soia 100% | Atomra"
        description="Alege lumânări din ceară 100% naturală de soia fără parafină, fără toxine și fără fum negru. Ideale pentru casă, mese festive și cadouri."
        keywords="lumânări naturale, lumânări din ceară de soia, ceară de soia 100%, lumânări fără parafină, lumânări perlate naturale"
        url={getSiteUrl('/lumanari-ceara-naturala')}
        structuredData={structuredData}
      />

      <div className="luxury-page-bg min-h-screen pt-32 sm:pt-36 md:pt-40">
        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 text-center sm:px-6 lg:px-10">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-500">100% Ceară naturală din soia</p>
            <h1 className="mb-6 text-4xl font-extralight tracking-tight text-slate-900 sm:text-5xl">
              Lumânări naturale din ceară de soia pentru casă, cadou și decor elegant
            </h1>
            <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-slate-600">
              Când alegi lumânări din ceară naturală de soia, alegi o atmosferă curată, fără parafină și fără fum negru.
              Atomra îmbină ceara 100% vegetală din soia cu un sistem perlat reîncărcabil pentru orice vas din casa ta.
            </p>
          </div>
        </section>

        <section className="luxury-section-dark py-12 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 px-3 sm:px-6 lg:grid-cols-3 lg:px-10">
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">100% soia, fără parafină</h2>
              <p className="font-light leading-7 text-slate-600">
                Ceara perlată Atomra este complet vegetală și biodegradabilă, fără derivați din petrol și fără parfumuri
                sintetice care pot încărca aerul din cameră.
              </p>
            </article>
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Ceară de soia și flexibilitate</h2>
              <p className="font-light leading-7 text-slate-600">
                Formatul granular îți permite să umpli orice vas termorezistent și să reîmprospătezi suprafața în câteva
                secunde, păstrând mereu aspectul proaspăt de lumânare nouă.
              </p>
            </article>
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Ardere curată și sigură</h2>
              <p className="font-light leading-7 text-slate-600">
                Fitilele din bumbac fără plumb ard uniform 15–20 de ore, iar în cazul unei răsturnări accidentale perlele de
                ceară sting rapid flacăra.
              </p>
            </article>
          </div>
        </section>

        <LandingProductShowcase
          heading="Lumânări perlate 100% din ceară naturală de soia"
          subtitle="Descoperă pachetele Atomra din ceară pură de soia, cu fitile din bumbac incluse și livrare rapidă în 1–2 zile."
          productSlugs={['granule-box-750g', 'pachet-essenza-150g', 'pachet-splendore-250g']}
          blogSlugs={[
            'ce-este-ceara-perlata-din-soia-si-cum-functioneaza',
            'de-ce-sa-alegi-lumanari-fara-parfum-pentru-mese-festive-si-restaurante',
          ]}
        />

        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-10">
            <div className="luxury-card rounded-lg p-5 sm:p-10">
              <h2 className="mb-6 text-3xl font-extralight text-slate-900">Când se potrivesc cel mai bine</h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Acasă</h3>
                  <p className="font-light leading-7 text-slate-600">
                    În living, dining, dormitor sau baie — mai ales când vrei lumină caldă autentică fără fum negru și
                    fără parfum artificial.
                  </p>
                </div>
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Cadou</h3>
                  <p className="font-light leading-7 text-slate-600">
                    Pentru casă nouă, aniversări sau gesturi rafinate, atunci când vrei un produs natural, util și memorabil.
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
                Răspunsuri clare despre lumânările naturale din ceară 100% de soia.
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
            <h2 className="mb-4 text-3xl font-extralight text-slate-900">Vezi produsele Atomra</h2>
            <p className="mb-8 font-light leading-7 text-slate-600">
              Începe cu colecția pentru acasă sau explorează toate pachetele disponibile în stoc.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/home-collection"
                className="rounded-full bg-slate-900 px-8 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Vezi colecția pentru acasă
              </Link>
              <Link
                to="/toate-produsele"
                className="rounded-full border border-slate-300 px-8 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
              >
                Vezi toate produsele
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default NaturalWaxCandlesLandingPage;
