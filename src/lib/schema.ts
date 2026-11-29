// Структуровані дані (JSON-LD) для Google, Bing і AI-пошуку.
// Усі факти беруться з site.config.ts і проєктів, нічого не дописується вручну.
import { SITE } from '../site.config';

const site = SITE.url.replace(/\/$/, '');
export const PERSON_ID = `${site}/#person`;
export const BUSINESS_ID = `${site}/#business`;
export const WEBSITE_ID = `${site}/#website`;

const cities = [
  { '@type': 'City', name: 'Zürich', containedInPlace: { '@type': 'Country', name: 'Switzerland' } },
  { '@type': 'City', name: 'Kyiv', containedInPlace: { '@type': 'Country', name: 'Ukraine' } },
];

// Ти, твій «бізнес» дизайнера і сам сайт. Стоїть на кожній сторінці.
export function siteGraph(ogImage: string) {
  return [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: SITE.name,
      jobTitle: SITE.role,
      description: SITE.intro,
      url: `${site}/`,
      image: ogImage,
      email: `mailto:${SITE.email}`,
      homeLocation: { '@type': 'Place', name: 'Zürich, Switzerland' },
      birthPlace: { '@type': 'Place', name: 'Kyiv, Ukraine' },
      knowsAbout: SITE.about.services,
      sameAs: SITE.social.map((s) => s.url),
    },
    {
      '@type': 'ProfessionalService',
      '@id': BUSINESS_ID,
      name: `${SITE.name} — ${SITE.role}`,
      description: SITE.description,
      url: `${site}/`,
      image: ogImage,
      email: SITE.email,
      founder: { '@id': PERSON_ID },
      address: { '@type': 'PostalAddress', addressLocality: 'Zürich', addressCountry: 'CH' },
      areaServed: [
        ...cities,
        { '@type': 'Country', name: 'Switzerland' },
        { '@type': 'Country', name: 'Ukraine' },
      ],
      knowsLanguage: ['en', 'uk'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Design services',
        itemListElement: SITE.about.services.map((name) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name },
        })),
      },
      sameAs: SITE.social.map((s) => s.url),
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: SITE.name,
      url: `${site}/`,
      inLanguage: SITE.lang,
      publisher: { '@id': PERSON_ID },
    },
  ];
}

// Сторінка проєкту як творча робота автора
export function projectNode(p: {
  title: string;
  summary: string;
  services: string[];
  year?: number;
  url: string;
  image: string;
}) {
  return {
    '@type': 'CreativeWork',
    '@id': `${p.url}#work`,
    name: p.title,
    headline: p.title,
    description: p.summary,
    url: p.url,
    image: p.image,
    keywords: p.services.join(', '),
    genre: p.services,
    ...(p.year ? { dateCreated: String(p.year) } : {}),
    creator: { '@id': PERSON_ID },
    author: { '@id': PERSON_ID },
    isPartOf: { '@id': WEBSITE_ID },
  };
}
