import { getCollection, type CollectionEntry } from 'astro:content';
import { BASE, SITE } from '../config';

export type Article = CollectionEntry<'blog'> | CollectionEntry<'guides'>;

const newestFirst = (a: { id: string; data: { date: Date } }, b: { id: string; data: { date: Date } }) =>
  b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id);

export const getPosts = async () => (await getCollection('blog')).sort(newestFirst);

export const articleUrl = (a: Article) => `/${a.collection}/${a.id}/`;

/** Full URL for a path, whether or not it already includes the base. */
export const absolute = (path: string) => SITE.url + (path.startsWith(`${BASE}/`) ? path.slice(BASE.length) : path);

export const formatDate = (date: Date, options: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric', year: 'numeric' }) =>
  date.toLocaleDateString('en-US', { timeZone: 'UTC', ...options });

export const readingTime = (markdown = '') => Math.ceil(markdown.trim().split(/\s+/).length / 200);
