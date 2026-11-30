import { Link } from 'react-router-dom';
import { Gift, Home, RefreshCw, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getAssetPath } from '../utils/assetPath';

const Hero = () => {
  const { t, language } = useLanguage();

  const heroMeta = {
    ro: {
      eyebrow: 'Umple. Aprinde. Reîmprospătează.',
      headlineLine1: 'Lumânări Perlate',
      headlineLine2: 'din Ceară Naturală de Soia',
      primaryCta: t('hero.cta'),
      trustItems: [
        { icon: Truck, label: 'Transport gratuit peste 149 Lei' },
        { icon: ShieldCheck, label: '100% ceară naturală din soia' },
        { icon: RefreshCw, label: 'Fără parfum · Reîncărcabile' },
      ],
      visualLabel: 'Alege direct ce vrei să descoperi',
      entryCards: [
        {
          icon: Home,
          title: 'Colecția pentru Acasă',
          description: 'Ceară perlată și seturi cu pahar pentru living, dining și cadouri.',
          href: '/home-collection',
        },
        {
          icon: Sparkles,
          title: 'Evenimente & Nunți',
          description: 'Pachete bulk fără fum pentru decor de mese festive și restaurante.',
          href: '/events-collection',
        },
        {
          icon: Gift,
          title: 'Fitile și accesorii',
          description: 'Fitile pre-cerate din bumbac în 3 mărimi pentru orice diametru de vas.',
          href: '/accesorii',
        },
      ],
    },
    hu: {
      eyebrow: 'Töltsd. Gyújtsd. Frissítsd.',
      headlineLine1: 'Gyöngygyertyák',
      headlineLine2: 'Természetes Szójaviaszból',
      primaryCta: t('hero.cta'),
      trustItems: [
        { icon: Truck, label: '149 lej felett ingyenes szállítás' },
        { icon: ShieldCheck, label: '100% természetes szójaviasz' },
        { icon: RefreshCw, label: 'Illatmentes · Újratölthető' },
      ],
      visualLabel: 'Válassz egy egyértelmű indulási pontot',
      entryCards: [
        {
          icon: Home,
          title: 'Otthoni kollekció',
          description: 'Nappaliba, étkezőbe és mindennapi hangulathoz.',
          href: '/home-collection',
        },
        {
          icon: Sparkles,
          title: 'Események',
          description: 'Elegáns dekor esküvőkre és ünnepi asztalokhoz.',
          href: '/events-collection',
        },
        {
          icon: Gift,
          title: 'Kanócok és kiegészítők',
          description: 'Prémium részletek ajándékhoz vagy teljes szetthez.',
          href: '/accesorii',
        },
      ],
    },
    en: {
      eyebrow: 'Pour. Light. Refresh.',
      headlineLine1: 'Pearled Candles',
      headlineLine2: 'from 100% Natural Soy Wax',
      primaryCta: t('hero.cta'),
      trustItems: [
        { icon: Truck, label: 'Free shipping over 149 Lei' },
        { icon: ShieldCheck, label: '100% natural soy wax' },
        { icon: RefreshCw, label: 'Unscented · Refillable' },
      ],
      visualLabel: 'Choose the clearest path into the shop',
      entryCards: [
        {
          icon: Home,
          title: 'Home Collection',
          description: 'For living spaces, dining tables, and everyday ambiance.',
          href: '/home-collection',
        },
        {
          icon: Sparkles,
          title: 'Events & Weddings',
          description: 'Clean, smokeless decor for wedding tables and venues.',
          href: '/events-collection',
        },
        {
          icon: Gift,
          title: 'Wicks & Accessories',
          description: 'Pre-waxed cotton wicks in 3 sizes for any vessel diameter.',
          href: '/accesorii',
        },
      ],
    },
  }[language];

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-36 md:pt-40 lg:pb-24 lg:pt-44">
      <div className="absolute inset-0 z-0">
        <picture>
          <source media="(max-width: 767px)" srcSet={getAssetPath('/hero-mobile.webp')} type="image/webp" />
          <img
            src={getAssetPath('/hero-desktop.webp')}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            width={1280}
            height={1280}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/30 to-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/25 via-transparent to-orange-900/20"></div>
        <div className="absolute inset-0">
          <div className="absolute left-1/4 top-1/3 h-96 w-96 rounded-full bg-gradient-radial from-amber-200/10 to-transparent blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/4 h-80 w-80 rounded-full bg-gradient-radial from-orange-200/8 to-transparent blur-3xl"></div>
          <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 transform rounded-full bg-gradient-radial from-yellow-200/5 to-transparent blur-3xl"></div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.3)_100%)]"></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl px-3 text-center sm:px-6 lg:px-8 xl:px-12">
        <div className="mx-auto mb-6 inline-flex max-w-full items-center justify-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.12em] text-white/95 backdrop-blur-xl sm:mb-8 sm:px-5 sm:py-2 sm:text-[11px] sm:tracking-[0.22em]">
          {heroMeta.eyebrow}
        </div>

        <h1 className="mb-6 text-4xl leading-[1.08] tracking-[-0.02em] text-white drop-shadow-2xl sm:mb-8 sm:text-5xl md:text-6xl lg:text-7xl">
          <span
            className="block opacity-95"
            style={{
              fontFamily: '"Playfair Display", "Times New Roman", serif',
              fontWeight: '300',
              letterSpacing: '-0.01em',
              textShadow: '0 4px 8px rgba(0,0,0,0.5)',
            }}
          >
            {heroMeta.headlineLine1}
          </span>
          <span
            className="mt-1 block opacity-90"
            style={{
              fontFamily: '"Playfair Display", "Times New Roman", serif',
              fontWeight: '300',
              letterSpacing: '-0.01em',
              textShadow: '0 4px 8px rgba(0,0,0,0.5)',
            }}
          >
            {heroMeta.headlineLine2}
          </span>
        </h1>

        <p
          className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/90 drop-shadow-lg sm:mb-10 sm:text-lg lg:mb-12 lg:max-w-3xl lg:text-xl xl:text-2xl"
          style={{
            fontFamily: '"Inter", system-ui, sans-serif',
            fontWeight: '300',
            letterSpacing: '0.01em',
            textShadow: '0 2px 4px rgba(0,0,0,0.5)',
          }}
        >
          {t('hero.subtitle')}
        </p>

        <div className="mx-auto mb-8 flex max-w-5xl flex-wrap items-center justify-center gap-2.5 sm:mb-10 sm:gap-3">
          {heroMeta.trustItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/20 px-3.5 py-2 text-xs text-white/90 backdrop-blur-md sm:px-4 sm:text-sm"
              >
                <Icon size={15} strokeWidth={1.7} className="flex-shrink-0" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>

        <div className="relative z-20 mb-10 flex items-center justify-center sm:mb-12 lg:mb-14">
          <Link
            to="/toate-produsele"
            className="group relative inline-flex w-full max-w-[300px] items-center justify-center overflow-hidden rounded-3xl border border-slate-300/20 bg-slate-800/25 px-6 py-4 text-sm uppercase tracking-[0.14em] text-slate-50 shadow-2xl backdrop-blur-2xl transition-all duration-700 hover:scale-[1.02] hover:bg-slate-700/35 focus:outline-none focus:ring-2 focus:ring-slate-300/40 focus:ring-offset-4 focus:ring-offset-slate-800/20 sm:w-auto sm:max-w-none sm:min-w-[320px] sm:px-14 sm:py-5 sm:text-base lg:min-w-[360px] lg:px-18 lg:text-lg"
            style={{
              fontFamily: '"Inter", system-ui, sans-serif',
              fontWeight: '400',
              boxShadow:
                '0 25px 50px -12px rgba(71, 85, 105, 0.15), 0 0 0 1px rgba(226, 232, 240, 0.15), inset 0 1px 0 rgba(248, 250, 252, 0.1)',
            }}
          >
            <div className="absolute inset-0 -skew-x-12 translate-x-[-200%] transform bg-gradient-to-r from-transparent via-white/8 to-transparent transition-transform duration-1200 ease-out group-hover:translate-x-[200%]"></div>
            <span className="relative z-10 inline-block transition-transform duration-500 group-hover:scale-105 group-hover:text-white/95">
              {heroMeta.primaryCta}
            </span>
          </Link>
        </div>

        <div className="mx-auto max-w-5xl">
          <div className="mb-4 text-center text-[11px] uppercase tracking-[0.22em] text-white/70 sm:mb-5 sm:text-xs">
            {heroMeta.visualLabel}
          </div>
          <div className="grid gap-3.5 sm:gap-5 md:grid-cols-3">
            {heroMeta.entryCards.map((card) => {
              const Icon = card.icon;

              return (
                <Link
                  key={card.href}
                  to={card.href}
                  className="group rounded-2xl border border-white/15 bg-white/10 px-4 py-5 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/14 hover:shadow-2xl sm:rounded-[28px] sm:px-7 sm:py-8"
                >
                  <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/14 text-white shadow-lg">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <div className="mx-auto max-w-[22rem]">
                    <div className="text-xl font-medium text-white sm:text-[1.4rem]">{card.title}</div>
                    <p className="mx-auto mt-3 max-w-[28ch] text-sm leading-6 text-white/75 sm:text-[15px]">
                      {card.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
