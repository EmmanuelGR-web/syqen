'use client';

import { useLocale, useTranslations } from 'next-intl';
import { getPathname, usePathname } from '@/i18n/navegacion';

export function EnlaceIdioma() {
  const t = useTranslations('idioma');
  const otroIdioma = useLocale() === 'es' ? 'en' : 'es';

  return (
    <a
      href={getPathname({ href: usePathname(), locale: otroIdioma })}
      hrefLang={otroIdioma}
      lang={otroIdioma}
      className="inline-flex min-h-11 items-center rounded-md px-1 text-sm sm:px-2 text-tenue underline-offset-4 hover:text-texto hover:underline"
    >
      {t('cambiar')}
    </a>
  );
}
