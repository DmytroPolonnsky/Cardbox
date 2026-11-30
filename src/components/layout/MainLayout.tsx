import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { AppHeader } from '@/components/AppHeader.tsx';
import { AppFooter } from '@/components/AppFooter.tsx';
import { Loader } from '@/components/ui/Loader.tsx';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <main className="mx-auto flex w-full flex-1 flex-col px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10">
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>
      <AppFooter />
    </div>
  );
}
