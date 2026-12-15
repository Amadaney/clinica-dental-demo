// @ts-check
import { defineConfig } from 'astro/config';

// Sitio estático bilingüe: inglés en "/" y español en "/es/".
export default defineConfig({
  // Cambiar por el dominio real del consultorio cuando exista.
  site: 'https://sonrisa-clara-demo.example',
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
