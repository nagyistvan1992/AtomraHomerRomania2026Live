import { useEffect } from 'react';
import SEOHead from '../components/SEOHead';
import {
  BUSINESS_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SITE_NAME,
  getSiteUrl,
} from '../utils/siteConfig';

const formattedAddress = `${BUSINESS_ADDRESS.streetAddress}, ${BUSINESS_ADDRESS.addressLocality}, ${BUSINESS_ADDRESS.addressRegion}, ${BUSINESS_ADDRESS.addressCountry}`;

const structuredData = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Politica de Retur și Livrare | Atomra Home Romania',
  url: getSiteUrl('/refund-policy'),
  description:
    'Informații complete despre livrarea prin curier în România, transportul gratuit peste 149 Lei și dreptul de retur în 14 zile calendaristice.',
  inLanguage: 'ro-RO',
  publisher: {
    '@type': 'Organization',
    name: SITE_NAME,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_ADDRESS.streetAddress,
      addressLocality: BUSINESS_ADDRESS.addressLocality,
      addressRegion: BUSINESS_ADDRESS.addressRegion,
      addressCountry: BUSINESS_ADDRESS.addressCountry,
    },
  },
});

const sections = [
  {
    heading: '1. Dreptul de retragere în 14 zile',
    body: 'Dacă ai comandat ca persoană fizică prin intermediul site-ului nostru, ai dreptul să te retragi din contract în termen de 14 zile calendaristice de la data la care ai intrat în posesia fizică a produselor, fără a fi obligat(ă) să justifici decizia.',
  },
  {
    heading: '2. Cum soliciți un retur',
    body: `Pentru a începe procedura, trimite-ne un email la ${CONTACT_EMAIL} și menționează numărul comenzii, numele folosit la plasarea acesteia, produsele pe care dorești să le returnezi și, dacă este cazul, un cont bancar IBAN pentru rambursarea comenzilor plătite ramburs. Îți confirmăm cererea și pașii următori, de regulă, în 1–2 zile lucrătoare.`,
  },
  {
    heading: '3. Condiții de acceptare a returului',
    body: 'Produsele returnate trebuie să fie în stare bună, fără urme de utilizare peste nivelul necesar pentru o verificare rezonabilă, cu toate accesoriile incluse și, pe cât posibil, în ambalajul original. Dacă produsul este returnat incomplet, deteriorat din culpa clientului sau prezintă urme evidente de folosire, ne rezervăm dreptul de a diminua valoarea rambursată proporțional cu diminuarea valorii comerciale sau de a refuza returul, în cazurile permise de lege.',
  },
  {
    heading: '4. Costurile de retur',
    body: 'Pentru retururile obișnuite exercitate în baza dreptului de retragere, costul transportului de retur este suportat de client. În cazul în care produsul a fost livrat greșit, este deteriorat la livrare sau prezintă un defect de conformitate, costurile aferente returului și, dacă este cazul, ale înlocuirii vor fi suportate de noi.',
  },
  {
    heading: '5. Unde se trimit produsele',
    body: `Retururile se expediază prin curier la adresa: ${formattedAddress}. Recomandăm păstrarea dovezii de expediere până la finalizarea rambursării.`,
  },
  {
    heading: '6. Rambursarea sumelor',
    body: 'După ce primim produsele returnate sau dovada expedierii lor, vom procesa rambursarea fără întârzieri nejustificate, în maximum 14 zile calendaristice. Rambursarea se face, atunci când este posibil, prin aceeași metodă de plată folosită la comandă. Pentru comenzile achitate ramburs, restituirea sumei se face prin transfer bancar. În cazul retragerii din întreaga comandă, putem rambursa și costul livrării standard achitat inițial, conform legislației aplicabile. Costurile suplimentare aferente unei opțiuni de livrare diferite de livrarea standard nu se rambursează.',
  },
  {
    heading: '7. Retur parțial și comenzi multiple',
    body: 'Dacă returnezi doar o parte din produse, rambursarea va acoperi contravaloarea produselor acceptate la retur. Costul inițial al transportului nu se rambursează, de regulă, pentru retururi parțiale, cu excepția situațiilor în care legea prevede altfel.',
  },
  {
    heading: '8. Produse deteriorate, defecte sau expediate eronat',
    body: 'Dacă primești un produs deteriorat, defect sau diferit față de comandă, te rugăm să ne contactezi cât mai repede, ideal în maximum 48 de ore de la livrare, la emailul de mai sus, împreună cu fotografii relevante. Vom analiza situația și vom propune, după caz, înlocuirea produsului, returnarea sumei achitate sau o altă soluție rezonabilă.',
  },
  {
    heading: '9. Excepții și limitări',
    body: 'Nu acceptăm returul produselor realizate la comandă sau personalizate pentru client, al produselor care nu mai pot fi revândute din motive de igienă ori protecție a sănătății după desigilare, precum și al produselor care au fost folosite excesiv sau deteriorate după livrare. Această listă se aplică în limitele permise de legislația în vigoare.',
  },
  {
    heading: '10. Schimburi',
    body: 'În mod obișnuit nu operăm schimburi directe standard. Dacă dorești un alt produs, poți solicita returul produsului inițial și poți plasa o nouă comandă. Pentru produsele expediate greșit sau neconforme, putem oferi înlocuire în funcție de disponibilitatea stocului.',
  },
  {
    heading: '11. Date de contact',
    body: `Pentru orice întrebare legată de retururi și rambursări, ne poți contacta la ${CONTACT_EMAIL}, telefon ${CONTACT_PHONE}, sau la adresa ${formattedAddress}.`,
  },
];

const RefundPolicyPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <SEOHead
        title="Politica de Retur și Livrare | Atomra Home Romania"
        description="Informații complete despre livrarea prin curier în România, transportul gratuit peste 149 Lei și dreptul de retur în 14 zile calendaristice."
        url={getSiteUrl('/refund-policy')}
        structuredData={structuredData}
      />

      <div className="min-h-screen bg-slate-50 pt-32 sm:pt-36 md:pt-40 lg:pt-44">
        <div className="mx-auto max-w-4xl px-3 py-10 sm:px-6 lg:px-10">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-10">
            <div className="mb-8 border-b border-slate-100 pb-8">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-slate-500">
                Informații Clienți
              </p>
              <h1 className="mb-4 text-3xl font-extralight tracking-tight text-slate-900 sm:text-4xl">
                Politica de retur și rambursare
              </h1>
              <p className="max-w-3xl text-base font-light leading-relaxed text-slate-600 sm:text-lg">
                Această pagină explică în mod clar condițiile în care poți returna produsele comandate
                de pe www.atomrahomeromania.ro și modul în care procesăm rambursările. Politica se aplică
                comenzilor plasate online și completează drepturile consumatorului prevăzute de
                legislația aplicabilă.
              </p>
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-light text-slate-600">
                Ultima actualizare: 10 aprilie 2026
              </div>
            </div>

            <div className="mb-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                  Fereastra de retur
                </p>
                <p className="mt-2 text-lg font-light text-slate-900">14 zile calendaristice</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                  Contact retur
                </p>
                <p className="mt-2 break-all text-sm font-light text-slate-900">{CONTACT_EMAIL}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                  Timp rambursare
                </p>
                <p className="mt-2 text-lg font-light text-slate-900">maximum 14 zile</p>
              </div>
            </div>

            <div className="space-y-8">
              {sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="mb-3 text-xl font-light text-slate-900">{section.heading}</h2>
                  <p className="font-light leading-relaxed text-slate-600">{section.body}</p>
                </section>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-slate-200">
              <h2 className="text-xl font-medium text-slate-900 mb-4">Formular Model de Retragere (Conform OUG 34/2014)</h2>
              <p className="text-sm font-light text-slate-600 mb-4">
                (Completează și trimite acest formular doar dacă dorești să te retragi din contract)
              </p>
              <div className="p-4 sm:p-6 bg-slate-50 rounded-xl border border-slate-200 text-sm font-light text-slate-700 space-y-3 leading-relaxed">
                <p><strong>Către:</strong> ATOMRA HOME ROMANIA ({CONTACT_EMAIL} / {formattedAddress})</p>
                <p>Vă informez prin prezenta cu privire la retragerea mea din contractul referitor la vânzarea următoarelor produse:</p>
                <p>- Produse comandate: _____________________________________________</p>
                <p>- Comandate la data / Primite la data: _____________________________</p>
                <p>- Numele consumatorului: __________________________________________</p>
                <p>- Adresa consumatorului: ________________________________________</p>
                <p>- Cont IBAN pentru restituire (dacă plata s-a făcut ramburs): ____________________</p>
                <p>- Data: _______________</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RefundPolicyPage;
