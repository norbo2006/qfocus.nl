import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

// Routes die de React-app zelf afhandelt. Na de build krijgt elke route een eigen
// index.html, zodat een directe link of verversen ook lokaal en op Netlify werkt.
const routes = ['expertise', 'aanpak', 'contact'];

function routePaginas() {
  return {
    name: 'qfocus-route-paginas',
    apply: 'build',
    closeBundle() {
      const dist = resolve(__dirname, 'dist');
      for (const route of routes) {
        mkdirSync(resolve(dist, route), { recursive: true });
        copyFileSync(resolve(dist, 'index.html'), resolve(dist, route, 'index.html'));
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
