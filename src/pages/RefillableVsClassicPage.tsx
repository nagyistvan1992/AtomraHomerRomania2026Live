import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import LandingProductShowcase from '../components/LandingProductShowcase';
import { getSiteUrl } from '../utils/siteConfig';
import { generateBreadcrumbStructuredData, generateFAQStructuredData } from '../utils/seoUtils';

const faqItems = [
  {
    question: 'Care este diferența principală între lumânările perlate reîncărcabile și cele clasice?',
    answer:
      'Lumânările perlate Atomra sunt 100% din ceară naturală de soia în formă granulată: nu afumă, păstrează recipientul curat, se reîmprospătează în câteva secunde și se sting automat la răsturnare.',
  },
  {
    question: 'Cine ar trebui să aleagă varianta perlată reîncărcabilă?',
    answer:
      'Este ideală pentru cei care vor ardere curată fără parafină și parfum sintetic, reutilizarea vaselor preferate și un cost optimizat per oră de ardere acasă sau la evenimente.',
  },
  {
    question: 'Când este suficientă o lumânare clasică?',
    answer:
      'Lumânarea clasică poate fi suficientă pentru o utilizare singulară, de scurtă durată, atunci când nu dorești să păstrezi sau să reîmprospătezi vasul.',
  },
];

const RefillableVsClassicPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const structuredData = `[${generateBreadcrumbStructuredData([
    { name: 'Acasă', url: getSiteUrl('/') },
    { name: 'Comparație', url: getSiteUrl('/comparatie/lumanari-refillabile-vs-clasice') },
    { name: 'Lumânări perlate vs clasice', url: getSiteUrl('/comparatie/lumanari-refillabile-vs-clasice') },
  ])},${generateFAQStructuredData(faqItems)}]`;

  return (
    <>
      <SEOHead
        title="Lumânări Perlate vs. Lumânări Clasice | Atomra"
        description="Comparație clară între lumânările perlate din soia și lumânările clasice din parafină: curățenie, siguranță, cost pe oră și reutilizare."
        keywords="lumânări perlate vs clasice, comparație lumânări, lumânări din soia, lumânări reîncărcabile"
        url={getSiteUrl('/comparatie/lumanari-refillabile-vs-clasice')}
        structuredData={structuredData}
      />

      <div className="luxury-page-bg min-h-screen pt-32 sm:pt-36 md:pt-40">
        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 text-center sm:px-6 lg:px-10">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-500">Comparație de cumpărare</p>
            <h1 className="mb-6 text-4xl font-extralight tracking-tight text-slate-900 sm:text-5xl">
              Lumânări perlate reîncărcabile vs. lumânări clasice
            </h1>
            <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-slate-600">
              Descoperă diferențele reale dintre ceara perlată 100% naturală din soia și lumânările turnate clasice din
              parafină: curățenie, siguranță, reutilizare și durată de ardere.
            </p>
          </div>
        </section>

        <section className="luxury-section-dark py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-10">
            <div className="grid gap-8 md:grid-cols-2">
              <article className="luxury-card rounded-lg p-5 sm:p-8">
                <h2 className="mb-6 text-2xl font-light text-slate-900">Lumânări perlate din soia (Atomra)</h2>
                <ul className="space-y-4 text-slate-600">
                  <li className="font-light leading-7">100% ceară vegetală de soia, fără parafină și fără fum negru.</li>
                  <li className="font-light leading-7">Păstrezi recipientul curat și reîmprospătezi suprafața în 10 secunde.</li>
                  <li className="font-light leading-7">Siguranță sporită: granulele sting rapid flacăra la răsturnare.</li>
                  <li className="font-light leading-7">120–160 ore de ardere per cutie Granule Box 750g, zero risipă.</li>
                </ul>
              </article>

              <article className="luxury-card rounded-lg p-5 sm:p-8">
                <h2 className="mb-6 text-2xl font-light text-slate-900">Lumânări clasice turnate</h2>
                <ul className="space-y-4 text-slate-600">
                  <li className="font-light leading-7">Adesea pe bază de parafină și parfumuri sintetice intense.</li>
                  <li className="font-light leading-7">Lasă ceară neconsumată și urme lipite pe pereții borcanului.</li>
                  <li className="font-light leading-7">Ceara lichidă fierbinte se poate vărsa la atingere accidentală.</li>
                  <li className="font-light leading-7">Recipient de unică folosință după epuizarea fitilului.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <LandingProductShowcase
          heading="Treci la sistemul curat, reîncărcabil din soia"
          subtitle="Testează diferența acasă cu un set complet sau cu Granule Box 750g — livrare rapidă în 1–2 zile."
          productSlugs={['granule-box-750g', 'pachet-essenza-150g', 'pachet-splendore-250g']}
          blogSlugs={[
            'ce-este-ceara-perlata-din-soia-si-cum-functioneaza',
            'cat-dureaza-750g-ceara-perlata-calcul-ore-ardere',
          ]}
        />

        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-10">
            <div className="luxury-card rounded-lg p-5 sm:p-10">
              <h2 className="mb-6 text-3xl font-extralight text-slate-900">Când merită să alegi sistemul reîncărcabil</h2>
              <p className="font-light leading-7 text-slate-600">
                Dacă vrei o piesă decorativă curată care rămâne în spațiul tău, arde fără fum și poate fi reîmprospătată
                oricând, sistemul reîncărcabil din soia este alegerea superioară pentru casă, cadouri și evenimente.
              </p>
            </div>
          </div>
        </section>

        <section className="luxury-section-dark py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-10 space-y-4">
            {faqItems.map((item) => (
              <article key={item.question} className="luxury-card rounded-lg p-4 sm:p-6">
                <h3 className="mb-3 text-lg font-light text-slate-900">{item.question}</h3>
                <p className="font-light leading-7 text-slate-600">{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-3 text-center sm:px-6 lg:px-10">
            <h2 className="mb-4 text-3xl font-extralight text-slate-900">Vezi sistemul Atomra în practică</h2>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/lumanari-refillabile" className="rounded-full bg-slate-900 px-8 py-3 text-sm font-medium text-white transition hover:bg-slate-800">
                Vezi pagina sistemului reîncărcabil
              </Link>
              <Link to="/toate-produsele" className="rounded-full border border-slate-300 px-8 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900">
                Vezi toate produsele
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default RefillableVsClassicPage;
