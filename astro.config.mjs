import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://jirrum-space.vercel.app', // I will change this later to my updated URL
  vite: { plugins: [tailwindcss()] },
}); 