import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import LandingProductShowcase from '../components/LandingProductShowcase';
import { getSiteUrl } from '../utils/siteConfig';
import { generateBreadcrumbStructuredData, generateFAQStructuredData } from '../utils/seoUtils';

const faqItems = [
  {
    question: 'Ce tip de lumânări de nuntă sunt potrivite pentru mese?',
    answer:
      'Cele mai potrivite sunt lumânările perlate din ceară naturală de soia fără parfum și fără fum: arată impecabil în cilindri de sticlă, ard 15–20 de ore per fitil și nu alterează aroma preparatelor culinare.',
  },
  {
    question: 'Pot folosi aceste lumânări și pentru botez sau alte evenimente?',
    answer:
      'Da. Același sistem se potrivește perfect pentru botez, aniversări, mese festive, restaurante și evenimente corporate, iar granulele rămase pot fi refolosite la evenimente viitoare.',
  },
  {
    question: 'Cum aleg corect cantitatea pentru un eveniment?',
    answer:
      'Un sac profesional de 4,5 kg (~8 litri + 60 fitile cadou) acoperă confortabil 9–10 mese cu câte 3 cilindri per masă. Pentru estimări personalizate sau comenzi HoReCa ne poți contacta direct.',
  },
];

const EventCandlesLandingPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const structuredData = `[${generateBreadcrumbStructuredData([
    { name: 'Acasă', url: getSiteUrl('/') },
    { name: 'Lumânări nuntă și evenimente', url: getSiteUrl('/lumanari-pentru-evenimente') },
  ])},${generateFAQStructuredData(faqItems)}]`;

  return (
    <>
      <SEOHead
        title="Decor Lumânări Nuntă și Evenimente | Ceară Perlată | Atomra"
        description="Decor elegant pentru mese de nuntă, botez și evenimente corporate cu lumânări perlate fără fum și fără miros din ceară naturală de soia."
        keywords="lumânări nuntă, lumânări pentru evenimente, decor nuntă lumânări, lumânări botez, ceară perlată evenimente"
        url={getSiteUrl('/lumanari-pentru-evenimente')}
        structuredData={structuredData}
      />

      <div className="luxury-page-bg min-h-screen pt-32 sm:pt-36 md:pt-40">
        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 text-center sm:px-6 lg:px-10">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-500">Decor pentru nuntă și evenimente</p>
            <h1 className="mb-6 text-4xl font-extralight tracking-tight text-slate-900 sm:text-5xl">
              Lumânări de nuntă cu aspect premium și atmosferă coerentă pe fiecare masă
            </h1>
            <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-slate-600">
              Ceara perlată 100% naturală din soia îți oferă un decor elegant, ușor de pregătit și complet fără fum sau miros,
              ideal pentru nunți, botezuri, mese festive și restaurante.
            </p>
          </div>
        </section>

        <section className="luxury-section-dark py-12 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 px-3 sm:px-6 lg:grid-cols-3 lg:px-10">
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Uniformitate pe mese</h2>
              <p className="font-light leading-7 text-slate-600">
                Pentru lumânările de nuntă contează consistența vizuală. Sistemul cu perle de ceară din soia creează un
                decor ordonat, rafinat și ușor de repetat pe 10, 20 sau 30 de mese.
              </p>
            </article>

            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Flexibilitate de setup</h2>
              <p className="font-light leading-7 text-slate-600">
                Poți adapta cilindrii din sticlă, înălțimile și volumele în funcție de tema evenimentului, iar după seară
                recuperezi și refolosești granulele neconsumate.
              </p>
            </article>

            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Siguranță și zero fum</h2>
              <p className="font-light leading-7 text-slate-600">
                Fără parafină și fără parfum sintetic, lumânările perlate nu afumă vasele, nu deranjează invitații, iar la
                răsturnare accidentală granulele sting rapid flacăra.
              </p>
            </article>
          </div>
        </section>

        <LandingProductShowcase
          heading="Pachete recomandate pentru nunți, botezuri și HoReCa"
          subtitle="Alege sacul profesional de 4,5 kg cu 60 fitile cadou și transport gratuit sau completează cu fitile medii și mari din bumbac."
          productSlugs={['ceara-nisip-4-5kg-evenimente', 'fitile-medii-20-buc', 'fitile-mari-20-buc']}
          blogSlugs={[
            'cum-calculezi-ceara-perlata-pentru-mese-de-nunta-si-evenimente',
            'de-ce-sa-alegi-lumanari-fara-parfum-pentru-mese-festive-si-restaurante',
          ]}
        />

        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-10">
            <div className="luxury-card rounded-lg p-5 sm:p-10">
              <h2 className="mb-6 text-3xl font-extralight text-slate-900">Pentru ce tipuri de evenimente</h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Nuntă, botez, aniversări</h3>
                  <p className="font-light leading-7 text-slate-600">
                    Pentru momente emoționale în care decorul trebuie să rămână cald, elegant și coerent în toate
                    zonele importante ale sălii.
                  </p>
                </div>
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Corporate și HoReCa</h3>
                  <p className="font-light leading-7 text-slate-600">
                    Pentru cine festive, recepții, hoteluri și restaurante care vor o prezentare impecabilă și reîmprospătare
                    în câteva secunde între servicii.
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
                Clarificări utile când alegi lumânări pentru nuntă sau pentru un alt eveniment important.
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
            <h2 className="mb-4 text-3xl font-extralight text-slate-900">Vezi colecția pentru evenimente</h2>
            <p className="mb-8 font-light leading-7 text-slate-600">
              Explorează pachetul dedicat evenimentelor sau contactează-ne pentru o estimare exactă pe numărul tău de mese.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/events-collection"
                className="rounded-full bg-slate-900 px-8 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Vezi colecția de evenimente
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-slate-300 px-8 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
              >
                Cere o recomandare
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default EventCandlesLandingPage;
