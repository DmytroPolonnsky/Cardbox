import { lazy } from 'react';
import type { ComponentType } from 'react';

interface Route {
  name: string;
  path: string;
  page: ComponentType;
}

export const routes: Route[] = [
  {
    name: 'Home',
    path: '/',
    page: lazy(() => import('@/pages/Home')),
  },
  {
    name: 'Topic',
    path: '/topic/:id',
    page: lazy(() => import('@/pages/Topic')),
  },
  { name: 'Register', path: '/register', page: lazy(() => import('@/pages/Register')) },
  { name: 'Login', path: '/login', page: lazy(() => import('@/pages/Login')) },
  { name: 'NotFound', path: '*', page: lazy(() => import('@/pages/NotFound')) },
];
