import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import MainLayout from '@/components/layout/MainLayout.tsx';
import AuthLayout from '@/components/layout/AuthLayout.tsx';
import { Loader } from '@/components/ui/Loader.tsx';
import { ProtectedRoute } from '@/app/ProtectedRoute.tsx';
import { GuestRoute } from '@/app/GuestRoute.tsx';

const Home = lazy(() => import('@/pages/Home'));
const Topic = lazy(() => import('@/pages/Topic'));
const Login = lazy(() => import('@/pages/Login'));
const Register = lazy(() => import('@/pages/Register'));
const NotFound = lazy(() => import('@/pages/NotFound'));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route element={<GuestRoute />}>
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/topic/:id" element={<Topic />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
