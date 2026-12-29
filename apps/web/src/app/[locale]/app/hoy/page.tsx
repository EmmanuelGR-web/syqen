import type { Metadata } from 'next';
import { getFormatter, getTranslations, setRequestLocale } from 'next-intl/server';
import { connection } from 'next/server';
import { agendaDeEjemplo } from '@/datos/ejemplo';
import { TareasDeHoy } from './tareas-de-hoy';

type Propiedades = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Propiedades): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'hoy' });
  return { title: t('titulo') };
}

export default async function PaginaHoy({ params }: Propiedades) {
  await connection();
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('hoy');
  const ejemplo = await getTranslations('ejemplo');
  const formato = await getFormatter();
  const fecha = formato.dateTime(new Date(), { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="mx-auto max-w-5xl px-5 py-6 md:px-10 md:py-10">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">{t('titulo')}</h1>
        <p className="text-tenue first-letter:uppercase">{fecha}</p>
      </header>
      <div className="grid gap-10 lg:grid-cols-[1fr_17rem]">
        <TareasDeHoy />
        <section aria-labelledby="titulo-agenda">
          <h2 id="titulo-agenda" className="mb-3 text-lg font-bold">
            {t('agenda')}
          </h2>
          <ol className="space-y-4">
            {agendaDeEjemplo.map(({ id, desde, hasta, lugar }) => (
              <li key={id} className="grid grid-cols-[3.5rem_1fr] gap-3">
                <span className="text-tenue tabular-nums">{desde}</span>
                <div className="border-l-2 border-primario pl-3">
                  <p className="font-semibold">{ejemplo(id)}</p>
                  <p className="text-sm text-tenue tabular-nums">
                    {desde}–{hasta}
                    {lugar && ` · ${ejemplo(lugar)}`}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
