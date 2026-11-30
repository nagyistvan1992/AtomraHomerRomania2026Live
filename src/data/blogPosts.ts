export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  readTimeMinutes: number;
  publishedAt: string;
  updatedAt: string;
  image: string;
  imageAlt: string;
  quickAnswer: string;
  keywords: string[];
  sections: BlogArticleSection[];
  faqs: Array<{ question: string; answer: string }>;
  recommendedProductSlugs: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'ce-este-ceara-perlata-din-soia-si-cum-functioneaza',
    title: 'Ce este ceara perlată din soia și cum funcționează lumânările reîncărcabile?',
    seoTitle: 'Ce este ceara perlată din soia și cum funcționează | Atomra',
    description:
      'Ghid complet despre ceara perlată (ceară de nisip) 100% naturală din soia: cum se folosește în orice vas, de ce nu scoate fum și cum reîmprospătezi lumânarea în câteva secunde.',
    category: 'Ghid esențial',
    readTimeMinutes: 5,
    publishedAt: '2026-01-15',
    updatedAt: '2026-11-30',
    image: '/products/granule-box/granule-box-06-ceara-perlata-din-soia.webp',
    imageAlt: 'Perle albe de ceară naturală din soia Atomra ținute în palme',
    quickAnswer:
      'Ceara perlată (numită și ceară de nisip) este ceară 100% naturală din soia transformată în granule fine, albe și inodore. Nu necesită topire prealabilă: o torni direct într-un vas termorezistent, introduci un fitil din bumbac în centru și aprinzi. După răcire, scoți discul solidificat format în jurul fitilului și refolosești granulele rămase.',
    keywords: [
      'ceara perlata din soia',
      'ce este ceara de nisip',
      'lumanari perlate reincarcabile',
      'cum functioneaza ceara perlata',
    ],
    sections: [
      {
        heading: 'Cum funcționează sistemul reîncărcabil în 4 pași simpli',
        paragraphs: [
          'Spre deosebire de lumânările clasice turnate în borcan, unde ceara se topește până la pereți și lasă urme greu de curățat, ceara perlată din soia se topește local, doar într-un bazin controlat din jurul fitilului.',
          'Granulele de la marginea vasului acționează ca un izolator termic natural, menținând sticla sau ceramica curată și protejând flacăra.',
        ],
        bullets: [
          'Pasul 1 — Umple: toarnă perlele de ceară din soia într-un vas termorezistent cu diametrul de minimum 8 cm.',
          'Pasul 2 — Inserează: fixează fitilul din bumbac vertical în centru, lăsând 5–8 mm la suprafață.',
          'Pasul 3 — Aprinde: bucură-te de o lumină caldă, curată, fără fum negru și fără parfum sintetic.',
          'Pasul 4 — Reîmprospătează: după răcire, ridică discul solidificat cu fitilul uzat, completează cu câteva perle proaspete și ai o lumânare ca nouă.',
        ],
      },
      {
        heading: 'Ceară perlată din soia vs. lumânări clasice din parafină',
        paragraphs: [
          'Alegerea materialului influențează direct calitatea aerului din încăpere, durata de utilizare și costul pe termen lung.',
        ],
        table: {
          headers: ['Criteriu', 'Ceară perlată Atomra (100% Soia)', 'Lumânare clasică din parafină'],
          rows: [
            ['Origine', '100% vegetală (soia), biodegradabilă', 'Derivat din petrol'],
            ['Fum și funingine', 'Ardere curată, fără fum negru', 'Poate produce fum și funingine'],
            ['Recipient', 'Refolosești orice vas termorezistent', 'Borcan de unică folosință'],
            ['Siguranță la răsturnare', 'Perlele acoperă și sting rapid flacăra', 'Ceara lichidă se poate vărsa'],
            ['Miros', 'Absolut inodoră, hipoalergenică', 'Adesea parfum sintetic intens'],
          ],
        },
      },
      {
        heading: 'De ce tot mai multe persoane aleg varianta fără parfum',
        paragraphs: [
          'Lumânările inodore din ceară naturală de soia pot fi aprinse în grupuri de 3, 5 sau 20 de vase simultan fără să încarce aerul din cameră. Sunt potrivite pentru persoanele sensibile la parfumuri sintetice, familii cu copii sau mese unde aroma mâncării trebuie să rămână nealterată.',
          'Dacă dorești ocazional o notă aromatică discretă, poți adăuga 2–3 picături de ulei esențial în ceara ușor topită din jurul fitilului (după stingere) sau în perlele din imediata apropiere a acestuia.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Se lipește ceara perlată de pereții paharului?',
        answer:
          'Nu, atâta timp cât folosești un vas cu diametrul recomandat pentru grosimea fitilului (minimum 8 cm pentru fitil mic). Ceara se topește doar în centru, iar perlele de pe margine protejează sticla.',
      },
      {
        question: 'Cât arde un singur fitil de 6 cm?',
        answer:
          'Un fitil din bumbac de 6 cm oferă aproximativ 15–20 de ore de ardere, în funcție de curenții de aer și durata fiecărei sesiuni.',
      },
    ],
    recommendedProductSlugs: ['granule-box-750g', 'pachet-essenza-150g', 'pachet-splendore-250g'],
  },
  {
    slug: 'cat-dureaza-750g-ceara-perlata-calcul-ore-ardere',
    title: 'Cât durează 750g de ceară perlată? Calcul exact pe ore și număr de vase',
    seoTitle: 'Cât durează 750g ceară perlată? Calcul ore ardere | Atomra',
    description:
      'Află câte ore arde o cutie Granule Box 750g de ceară perlată din soia, câte vase poți umple și cum optimizezi consumul de ceară pentru cost minim per oră.',
    category: 'Calcul & Consum',
    readTimeMinutes: 4,
    publishedAt: '2026-02-02',
    updatedAt: '2026-11-30',
    image: '/products/granule-box/granule-box-01-principal.webp',
    imageAlt: 'Cutie Granule Box 750g cu ceară perlată naturală din soia și 10 fitile',
    quickAnswer:
      'O cutie Granule Box de 750 g (volum 1,34 litri) cu 10 fitile incluse oferă între 120 și 160 de ore totale de ardere. Cu o singură cutie poți umple complet 4–5 pahare medii de 250–300 ml sau poți reîmprospăta de peste 10 ori același vas decorativ.',
    keywords: [
      'cat tine ceara de nisip',
      'cat dureaza 750g ceara perlata',
      'consum ceara perlata',
      'ore ardere lumanari perlate',
    ],
    sections: [
      {
        heading: 'Câte ore de ardere obții în funcție de gramaj',
        paragraphs: [
          'Consumul real al cerii perlate din soia este de aproximativ 5–6 grame pe oră per fitil standard. Datorită faptului că doar zona centrală se topește, restul perlelor rămân complet intacte și reutilizabile.',
        ],
        table: {
          headers: ['Pachet Atomra', 'Gramaj / Volum', 'Fitile incluse', 'Ore estimate de ardere', 'Recomandat pentru'],
          rows: [
            ['Pachet Essenza', '150 g (~0,27 L)', '3 fitile + pahar', '25 – 35 ore', 'Testare, birou, cadou mic'],
            ['Pachet Splendore', '250 g (~0,45 L)', '5 fitile + pahar', '40 – 55 ore', 'Living, cadou casă nouă'],
            ['Granule Box', '750 g (1,34 L)', '10 fitile (3 mărimi)', '120 – 160 ore', 'Utilizare acasă, multiple vase'],
            ['Sac Evenimente', '4,5 kg (~8 L)', '60 fitile (3 mărimi)', '750 – 950 ore', 'Nunți, botezuri, restaurante'],
          ],
        },
      },
      {
        heading: 'Cum reduci risipa și prelungești durata de viață a cerii',
        paragraphs: [
          'Un avantaj major al lumânărilor perlate este controlul total asupra reîmprospătării. Nu trebuie să arunci niciodată fitilul după o singură seară dacă acesta mai are lungime utilă.',
        ],
        bullets: [
          'Pentru sesiuni scurte (1–2 ore), lasă discul de ceară să se răcească, scurtează capătul ars la 5 mm și reaprinde același fitil de 4–6 ori.',
          'Alege grosimea potrivită a fitilului pentru diametrul vasului: un fitil prea gros consumă mai multă ceară decât este necesar.',
          'Evită plasarea vasului lângă geamuri deschise sau aparate de aer condiționat — curenții accelerează arderea cu până la 30%.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Câtă ceară intră într-un pahar obișnuit de 250 ml?',
        answer:
          'Deoarece perlele de ceară din soia au o densitate de aproximativ 0,56 g/ml, un pahar de 250 ml umplut la 80% necesită în jur de 110–120 g de ceară perlată.',
      },
      {
        question: 'Pot refolosi discul solidificat după ce scot fitilul?',
        answer:
          'Da! Discul solidificat din jurul fitilului este tot ceară pură din soia. Îl poți sfărâma sau așeza pe fundul vasului, acoperindu-l cu un strat curat de perle proaspete.',
      },
    ],
    recommendedProductSlugs: ['granule-box-750g', 'pachet-splendore-250g', 'ceara-nisip-4-5kg-evenimente'],
  },
  {
    slug: 'cum-calculezi-ceara-perlata-pentru-mese-de-nunta-si-evenimente',
    title: 'Cum calculezi cantitatea de ceară perlată pentru 10–30 de mese de nuntă și evenimente',
    seoTitle: 'Calcul ceară perlată pentru mese de nuntă și evenimente | Atomra',
    description:
      'Ghid practic pentru miri, wedding planneri și restaurante: exact câte kilograme de ceară de nisip din soia și câte fitile îți trebuie pentru 10, 20 sau 30 de mese festive.',
    category: 'Nunți & Evenimente',
    readTimeMinutes: 6,
    publishedAt: '2026-03-10',
    updatedAt: '2026-11-30',
    image: '/products/event-bulk-4-5kg/event-bulk-04-masa-eveniment.webp',
    imageAlt: 'Masă festivă de nuntă decorată cu lumânări perlate albe din ceară de soia',
    quickAnswer:
      'Pentru un decor echilibrat cu 3 cilindri de sticlă per masă (diametru 8–10 cm, umpluți pe 8–10 cm înălțime), consumul mediu este de ~450–500 g de ceară perlată per masă. Un sac profesional de 4,5 kg (~8 litri + 60 fitile) acoperă confortabil 9–10 mese cu câte 3 lumânări (27–30 de vase), iar după eveniment recuperezi peste 70% din ceară.',
    keywords: [
      'decor mese nunta lumanari',
      'lumanari perlate nunta',
      'ceara de nisip 4.5 kg evenimente',
      'calcul lumanari nunta',
    ],
    sections: [
      {
        heading: 'Tabel rapid de dimensionare pentru nunți și botezuri',
        paragraphs: [
          'Volumul real necesar depinde de diametrul cilindrilor și de înălțimea stratului de ceară. Pentru un efect vizual elegant fără costuri inutile, nu este nevoie să umpli cilindrii înalți până sus — 8–12 cm de ceară la bază creează un efect dramatic și protejează flacăra de curenți.',
        ],
        table: {
          headers: ['Număr mese', 'Vase (3 / masă)', 'Cantitate recomandată', 'Pachete Atomra sugerate'],
          rows: [
            ['5 – 6 mese', '15 – 18 vase', '2,2 – 3 kg', '3–4 × Granule Box 750g sau 1 × Sac 4,5 kg'],
            ['10 mese', '30 vase', '4,5 kg (8 L)', '1 × Sac Evenimente 4,5 kg (+ 60 fitile cadou)'],
            ['20 mese', '60 vase', '9 kg (16 L)', '2 × Sac Evenimente 4,5 kg (+ 120 fitile)'],
            ['30 mese', '90 vase', '13,5 kg (24 L)', '3 × Sac Evenimente 4,5 kg (+ 180 fitile)'],
          ],
        },
      },
      {
        heading: 'De ce organizatorii de evenimente renunță la lumânările stâlp clasice',
        paragraphs: [
          'La un eveniment de 8–10 ore, lumânările clasice se scurg pe fețele de masă, afumă cilindrii din sticlă și trebuie aruncate după o singură seară. Cu ceara perlată din soia:',
        ],
        bullets: [
          'Montaj rapid: torni granulele în cilindri în câteva minute și fixezi fitilul — fără lipici sau topire.',
          'Zero fum și zero parfum: nu deranjează invitații și nu alterează mirosul preparatelor de la masă.',
          'Curățare instantă: a doua zi scoți doar discul mic din jurul fitilului și torni granulele neatinse înapoi în sac pentru următorul eveniment.',
          'Siguranță reală în sală: dacă un invitat atinge un cilindru și îl răstoarnă, granulele acoperă imediat flacăra.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Cât timp ard lumânările pe parcursul nunții fără să schimb fitilul?',
        answer:
          'Un singur fitil de 6 cm arde continuu 15–20 de ore, acoperind cu ușurință întreaga seară a nunții sau a botezului fără intervenții.',
      },
      {
        question: 'Pot comanda cantități mai mari pentru agenții de decor sau restaurante?',
        answer:
          'Da, livrăm pachete bulk de 4,5 kg în toată România în 1–2 zile lucrătoare, iar pentru comenzi recurente B2B/HoReCa oferim condiții dedicate prin pagina Vânzări Angro.',
      },
    ],
    recommendedProductSlugs: ['ceara-nisip-4-5kg-evenimente', 'fitile-medii-20-buc', 'fitile-mari-20-buc'],
  },
  {
    slug: 'cum-alegi-fitilul-si-vasul-potrivit-pentru-ceara-de-nisip',
    title: 'Cum alegi recipientul și grosimea fitilului (8 cm, 10 cm, 13 cm) pentru ceară de nisip',
    seoTitle: 'Cum alegi fitilul și vasul pentru ceară de nisip | Atomra',
    description:
      'Ghid clar pentru alegerea fitilelor mici, medii sau mari și a recipientelor sigure (sticlă, ceramică, piatră) pentru lumânări perlate din ceară naturală de soia.',
    category: 'Instrucțiuni & Siguranță',
    readTimeMinutes: 4,
    publishedAt: '2026-04-08',
    updatedAt: '2026-11-30',
    image: '/products/granule-box/granule-box-09-tip-fitil.webp',
    imageAlt: 'Ghid de alegere a grosimii fitilului pentru lumânări perlate în funcție de diametrul vasului',
    quickAnswer:
      'Regula de aur pentru ceara perlată din soia este să lași cel puțin 2–3 cm de perle neatinse între piscina de ceară topită și peretele vasului. Folosește Fitile Mici pentru vase de 8+ cm, Fitile Medii pentru vase de 10+ cm și Fitile Mari pentru boluri largi de 13+ cm.',
    keywords: [
      'fitile pentru ceara perlata',
      'cum alegi fitilul potrivit',
      'vase pentru ceara de nisip',
      'diametru recipient lumanare perlata',
    ],
    sections: [
      {
        heading: 'Ghid complet de compatibilitate: diametru vas vs. grosime fitil',
        paragraphs: [
          'Toate fitilele Atomra au lungimea de 6 cm și sunt pre-cerate din bumbac natural, fără plumb. Diferența dintre ele constă în grosimea firului, care determină lățimea bazinului de topire.',
        ],
        table: {
          headers: ['Tip fitil Atomra', 'Diametru minim vas', 'Diametru bazin topire', 'Utilizare ideală'],
          rows: [
            ['Fitile Mici (20 buc)', '8 cm sau mai mare', '~4 – 5 cm', 'Pahare decorative, cilindri îngusti'],
            ['Fitile Medii (20 buc)', '10 cm sau mai mare', '~5 – 6,5 cm', 'Vase medii de living și mese festive'],
            ['Fitile Mari (20 buc)', '13 cm sau mai mare', '~7 – 8 cm', 'Boluri late, centrepieces, vase de podea'],
          ],
        },
      },
      {
        heading: 'Ce tipuri de recipiente poți folosi în siguranță',
        paragraphs: [
          'Libertatea de design este motivul principal pentru care clienții iubesc perlele de ceară. Alege întotdeauna materiale rezistente la căldură și cu bază stabilă:',
        ],
        bullets: [
          'Recomandate: sticlă groasă termorezistentă, ceramică, porțelan, piatră naturală, beton decorativ sau metal.',
          'De evitat: lemn netratat, plastic, hârtie sau recipiente extrem de înguste (sub 7 cm diametru).',
          'Pentru vase foarte late (20+ cm), poți plasa 2–3 fitile simultan la cel puțin 5–6 cm distanță între ele și față de marginea vasului.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Cât de adânc trebuie introdus fitilul în perlele de ceară?',
        answer:
          'Introdu fitilul vertical în centrul stratului de ceară (ideal minimum 5–6 cm adâncime de granule) și lasă aproximativ 5–8 mm din vârf deasupra suprafeței.',
      },
      {
        question: 'Ce se întâmplă dacă pun un fitil prea mare într-un pahar mic?',
        answer:
          'Piscina de ceară topită poate ajunge până la peretele paharului, lipind ceara de sticlă și încălzind excesiv recipientul. Respectarea diametrelor recomandate păstrează vasul rece și curat.',
      },
    ],
    recommendedProductSlugs: ['fitile-mici-20-buc', 'fitile-medii-20-buc', 'fitile-mari-20-buc'],
  },
  {
    slug: 'de-ce-sa-alegi-lumanari-fara-parfum-pentru-mese-festive-si-restaurante',
    title: 'De ce să alegi lumânări fără parfum din ceară de soia pentru mese festive și restaurante',
    seoTitle: 'Lumânări fără parfum din soia pentru mese și restaurante | Atomra',
    description:
      'Descoperă de ce lumânările perlate fără miros din ceară naturală de soia sunt standardul ideal pentru dining, cine romantice, restaurante și invitați sensibili.',
    category: 'Dining & HoReCa',
    readTimeMinutes: 4,
    publishedAt: '2026-05-18',
    updatedAt: '2026-11-30',
    image: '/products/splendore/splendore-02-masa-cozy.webp',
    imageAlt: 'Lumânare perlată fără parfum din ceară naturală de soia pe o masă de cină',
    quickAnswer:
      'La o masă festivă sau într-un restaurant, lumânările parfumate interferează direct cu aroma preparatelor culinare și a vinului și pot provoca disconfort oaspeților sensibili. Ceara perlată 100% naturală din soia fără parfum oferă lumină caldă autentică, zero fum și reîmprospătare în 10 secunde între servicii.',
    keywords: [
      'lumanari fara parfum',
      'lumanari restaurante fara fum',
      'lumanari hipoalergenice din soia',
      'decor masa festiva lumanari',
    ],
    sections: [
      {
        heading: 'Eticheta meselor elegante: lumină caldă fără interferențe olfactive',
        paragraphs: [
          'Somelierii și chefii recomandă întotdeauna lumânări complet inodore pe mesele de dining. Peste 70% din percepția gustului depinde de miros — un parfum artificial de vanilie sau flori lângă un vin roșu sau un fel principal rafinat strică experiența gastronomică.',
          'Lumânările perlate din ceară naturală de soia elimină complet această problemă și pot fi aprinse în număr mare fără să obosească invitații.',
        ],
      },
      {
        heading: 'Avantajele operaționale pentru restaurante, hoteluri și terase (HoReCa)',
        paragraphs: [
          'Pentru managerii de restaurante și săli de evenimente, întreținerea lumânărilor clasice consumă timp valoros între mese: curățarea suporturilor de ceară întărită, înlocuirea pastilelor și eliminarea mirosului de parafină.',
        ],
        bullets: [
          'Aspect impecabil la fiecare client: în 10 secunde scoți discul ars și pui un fitil nou — fiecare masă primește o lumânare vizual nouă.',
          'Cost optimizat pe oră de funcționare: cu sacul de 4,5 kg ai până la 950 de ore de ardere și zero risipă de ceară rămasă pe fundul borcanului.',
          'Siguranță sporită pe mese aglomerate: în caz de lovire accidentală, perlele de soia sting automat flacăra.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Sunt lumânările perlate din soia potrivite pentru persoanele cu alergii sau astm?',
        answer:
          'Da, fiind 100% din ceară vegetală de soia fără parafină și fără uleiuri parfumate sintetice, ard extrem de curat și sunt o alternativă mult mai prietenoasă pentru spațiile interioare.',
      },
      {
        question: 'Pot folosi lumânările perlate și pe terasa unui restaurant?',
        answer:
          'Da — în cilindri mai înalți din sticlă (unde flacăra stă protejată sub marginea superioară a vasului), ceara perlată arde stabil chiar și în adiere ușoară de seară.',
      },
    ],
    recommendedProductSlugs: ['pachet-splendore-250g', 'granule-box-750g', 'ceara-nisip-4-5kg-evenimente'],
  },
];

export const getBlogPostBySlug = (slug: string): BlogPost | undefined =>
  blogPosts.find((post) => post.slug === slug);
