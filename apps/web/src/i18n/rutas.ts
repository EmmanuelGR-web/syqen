import { defineRouting } from 'next-intl/routing';

export const rutas = defineRouting({
  locales: ['es', 'en'],
  defaultLocale: 'es',
});
