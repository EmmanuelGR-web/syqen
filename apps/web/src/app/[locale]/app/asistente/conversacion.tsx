'use client';

import { ArrowUp, Check } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react';

type Decision = 'pendiente' | 'eliminada' | 'conservada';

const limiteMensual = 50;
const usadosAlEntrar = 12;

function MensajeUsuario({ children }: { children: ReactNode }) {
  const t = useTranslations('asistente');
  return (
    <li className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-suave px-4 py-3 break-words">
      <span className="sr-only">{t('vos')}: </span>
      {children}
    </li>
  );
}

function MensajeAsistente({ children }: { children: ReactNode }) {
  return (
    <li className="max-w-[60ch] space-y-3 break-words">
      <span className="sr-only">SYQEN: </span>
      {children}
    </li>
  );
}

function TareasCreadas() {
  const t = useTranslations('asistente');
  const ejemplo = useTranslations('ejemplo');
  const creadas = [
    { titulo: ejemplo('luz'), fecha: ejemplo('vence') },
    { titulo: ejemplo('turno'), fecha: ejemplo('sinFecha') },
  ];

  return (
    <div className="rounded-xl border border-linea bg-superficie p-4">
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-primario">
        <Check className="size-4" aria-hidden="true" />
        {t('tareasCreadas')}
      </p>
      <ul className="space-y-1">
        {creadas.map(({ titulo, fecha }) => (
          <li key={titulo} className="flex flex-wrap justify-between gap-x-4">
            <span>{titulo}</span>
            <span className="text-sm text-tenue">{fecha}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ConfirmarEliminacion() {
  const t = useTranslations('asistente');
  const ejemplo = useTranslations('ejemplo');
  const [decision, setDecision] = useState<Decision>('pendiente');

  if (decision !== 'pendiente') {
    return (
      <p role="status" className="rounded-xl border border-linea bg-superficie p-4 text-tenue">
        {t(decision)}: {ejemplo('compras')}
      </p>
    );
  }

  return (
    <div className="rounded-xl bg-aviso-suave p-4">
      <p className="font-semibold text-aviso">{t('confirmarTitulo')}</p>
      <p className="mt-2 text-lg font-bold">{ejemplo('compras')}</p>
      <p className="text-sm">{t('confirmarDetalle')}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => setDecision('eliminada')} className="boton boton-primario">
          {t('eliminar')}
        </button>
        <button type="button" onClick={() => setDecision('conservada')} className="boton boton-secundario">
          {t('conservar')}
        </button>
      </div>
    </div>
  );
}

export function Conversacion() {
  const t = useTranslations('asistente');
  const ejemplo = useTranslations('ejemplo');
  const [texto, setTexto] = useState('');
  const [enviados, setEnviados] = useState<string[]>([]);
  const final = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (enviados.length > 0) final.current?.scrollIntoView({ block: 'end' });
  }, [enviados]);

  function enviar(evento: FormEvent) {
    evento.preventDefault();
    const mensaje = texto.trim();
    if (!mensaje) return;
    setEnviados([...enviados, mensaje]);
    setTexto('');
  }

  return (
    <div className="mx-auto flex h-full max-w-3xl flex-col px-5 md:px-10">
      <h1 className="pt-6 pb-4 text-3xl font-bold md:pt-10">{t('titulo')}</h1>
      <div className="min-h-0 flex-1 overflow-y-auto" tabIndex={0} role="log" aria-label={t('conversacion')}>
        <ul className="space-y-6 pb-6">
          <MensajeUsuario>{ejemplo('pedido')}</MensajeUsuario>
          <MensajeAsistente>
            <p>{ejemplo('respuesta')}</p>
            <TareasCreadas />
          </MensajeAsistente>
          <MensajeUsuario>{ejemplo('pedidoEliminar')}</MensajeUsuario>
          <MensajeAsistente>
            <p>{ejemplo('respuestaEliminar')}</p>
            <ConfirmarEliminacion />
          </MensajeAsistente>
          {enviados.flatMap((mensaje, indice) => [
            <MensajeUsuario key={`usuario-${indice}`}>{mensaje}</MensajeUsuario>,
            <MensajeAsistente key={`asistente-${indice}`}>
              <p>{t('respuestaPrototipo')}</p>
            </MensajeAsistente>,
          ])}
        </ul>
        <div ref={final} />
      </div>
      <form onSubmit={enviar} className="border-t border-linea py-4">
        <div className="flex gap-2">
          <input
            value={texto}
            onChange={(evento) => setTexto(evento.target.value)}
            aria-label={t('escribir')}
            placeholder={t('escribir')}
            maxLength={2000}
            className="campo"
          />
          <button type="submit" aria-label={t('enviar')} title={t('enviar')} className="boton boton-primario px-3">
            <ArrowUp className="size-5" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-2 text-sm text-tenue">
          {t('consumo', { usados: usadosAlEntrar + enviados.length, limite: limiteMensual })}
        </p>
      </form>
    </div>
  );
}
