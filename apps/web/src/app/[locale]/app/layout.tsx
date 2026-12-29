import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import { EnlaceIdioma } from '@/componentes/enlace-idioma';
import { Marca } from '@/componentes/marca';
import { MenuPrincipal } from '@/componentes/menu-principal';
import { SelectorApariencia } from '@/componentes/selector-apariencia';

export const metadata: Metadata = { robots: { index: false, follow: false } };

type Propiedades = { children: ReactNode; params: Promise<{ locale: string }> };

export default async function DisenoApp({ children, params }: Propiedades) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('general');

  return (
    <div className="flex h-dvh flex-col md:grid md:grid-cols-[15rem_1fr]">
      <a href="#contenido" className="boton boton-primario absolute top-2 left-2 z-10 not-focus:sr-only">
        {t('saltarAlContenido')}
      </a>
      <header className="flex items-center justify-between border-b border-linea px-4 py-2 md:flex-col md:items-stretch md:gap-8 md:border-r md:border-b-0 md:px-4 md:py-6">
        <div className="md:px-3">
          <Marca />
        </div>
        <div className="hidden flex-1 md:block">
          <MenuPrincipal />
        </div>
        <div className="flex items-center gap-1 md:flex-wrap md:px-1">
          <EnlaceIdioma />
          <SelectorApariencia />
          <p className="hidden px-2 pt-2 text-sm text-tenue md:block">{t('prototipo')}</p>
        </div>
      </header>
      <main id="contenido" tabIndex={-1} className="min-h-0 flex-1 overflow-y-auto outline-none">
        {children}
      </main>
      <div className="border-t border-linea bg-superficie px-2 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] md:hidden">
        <MenuPrincipal />
      </div>
    </div>
  );
}
