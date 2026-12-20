import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import alpinejs from '@astrojs/alpinejs';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://jirrum-space.vercel.app', // I will change this later to my updated URL
  integrations: [alpinejs(), icon()],
  vite: { plugins: [tailwindcss()] },
});
