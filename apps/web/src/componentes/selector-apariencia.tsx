'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useSyncExternalStore } from 'react';

const opciones = [
  { valor: 'claro', Icono: Sun },
  { valor: 'oscuro', Icono: Moon },
  { valor: 'automatico', Icono: Monitor },
] as const;

type Tema = (typeof opciones)[number]['valor'];

const eventoCambio = 'syqen:tema';

function suscribir(avisar: () => void) {
  window.addEventListener(eventoCambio, avisar);
  return () => window.removeEventListener(eventoCambio, avisar);
}

function leerTema() {
  return document.documentElement.dataset.tema ?? 'automatico';
}

function aplicarTema(tema: Tema) {
  document.documentElement.dataset.tema = tema;
  localStorage.setItem('tema', tema);
  window.dispatchEvent(new Event(eventoCambio));
}

export function SelectorApariencia() {
  const t = useTranslations('apariencia');
  const actual = useSyncExternalStore(suscribir, leerTema, () => 'automatico');

  return (
    <div role="group" aria-label={t('titulo')} className="inline-flex rounded-lg bg-hundido p-1">
      {opciones.map(({ valor, Icono }) => (
        <button
          key={valor}
          type="button"
          aria-pressed={actual === valor}
          aria-label={t(valor)}
          title={t(valor)}
          onClick={() => aplicarTema(valor)}
          className="grid size-8 place-items-center rounded-md sm:size-9 text-tenue hover:text-texto aria-pressed:bg-superficie aria-pressed:text-primario"
        >
          <Icono className="size-4" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
