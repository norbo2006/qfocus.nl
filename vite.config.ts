import { defineConfig, type Plugin } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { meta, type Route } from './src/content/site';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Na de build krijgt elke route een eigen index.html met eigen titel en beschrijving,
// zodat directe links en verversen werken (lokaal en op Netlify) en zoekmachines per pagina de juiste gegevens zien.
function routePaginas(): Plugin {
  return {
    name: 'qfocus-route-paginas',
    apply: 'build',
    closeBundle() {
      const dist = resolve(__dirname, 'dist');
      const basis = readFileSync(resolve(dist, 'index.html'), 'utf8');
      for (const [route, m] of Object.entries(meta) as [Route, (typeof meta)[Route]][]) {
        const html = basis
          .replace(/<title>[^<]*<\/title>/, `<title>${escape(m.titel)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${escape(m.beschrijving)}`)
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${escape(m.titel)}`)
          .replace(/(<meta property="og:description" content=")[^"]*/, `$1${escape(m.beschrijving)}`);
        if (route === '/') {
          writeFileSync(resolve(dist, 'index.html'), html);
        } else {
          mkdirSync(resolve(dist, route.slice(1)), { recursive: true });
          writeFileSync(resolve(dist, route.slice(1), 'index.html'), html.replace(/\s*<link rel="preload"[^>]*>/, ''));
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), routePaginas()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        ontwerp: resolve(__dirname, 'ontwerp/index.html'),
        richtingA: resolve(__dirname, 'ontwerp/richting-a/index.html'),
        richtingB: resolve(__dirname, 'ontwerp/richting-b/index.html'),
      },
    },
  },
});
