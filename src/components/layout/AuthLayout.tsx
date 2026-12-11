import { Outlet } from 'react-router-dom';

import { AppFooter } from '@/components/AppFooter.tsx';

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex flex-1 items-center justify-center px-4 py-8">
        <Outlet />
      </main>
      <AppFooter />
    </div>
  );
}
