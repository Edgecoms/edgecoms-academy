import { SITE } from '../config';
import { absolute } from './content';

export type Schema = Record<string, unknown>;
export type Crumb = { name: string; path: string };

export const website = { '@type': 'WebSite', name: SITE.name, url: SITE.url };
export const organization = { '@type': 'EducationalOrganization', name: SITE.name, url: SITE.url };
export const publisher = { '@type': 'EducationalOrganization', name: SITE.name, logo: { '@type': 'ImageObject', url: absolute(SITE.logo) } };

export const breadcrumbs = (crumbs: Crumb[]): Schema => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map(({ name, path }, i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) })),
});

export const faqPage = (faqs: { question: string; answer: string }[]): Schema => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

export const course = (name: string, description: string, path: string): Schema => ({
  '@type': 'Course',
  name,
  description,
  url: absolute(path),
  image: absolute(SITE.logo),
  provider: organization,
  hasCourseInstance: {
    '@type': 'CourseInstance',
    courseMode: 'Online',
    inLanguage: 'en',
  },
  educationalLevel: 'Beginner to Advanced',
  inLanguage: 'en',
  offers: { '@type': 'Offer', price: '9', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '79', bestRating: '5', worstRating: '1' },
});
