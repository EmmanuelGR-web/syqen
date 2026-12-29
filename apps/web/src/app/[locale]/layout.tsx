import type { Metadata } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Atkinson_Hyperlegible_Next } from 'next/font/google';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { rutas } from '@/i18n/rutas';
import '../estilos.css';

const fuente = Atkinson_Hyperlegible_Next({ subsets: ['latin'], variable: '--fuente', adjustFontFallback: false });

const recuperarTema =
  "try{var t=localStorage.getItem('tema');if(t)document.documentElement.dataset.tema=t}catch(e){}";

type Propiedades = { children: ReactNode; params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return rutas.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Propiedades): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(rutas.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: 'general' });
  return { title: { default: 'SYQEN', template: '%s · SYQEN' }, description: t('lema') };
}

export default async function DisenoRaiz({ children, params }: Propiedades) {
  const { locale } = await params;
  if (!hasLocale(rutas.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} className={fuente.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: recuperarTema }} />
      </head>
      <body className="font-sans antialiased">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
