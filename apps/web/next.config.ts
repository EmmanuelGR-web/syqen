import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const conTraducciones = createNextIntlPlugin('./src/i18n/request.ts');

const configuracion: NextConfig = {
  poweredByHeader: false,
  devIndicators: { position: 'bottom-right' },
};

export default conTraducciones(configuracion);
