export interface CatalogCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface CatalogProduct {
  id: string;
  name: string;
  slug: string;
  price: number;
  rating: number;
  reviews: number;
  category_id: string;
  category: string;
  category_slug: string;
  description: string;
  long_description: string;
  features: string[];
  images: string[];
  image_alt_texts: string[];
  tags: string[];
  in_stock: boolean;
  created_at: string;
  updated_at: string;
  stripe_price_id?: string;
  stripe_mode?: 'payment' | 'subscription';
  seo_title?: string;
  seo_description?: string;
}

export const catalogCategories: CatalogCategory[] = [
  {
    id: 'home-collection',
    name: 'Home Collection',
    slug: 'home-collection',
    description:
      'Transformă-ți spațiul de locuit cu colecția noastră de lumânări perlate din ceară naturală de soia. Fără parfum sintetic, curate și reîncărcabile în orice recipient.',
    image: '/home-category-home.webp',
    sort_order: 1,
    created_at: '2025-06-23T15:02:19.197935+00:00',
    updated_at: '2026-11-30T10:00:00+02:00',
  },
  {
    id: 'events-collection',
    name: 'Events Collection',
    slug: 'events-collection',
    description:
      'Ceară perlată din soia pentru nunți, botezuri și mese festive. Fără fum și fără parfum, pentru a nu interfera cu preparatele și florile de pe masă.',
    image: '/home-category-events.webp',
    sort_order: 2,
    created_at: '2025-06-23T15:02:19.197935+00:00',
    updated_at: '2026-11-30T10:00:00+02:00',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    slug: 'accessories',
    description:
      'Fitile pre-cerate din bumbac în 3 grosimi pentru lumânări perlate. Tot ce ai nevoie pentru o ardere stabilă și reîmprospătarea rapidă a recipientelor.',
    image: '/accessories-category.webp',
    sort_order: 3,
    created_at: '2025-06-23T15:02:19.197935+00:00',
    updated_at: '2026-11-30T10:00:00+02:00',
  },
];

export const catalogProducts: CatalogProduct[] = [
  {
    id: 'granule-box-750g',
    name: 'Ceară de nisip „Granule Box” 750g + 10 fitile | Lumânare Perlată din Soia',
    slug: 'granule-box-750g',
    seo_title: 'Ceară de Nisip Granule Box 750g (98 Lei) | Atomra Home',
    seo_description:
      '98 Lei · 750 g ceară perlată & granulată 100% din soia + 10 fitile incluse (120–160 ore ardere). Fără fum, fără parfum. Livrare 1–2 zile în România.',
    price: 98,
    rating: 4.9,
    reviews: 85,
    category_id: 'home-collection',
    category: 'Home Collection',
    category_slug: 'home-collection',
    description:
      'Ceară de nisip (lumânare perlată) 100% naturală din soia, 750 g cu 10 fitile incluse. Textura perlată albă îți permite să creezi lumânări elegante în orice recipient termorezistent. Absolut inodoră și hipoalergenică, ideală pentru casă, decor și cadouri rafinate.',
    long_description:
      'Cutia „Granule Box” conține 750 grame de ceară perlată naturală din soia, cu un volum de 1,34 litri, și 10 fitile din bumbac oferite cadou.\n\nLungimea fiecărui fitil este de 6 cm; diferă doar grosimea lor:\n\n• Fitilele MICI — ideale pentru vase cu diametrul de 8 cm sau mai mare\n• Fitilele MEDII — recomandate pentru vase cu diametrul de 10 cm și mai mare\n• Fitilele MARI — potrivite pentru vase cu diametrul de 13 cm și mai mare\n\nAvantaje:\n\nCeara perlată Atomra este 100% naturală din soia, vegetală și biodegradabilă, fără parafină sau aditivi chimici. Este complet inodoră, astfel încât poți aprinde mai multe lumânări simultan la masă fără mirosuri grele sau poți adăuga câteva picături din uleiul tău preferat lângă fitil. Arde curat, fără fum negru, și îți permite să refolosești recipientele tale preferate. Flacăra rămâne protejată în interiorul vasului, iar la răsturnare accidentală granulele sting rapid focul.',
    features: [
      '750 g ceară perlată 100% naturală din soia',
      '10 fitile din bumbac incluse, în 3 grosimi',
      'Volum generos: 1,34 litri',
      'Inodoră și hipoalergenică, fără parfum sintetic',
      'Ardere curată și uniformă, fără fum negru',
      'Reutilizabilă — reîmprospătezi orice recipient',
      'Siguranță sporită: granulele sting flacăra la răsturnare',
      'Ideală pentru decor de casă și cadouri',
    ],
    images: [
      '/products/granule-box/granule-box-01-principal.webp',
      '/products/granule-box/granule-box-02-decor-camera.webp',
      '/products/granule-box/granule-box-03-decor-masa.webp',
      '/products/granule-box/granule-box-04-decor-vas-ceara-naturala.webp',
      '/products/granule-box/granule-box-05-lumanare-vas-ceara-perlata.webp',
      '/products/granule-box/granule-box-06-ceara-perlata-din-soia.webp',
      '/products/granule-box/granule-box-07-comparatie-traditionala-vs-perlata.webp',
      '/products/granule-box/granule-box-08-pachet.webp',
      '/products/granule-box/granule-box-09-tip-fitil.webp',
      '/products/granule-box/granule-box-10-idee-decor.webp',
    ],
    image_alt_texts: [
      'Ceară de nisip Granule Box 750g din soia naturală — ambalaj Atomra Home Romania',
      'Decor living cu lumânare perlată albă din ceară naturală de soia',
      'Aranjament de masă cu lumânare perlată în recipient din sticlă',
      'Vas decorativ cu perle de ceară naturală din soia și fitile multiple',
      'Lumânare perlată aprinsă în vas transparent',
      'Textură fină de ceară perlată naturală din soia ținută în palme',
      'Comparație între lumânare clasică din parafină și ceară perlată reîncărcabilă',
      'Pachet Granule Box 750g pregătit pentru cadou',
      'Ghid de alegere a grosimii fitilelor (mici, medii, mari) în funcție de diametrul vasului',
      'Idee de decor interior cu vase diferite umplute cu ceară de nisip',
    ],
    tags: ['Bestseller', '100% Soia'],
    in_stock: true,
    created_at: '2025-06-23T13:58:59.213774+00:00',
    updated_at: '2026-11-30T10:00:00+02:00',
    stripe_price_id: 'price_1RdYCDBEuvxC28exjGFvxgwu',
    stripe_mode: 'payment',
  },
  {
    id: 'pachet-essenza-150g',
    name: 'Lumânare Perlată Pachet Essenza 150g + 3 fitile + Pahar Decorativ',
    slug: 'pachet-essenza-150g',
    seo_title: 'Pachet Essenza 150g + Pahar & 3 Fitile (39 Lei) | Atomra',
    seo_description:
      '39 Lei · Set cadou complet: 150 g ceară perlată 100% din soia, pahar decorativ din sticlă și 3 fitile. Ardere curată fără fum. Livrare 1–2 zile.',
    price: 39,
    rating: 4.8,
    reviews: 67,
    category_id: 'home-collection',
    category: 'Home Collection',
    category_slug: 'home-collection',
    description:
      'Set complet pentru o atmosferă intimă și relaxantă: 150 g ceară perlată 100% naturală din soia, 3 fitile din bumbac și un pahar decorativ din sticlă. Gata de aprins sau de oferit cadou.',
    long_description:
      'Pachetul Essenza este setul esențial de pornire pentru a descoperi lumânările perlate din ceară naturală de soia. Include 150 g de ceară de nisip albă, 3 fitile din bumbac și un pahar decorativ elegant.\n\nLungimea fiecărui fitil este de 6 cm; diferă doar grosimea lor:\n\n• Fitilele MICI — ideale pentru vase cu diametrul de 8 cm sau mai mare\n• Fitilele MEDII — recomandate pentru vase cu diametrul de 10 cm și mai mare\n• Fitilele MARI — potrivite pentru vase cu diametrul de 13 cm și mai mare\n\nAvantaje:\n\nCeara naturală din soia este 100% vegetală, inodoră și hipoalergenică, fără parafină sau fum negru. Poți reutiliza paharul decorativ inclus la nesfârșit, completând cu granule proaspete și un fitil nou ori de câte ori dorești o lumânare ca nouă. Granulele protejează vasul și sting automat flacăra în cazul unei răsturnări accidentale.',
    features: [
      '150 g ceară perlată 100% naturală din soia',
      '3 fitile din bumbac incluse',
      'Pahar decorativ din sticlă inclus',
      'Inodoră și hipoalergenică — ardere curată fără fum',
      'Recipient reutilizabil cu sistem de reumplere',
      'Cadou elegant, gata de oferit',
      'Ideală pentru noptieră, birou sau spații cozy',
    ],
    images: [
      '/products/essenza/essenza-01-pachet.webp',
      '/products/essenza/essenza-02-lumanare-eco-friendly.webp',
      '/products/essenza/essenza-03-pahar-ceara-naturala-perlata.webp',
      '/products/essenza/essenza-04-comparatie-traditionala-vs-perlata.webp',
    ],
    image_alt_texts: [
      'Pachet Essenza 150g — ceară perlată naturală din soia cu pahar decorativ',
      'Lumânare perlată Essenza aprinsă în decor de seară',
      'Pahar decorativ din sticlă umplut cu perle de ceară din soia',
      'Comparație între lumânare tradițională și lumânare perlată reîncărcabilă Atomra',
    ],
    tags: ['Set complet', 'Cadou'],
    in_stock: true,
    created_at: '2025-06-23T14:09:52.773578+00:00',
    updated_at: '2026-11-30T10:00:00+02:00',
    stripe_price_id: 'price_1Rf1pxBEuvxC28exFiVi4VgX',
    stripe_mode: 'payment',
  },
  {
    id: 'pachet-splendore-250g',
    name: 'Lumânare Perlată Pachet Splendore 250g + 5 fitile + Pahar Decorativ',
    slug: 'pachet-splendore-250g',
    seo_title: 'Pachet Splendore 250g + Pahar & 5 Fitile (59 Lei) | Atomra',
    seo_description:
      '59 Lei · Set cadou premium: 250 g ceară perlată 100% din soia, pahar decorativ și 5 fitile. Fără parfum, fără fum, reutilizabil. Livrare 1–2 zile.',
    price: 59,
    rating: 4.9,
    reviews: 92,
    category_id: 'home-collection',
    category: 'Home Collection',
    category_slug: 'home-collection',
    description:
      'Set cadou rafinat pentru un decor de impact: 250 g ceară perlată 100% naturală din soia, 5 fitile din bumbac și un pahar decorativ generos. Ardere curată, inodoră și reutilizabilă.',
    long_description:
      'Pachetul Splendore este conceput pentru cei care își doresc o prezență vizuală mai amplă și mai multe ore de ardere. Conține 250 g de ceară perlată naturală din soia, 5 fitile și un pahar decorativ elegant.\n\nLungimea fiecărui fitil este de 6 cm; diferă doar grosimea lor:\n\n• Fitilele MICI — ideale pentru vase cu diametrul de 8 cm sau mai mare\n• Fitilele MEDII — recomandate pentru vase cu diametrul de 10 cm și mai mare\n• Fitilele MARI — potrivite pentru vase cu diametrul de 13 cm și mai mare\n\nAvantaje:\n\nFabricată 100% din ceară naturală de soia, fără parafină și fără parfum sintetic, ceara perlată Splendore arde curat și uniform. Paharul poate fi reîmprospătat în câteva secunde schimbând doar fitilul și completând stratul superior de perle — o alegere excelentă pentru cadouri de casă nouă, aniversări sau seri relaxante.',
    features: [
      '250 g ceară perlată premium 100% naturală din soia',
      '5 fitile din bumbac incluse',
      'Pahar decorativ inclus',
      'Fără parfum sintetic și fără fum negru',
      'Sistem reîncărcabil — vasul rămâne mereu curat',
      'Siguranță sporită: granulele sting focul la răsturnare',
      'Ideală pentru cadouri premium și decor de living',
    ],
    images: [
      '/products/splendore/splendore-01-pachet.webp',
      '/products/splendore/splendore-02-masa-cozy.webp',
      '/products/splendore/splendore-03-lumanare-decorativa.webp',
      '/products/splendore/splendore-04-comparatie-traditionala-vs-perlata.webp',
    ],
    image_alt_texts: [
      'Pachet Splendore 250g cu ceară perlată din soia și pahar decorativ',
      'Lumânare perlată Splendore așezată pe o masă cozy de living',
      'Lumânare decorativă din ceară naturală de soia aprinsă',
      'Avantajele lumânării perlate reîncărcabile față de lumânarea clasică',
    ],
    tags: ['Premium', 'Idee Cadou'],
    in_stock: true,
    created_at: '2025-06-23T14:17:16.081444+00:00',
    updated_at: '2026-11-30T10:00:00+02:00',
    stripe_price_id: 'price_1Rf1m7BEuvxC28exw9vULbVd',
    stripe_mode: 'payment',
  },
  {
    id: 'ceara-nisip-4-5kg-evenimente',
    name: 'Ceară de nisip 4.5 kg + 60 fitile cadou | Lumânări Perlate Evenimente',
    slug: 'ceara-nisip-4-5kg-evenimente',
    seo_title: 'Ceară de Nisip 4.5 kg Evenimente (380 Lei) | Atomra',
    seo_description:
      '380 Lei · Transport gratuit! 4,5 kg (~8 L) ceară perlată din soia + 60 fitile cadou pentru 9–10 mese de nuntă și evenimente. Fără fum și fără miros.',
    price: 380,
    rating: 4.9,
    reviews: 124,
    category_id: 'events-collection',
    category: 'Events Collection',
    category_slug: 'events-collection',
    description:
      'Pachet profesional pentru nunți, botezuri, restaurante și evenimente: 4,5 kg (aprox. 8 litri) ceară perlată 100% naturală din soia + 60 fitile cadou în 3 mărimi. Fără fum și fără parfum, pentru mese festive impecabile.',
    long_description:
      'Specificații tehnice:\n\nUn sac profesional conține 4,5 kg de ceară perlată naturală din soia, cu un volum total de aproximativ 8 litri — suficient pentru decorarea mai multor mese de nuntă, botez, evenimente corporate sau spații HoReCa.\n\nBonus inclus: 60 de fitile din bumbac cadou, în 3 grosimi profesionale, pentru flexibilitate completă indiferent de dimensiunea vazelor.\n\nGhid fitile profesionale:\n\n• Fitile MICI (6 cm) — ideale pentru vase cu diametrul de 8 cm sau mai mare\n• Fitile MEDII (6 cm) — recomandate pentru vase cu diametrul de 10 cm și mai mare\n• Fitile MARI (6 cm) — potrivite pentru vase cu diametrul de 13 cm și mai mare\n\nAmbalaj eco-responsabil:\n\nAmbalată în pungă simplă din hârtie kraft, reutilizabilă și reciclabilă.\n\nAvantaje pentru organizatori și restaurante:\n\nCeara naturală 100% din soia este complet inodoră, astfel încât nu interferează cu aroma preparatelor culinare sau a vinului. Nu scoate fum negru, nu lasă ceară lipită greu de curățat pe sticlă, iar după eveniment îndepărtezi doar discul solidificat din jurul fitilului și refolosești granulele rămase. La impact accidental, perlele de ceară sting rapid flacăra.',
    features: [
      '4,5 kg ceară perlată 100% naturală din soia (~8 litri volum)',
      '60 de fitile din bumbac cadou, în 3 mărimi',
      'Transport gratuit oriunde în România',
      'Inodoră — nu interferează cu preparatele de pe mesele festive',
      'Fără fum negru și ușor de curățat din vasele de sticlă',
      'Granulele neconsumate se reutilizează la evenimente viitoare',
      'Siguranță sporită: granulele sting focul la răsturnare',
      'Ideală pentru nunți, botezuri, restaurante și hoteluri (HoReCa)',
    ],
    images: [
      '/products/event-bulk-4-5kg/event-bulk-01-pachet.webp',
      '/products/event-bulk-4-5kg/event-bulk-02-eveniment-ceara-soia.webp',
      '/products/event-bulk-4-5kg/event-bulk-03-decor-natural.webp',
      '/products/event-bulk-4-5kg/event-bulk-04-masa-eveniment.webp',
      '/products/event-bulk-4-5kg/event-bulk-05-comparatie-vs-traditionale.webp',
      '/products/event-bulk-4-5kg/event-bulk-06-tip-fitil.webp',
    ],
    image_alt_texts: [
      'Sac profesional 4.5 kg ceară de nisip din soia cu 60 fitile cadou Atomra',
      'Aranjament de nuntă cu lumânări perlate din ceară naturală de soia',
      'Decor natural pentru evenimente cu vase din sticlă și perle de ceară',
      'Masă festivă iluminată cu lumânări perlate albe fără fum',
      'Comparație între lumânările clasice și ceara perlată reutilizabilă pentru evenimente',
      'Ghid de alegere a fitilelor pentru vase de eveniment',
    ],
    tags: ['Evenimente', 'Transport Gratuit'],
    in_stock: true,
    created_at: '2025-06-23T14:29:44.838713+00:00',
    updated_at: '2026-11-30T10:00:00+02:00',
    stripe_price_id: 'price_1Rf1tyBEuvxC28exlEI1yR1u',
    stripe_mode: 'payment',
  },
  {
    id: 'fitile-mici-20-buc',
    name: 'Fitile Mici din Bumbac Pre-cerate (20 buc) | Pentru Vase 8+ cm',
    slug: 'fitile-mici-20-buc',
    seo_title: 'Fitile Mici Bumbac Pre-cerate (20 buc, 8+ cm) | Atomra',
    seo_description:
      'Set 20 fitile mici pre-cerate din bumbac (6 cm) pentru lumânări perlate din soia. Recomandate pentru vase de minimum 8 cm, ardere 15–20 ore.',
    price: 15,
    rating: 0,
    reviews: 0,
    category_id: 'accessories',
    category: 'Accessories',
    category_slug: 'accessories',
    description:
      'Set de 20 fitile mici pre-cerate din bumbac (6 cm lungime) pentru lumânări perlate din ceară de soia. Recomandate pentru recipiente înguste cu diametrul de minimum 8 cm.',
    long_description:
      'Fitilele mici sunt concepute pentru lumânări perlate turnate în pahare și recipiente mai înguste, oferind o flacără controlată și o ardere curată.\n\nPachetul conține 20 de fitile mici din bumbac, pre-cerate și gata de utilizare.\n\nDetalii tehnice:\n\n• Lungime fitil: aproximativ 6 cm\n• Recomandate pentru vase cu diametrul de 8 cm sau mai mare\n• Timp estimat de ardere: aproximativ 15–20 ore per fitil\n• Fir din bumbac natural, fără plumb, pentru o aprindere constantă\n\nSfaturi de utilizare:\n\nIntrodu fitilul vertical în centrul granulelor de ceară perlată, lăsând aproximativ 0,5–1 cm deasupra suprafeței. Înainte de reaprindere, scurtează capătul ars la 5 mm sau înlocuiește fitilul cu unul nou pentru o lumânare ca nouă.',
    features: [
      '20 fitile mici pre-cerate din bumbac natural',
      'Potrivite pentru vase cu diametrul de minimum 8 cm',
      'Lungime fitil: aproximativ 6 cm',
      'Durată estimată de ardere: 15–20 ore per fitil',
      'Fără plumb, ardere stabilă fără fum',
      'Compatibile cu toată gama de ceară perlată Atomra',
    ],
    images: [
      '/products/fitile-mici/fitile-mici-01-principal.webp',
      '/products/fitile-mici/fitile-mici-02-utilizare.webp',
      '/products/granule-box/granule-box-09-tip-fitil.webp',
    ],
    image_alt_texts: [
      'Set de 20 fitile mici pre-cerate din bumbac pentru lumânări perlate',
      'Utilizarea fitilului mic într-un recipient cu ceară perlată din soia',
      'Ghid comparativ pentru alegerea grosimii potrivite a fitilului',
    ],
    tags: ['Accesorii', '20 buc'],
    in_stock: true,
    created_at: '2026-04-08T12:00:00+03:00',
    updated_at: '2026-11-30T10:00:00+02:00',
  },
  {
    id: 'fitile-medii-20-buc',
    name: 'Fitile Medii din Bumbac Pre-cerate (20 buc) | Pentru Vase 10+ cm',
    slug: 'fitile-medii-20-buc',
    seo_title: 'Fitile Medii Bumbac Pre-cerate (20 buc, 10+ cm) | Atomra',
    seo_description:
      'Set 20 fitile medii pre-cerate din bumbac (6 cm) pentru lumânări perlate din soia. Potrivite pentru vase de minimum 10 cm, ardere 15–20 ore.',
    price: 15,
    rating: 0,
    reviews: 0,
    category_id: 'accessories',
    category: 'Accessories',
    category_slug: 'accessories',
    description:
      'Set de 20 fitile medii pre-cerate din bumbac (6 cm lungime) pentru lumânări perlate din ceară de soia. Recomandate pentru recipiente de dimensiune medie cu diametrul de minimum 10 cm.',
    long_description:
      'Fitilele medii oferă echilibrul ideal între dimensiunea flăcării și consumul de ceară perlată în boluri și pahare decorative de dimensiune medie.\n\nPachetul conține 20 de fitile medii din bumbac, pre-cerate și gata de utilizare.\n\nDetalii tehnice:\n\n• Lungime fitil: aproximativ 6 cm\n• Recomandate pentru vase cu diametrul de 10 cm sau mai mare\n• Timp estimat de ardere: aproximativ 15–20 ore per fitil\n• Fir din bumbac natural, fără plumb, pentru o aprindere uniformă\n\nSfaturi de utilizare:\n\nPlasează fitilul în centrul vasului umplut cu ceară perlată (sau la cel puțin 5 cm distanță între două fitile în vase largi) pentru o ardere curată și reîmprospătare rapidă.',
    features: [
      '20 fitile medii pre-cerate din bumbac natural',
      'Potrivite pentru vase cu diametrul de minimum 10 cm',
      'Lungime fitil: aproximativ 6 cm',
      'Durată estimată de ardere: 15–20 ore per fitil',
      'Fără plumb, ardere stabilă și echilibrată',
      'Compatibile cu toată gama de ceară perlată Atomra',
    ],
    images: [
      '/products/fitile-medii/fitile-medii-01-principal.webp',
      '/products/fitile-medii/fitile-medii-02-utilizare.webp',
      '/products/granule-box/granule-box-09-tip-fitil.webp',
    ],
    image_alt_texts: [
      'Set de 20 fitile medii pre-cerate din bumbac pentru lumânări perlate',
      'Exemplu de utilizare a fitilului mediu în vas cu ceară perlată din soia',
      'Ghid comparativ pentru alegerea grosimii potrivite a fitilului',
    ],
    tags: ['Accesorii', '20 buc'],
    in_stock: true,
    created_at: '2026-04-08T12:30:00+03:00',
    updated_at: '2026-11-30T10:00:00+02:00',
  },
  {
    id: 'fitile-mari-20-buc',
    name: 'Fitile Mari din Bumbac Pre-cerate (20 buc) | Pentru Vase 13+ cm',
    slug: 'fitile-mari-20-buc',
    seo_title: 'Fitile Mari Bumbac Pre-cerate (20 buc, 13+ cm) | Atomra',
    seo_description:
      'Set 20 fitile mari pre-cerate din bumbac (6 cm) pentru lumânări perlate din soia. Recomandate pentru boluri largi de 13+ cm, ardere 15–20 ore.',
    price: 15,
    rating: 0,
    reviews: 0,
    category_id: 'accessories',
    category: 'Accessories',
    category_slug: 'accessories',
    description:
      'Set de 20 fitile mari pre-cerate din bumbac (6 cm lungime) pentru lumânări perlate din ceară de soia. Recomandate pentru boluri și vase largi cu diametrul de minimum 13 cm.',
    long_description:
      'Fitilele mari sunt concepute pentru boluri decorative generoase și vase largi de eveniment, oferind o flacără luminoasă, amplă și stabilă.\n\nPachetul conține 20 de fitile mari din bumbac, pre-cerate și gata de utilizare.\n\nDetalii tehnice:\n\n• Lungime fitil: aproximativ 6 cm\n• Recomandate pentru vase cu diametrul de 13 cm sau mai mare\n• Timp estimat de ardere: aproximativ 15–20 ore per fitil\n• Fir din bumbac natural, fără plumb, pentru o ardere curată\n\nSfaturi de utilizare:\n\nPotrivite pentru centrepieces, boluri din ceramică sau sticlă groasă și aranjamente ample cu perle de ceară naturală din soia.',
    features: [
      '20 fitile mari pre-cerate din bumbac natural',
      'Potrivite pentru vase largi cu diametrul de minimum 13 cm',
      'Lungime fitil: aproximativ 6 cm',
      'Durată estimată de ardere: 15–20 ore per fitil',
      'Flacără luminoasă și stabilă pentru decoruri ample',
      'Compatibile cu toată gama de ceară perlată Atomra',
    ],
    images: [
      '/products/fitile-mari/fitile-mari-01-principal.webp',
      '/products/fitile-mari/fitile-mari-02-utilizare.webp',
      '/products/granule-box/granule-box-09-tip-fitil.webp',
    ],
    image_alt_texts: [
      'Set de 20 fitile mari pre-cerate din bumbac pentru lumânări perlate',
      'Exemplu de utilizare a fitilului mare într-un vas larg cu ceară perlată',
      'Ghid comparativ pentru alegerea grosimii potrivite a fitilului',
    ],
    tags: ['Accesorii', '20 buc'],
    in_stock: true,
    created_at: '2026-04-08T13:00:00+03:00',
    updated_at: '2026-11-30T10:00:00+02:00',
  },
];
