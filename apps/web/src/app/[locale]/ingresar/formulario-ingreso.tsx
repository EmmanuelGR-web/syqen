'use client';

import { Eye, EyeOff } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type FormEvent, useState } from 'react';
import { useRouter } from '@/i18n/navegacion';

export function FormularioIngreso() {
  const t = useTranslations('ingresar');
  const enrutador = useRouter();
  const [visible, setVisible] = useState(false);
  const IconoVisibilidad = visible ? EyeOff : Eye;

  function ingresar(evento: FormEvent) {
    evento.preventDefault();
    enrutador.push('/app/hoy');
  }

  return (
    <form onSubmit={ingresar} className="space-y-5">
      <div className="space-y-1.5">
        <label htmlFor="correo" className="block font-semibold">
          {t('correo')}
        </label>
        <input id="correo" type="email" autoComplete="email" required className="campo" />
      </div>
      <div className="space-y-1.5">
        <label htmlFor="contrasena" className="block font-semibold">
          {t('contrasena')}
        </label>
        <div className="relative">
          <input
            id="contrasena"
            type={visible ? 'text' : 'password'}
            autoComplete="current-password"
            required
            className="campo pr-12"
          />
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={t(visible ? 'ocultar' : 'mostrar')}
            className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-lg text-tenue hover:text-texto"
          >
            <IconoVisibilidad className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <button type="submit" className="boton boton-primario w-full">
        {t('entrar')}
      </button>
    </form>
  );
}
