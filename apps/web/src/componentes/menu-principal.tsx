'use client';

import { CalendarDays, ListTodo, MessageCircle, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navegacion';

const secciones = [
  { clave: 'hoy', ruta: '/app/hoy', Icono: Sun },
  { clave: 'tareas', ruta: null, Icono: ListTodo },
  { clave: 'calendario', ruta: null, Icono: CalendarDays },
  { clave: 'asistente', ruta: '/app/asistente', Icono: MessageCircle },
] as const;

const estiloItem =
  'flex min-h-14 flex-1 flex-col items-center justify-center gap-1 rounded-lg text-xs md:min-h-11 md:flex-none md:flex-row md:justify-start md:gap-3 md:px-3 md:text-base';

export function MenuPrincipal() {
  const t = useTranslations('menu');
  const rutaActual = usePathname();

  return (
    <nav aria-label={t('principal')}>
      <ul className="flex gap-1 md:flex-col">
        {secciones.map(({ clave, ruta, Icono }) => (
          <li key={clave} className="flex flex-1 md:flex-none md:flex-col">
            {ruta ? (
              <Link
                href={ruta}
                aria-current={rutaActual === ruta ? 'page' : undefined}
                className={`${estiloItem} text-tenue hover:text-texto aria-[current=page]:bg-suave aria-[current=page]:font-semibold aria-[current=page]:text-primario-fuerte`}
              >
                <Icono className="size-5 shrink-0" aria-hidden="true" />
                {t(clave)}
              </Link>
            ) : (
              <span className={`${estiloItem} text-tenue`} title={t('proximamente')}>
                <Icono className="size-5 shrink-0" aria-hidden="true" />
                {t(clave)}
                <span className="sr-only text-xs md:not-sr-only md:ml-auto">{t('proximamente')}</span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
