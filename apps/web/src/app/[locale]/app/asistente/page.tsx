import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Conversacion } from './conversacion';

type Propiedades = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Propiedades): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'asistente' });
  return { title: t('titulo') };
}

export default async function PaginaAsistente({ params }: Propiedades) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Conversacion />;
}
