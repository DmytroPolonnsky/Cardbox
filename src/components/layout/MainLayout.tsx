import { useLocation } from 'react-router-dom';
import { AppHeader } from '@/components/layout/AppHeader.tsx';
import { AppFooter } from '@/components/layout/AppFooter.tsx';
import type { ReactNode } from 'react';

export default function MainLayout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const isAuth = ['/register', '/login'].includes(location.pathname);
  const isNotFound = !['/', '/about', '/contact', '/login', '/register'].includes(
    location.pathname,
  );

  return (
    <div>
      {isAuth || isNotFound ? null : <AppHeader />}
      <main className="mx-auto px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10">
        {children}
      </main>
      {isAuth || isNotFound ? null : <AppFooter />}
    </div>
  );
}
