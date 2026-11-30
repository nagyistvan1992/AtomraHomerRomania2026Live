import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Flame, Leaf, Star, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import LazyImage from '../components/LazyImage';
import { catalogProducts } from '../data/catalog';
import { getPlaceholderImage, getPreferredImage } from '../utils/imageSources';
import { getSiteUrl } from '../utils/siteConfig';
import { generateBreadcrumbStructuredData, generateFAQStructuredData } from '../utils/seoUtils';

const huProductsMeta: Record<string, { huName: string; huSummary: string; badge: string }> = {
  'pachet-essenza-150g': {
    huName: 'Essenza csomag 150 g + 3 kanóc + üvegpohár',
    huSummary: 'Teljes kezdő- és ajándékcsomag: 150 g 100% szójaviasz gyöngy, 3 pamutkanóc és dekoratív üvegpohár (25–35 óra égés).',
    badge: 'Ajándék szett',
  },
  'pachet-splendore-250g': {
    huName: 'Splendore csomag 250 g + 5 kanóc + dekorpohár',
    huSummary: 'Elegáns ajándékszett 250 g természetes szójaviasz gyönggyel, 5 pamutkanóccal és üvegpohárral (40–55 óra égés).',
    badge: 'Prémium ajándék',
  },
  'granule-box-750g': {
    huName: 'Granule Box 750 g homokgyertya + 10 kanóc',
    huSummary: '1,34 liter 100% szójaviasz gyöngy 10 darab háromféle vastagságú pamutkanóccal — 120–160 óra tiszta, füstmentes égés.',
    badge: 'Bestseller',
  },
  'ceara-nisip-4-5kg-evenimente': {
    huName: 'Esküvői & rendezvény csomag 4,5 kg + 60 kanóc ajándék',
    huSummary: 'Kb. 8 liter természetes szójaviasz gyöngy 9–10 esküvői asztalhoz (30 üveghengerhez), ingyenes országos szállítással.',
    badge: 'Ingyenes szállítás',
  },
};

const faqItems = [
  {
    question: 'Hol kapható homokgyertya (gyöngygyertya) Romániában?',
    answer:
      'Az Atomra Home Romania webáruházból közvetlenül, romániai raktárról rendelhetsz 100% természetes szójaviasz homokgyertyát, 1–2 munkanapos futáros kiszállítással Erdélybe (Kolozsvár, Nagyvárad, Szatmárnémeti, Marosvásárhely, Csíkszereda, Sepsiszentgyörgy) és Románia bármely településére.',
  },
  {
    question: 'Miből készül az Atomra homokgyertya, van-e illata vagy füstje?',
    answer:
      'Az Atomra homokgyertya 100%-ban természetes, növényi szójaviaszból készül paraffin és szintetikus illatanyag nélkül. Teljesen illatmentes és korommentes, így étkezőasztalon, gyerekek mellett vagy allergiások otthonában is biztonságosan használható. Igény esetén 2–4 csepp illóolajjal illatosítható.',
  },
  {
    question: 'Mennyi ideig ég egy 750 g-os Granule Box homokgyertya?',
    answer:
      'A 750 g-os (1,34 literes) Granule Box csomag 10 db pamutkanóccal összesen körülbelül 120–160 óra égési időt biztosít. Egyetlen 6 cm-es kanóc kb. 15–20 órát ég, a megmaradt gyöngyök pedig újra és újra felhasználhatók.',
  },
  {
    question: 'Mennyibe kerül a szállítás Romániában és Erdélyben?',
    answer:
      'A futárszolgálattal történő kiszállítás 1–2 munkanap alatt érkezik meg. 149 Lei feletti rendelés esetén a szállítás teljesen ingyenes (149 Lei alatt 25 Lei), és 14 naptári napos visszaküldési jogot biztosítunk.',
  },
  {
    question: 'Esküvőre és éttermekbe is rendelhető nagy kiszerelésben?',
    answer:
      'Igen! A 4,5 kg-os (~8 literes) rendezvénycsomag 60 ajándék kanóccal (380 Lei, ingyenes szállítással) kényelmesen elegendő 9–10 esküvői asztal dekorálásához (asztalonként 3 üveghengerrel), az esemény után pedig a viasz több mint 70%-a újrahasznosítható.',
  },
];

const HungarianSandWaxLandingPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const featuredSlugs = [
    'granule-box-750g',
    'pachet-essenza-150g',
    'pachet-splendore-250g',
    'ceara-nisip-4-5kg-evenimente',
  ];
  const products = featuredSlugs
    .map((slug) => catalogProducts.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const structuredData = `[${generateBreadcrumbStructuredData([
    { name: 'Főoldal', url: getSiteUrl('/') },
    { name: 'Homokgyertya Romániában', url: getSiteUrl('/homokgyertya-romania') },
  ])},${generateFAQStructuredData(faqItems)}]`;

  return (
    <>
      <SEOHead
        lang="hu"
        title="Homokgyertya & Gyöngygyertya Romániában | 100% Szója | Atomra"
        description="Homokgyertya (gyöngygyertya) 100% természetes szójaviaszból Romániában, 39 Leitől. Füst- és illatmentes, 1–2 napos kiszállítással (149 Lei felett ingyenes)."
        keywords="homokgyertya, homokgyertya hol kapható, homokgyertya Románia, gyöngygyertya Erdély, szójaviasz gyöngygyertya, homokgyertya esküvőre, Atomra Home Romania"
        url={getSiteUrl('/homokgyertya-romania')}
        structuredData={structuredData}
      />

      <div className="luxury-page-bg min-h-screen pt-32 sm:pt-36 md:pt-40">
        {/* Hero */}
        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 text-center sm:px-6 lg:px-10">
            <p className="mb-4 text-sm uppercase tracking-[0.28em] text-slate-500">
              Atomra Home Romania · Erdély &amp; egész Románia
            </p>
            <h1 className="mb-6 text-4xl font-extralight tracking-tight text-slate-900 sm:text-5xl">
              Homokgyertya és gyöngygyertya 100% természetes szójaviaszból Romániában
            </h1>
            <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-slate-600">
              Keresed, hol kapható valódi, 100% növényi szójaviaszból készült homokgyertya Romániában? Az Atomra
              gyöngygyertyákat bármilyen hőálló edénybe töltheted olvasztás nélkül: füstmentesen és illatmentesen égnek,
              1–2 munkanapos kiszállítással Szatmárnémetiből egész Erdélybe és az ország minden pontjára.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/product/granule-box-750g"
                className="rounded-full bg-slate-900 px-8 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Granule Box 750 g megtekintése (98 Lei)
              </Link>
              <Link
                to="/toate-produsele"
                className="rounded-full border border-slate-300 px-8 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
              >
                Összes termék megtekintése
              </Link>
            </div>
          </div>
        </section>

        {/* Trust specs bar */}
        <section className="luxury-section-dark py-10">
          <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-3">
                <Leaf size={18} className="text-emerald-700 flex-shrink-0" />
                <div className="text-xs sm:text-sm font-light text-slate-700">
                  <strong className="block font-medium text-slate-900">100% Szójaviasz</strong>
                  Paraffin- és toxinmentes
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-3">
                <Flame size={18} className="text-amber-600 flex-shrink-0" />
                <div className="text-xs sm:text-sm font-light text-slate-700">
                  <strong className="block font-medium text-slate-900">Füst- &amp; Illatmentes</strong>
                  Hipoallergén, tiszta égés
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-3">
                <CheckCircle2 size={18} className="text-slate-800 flex-shrink-0" />
                <div className="text-xs sm:text-sm font-light text-slate-700">
                  <strong className="block font-medium text-slate-900">15–20 óra / kanóc</strong>
                  Pillanatok alatt megújítható
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-3">
                <Truck size={18} className="text-slate-800 flex-shrink-0" />
                <div className="text-xs sm:text-sm font-light text-slate-700">
                  <strong className="block font-medium text-slate-900">1–2 napos szállítás</strong>
                  149 Lei felett ingyenes RO
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Product Grid */}
        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-10">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 className="mb-3 text-3xl font-extralight tracking-tight text-slate-900">
                Homokgyertya csomagok és árak raktárról
              </h2>
              <p className="font-light leading-7 text-slate-600">
                Minden csomag azonnal elérhető romániai készletről, pamutkanócokkal együtt. Kattints bármelyik termékre a
                részletekért és online rendeléshez.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => {
                const meta = huProductsMeta[product.slug];
                return (
                  <article
                    key={product.slug}
                    className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
                  >
                    <div>
                      <Link to={`/product/${product.slug}`} className="block overflow-hidden">
                        <LazyImage
                          src={getPreferredImage(product.images, getPlaceholderImage())}
                          alt={meta?.huName || product.name}
                          aspectRatio="square"
                          objectFit="cover"
                          className="w-full transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>
                      <div className="p-5">
                        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                          <span className="font-medium text-slate-700">{meta?.badge || 'Atomra'}</span>
                          {product.reviews > 0 && (
                            <span className="inline-flex items-center gap-1 text-slate-700">
                              <Star size={12} className="text-amber-500 fill-current" />
                              {product.rating.toFixed(1)} ({product.reviews})
                            </span>
                          )}
                        </div>
                        <h3 className="text-base font-medium text-slate-900 mb-2 leading-snug">
                          <Link to={`/product/${product.slug}`} className="hover:text-slate-700 transition-colors">
                            {meta?.huName || product.name}
                          </Link>
                        </h3>
                        <p className="text-xs sm:text-sm font-light text-slate-600 leading-relaxed">
                          {meta?.huSummary || product.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-lg font-medium text-slate-900">{product.price} Lei</span>
                        <span className="ml-1.5 text-[11px] text-emerald-700">Raktáron</span>
                      </div>
                      <Link
                        to={`/product/${product.slug}`}
                        className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 transition"
                      >
                        <span>Megnézem</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works + Wedding/Events section */}
        <section className="luxury-section-dark py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-10 grid gap-8 md:grid-cols-2">
            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Hogyan működik a homokgyertya 3 lépésben?</h2>
              <ol className="space-y-3 font-light leading-7 text-slate-600 list-decimal list-inside">
                <li>
                  <strong>Öntsd bele:</strong> töltsd a szójaviasz gyöngyöket bármilyen legalább 8 cm átmérőjű hőálló
                  üveg-, kerámia- vagy kőedénybe.
                </li>
                <li>
                  <strong>Helyezd be a kanócot:</strong> szúrd a pamutkanócot függőlegesen a közepébe úgy, hogy 5–8 mm
                  kilógjon a felszín fölé, majd gyújtsd meg.
                </li>
                <li>
                  <strong>Újítsd meg másodpercek alatt:</strong> kihűlés után emeld ki a kanóc körüli megdermedt korongot,
                  pótold néhány szem gyönggyel — és máris olyan, mint egy vadonatúj gyertya.
                </li>
              </ol>
            </article>

            <article className="luxury-card rounded-lg p-5 sm:p-8">
              <h2 className="mb-4 text-2xl font-light text-slate-900">Homokgyertya esküvőre, keresztelőre és éttermekbe</h2>
              <p className="font-light leading-7 text-slate-600 mb-4">
                Az esküvői asztalokon a hagyományos tömbgyertyák lecsorognak és kormolnak. Az Atomra 100% szójaviasz
                gyöngygyertya teljesen füst- és szagmentes, így nem zavarja az ételek és borok aromáját.
              </p>
              <p className="font-light leading-7 text-slate-600">
                Egyetlen <strong>4,5 kg-os zsák (380 Lei, 60 ajándék kanóccal és ingyenes szállítással)</strong> kényelmesen
                elegendő <strong>9–10 esküvői asztalra</strong> (asztalonként 3 üveghengerrel), felborulás esetén pedig a
                szemcsék automatikusan eloltják a lángot.
              </p>
            </article>
          </div>
        </section>

        {/* FAQ */}
        <section className="luxury-section-light py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-10">
            <div className="mb-10 text-center">
              <h2 className="mb-4 text-3xl font-extralight text-slate-900">Gyakori kérdések a homokgyertyáról</h2>
              <p className="mx-auto max-w-3xl font-light leading-7 text-slate-600">
                Minden fontos tudnivaló a rendelésről, szállításról és a 100% természetes szójaviasz használatáról.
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

        {/* CTA */}
        <section className="luxury-section-dark py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-3 text-center sm:px-6 lg:px-10">
            <h2 className="mb-4 text-3xl font-extralight text-slate-900">Kérdésed van vagy esküvőre rendelnél?</h2>
            <p className="mb-8 font-light leading-7 text-slate-600">
              Írj vagy hívj minket bátran magyarul is a <strong>0751 801 025</strong> számon, és segítünk kiszámolni a
              pontos mennyiséget az edényeidhez vagy az eseményedhez.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/toate-produsele"
                className="rounded-full bg-slate-900 px-8 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Vásárlás a webshopban
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-slate-300 px-8 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
              >
                Kapcsolatfelvétel magyarul is
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HungarianSandWaxLandingPage;
