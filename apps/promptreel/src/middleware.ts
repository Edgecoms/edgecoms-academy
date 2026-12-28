import { defineMiddleware } from 'astro:middleware';
import { BASE } from './config';

const ROOT_PATH = /(\s(?:href|src|poster|data-src)=")\/(?!\/)([^"]*)/g;

/**
 * Content and components link from the site root ("/blog/", "/media/x.webp").
 * This adds the /promptreel base to every such link as a page is rendered, in dev and in the build.
 */
export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const html = (await response.text()).replace(ROOT_PATH, (match, attr, path) =>
    `/${path}/`.startsWith(`${BASE}/`) ? match : `${attr}${BASE}/${path}`,
  );
  return new Response(html, response);
});
