import { useEffect } from 'react';
import SEOHead from '../components/SEOHead';
import { useLanguage, type Language } from '../context/LanguageContext';
import { getSiteUrl } from '../utils/siteConfig';

type LegalVariant = 'privacy' | 'terms';

type LegalInfoPageProps = {
  variant: LegalVariant;
};

type LegalPageContent = {
  title: string;
  intro: string;
  sections: Array<{ heading: string; body: string }>;
};

const PAGE_CONTENT: Record<Language, Record<LegalVariant, LegalPageContent>> = {
  ro: {
    privacy: {
      title: 'Politica de confidențialitate',
      intro: 'Colectăm doar datele necesare pentru procesarea comenzilor, comunicarea cu clienții și livrarea produselor.',
      sections: [
        {
          heading: 'Ce date folosim',
          body: 'Numele, emailul, telefonul, adresa de livrare și detaliile comenzii sunt folosite strict pentru relaționarea comercială și pentru a-ți trimite produsele.'
        },
        {
          heading: 'Cum protejăm datele',
          body: 'Datele sunt tratate confidențial, iar accesul la ele este limitat la procesele necesare pentru operarea magazinului, facturare și suport.'
        },
        {
          heading: 'Solicitări legate de date',
          body: 'Pentru întrebări legate de prelucrarea datelor sau pentru actualizarea informațiilor tale, ne poți contacta direct prin pagina de contact.'
        }
      ]
    },
    terms: {
      title: 'Termeni și condiții',
      intro: 'Prin plasarea unei comenzi pe site, confirmi că datele oferite sunt corecte și că ai citit condițiile generale ale procesului de achiziție.',
      sections: [
        {
          heading: 'Comenzi și livrare',
          body: 'Comenzile sunt procesate în ordinea primirii, iar termenii de livrare pot varia în funcție de disponibilitatea produselor și de localitate (de regulă 1–2 zile lucrătoare în România).'
        },
        {
          heading: 'Prețuri și plată',
          body: 'Prețurile afișate pe site sunt exprimate în Lei (RON). Plata se poate face online cu cardul sau la livrare (ramburs), conform opțiunilor active în checkout.'
        },
        {
          heading: 'Suport clienți',
          body: 'Dacă ai nevoie de clarificări privind o comandă, retur sau disponibilitate, ne poți scrie folosind datele de contact afișate pe site.'
        }
      ]
    }
  },
  hu: {
    privacy: {
      title: 'Adatvédelmi tájékoztató',
      intro: 'Csak a rendelések feldolgozásához, az ügyfélkapcsolathoz és a kiszállítás megszervezéséhez szükséges adatokat kezeljük.',
      sections: [
        {
          heading: 'Milyen adatokat kezelünk',
          body: 'A nevet, email-címet, telefonszámot, szállítási címet és a rendelés adatait kizárólag a vásárlás lebonyolításához használjuk.'
        },
        {
          heading: 'Adatvédelem',
          body: 'Az adatokat bizalmasan kezeljük, és csak azok a folyamatok férnek hozzá, amelyek a rendelések, a számlázás vagy az ügyfélszolgálat miatt szükségesek.'
        },
        {
          heading: 'Kapcsolatfelvétel',
          body: 'Ha adatkezeléssel kapcsolatos kérdésed van, vagy módosítani szeretnéd az adataidat, vedd fel velünk a kapcsolatot az oldalon megadott elérhetőségeken.'
        }
      ]
    },
    terms: {
      title: 'Felhasználási feltételek',
      intro: 'A rendelés elküldésével megerősíted, hogy a megadott adatok helyesek, és elfogadod a vásárláshoz kapcsolódó általános feltételeket.',
      sections: [
        {
          heading: 'Rendelés és szállítás',
          body: 'A rendeléseket beérkezési sorrendben dolgozzuk fel, a szállítási idő pedig a termékek elérhetőségétől és a célterülettől függően általában 1–2 munkanap Romániában.'
        },
        {
          heading: 'Árak és fizetés',
          body: 'Az oldalon feltüntetett árak Lei (RON) pénznemben értendők. A fizetés a pénztárban elérhető módokkal (online kártya vagy utánvét) történik.'
        },
        {
          heading: 'Ügyfélszolgálat',
          body: 'Ha kérdésed van a rendeléseddel, az elállással vagy a készlettel kapcsolatban, írj nekünk a weboldalon feltüntetett elérhetőségeken.'
        }
      ]
    }
  },
  en: {
    privacy: {
      title: 'Privacy policy',
      intro: 'We only collect the information needed to process orders, communicate with customers, and arrange delivery.',
      sections: [
        {
          heading: 'What data we use',
          body: 'Your name, email, phone number, delivery address, and order details are used only for fulfilling purchases and customer communication.'
        },
        {
          heading: 'How we protect it',
          body: 'Data is handled confidentially and access is limited to the processes required for store operations, invoicing, and support.'
        },
        {
          heading: 'Questions about your data',
          body: 'If you need information about your data or want details updated, you can contact us directly through the contact page.'
        }
      ]
    },
    terms: {
      title: 'Terms and conditions',
      intro: 'By placing an order, you confirm that the information you provide is accurate and that you accept the general purchase conditions.',
      sections: [
        {
          heading: 'Orders and delivery',
          body: 'Orders are processed in the order received, and delivery timing may vary depending on product availability and destination.'
        },
        {
          heading: 'Pricing and payment',
          body: 'Prices displayed on the site are listed in Lei. Payment is completed using the checkout methods available at the time of purchase.'
        },
        {
          heading: 'Customer support',
          body: 'If you need help with an order, return, or stock question, you can reach out using the contact details shown on the website.'
        }
      ]
    }
  }
};

const LegalInfoPage = ({ variant }: LegalInfoPageProps) => {
  const { language } = useLanguage();
  const pageContent = PAGE_CONTENT[language][variant];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <SEOHead
        title={`${pageContent.title} | Atomra Home Romania`}
        description={pageContent.intro}
        url={getSiteUrl(variant === 'privacy' ? '/privacy-policy' : '/terms')}
        noindex
      />

      <div className="min-h-screen bg-slate-50 pt-32 sm:pt-36 md:pt-40 lg:pt-44">
        <div className="mx-auto max-w-4xl px-6 py-10 sm:px-8 lg:px-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
            <h1 className="mb-4 text-3xl font-extralight tracking-tight text-slate-900 sm:text-4xl">
              {pageContent.title}
            </h1>
            <p className="mb-8 max-w-3xl text-base font-light leading-relaxed text-slate-600 sm:text-lg">
              {pageContent.intro}
            </p>

            <div className="space-y-8">
              {pageContent.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="mb-3 text-xl font-light text-slate-900">{section.heading}</h2>
                  <p className="font-light leading-relaxed text-slate-600">{section.body}</p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LegalInfoPage;
