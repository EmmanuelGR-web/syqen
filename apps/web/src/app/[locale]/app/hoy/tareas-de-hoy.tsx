'use client';

import { Check, Plus, RotateCcw } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type FormEvent, useState } from 'react';
import { tareasDeEjemplo } from '@/datos/ejemplo';

type Tarea = { id: string; titulo: string; minutos: number | null; completada: boolean };

export function TareasDeHoy() {
  const t = useTranslations('hoy');
  const ejemplo = useTranslations('ejemplo');
  const [texto, setTexto] = useState('');
  const [tareas, setTareas] = useState<Tarea[]>(() => [
    ...tareasDeEjemplo.map(({ id, minutos }) => ({ id, minutos, titulo: ejemplo(id), completada: false })),
    { id: 'correo', titulo: ejemplo('correo'), minutos: null, completada: true },
  ]);

  const [actual, ...siguientes] = tareas.filter((tarea) => !tarea.completada);
  const completadas = tareas.filter((tarea) => tarea.completada);

  function agregar(evento: FormEvent) {
    evento.preventDefault();
    const titulo = texto.trim();
    if (!titulo) return;
    setTareas([...tareas, { id: crypto.randomUUID(), titulo, minutos: null, completada: false }]);
    setTexto('');
  }

  function cambiarEstado(id: string) {
    setTareas(tareas.map((tarea) => (tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea)));
  }

  function dejarParaDespues(tarea: Tarea) {
    setTareas([...tareas.filter(({ id }) => id !== tarea.id), tarea]);
  }

  return (
    <div className="space-y-8">
      <section aria-labelledby="titulo-ahora" className="rounded-2xl bg-suave p-6" aria-live="polite">
        <h2 id="titulo-ahora" className="font-semibold text-primario-fuerte">
          {t('ahora')}
        </h2>
        {actual ? (
          <>
            <p className="mt-2 text-2xl leading-snug font-bold break-words">{actual.titulo}</p>
            {actual.minutos && <p className="mt-1 text-tenue">{t('minutos', { minutos: actual.minutos })}</p>}
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" onClick={() => cambiarEstado(actual.id)} className="boton boton-primario">
                <Check className="size-5" aria-hidden="true" />
                {t('completar')}
              </button>
              {siguientes.length > 0 && (
                <button type="button" onClick={() => dejarParaDespues(actual)} className="boton boton-secundario">
                  {t('despues')}
                </button>
              )}
            </div>
          </>
        ) : (
          <>
            <p className="mt-2 text-2xl font-bold">{t('todoListo')}</p>
            <p className="mt-1 text-tenue">{t('todoListoDetalle')}</p>
          </>
        )}
      </section>

      <section aria-labelledby="titulo-tareas">
        <h2 id="titulo-tareas" className="mb-3 text-lg font-bold">
          {t('tareas')}
        </h2>
        {siguientes.length === 0 && <p className="mb-3 text-tenue">{t('sinMas')}</p>}
        <ul className="divide-y divide-linea border-y border-linea empty:hidden">
          {siguientes.map((tarea) => (
            <li key={tarea.id} className="flex items-center gap-2 py-1">
              <button
                type="button"
                onClick={() => cambiarEstado(tarea.id)}
                aria-label={`${t('completar')}: ${tarea.titulo}`}
                className="group grid size-11 shrink-0 place-items-center rounded-full"
              >
                <span className="grid size-6 place-items-center rounded-full border-2 border-control group-hover:border-primario">
                  <Check className="size-3.5 text-primario opacity-0 group-hover:opacity-100" aria-hidden="true" />
                </span>
              </button>
              <span className="min-w-0 flex-1 break-words">{tarea.titulo}</span>
              {tarea.minutos && (
                <span className="text-sm text-tenue tabular-nums">{t('minutos', { minutos: tarea.minutos })}</span>
              )}
            </li>
          ))}
        </ul>
        <form onSubmit={agregar} className="mt-4 flex gap-2">
          <input
            value={texto}
            onChange={(evento) => setTexto(evento.target.value)}
            aria-label={t('agregar')}
            placeholder={t('agregarEjemplo')}
            maxLength={200}
            className="campo"
          />
          <button type="submit" aria-label={t('agregar')} title={t('agregar')} className="boton boton-secundario px-3">
            <Plus className="size-5" aria-hidden="true" />
          </button>
        </form>
      </section>

      {completadas.length > 0 && (
        <details>
          <summary className="flex min-h-11 cursor-pointer items-center text-tenue hover:text-texto">
            {t('completadas', { cantidad: completadas.length })}
          </summary>
          <ul>
            {completadas.map((tarea) => (
              <li key={tarea.id} className="flex items-center gap-2 text-tenue">
                <button
                  type="button"
                  onClick={() => cambiarEstado(tarea.id)}
                  aria-label={`${t('reabrir')}: ${tarea.titulo}`}
                  title={t('reabrir')}
                  className="grid size-11 shrink-0 place-items-center rounded-full hover:text-texto"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                </button>
                <span className="min-w-0 break-words line-through">{tarea.titulo}</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
