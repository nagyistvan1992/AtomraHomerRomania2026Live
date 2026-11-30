import React from 'react';
import { Instagram, Facebook, Mail, Phone, MapPin, Clock, ShieldCheck, Scale, Globe } from 'lucide-react';
import { useLanguage, type Language } from '../context/LanguageContext';
import { Link } from 'react-router-dom';

const FOOTER_CONTENT: Record<
  Language,
  {
    tagline: string;
    quickLinks: string;
    guidesTitle: string;
    allProducts: string;
    about: string;
    contact: string;
    wholesale: string;
    contactTitle: string;
    address: string;
    hours: string;
    follow: string;
    followText: string;
    rights: string;
    privacy: string;
    refund: string;
    terms: string;
  }
> = {
  ro: {
    tagline:
      'Lumânări perlate reîncărcabile din ceară naturală de soia. Livrare rapidă prin curier în toată România: București, Cluj-Napoca, Timișoara, Iași, Constanța, Brașov, Satu Mare și în orice altă localitate.',
    quickLinks: 'Magazin & Informații',
    guidesTitle: 'Ghiduri & Colecții',
    allProducts: 'Toate produsele',
    about: 'Despre noi',
    contact: 'Contact',
    wholesale: 'Vânzări angro & HoReCa',
    contactTitle: 'Contact & Livrare',
    address: 'Satu Mare, str. Mesteacănului, nr. 1B (Livrare Națională RO)',
    hours: 'Program comenzi online',
    follow: 'Urmărește-ne',
    followText: 'Urmărește-ne pentru noutăți, oferte și inspirație de decor.',
    rights: `© ${new Date().getFullYear()} Atomra Home Romania. Toate drepturile rezervate.`,
    privacy: 'Politica de confidențialitate',
    refund: 'Politica de retur și rambursare',
    terms: 'Termeni și condiții',
  },
  hu: {
    tagline: 'Újratölthető, 100% természetes szójaviasz gyöngygyertyák letisztult otthoni és eseménydekorhoz.',
    quickLinks: 'Gyors linkek',
    guidesTitle: 'Útmutatók & Kollekciók',
    allProducts: 'Összes termék',
    about: 'Rólunk',
    contact: 'Kapcsolat',
    wholesale: 'Nagykereskedelem',
    contactTitle: 'Kapcsolat',
    address: 'Satu Mare, Mesteacănului utca 1B',
    hours: 'Online rendelés',
    follow: 'Kövess minket',
    followText: 'Kövess minket hírekért, ajánlatokért és inspirációért.',
    rights: `© ${new Date().getFullYear()} Atomra Home Romania. Minden jog fenntartva.`,
    privacy: 'Adatvédelmi tájékoztató',
    refund: 'Visszaküldési és visszatérítési szabályzat',
    terms: 'Felhasználási feltételek',
  },
  en: {
    tagline: 'Refillable natural soy wax pearled candles designed for clean styling and reusable vessels.',
    quickLinks: 'Quick links',
    guidesTitle: 'Guides & Collections',
    allProducts: 'All products',
    about: 'About us',
    contact: 'Contact',
    wholesale: 'Wholesale',
    contactTitle: 'Contact',
    address: 'Satu Mare, Mesteacănului Street, no. 1B',
    hours: 'Online orders',
    follow: 'Follow us',
    followText: 'Follow us for news, offers, and styling inspiration.',
    rights: `© ${new Date().getFullYear()} Atomra Home Romania. All rights reserved.`,
    privacy: 'Privacy policy',
    refund: 'Refund policy',
    terms: 'Terms and conditions',
  },
};

const Footer = () => {
  const { language } = useLanguage();
  const content = FOOTER_CONTENT[language];

  return (
    <footer id="contact" className="luxury-section-light border-t border-slate-200/50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="flex flex-col items-center space-y-4 md:items-start lg:col-span-1">
            <div className="text-center md:text-left">
              <div
                className="text-xl font-extralight tracking-[0.3em] text-slate-900 sm:text-2xl"
                style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontWeight: '200' }}
              >
                ATOMRA
              </div>
              <div
                className="mt-1 text-xs font-light tracking-[0.5em] text-slate-500"
                style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontWeight: '300' }}
              >
                HOME ROMANIA
              </div>
            </div>
            <p className="text-center text-sm font-light text-slate-600 md:text-left">{content.tagline}</p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-slate-900">{content.quickLinks}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/toate-produsele" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900">
                  {content.allProducts}
                </Link>
              </li>
              <li>
                <Link to="/home-collection" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900">
                  Colecția pentru acasă
                </Link>
              </li>
              <li>
                <Link to="/events-collection" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900">
                  Colecția pentru evenimente
                </Link>
              </li>
              <li>
                <Link to="/accesorii" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900">
                  Fitile și accesorii
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900">
                  {content.about}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900">
                  {content.contact}
                </Link>
              </li>
              <li>
                <Link to="/wholesale" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900">
                  {content.wholesale}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-slate-900">{content.guidesTitle}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/ceara-de-nisip" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900">
                  Ceară de nisip &amp; perlată
                </Link>
              </li>
              <li>
                <Link to="/lumanari-ceara-naturala" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900">
                  Lumânări din ceară de soia
                </Link>
              </li>
              <li>
                <Link to="/lumanari-pentru-evenimente" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900">
                  Decor lumânări nuntă &amp; evenimente
                </Link>
              </li>
              <li>
                <Link to="/cadouri-lumanari-premium" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900">
                  Idei cadou lumânare
                </Link>
              </li>
              <li>
                <Link to="/ghid/cum-functioneaza-lumanarile-refillabile" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900">
                  Cum funcționează lumânările perlate
                </Link>
              </li>
              <li>
                <Link to="/comparatie/ceara-de-soia-vs-ceara-de-nisip" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900">
                  Ceară de soia vs. ceară de nisip
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900">
                  Blog &amp; ghiduri
                </Link>
              </li>
              <li>
                <Link to="/homokgyertya-romania" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900">
                  Homokgyertya (HU)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-slate-900">{content.contactTitle}</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <Mail size={14} className="text-slate-500 flex-shrink-0" />
                <a href="mailto:atomrahomeromania@gmail.com" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900 break-all">
                  atomrahomeromania@gmail.com
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={14} className="text-slate-500 flex-shrink-0" />
                <a href="tel:+40751801025" className="text-sm font-light text-slate-600 transition-colors duration-200 hover:text-slate-900">
                  0751 801 025
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin size={14} className="mt-1 flex-shrink-0 text-slate-500" />
                <span className="text-sm font-light text-slate-600">{content.address}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Clock size={14} className="text-slate-500 flex-shrink-0" />
                <span className="text-sm font-light text-slate-600">{content.hours}: 0-24h</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-slate-900">{content.follow}</h3>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/profile.php?id=61561996989234"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 transition-colors duration-300 hover:text-slate-900"
                aria-label="Facebook Atomra Home Romania"
              >
                <Facebook size={20} strokeWidth={1.5} />
              </a>
              <a
                href="https://www.instagram.com/atomra_home_romania/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 transition-colors duration-300 hover:text-slate-900"
                aria-label="Instagram Atomra Home Romania"
              >
                <Instagram size={20} strokeWidth={1.5} />
              </a>
            </div>
            <div className="mt-4">
              <p className="text-xs font-light text-slate-500">{content.followText}</p>
            </div>
          </div>
        </div>

        <div className="mb-6 h-px w-full bg-slate-200/60" />

        <div className="text-center text-xs text-slate-500">
          <p className="leading-relaxed font-light">
            {content.rights} |
            <Link to="/privacy-policy" className="ml-1 transition-colors duration-200 hover:text-slate-700 hover:underline">
              {content.privacy}
            </Link>{' '}
            |
            <Link to="/refund-policy" className="ml-1 transition-colors duration-200 hover:text-slate-700 hover:underline">
              {content.refund}
            </Link>{' '}
            |
            <Link to="/terms" className="ml-1 transition-colors duration-200 hover:text-slate-700 hover:underline">
              {content.terms}
            </Link>
          </p>

          <div className="mt-8 pt-6 border-t border-slate-200/60 flex flex-col items-center space-y-3">
            <span className="text-[11px] font-light text-slate-500 tracking-wide uppercase">
              Informații Protecția Consumatorilor (Ordinul ANPC 432/2022)
            </span>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
              <a
                href="https://anpc.ro/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-3.5 py-2 rounded border border-slate-300 bg-white hover:bg-slate-50 transition-colors shadow-xs"
                title="Autoritatea Națională pentru Protecția Consumatorilor"
              >
                <ShieldCheck size={16} className="text-blue-600 flex-shrink-0" strokeWidth={1.5} />
                <span className="font-medium text-slate-800 tracking-tight">ANPC.ro</span>
              </a>

              <a
                href="https://anpc.ro/ce-este-sal/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-3.5 py-2 rounded border border-slate-300 bg-white hover:bg-slate-50 transition-colors shadow-xs"
                title="Soluționarea Alternativă a Litigiilor"
              >
                <Scale size={16} className="text-amber-600 flex-shrink-0" strokeWidth={1.5} />
                <span className="font-medium text-slate-800 tracking-tight">SAL - Litigii ANPC</span>
              </a>

              <a
                href="https://ec.europa.eu/consumers/odr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-3.5 py-2 rounded border border-slate-300 bg-white hover:bg-slate-50 transition-colors shadow-xs"
                title="Soluționarea Online a Litigiilor - Comisia Europeană"
              >
                <Globe size={16} className="text-emerald-600 flex-shrink-0" strokeWidth={1.5} />
                <span className="font-medium text-slate-800 tracking-tight">SOL - Platforma UE</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
