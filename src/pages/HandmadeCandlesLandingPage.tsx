import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import LandingProductShowcase from '../components/LandingProductShowcase';
import { getSiteUrl } from '../utils/siteConfig';
import { generateBreadcrumbStructuredData, generateFAQStructuredData } from '../utils/seoUtils';

const faqItems = [
  {
    question: 'Cum poți crea acasă o lumânare cu aspect artizanal fără topire?',
    answer:
      'Cu ceara perlată 100% naturală din soia nu ai nevoie de topire sau matrițe: torni perlele în vasul tău preferat din ceramică, sticlă sau piatră, inserezi fitilul din bumbac și personalizezi decorul în 30 de secunde.',
  },
  {
    question: 'Sunt lumânările artizanale din ceară perlată potrivite pentru cadou?',
    answer:
      'Da — poți oferi direct seturile Essenza sau Splendore, ori poți crea un aranjament unic într-un bol artizanal cu cutia Granule Box 750g.',
  },
  {
    question: 'Cum aleg fitilul potrivit pentru recipientele mele artizanale?',
    answer:
      'Folosește fitile mici pentru vase de 8+ cm, fitile medii pentru vase de 10+ cm și fitile mari pentru boluri largi de 13+ cm. În vase foarte late poți plasa 2–3 fitile la minimum 5 cm distanță.',
  },
];

const HandmadeCandlesLandingPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const structuredData = `[${generateBreadcrumbStructuredData([
    { name: 'Acasă', url: getSiteUrl('/') },
    { name: 'Lumânări artizanale', url: getSiteUrl('/lumanari-handmade') },
  ])},${generateFAQStructuredData(faqItems)}]`;

  return (
    <>
      <SEOHead
        title="Lumânări Artizanale din Ceară Perlată | Atomra Home"
        description="Creează-ți propria lumânare cu aspect artizanal în vasele preferate folosind ceară perlată 100% naturală din soia și fitile din bumbac."
        keywords="lumânări handmade, lumânări artizanale, ceară perlată din soia, cadou handmade elegant, decor artizanal"
        url={getSiteUrl('/lumanari-handmade')}
        structuredData={structuredData}
      />

      <div className="luxury-page-bg min-h-screen pt-32 sm:pt-36 md:pt-40">
        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 text-center sm:px-6 lg:px-10">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-500">Lumânări artizanale &amp; personalizabile</p>
            <h1 className="mb-6 text-4xl font-extralight tracking-tight text-slate-900 sm:text-5xl">
              Lumânări artizanale din ceară perlată pentru cadou, casă și decor cu personalitate
            </h1>
            <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-slate-600">
              Transformă orice vas artizanal din ceramică, sticlă sau travertin într-o lumânare naturală 100% din soia —
              fără topire, fără risipă și cu o textură fină, perlată, care completează rafinat orice cameră.
            </p>
          </div>
        </section>

        <section className="luxury-section-dark py-12 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 px-3 sm:px-6 lg:grid-cols-3 lg:px-10">
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Aspect artizanal și elegant</h2>
              <p className="font-light leading-7 text-slate-600">
                Perlele fine de ceară naturală din soia creează o textură unică, minimalistă, pe care o poți reîmprospăta
                după fiecare utilizare.
              </p>
            </article>
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Potrivită pentru cadou</h2>
              <p className="font-light leading-7 text-slate-600">
                Este una dintre cele mai apreciate alegeri atunci când vrei un cadou personal, natural și suficient de
                elegant încât să rămână la vedere în casă.
              </p>
            </article>
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Ușor de integrat în decor</h2>
              <p className="font-light leading-7 text-slate-600">
                Fie că decorezi livingul, diningul sau o masă festivă, poți asorta vasele tale preferate cu fitile de 8, 10
                sau 13+ cm pentru flacăra ideală.
              </p>
            </article>
          </div>
        </section>

        <LandingProductShowcase
          heading="Produse pentru creații artizanale din ceară de soia"
          subtitle="Combină perlele de soia Atomra cu vasele tale favorite și alege grosimea potrivită de fitil din bumbac."
          productSlugs={['granule-box-750g', 'pachet-splendore-250g', 'fitile-medii-20-buc']}
          blogSlugs={[
            'cum-alegi-fitilul-si-vasul-potrivit-pentru-ceara-de-nisip',
            'ce-este-ceara-perlata-din-soia-si-cum-functioneaza',
          ]}
        />

        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-10">
            <div className="luxury-card rounded-lg p-5 sm:p-10">
              <h2 className="mb-6 text-3xl font-extralight text-slate-900">Cum alegi rapid</h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Pentru acasă</h3>
                  <p className="font-light leading-7 text-slate-600">
                    Alege Granule Box 750g (cu 10 fitile în 3 grosimi) pentru a umple mai multe vase artizanale din casă.
                  </p>
                </div>
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Pentru cadou sau eveniment</h3>
                  <p className="font-light leading-7 text-slate-600">
                    Alege seturile complete cu pahar decorativ inclus sau sacul profesional de 4,5 kg pentru mese festive.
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
                Răspunsuri practice despre lumânările artizanale din ceară perlată de soia.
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
            <h2 className="mb-4 text-3xl font-extralight text-slate-900">Vezi colecțiile potrivite</h2>
            <p className="mb-8 font-light leading-7 text-slate-600">
              Începe cu colecția pentru acasă sau descoperă opțiunile dedicate evenimentelor.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/home-collection"
                className="rounded-full bg-slate-900 px-8 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Vezi colecția pentru acasă
              </Link>
              <Link
                to="/events-collection"
                className="rounded-full border border-slate-300 px-8 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
              >
                Vezi opțiunile pentru evenimente
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HandmadeCandlesLandingPage;
