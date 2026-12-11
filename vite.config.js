import { defineConfig, loadEnv } from 'vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeFile } from 'node:fs/promises';

const projectDir = fileURLToPath(new URL('.', import.meta.url));

function siteMetadata(siteUrl, base) {
  const origin = siteUrl.replace(/\/+$/, '');
  const prefix = `/${base.replace(/^\/+|\/+$/g, '')}${base === '/' ? '' : '/'}`;
  const siteRoot = `${origin}${prefix}`;
  const routes = ['', 'tools/pdf-merger/', 'tools/image-to-pdf/', 'tools/qr-code-generator/', 'about/', 'privacy/', 'contact/'];
  return {
    transformIndexHtml(html) {
      return html.replaceAll('https://YOUR-DOMAIN.example/', siteRoot);
    },
    async closeBundle() {
      const urls = routes.map(route => `  <url><loc>${siteRoot}${route}</loc></url>`).join('\n');
      await writeFile(resolve(projectDir, 'dist', 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
      await writeFile(resolve(projectDir, 'dist', 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteRoot}sitemap.xml\n`);
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const base = env.VITE_BASE_PATH || '/';
  const siteUrl = env.VITE_SITE_URL || 'https://YOUR-DOMAIN.example';
  return {
    // Set VITE_BASE_PATH=/repository-name/ for a GitHub Pages project site.
    base,
    plugins: [siteMetadata(siteUrl, base)],
    build: { rollupOptions: { input: {
      home: resolve(projectDir, 'index.html'),
      merger: resolve(projectDir, 'tools/pdf-merger/index.html'),
      imagePdf: resolve(projectDir, 'tools/image-to-pdf/index.html'),
      qr: resolve(projectDir, 'tools/qr-code-generator/index.html'),
      about: resolve(projectDir, 'about/index.html'),
      privacy: resolve(projectDir, 'privacy/index.html'),
      contact: resolve(projectDir, 'contact/index.html')
    } } }
  };
});
