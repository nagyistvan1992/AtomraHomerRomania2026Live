import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getFaqItems } from '../data/faq';

const FAQ = () => {
  const { language } = useLanguage();
  const faqItems = getFaqItems(language);
  const [openItems, setOpenItems] = useState<number[]>(() => (faqItems[0] ? [faqItems[0].id] : []));

  const toggleItem = (id: number) => {
    setOpenItems((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const getContactText = () => {
    if (language === 'ro') {
      return {
        title: 'Nu ai găsit răspunsul căutat?',
        description: 'Echipa noastră este aici să te ajute cu orice întrebare sau nelămurire.',
        email: 'Trimite email',
        call: 'Sună acum',
      };
    }

    if (language === 'hu') {
      return {
        title: 'Nem találtad meg a választ?',
        description: 'Csapatunk itt van, hogy segítsen bármilyen kérdésben vagy problémában.',
        email: 'Email küldése',
        call: 'Hívj most',
      };
    }

    return {
      title: "Didn't find your answer?",
      description: 'Our team is here to help with any questions or concerns.',
      email: 'Send Email',
      call: 'Call Now',
    };
  };

  const contactText = getContactText();

  return (
    <section className="py-14 sm:py-24 lg:py-32 luxury-section-light">
      <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-10">
        <div className="text-center mb-12 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extralight text-slate-900 mb-5 sm:mb-6 tracking-tight">
            {language === 'ro'
              ? 'Întrebări frecvente'
              : language === 'hu'
                ? 'Gyakori kérdések'
                : 'Frequently Asked Questions'}
          </h2>
          <div className="w-16 h-px bg-slate-300 mx-auto mb-5 sm:mb-6"></div>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            {language === 'ro'
              ? 'Găsește răspunsuri la cele mai frecvente întrebări despre ceara perlată din soia Atomra și sistemul nostru reîncărcabil.'
              : language === 'hu'
                ? 'Találj válaszokat a leggyakoribb kérdésekre az Atomra termékekről és az újratölthető rendszerről.'
                : 'Find answers to the most common questions about Atomra pearled soy wax candles and our refillable system.'}
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqItems.map((item) => {
            const isOpen = openItems.includes(item.id);
            const panelId = `faq-answer-${item.id}`;

            return (
              <div
                key={item.id}
                className="luxury-card rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  className="w-full px-4 py-4 sm:px-6 sm:py-5 text-left flex items-center justify-between gap-3 hover:bg-white/40 transition-colors duration-300"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <span className="text-lg sm:text-xl flex-shrink-0" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span className="text-sm sm:text-lg font-light text-slate-900 leading-snug">{item.question}</span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="text-slate-500 flex-shrink-0" size={18} />
                  ) : (
                    <ChevronDown className="text-slate-500 flex-shrink-0" size={18} />
                  )}
                </button>

                <div
                  id={panelId}
                  className={isOpen ? 'px-4 pb-4 sm:px-6 sm:pb-6 block' : 'hidden'}
                >
                  <p className="pl-0 sm:pl-10 text-sm sm:text-base font-light leading-7 text-slate-600">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 sm:mt-12 luxury-card rounded-xl p-5 sm:p-8 text-center">
          <h3 className="mb-3 text-2xl font-light text-slate-900">{contactText.title}</h3>
          <p className="mb-6 text-slate-600 font-light">{contactText.description}</p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="mailto:atomrahomeromania@gmail.com"
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-light tracking-wide text-slate-700 transition-colors duration-300 hover:bg-slate-50"
            >
              {contactText.email}
            </a>
            <a
              href="tel:+40751801025"
              className="rounded-full bg-slate-900 px-6 py-3 text-sm font-light tracking-wide text-white transition-colors duration-300 hover:bg-slate-800"
            >
              {contactText.call}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
