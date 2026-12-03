// @ts-check
import { defineConfig, passthroughImageService } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'server',
  adapter: vercel(),
  image: {
    service: passthroughImageService(),
  },
  vite: {
    optimizeDeps: {
      include: ['gsap', 'lenis', 'three'],
    },
  },
});
