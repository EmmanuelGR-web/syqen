import { createNavigation } from 'next-intl/navigation';
import { rutas } from './rutas';

export const { getPathname, Link, redirect, usePathname, useRouter } = createNavigation(rutas);
