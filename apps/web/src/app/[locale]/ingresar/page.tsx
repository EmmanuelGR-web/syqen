import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { EnlaceIdioma } from '@/componentes/enlace-idioma';
import { Marca } from '@/componentes/marca';
import { SelectorApariencia } from '@/componentes/selector-apariencia';
import { FormularioIngreso } from './formulario-ingreso';

type Propiedades = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Propiedades): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'ingresar' });
  return { title: t('titulo') };
}

export default async function PaginaIngresar({ params }: Propiedades) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('ingresar');
  const general = await getTranslations('general');

  return (
    <div className="flex min-h-dvh flex-col px-5 sm:px-10">
      <header className="flex items-center justify-between py-5">
        <Marca />
        <div className="flex items-center gap-1 sm:gap-2">
          <EnlaceIdioma />
          <SelectorApariencia />
        </div>
      </header>
      <main className="mx-auto grid w-full max-w-5xl flex-1 content-center gap-10 py-10 md:grid-cols-[1fr_24rem] md:items-center md:gap-20">
        <div className="space-y-4">
          <h1 className="text-4xl leading-tight font-bold sm:text-5xl">{t('bienvenida')}</h1>
          <p className="max-w-md text-lg text-tenue">{t('descripcion')}</p>
        </div>
        <section aria-labelledby="titulo-ingreso" className="rounded-2xl border border-linea bg-superficie p-6 sm:p-8">
          <h2 id="titulo-ingreso" className="mb-6 text-2xl font-bold">
            {t('titulo')}
          </h2>
          <FormularioIngreso />
        </section>
      </main>
      <footer className="py-5 text-sm text-tenue">{general('prototipo')}</footer>
    </div>
  );
}
