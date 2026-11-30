import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import SEOHead from '../components/SEOHead';
import Hero from '../components/Hero';
import StorefrontOverview from '../components/StorefrontOverview';
import HowItWorks from '../components/HowItWorks';
import CategoryGallery from '../components/CategoryGallery';
import WhyFoton from '../components/WhyFoton';
import Reviews from '../components/Reviews';
import FAQ from '../components/FAQ';
import AnswerHighlights from '../components/AnswerHighlights';
import IntentGuides from '../components/IntentGuides';
import ComparisonGuides from '../components/ComparisonGuides';
import { getSiteUrl } from '../utils/siteConfig';
import {
  generateFAQStructuredData,
  generateOnlineStoreStructuredData,
  generateOrganizationStructuredData,
  generateWebsiteStructuredData,
} from '../utils/seoUtils';
import { getFaqItems } from '../data/faq';

const HomePage = () => {
  const { language } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const getLocalizedSEO = () => {
    const seoData = {
      ro: {
        title: 'Atomra Home Romania | Ceară Perlată din Soia & Lumânări Perlate',
        description:
          'Descoperă ceara perlată 100% naturală din soia Atomra. Lumânări perlate reîncărcabile, fără parfum și fără fum, pentru casă, cadouri și evenimente. Livrare rapidă în România.',
        keywords:
          'ceară perlată, ceară de nisip, lumânări perlate, ceară naturală din soia, lumânări reîncărcabile, rezerve ceară naturală, lumânări fără parfum, lumânări hipoalergenice, cadou lumânare naturală, decor mese nuntă lumânări, România',
      },
      hu: {
        title: 'Atomra Home Romania | Gyöngyviasz & Újratölthető Szójaviasz Gyertyák',
        description:
          'Fedezd fel az Atomra 100% természetes szójaviasz gyöngygyertyákat. Illatmentes, füstmentes és újratölthető megoldás otthonra, ajándékba és eseményekre.',
        keywords:
          'gyöngyviasz, homokviasz, természetes szójaviasz gyertya, újratölthető gyertya, fenntartható gyertya, Románia',
      },
      en: {
        title: 'Atomra Home Romania | Pearled Soy Wax & Refillable Candles',
        description:
          'Discover Atomra 100% natural pearled soy wax candles. Unscented, clean-burning, and refillable sand wax for home decor, gifts, and weddings across Romania.',
        keywords:
          'pearled wax candle, sand wax, natural soy wax candles, refillable candles, unscented event candles, Romania',
      },
    };

    return seoData[language];
  };

  const seo = getLocalizedSEO();
  const faqStructuredData = generateFAQStructuredData(
    getFaqItems(language).map((item) => ({ question: item.question, answer: item.answer }))
  );
  const homeStructuredData = `[${generateWebsiteStructuredData()},${generateOrganizationStructuredData()},${generateOnlineStoreStructuredData()},${faqStructuredData}]`;

  return (
    <div className="luxury-page-bg luxury-floating-elements min-h-screen">
      <SEOHead
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        url={getSiteUrl('/')}
        structuredData={homeStructuredData}
        preloadImages={['/hero-mobile.webp', '/hero-desktop.webp']}
      />

      <div className="fixed inset-0 pointer-events-none z-0 hidden overflow-hidden md:block">
        <div className="absolute top-20 left-10 w-1 h-1 rounded-full bg-slate-300/20 animate-luxury-float"></div>
        <div
          className="absolute top-40 right-20 h-0.5 w-0.5 rounded-full bg-slate-200/30 animate-luxury-float"
          style={{ animationDelay: '2s' }}
        ></div>
        <div
          className="absolute top-60 left-1/3 h-0.5 w-0.5 rounded-full bg-slate-300/25 animate-luxury-float"
          style={{ animationDelay: '4s' }}
        ></div>
        <div
          className="absolute bottom-40 right-1/3 h-1 w-1 rounded-full bg-slate-200/20 animate-luxury-float"
          style={{ animationDelay: '1s' }}
        ></div>
        <div
          className="absolute bottom-60 left-1/4 h-0.5 w-0.5 rounded-full bg-slate-300/30 animate-luxury-float"
          style={{ animationDelay: '3s' }}
        ></div>
        <div
          className="absolute top-1/2 right-10 h-0.5 w-0.5 rounded-full bg-slate-200/25 animate-luxury-float"
          style={{ animationDelay: '5s' }}
        ></div>
      </div>

      <div className="relative z-10">
        <Hero />
        <StorefrontOverview />
        <div className="luxury-section-dark">
          <HowItWorks />
        </div>
        <div className="luxury-section-light">
          <CategoryGallery />
        </div>
        <div className="luxury-section-light">
          <WhyFoton />
        </div>
        <div className="luxury-section-dark">
          <Reviews />
        </div>
        <div className="luxury-section-light">
          <FAQ />
        </div>
        <AnswerHighlights />
        <IntentGuides />
        <ComparisonGuides />
      </div>
    </div>
  );
};

export default HomePage;
