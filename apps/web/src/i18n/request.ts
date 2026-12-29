import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { rutas } from './rutas';

export default getRequestConfig(async ({ requestLocale }) => {
  const solicitado = await requestLocale;
  const locale = hasLocale(rutas.locales, solicitado) ? solicitado : rutas.defaultLocale;

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
    timeZone: 'America/Argentina/Buenos_Aires',
  };
});
