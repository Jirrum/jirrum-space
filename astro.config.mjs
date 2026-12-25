import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import alpinejs from '@astrojs/alpinejs';
import icon from 'astro-icon';
import { satteri } from '@astrojs/markdown-satteri';
import { lessonCode, lessonBoxes } from './src/plugins/lesson-markdown.mjs';

export default defineConfig({
  site: 'https://jirrum-space.vercel.app',
  integrations: [alpinejs({ entrypoint: '/src/alpine' }), icon()],
  markdown: {
    syntaxHighlight: false,
    processor: satteri({
      features: { directive: true },
      mdastPlugins: [lessonCode, lessonBoxes],
    }),
  },
  vite: { plugins: [tailwindcss()] },
});
