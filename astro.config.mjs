// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import vercel from '@astrojs/vercel';
import keystatic from '@keystatic/astro';

// The package always injects /api/keystatic. This project serves that URL
// from src/pages/api/keystatic so the handler can read process.env per request.
function keystaticIntegration() {
  const integration = keystatic();
  const setup = integration.hooks['astro:config:setup'];
  integration.hooks['astro:config:setup'] = (params) => {
    setup({
      ...params,
      injectRoute(route) {
        if (String(route.pattern).includes('/api/keystatic')) return;
        params.injectRoute(route);
      },
    });
  };
  return integration;
}

// https://astro.build/config
export default defineConfig({
  site: 'https://portugalhqaprogram.com',
  output: 'static',
  trailingSlash: 'never',

  vite: {
    plugins: [tailwindcss()],
    // The Keystatic admin reads this flag in the browser. The prefix is the
    // full variable name, so KEYSTATIC_SECRET and the GitHub client secret stay private.
    envPrefix: ["PUBLIC_", "KEYSTATIC_STORAGE"],
  },

  integrations: [
    react(),
    markdoc(),
    keystaticIntegration(),
    sitemap({
      filter: (page) =>
        !page.includes("/404") &&
        !page.includes("/keystatic") &&
        !page.includes("/api/keystatic"),
    }),
  ],

  image: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },

  adapter: vercel(),
});