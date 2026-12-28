# Promptreel Bootcamp site

Static [Astro](https://astro.build) site served at `/promptreel`. From the repo root:

```bash
bun run dev:promptreel              # http://localhost:4321/promptreel/
bun run build --filter=promptreel   # writes apps/promptreel/dist/
```

The first build takes longer because it resizes images; later ones are cached.

## Links

Write links and image paths from the site root, such as `/blog/` or `/media/logo.png`.
`src/middleware.ts` adds the `/promptreel` base when a page is rendered.
The exception is `url()` in stylesheets, which needs the full `/promptreel/...` path.

## Where things live

| To change | Edit |
| --- | --- |
| Blog posts | `src/content/blog/*.md` (file name = URL) |
| Guides | `src/content/guides/*.md` |
| Home page sections | `src/components/sections/` |
| FAQ | `src/data/faqs.ts` |
| Privacy, terms, editorial policy | `src/pages/*.md` |
| Nav, join link, blog categories, tracker IDs | `src/config.ts` |
| Styles | `src/styles/global.css`, `src/styles/blog.css`, or the component's `<style>` |
| Blog images and videos | `public/media/` |

Frontmatter fields are defined and validated in `src/content.config.ts`.
Listing pages, tag pages, related posts, structured data and `sitemap.xml` update from the content.

Trackers and the cookie banner are off unless `PUBLIC_ANALYTICS=true` and the IDs in `src/config.ts` are filled in.
