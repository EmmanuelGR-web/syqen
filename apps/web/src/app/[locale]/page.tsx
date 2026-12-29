import { redirect } from '@/i18n/navegacion';

export default async function PaginaInicio({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  redirect({ href: '/ingresar', locale });
}
