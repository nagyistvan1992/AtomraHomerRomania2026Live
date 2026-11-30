import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import LandingProductShowcase from '../components/LandingProductShowcase';
import { getSiteUrl } from '../utils/siteConfig';
import { generateBreadcrumbStructuredData, generateFAQStructuredData } from '../utils/seoUtils';

const faqItems = [
  {
    question: 'Ce sunt lumânările perlate reîncărcabile (refillabile)?',
    answer:
      'Sunt lumânări din perle de ceară 100% naturală de soia care îți permit să refolosești la nesfârșit orice recipient termorezistent (8+ cm), înlocuind doar fitilul din bumbac și completând stratul superior de granule.',
  },
  {
    question: 'Sunt potrivite pentru decor de apartament sau casă?',
    answer:
      'Da. Sunt complet fără parfum sintetic și fără fum negru, ideale pentru living, dormitor, dining sau baie fără risipă de borcane de unică folosință.',
  },
  {
    question: 'Care este avantajul față de o lumânare clasică?',
    answer:
      'Păstrezi vasul curat, nu arunci niciodată ceară neconsumată de pe fundul borcanului, reîmprospătezi suprafața în 10 secunde și beneficiezi de siguranță sporită la răsturnare.',
  },
];

const RefillableCandlesLandingPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const structuredData = `[${generateBreadcrumbStructuredData([
    { name: 'Acasă', url: getSiteUrl('/') },
    { name: 'Lumânări reîncărcabile', url: getSiteUrl('/lumanari-refillabile') },
  ])},${generateFAQStructuredData(faqItems)}]`;

  return (
    <>
      <SEOHead
        title="Lumânări Perlate Reîncărcabile în România | Atomra"
        description="Lumânări perlate reîncărcabile din ceară naturală de soia. Refolosește recipientele preferate fără risipă, fără fum și fără parfum sintetic."
        keywords="lumânări reîncărcabile, lumânări refillabile România, lumânări reutilizabile, ceară naturală din soia"
        url={getSiteUrl('/lumanari-refillabile')}
        structuredData={structuredData}
      />

      <div className="luxury-page-bg min-h-screen pt-32 sm:pt-36 md:pt-40">
        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-4xl text-center">
              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-500">Ghid de cumpărare</p>
              <h1 className="mb-6 text-4xl font-extralight tracking-tight text-slate-900 sm:text-5xl">
                Lumânări perlate reîncărcabile pentru un decor elegant și fără risipă
              </h1>
              <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-slate-600">
                Sistemul reîncărcabil Atomra din ceară 100% naturală de soia transformă orice vas termorezistent într-o
                lumânare curată, fără fum și ușor de reîmprospătat ori de câte ori dorești.
              </p>
            </div>
          </div>
        </section>

        <section className="luxury-section-dark py-12 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 px-3 sm:px-6 lg:grid-cols-3 lg:px-10">
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">1. Recipient reutilizabil</h2>
              <p className="font-light leading-7 text-slate-600">
                În loc să arunci borcanul după consum, păstrezi recipientul preferat, scoți discul solidificat din jurul
                fitilului și completezi cu perle proaspete de soia.
              </p>
            </article>

            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">2. Stil flexibil</h2>
              <p className="font-light leading-7 text-slate-600">
                Sistemul reîncărcabil se potrivește atât în interioare minimaliste, cât și în aranjamente festive. Adaptezi
                ușor vasul, volumul și grosimea fitilului în funcție de spațiu.
              </p>
            </article>

            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">3. Ardere curată din soia</h2>
              <p className="font-light leading-7 text-slate-600">
                100% ceară vegetală din soia, inodoră și hipoalergenică, cu fitile din bumbac fără plumb care ard curat 15–20
                de ore fără fum negru.
              </p>
            </article>
          </div>
        </section>

        <LandingProductShowcase
          heading="Sistemul reîncărcabil Atomra — alege pachetul potrivit"
          subtitle="Începe cu un set complet cu pahar decorativ sau alege cutia Granule Box 750g pentru toate recipientele tale."
          productSlugs={['granule-box-750g', 'pachet-essenza-150g', 'pachet-splendore-250g']}
          blogSlugs={[
            'ce-este-ceara-perlata-din-soia-si-cum-functioneaza',
            'cat-dureaza-750g-ceara-perlata-calcul-ore-ardere',
          ]}
        />

        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-10">
            <div className="luxury-card rounded-lg p-5 sm:p-10">
              <h2 className="mb-6 text-3xl font-extralight text-slate-900">Cum alegi varianta potrivită</h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Pentru acasă</h3>
                  <p className="font-light leading-7 text-slate-600">
                    Granule Box 750g oferă 120–160 de ore de ardere și 10 fitile incluse — ideal pentru living, dining, baie
                    sau dormitor.
                  </p>
                </div>
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Pentru cadou sau eveniment</h3>
                  <p className="font-light leading-7 text-slate-600">
                    Seturile Essenza și Splendore includ pahar decorativ reutilizabil, iar sacul de 4,5 kg este soluția
                    eficientă pentru nunți și restaurante.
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
                Răspunsuri scurte pentru cele mai comune întrebări legate de lumânările reîncărcabile.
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
            <h2 className="mb-4 text-3xl font-extralight text-slate-900">Explorează colecția Atomra</h2>
            <p className="mb-8 font-light leading-7 text-slate-600">
              Începe cu colecția pentru acasă sau răsfoiește toate produsele disponibile în stoc.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/home-collection"
                className="rounded-full bg-slate-900 px-8 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Vezi colecția pentru casă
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

export default RefillableCandlesLandingPage;
