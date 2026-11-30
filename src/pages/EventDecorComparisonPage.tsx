import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import LandingProductShowcase from '../components/LandingProductShowcase';
import { getSiteUrl } from '../utils/siteConfig';
import { generateBreadcrumbStructuredData, generateFAQStructuredData } from '../utils/seoUtils';

const faqItems = [
  {
    question: 'De ce sunt lumânările perlate reîncărcabile potrivite pentru decor de eveniment?',
    answer:
      'Pentru că oferă uniformitate impecabilă pe toate mesele, ard 15–20 de ore fără fum și fără parfum sintetic, iar după eveniment recuperezi peste 70% din granulele de ceară de soia.',
  },
  {
    question: 'Sunt mai eficiente decât lumânările stâlp clasice pentru mese multe?',
    answer:
      'Da — nu se scurg pe fețele de masă, nu necesită răzuirea cerii lipite din cilindri de sticlă și pot fi refolosite la evenimentele următoare, reducând costul per eveniment.',
  },
  {
    question: 'Pentru ce tipuri de evenimente au cel mai mult sens?',
    answer:
      'Pentru nunți, botezuri, cine private, recepții, hoteluri și restaurante în care atmosfera, curățenia și siguranța oaspeților sunt prioritare.',
  },
];

const EventDecorComparisonPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const structuredData = `[${generateBreadcrumbStructuredData([
    { name: 'Acasă', url: getSiteUrl('/') },
    { name: 'Comparație', url: getSiteUrl('/comparatie/decor-eveniment-cu-lumanari-refillabile') },
    {
      name: 'Decor eveniment cu lumânări perlate',
      url: getSiteUrl('/comparatie/decor-eveniment-cu-lumanari-refillabile'),
    },
  ])},${generateFAQStructuredData(faqItems)}]`;

  return (
    <>
      <SEOHead
        title="Decor de Eveniment: Lumânări Perlate vs. Clasice | Atomra"
        description="Analiză practică pentru organizatori de nunți și restaurante: timp de pregătire, curățarea vazelor și reutilizarea cerii perlate."
        keywords="decor eveniment lumânări perlate, lumânări evenimente vs clasice, decor nuntă lumânări soia"
        url={getSiteUrl('/comparatie/decor-eveniment-cu-lumanari-refillabile')}
        structuredData={structuredData}
      />

      <div className="luxury-page-bg min-h-screen pt-32 sm:pt-36 md:pt-40">
        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 text-center sm:px-6 lg:px-10">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-500">Comparație pentru evenimente</p>
            <h1 className="mb-6 text-4xl font-extralight tracking-tight text-slate-900 sm:text-5xl">
              Decor de eveniment cu lumânări perlate reîncărcabile
            </h1>
            <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-slate-600">
              Pentru nunți, botezuri și restaurante, lumânările perlate din ceară naturală de soia oferă mese coerente,
              curățare în câteva secunde și zero fum sau scurgeri pe sticlă.
            </p>
          </div>
        </section>

        <section className="luxury-section-dark py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-10 grid gap-8 md:grid-cols-3">
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Montaj și curățare rapidă</h2>
              <p className="font-light leading-7 text-slate-600">Torni granulele în cilindri în câteva minute, iar a doua zi scoți doar discul mic din jurul fitilului — fără ceară întărită pe sticlă.</p>
            </article>
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Reutilizare reală</h2>
              <p className="font-light leading-7 text-slate-600">Granulele neconsumate se toarnă înapoi în sac și se folosesc la următorul eveniment, amortizând rapid investiția inițială.</p>
            </article>
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Zero fum și zero parfum</h2>
              <p className="font-light leading-7 text-slate-600">100% ceară de soia inodoră: nu interferează cu preparatele culinare și oferă o lumină impecabilă în foto și video.</p>
            </article>
          </div>
        </section>

        <LandingProductShowcase
          heading="Soluții Atomra pentru organizatori de evenimente și HoReCa"
          subtitle="Un sac de 4,5 kg (~8 L + 60 fitile cadou) acoperă confortabil 9–10 mese cu câte 3 cilindri per masă."
          productSlugs={['ceara-nisip-4-5kg-evenimente', 'fitile-medii-20-buc', 'fitile-mari-20-buc']}
          blogSlugs={[
            'cum-calculezi-ceara-perlata-pentru-mese-de-nunta-si-evenimente',
            'de-ce-sa-alegi-lumanari-fara-parfum-pentru-mese-festive-si-restaurante',
          ]}
        />

        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-10">
            <div className="luxury-card rounded-lg p-5 sm:p-10">
              <h2 className="mb-6 text-3xl font-extralight text-slate-900">Când merită cel mai mult</h2>
              <p className="font-light leading-7 text-slate-600">
                Pentru nunți, botezuri, recepții și restaurante unde vrei decor aerisit, cald și coerent pe toate mesele —
                inclusiv pentru zone de welcome table, candy bar sau terase.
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
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/events-collection" className="rounded-full bg-slate-900 px-8 py-3 text-sm font-medium text-white transition hover:bg-slate-800">
                Vezi colecția de evenimente
              </Link>
              <Link to="/lumanari-pentru-evenimente" className="rounded-full border border-slate-300 px-8 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900">
                Vezi pagina de evenimente
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default EventDecorComparisonPage;
