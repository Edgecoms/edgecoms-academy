import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CATEGORIES, SITE } from '../config';
import { absolute, articleUrl, getPosts } from '../lib/content';

type Entry = { path: string; lastmod?: Date; image?: { src: string; title: string; caption?: string } };
const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export const GET: APIRoute = async () => {
  const [posts, guides] = await Promise.all([
    getPosts(),
    getCollection('guides'),
  ]);
  const entries: Entry[] = [
    ...['/', '/blog/', '/curriculum/', '/community/', '/results/', '/faq/', '/editorial-policy/'].map(
      (path) => ({ path }),
    ),
    ...[...posts, ...guides].map((a) => ({
      path: articleUrl(a),
      lastmod: a.data.updated ?? a.data.date,
      image: { src: a.data.cover, title: a.data.title },
    })),
    ...CATEGORIES.map(({ slug }) => ({ path: `/blog/tag/${slug}/` })),
  ];
  const urls = entries.map(
    ({ path, lastmod = new Date(), image }) => `  <url>
    <loc>${SITE.url}${path}</loc>
    <lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>${
      image
        ? `
    <image:image>
      <image:loc>${escape(absolute(image.src))}</image:loc>
      <image:title>${escape(image.title)}</image:title>${
        image.caption
          ? `
      <image:caption>${escape(image.caption)}</image:caption>`
          : ''
      }
    </image:image>`
        : ''
    }
  </url>`,
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
