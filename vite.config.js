import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import content from './src/content.js';
import { tplClassic, jsonLd, esc } from './src/ui/templates.js';

/** Text wordmark: a small "light" mark + the gallery name. */
const logoHtml = (site) =>
  `<span class="logo__mark" aria-hidden="true"><i></i></span><span class="logo__word">${esc(site.name.split(' ')[0])}<em>${esc(site.name.split(' ').slice(1).join(' '))}</em></span>`;

/**
 * Pre-renders the crawlable 2D content into index.html, and on build writes one
 * HTML file per floor, painting and lesson (each with its own title /
 * description / canonical) plus sitemap.xml and robots.txt.
 */
function galleryPages() {
  let outDir = 'dist';
  const pages = () => [
    ...content.floors.map((f) => ({ route: f.path, title: f.title, description: f.description })),
    ...content.paintings.map((p) => ({
      route: `/collection/${p.slug}`,
      title: `${p.title} (${p.year}) by ${p.artist} | ${content.site.name}`,
      description: p.summary,
    })),
    ...content.learn.topics.map((t) => ({
      route: `/learn/${t.id}`,
      title: `${t.title} — Learn | ${content.site.name}`,
      description: t.short,
    })),
  ];
  return {
    name: 'gallery-pages',
    configResolved(cfg) {
      outDir = path.resolve(cfg.root, cfg.build.outDir);
    },
    transformIndexHtml(html) {
      return html
        .replace('<!--LOGO-->', logoHtml(content.site))
        .replace('<!--CLASSIC-->', tplClassic(content, { logo: logoHtml(content.site) }))
        .replace('<!--JSONLD-->', jsonLd(content));
    },
    closeBundle() {
      const indexFile = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexFile)) return;
      const base = fs.readFileSync(indexFile, 'utf8');
      const url = content.site.url.replace(/\/$/, '');
      for (const p of pages()) {
        const html = base
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(p.title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(p.description)}`)
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(p.title)}`)
          .replace('</head>', `  <link rel="canonical" href="${url}${p.route === '/' ? '/' : p.route}" />\n  </head>`);
        const dir = path.join(outDir, p.route);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), html);
      }
      const today = new Date().toISOString().slice(0, 10);
      fs.writeFileSync(
        path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages()
          .map((p) => `  <url><loc>${url}${p.route}</loc><lastmod>${today}</lastmod></url>`)
          .join('\n')}\n</urlset>\n`,
      );
      fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${url}/sitemap.xml\n`);
    },
  };
}

export default defineConfig({
  plugins: [galleryPages()],
  server: { port: 5174, open: false },
  preview: { port: 4174 },
  build: { chunkSizeWarningLimit: 1200 },
});
