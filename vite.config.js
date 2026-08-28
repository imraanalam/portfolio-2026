import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// Multi-page build. Every route is its own HTML entry, so URLs are real,
// meta/OG tags are per page, and Cloudflare Pages needs no SPA fallback.
// React mounts into each entry rather than owning a client-side router.
export default defineConfig({
  base: '/',
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  server: {
    port: Number(process.env.PORT) || 5175,
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      input: {
        // React routes
        home: resolve(__dirname, 'index.html'),
        work: resolve(__dirname, 'work/index.html'),
        about: resolve(__dirname, 'about.html'),
        system: resolve(__dirname, 'system.html'),
        playground: resolve(__dirname, 'playground.html'),
        contact: resolve(__dirname, 'contact.html'),

        // Case studies, still static HTML pending the case study template
        shipeezi: resolve(__dirname, 'work/shipeezi.html'),
        'shipeezi-filter': resolve(__dirname, 'work/shipeezi-filter.html'),
        ikea: resolve(__dirname, 'work/ikea.html'),
        petsworld: resolve(__dirname, 'work/petsworld.html'),
        liverpool: resolve(__dirname, 'work/liverpool.html'),
        kaiser: resolve(__dirname, 'work/kaiser.html'),
      },
    },
  },
});
