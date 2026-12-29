import crearProxy from 'next-intl/middleware';
import { rutas } from './i18n/rutas';

export default crearProxy(rutas);

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
