import type { Language } from '../context/LanguageContext';

export interface FaqItem {
  id: number;
  icon: string;
  question: string;
  answer: string;
}

const FAQ_CONTENT: Record<Language, FaqItem[]> = {
  ro: [
    {
      id: 1,
      icon: '🔥',
      question: 'Ce sunt lumânările perlate (ceară perlată sau ceară de nisip)?',
      answer:
        'Lumânările perlate de la Atomra Home Romania sunt realizate din ceară perlată 100% naturală din soia cu granulație fină. Nu conțin parfumuri sintetice sau parafină și îți permit să torni cantitatea dorită în orice recipient termorezistent pentru o lumânare reîncărcabilă nouă de fiecare dată.',
    },
    {
      id: 2,
      icon: '🌿',
      question: 'De ce să alegi o lumânare naturală din ceară perlată de soia?',
      answer:
        'O lumânare naturală din ceară de soia Atomra oferă ardere 100% curată, fără fum negru și fără parfumuri iritante. Este hipoalergenică, sigură pentru casă și familie, fiind ideală pentru living, dormitor, mese festive sau seri relaxante.',
    },
    {
      id: 3,
      icon: '🎁',
      question: 'Care sunt cele mai inspirate idei de cadou cu lumânări perlate?',
      answer:
        'Dacă cauți idei de cadou elegante, seturile Atomra Pachet Essenza (150g), Pachet Splendore (250g) cu pahar decorativ și Granule Box (750g) sunt alegerea ideală pentru casă nouă, aniversări, nunți sau sărbători.',
    },
    {
      id: 4,
      icon: '✨',
      question: 'De ce o lumânare perlată cadou este alegerea ideală?',
      answer:
        'O lumânare perlată cadou este un dar memorabil și sustenabil. Spre deosebire de lumânările clasice care se ard și se aruncă, o lumânare perlată permite reutilizarea recipientului la infinit adăugând un nou strat de ceară din soia și un fitil proaspăt.',
    },
    {
      id: 5,
      icon: '🌱',
      question: 'Produsele sunt eco și sigure?',
      answer:
        'Da, produsele noastre sunt gândite pentru un consum responsabil. Ceara de nisip este 100% vegetală din soia, biodegradabilă și fără substanțe toxice, iar fitilele sunt din bumbac natural pre-cerat.',
    },
    {
      id: 6,
      icon: '🛒',
      question: 'Cum plasez o comandă?',
      answer:
        'Poți plasa o comandă direct pe site. Adaugă produsele dorite în coș, completează datele de livrare și alege plata la livrare (ramburs) sau plata cu cardul online.',
    },
    {
      id: 7,
      icon: '🚚',
      question: 'În cât timp ajunge comanda în România?',
      answer:
        'Livrarea se face prin curier rapid în 1–2 zile lucrătoare oriunde în România. Oferim transport gratuit pentru comenzi peste 149 Lei (25 Lei sub acest prag).',
    },
    {
      id: 8,
      icon: '❓',
      question: 'Ai alte întrebări?',
      answer:
        'Dacă ai alte întrebări sau ai nevoie de ajutor, ne poți contacta prin email sau telefon. Echipa noastră este aici să te ajute.',
    },
  ],
  hu: [
    {
      id: 1,
      icon: '🔥',
      question: 'Mi az a homokviasz (gyöngygyertya)?',
      answer:
        'A homokviasz 100% természetes szójaviasz, finom szemcsés textúrával. Nem tartalmaz szintetikus illatanyagokat vagy paraffint, és biológiailag lebomló.',
    },
    {
      id: 2,
      icon: '💡',
      question: 'Hogyan használd az Atomra gyertyákat?',
      answer:
        'Öntsd a szójaviasz gyöngyöket a kívánt hőálló tartóba, helyezz egy kanócot a közepére, majd gyújtsd meg. Amikor elfogyott, új gyöngyökkel újratölthető.',
    },
    {
      id: 3,
      icon: '♻️',
      question: 'Újrahasználható a viasz?',
      answer:
        'Igen. A szójaviasz gyöngyök többször is újrahasználhatók, így fenntartható és gazdaságos megoldást jelentenek.',
    },
    {
      id: 4,
      icon: '🎁',
      question: 'Ajándékba adhatók az Atomra gyertyák?',
      answer:
        'Igen, az Atomra gyertyák kifejezetten jó ajándékötletek elegáns megjelenésük és különleges, újratölthető koncepciójuk miatt.',
    },
    {
      id: 5,
      icon: '🌱',
      question: 'Környezetbarátok és biztonságosak a termékek?',
      answer:
        'Igen, a termékeink környezettudatosabb használatra készülnek. A homokviasz 100% növényi eredetű szójaviasz, a kanócok természetes pamutból készülnek.',
    },
    {
      id: 6,
      icon: '🛒',
      question: 'Hogyan rendelhetek?',
      answer:
        'Közvetlenül a weboldalon rendelhetsz. Tedd kosárba a termékeket, töltsd ki a szállítási adatokat, és válassz utánvétes vagy online kártyás fizetést.',
    },
    {
      id: 7,
      icon: '🚚',
      question: 'Mennyi idő alatt érkezik meg a rendelés Romániában?',
      answer:
        'A kiszállítás gyorsfutárral 1–2 munkanapon belül történik Románia egész területén. 149 Lei feletti rendelés esetén a szállítás ingyenes (alatta 25 Lei).',
    },
    {
      id: 8,
      icon: '❓',
      question: 'Van más kérdésed?',
      answer: 'Ha további kérdéseid vannak, írj nekünk vagy hívj fel bennünket, és segítünk.',
    },
  ],
  en: [
    {
      id: 1,
      icon: '🔥',
      question: 'What is sand wax?',
      answer:
        'Sand wax is 100% natural soy wax with a fine granular texture. It contains no synthetic fragrances or paraffin and is biodegradable.',
    },
    {
      id: 2,
      icon: '💡',
      question: 'How do I use Atomra candles?',
      answer:
        "It's very simple. Pour the soy wax pearls into your desired heat-resistant container, add a cotton wick in the center, and light it. When the wax is consumed, simply add new pearls to refresh your candle.",
    },
    {
      id: 3,
      icon: '♻️',
      question: 'Can the wax be reused?',
      answer:
        "Yes. Sand wax can be reused multiple times. After it's consumed, remove the cooled disc and add new pearls or replace the wick to start fresh.",
    },
    {
      id: 4,
      icon: '🎁',
      question: 'Can Atomra candles be given as gifts?',
      answer:
        'Absolutely. Atomra candles make perfect gifts thanks to their elegant design and refillable concept. We offer gift sets with glass vessels as well as event packs.',
    },
    {
      id: 5,
      icon: '🌱',
      question: 'Are the products eco-friendly and safe?',
      answer:
        'Yes, our products support responsible everyday use. Our sand wax is 100% plant-based soy wax, biodegradable and toxin-free, while the wicks are made from natural cotton.',
    },
    {
      id: 6,
      icon: '🛒',
      question: 'How do I place an order?',
      answer:
        'You can place an order directly on our website. Add your desired products to the cart, fill in your delivery details, and choose Cash on Delivery or online card payment.',
    },
    {
      id: 7,
      icon: '🚚',
      question: 'How long does delivery take?',
      answer:
        'Orders are delivered via express courier in 1–2 business days anywhere in Romania. We offer free shipping for orders over 149 Lei (25 Lei below 149 Lei).',
    },
    {
      id: 8,
      icon: '❓',
      question: 'Have other questions?',
      answer:
        'If you have other questions or need assistance, contact us by email or phone and our team will be happy to help.',
    },
  ],
};

export const getFaqItems = (language: Language) => FAQ_CONTENT[language];
