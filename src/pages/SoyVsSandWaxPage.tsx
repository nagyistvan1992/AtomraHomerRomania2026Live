import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import LandingProductShowcase from '../components/LandingProductShowcase';
import { getSiteUrl } from '../utils/siteConfig';
import { generateBreadcrumbStructuredData, generateFAQStructuredData } from '../utils/seoUtils';

const faqItems = [
  {
    question: 'Este ceara de soia același lucru cu ceara de nisip?',
    answer:
      'Ceara de soia descrie materia primă vegetală, iar ceara de nisip (ceara perlată) descrie forma granulată. Ceara perlată Atomra le combină pe amândouă: este 100% ceară naturală din soia în format granular reîncărcabil.',
  },
  {
    question: 'De ce este mai practică ceara perlată din soia decât o lumânare turnată din soia?',
    answer:
      'Pentru că nu necesită topire, nu lipește ceară de pereții vasului, îți permite să schimbi recipientul oricând și să reîmprospătezi suprafața în 10 secunde.',
  },
  {
    question: 'Arderea este la fel de curată ca la o lumânare clasică din soia?',
    answer:
      'Da — fiind 100% ceară naturală din soia fără parafină și fără parfum sintetic, arde curat, fără fum negru, timp de 15–20 de ore per fitil.',
  },
];

const SoyVsSandWaxPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const structuredData = `[${generateBreadcrumbStructuredData([
    { name: 'Acasă', url: getSiteUrl('/') },
    { name: 'Comparație', url: getSiteUrl('/comparatie/ceara-de-soia-vs-ceara-de-nisip') },
    { name: 'Ceară de soia turnată vs ceară perlată', url: getSiteUrl('/comparatie/ceara-de-soia-vs-ceara-de-nisip') },
  ])},${generateFAQStructuredData(faqItems)}]`;

  return (
    <>
      <SEOHead
        title="Ceară de Soia Turnată vs. Ceară Perlată | Atomra"
        description="Înțelege diferența dintre lumânările turnate și formatul granulat (ceară de nisip din soia) pentru decor de casă și evenimente."
        keywords="ceară de soia vs ceară de nisip, comparație ceară lumânări, ceară perlată din soia, ceară naturală"
        url={getSiteUrl('/comparatie/ceara-de-soia-vs-ceara-de-nisip')}
        structuredData={structuredData}
      />

      <div className="luxury-page-bg min-h-screen pt-32 sm:pt-36 md:pt-40">
        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 text-center sm:px-6 lg:px-10">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-500">Comparație de formate</p>
            <h1 className="mb-6 text-4xl font-extralight tracking-tight text-slate-900 sm:text-5xl">
              Ceară de soia turnată vs. ceară de nisip (perlată) din soia
            </h1>
            <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-slate-600">
              Ceara de soia reprezintă materia primă 100% vegetală, iar formatul perlat (ceara de nisip) adaugă libertatea
              de a umple orice vas fără topire și fără risipă. Atomra îmbină ambele avantaje într-un singur produs.
            </p>
          </div>
        </section>

        <section className="luxury-section-dark py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-10 grid gap-8 md:grid-cols-2">
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Lumânare turnată din soia</h2>
              <p className="font-light leading-7 text-slate-600">
                Oferă o ardere curată datorită materiei prime naturale, dar rămâne fixată într-un singur borcan și lasă
                frecvent resturi de ceară pe pereți și pe fund după epuizarea fitilului.
              </p>
            </article>
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Ceară de nisip (perlată) 100% din soia</h2>
              <p className="font-light leading-7 text-slate-600">
                Păstrează toate beneficiile cerii 100% naturale din soia, dar adaugă reutilizare totală în orice vas
                termorezistent, reîmprospătare rapidă și siguranță sporită la răsturnare.
              </p>
            </article>
          </div>
        </section>

        <LandingProductShowcase
          heading="Descoperă ceara perlată 100% naturală din soia"
          subtitle="Beneficiile cerii vegetale de soia în formatul granular modern Atomra — gata de folosit acasă sau la evenimente."
          productSlugs={['granule-box-750g', 'pachet-splendore-250g', 'ceara-nisip-4-5kg-evenimente']}
          blogSlugs={[
            'ce-este-ceara-perlata-din-soia-si-cum-functioneaza',
            'cum-alegi-fitilul-si-vasul-potrivit-pentru-ceara-de-nisip',
          ]}
        />

        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-10">
            <div className="luxury-card rounded-lg p-5 sm:p-10">
              <h2 className="mb-6 text-3xl font-extralight text-slate-900">Cum alegi în practică</h2>
              <div className="grid gap-6 md:grid-cols-3">
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Pentru material pur</h3>
                  <p className="font-light leading-7 text-slate-600">Alegi 100% ceară vegetală din soia, fără parafină, fără parfum sintetic și fără fum negru.</p>
                </div>
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Pentru decor flexibil</h3>
                  <p className="font-light leading-7 text-slate-600">Formatul perlat se adaptează în orice pahar, bol ceramic sau cilindru din sticlă de minimum 8 cm.</p>
                </div>
                <div>
                  <h3 className="mb-3 text-xl font-light text-slate-900">Pentru evenimente</h3>
                  <p className="font-light leading-7 text-slate-600">Când pregătești 10–30 de mese, formatul granulat este mult mai rapid, uniform și reutilizabil.</p>
                </div>
              </div>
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
              <Link to="/ceara-de-nisip" className="rounded-full bg-slate-900 px-8 py-3 text-sm font-medium text-white transition hover:bg-slate-800">
                Vezi pagina ceară de nisip
              </Link>
              <Link to="/lumanari-ceara-naturala" className="rounded-full border border-slate-300 px-8 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900">
                Vezi pagina ceară naturală
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default SoyVsSandWaxPage;
