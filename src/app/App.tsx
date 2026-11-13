import { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { routes } from '@/app/routes.ts';
import MainLayout from '@/components/layout/MainLayout.tsx';

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Suspense fallback={<p>Loading...</p>}>
          <Routes>
            {routes.map(({ path, page: Component }) => (
              <Route key={path} path={path} element={<Component />} />
            ))}
          </Routes>
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  );
}
