import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const guides = [
  {
    title: 'Lumânări din ceară naturală de soia',
    description:
      'Descoperă de ce ceara vegetală din soia arde curat, fără fum negru și fără substanțe derivate din petrol.',
    href: '/lumanari-ceara-naturala',
    cta: 'Vezi ghidul complet',
  },
  {
    title: 'Decor cu lumânări pentru nunți și evenimente',
    description:
      'Soluții elegante și fără parfum pentru mese festive, nunți, botezuri și spații HoReCa cu impact vizual.',
    href: '/lumanari-pentru-evenimente',
    cta: 'Explorează ideile de eveniment',
  },
  {
    title: 'Lumânări cu aspect artizanal',
    description:
      'Creează-ți propriul aranjament în vase din sticlă, ceramică sau piatră folosind perle fine de ceară albă.',
    href: '/lumanari-handmade',
    cta: 'Descoperă opțiunile',
  },
  {
    title: 'Idei de cadouri cu lumânări perlate',
    description:
      'Seturi cadou rafinate cu pahar decorativ și ceară reîncărcabilă, perfecte pentru casă nouă sau aniversări.',
    href: '/cadouri-lumanari-premium',
    cta: 'Vezi ideile de cadou',
  },
];

const IntentGuides = () => {
  return (
    <section className="luxury-section-dark py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-extralight tracking-tight text-slate-900 sm:text-4xl">
            Ghiduri și inspirație pentru decor
          </h2>
          <div className="mx-auto mb-5 h-px w-16 bg-slate-300" />
          <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-slate-600">
            Alege ghidul potrivit pentru spațiul tău — de la seri liniștite acasă până la mese festive și cadouri memorabile.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {guides.map((guide) => (
            <article key={guide.href} className="luxury-card rounded-lg p-6 sm:p-8">
              <h3 className="mb-3 text-xl font-light text-slate-900">{guide.title}</h3>
              <p className="text-sm font-light leading-7 text-slate-600">{guide.description}</p>
              <Link
                to={guide.href}
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-slate-900 transition hover:text-slate-700"
              >
                <span>{guide.cta}</span>
                <ArrowRight size={16} strokeWidth={1.8} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntentGuides;
