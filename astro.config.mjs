// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import vercel from '@astrojs/vercel';
import keystatic from '@keystatic/astro';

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
    keystatic(),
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