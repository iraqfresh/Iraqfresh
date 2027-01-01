/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthProvider } from './context/AuthContext';
import { CatalogProvider } from './context/CatalogContext';
import { MenuPage } from './pages/MenuPage';
import {
  ADMIN_DASHBOARD_PATH,
  ADMIN_ITEMS_PATH,
  SECRET_ADMIN_SIGNIN_PATH,
} from './utils/catalog';

const SecretSignInPage = lazy(() =>
  import('./pages/SecretSignInPage').then((m) => ({ default: m.SecretSignInPage }))
);
const AdminLayout = lazy(() =>
  import('./components/AdminLayout').then((m) => ({ default: m.AdminLayout }))
);
const AdminDashboardPage = lazy(() =>
  import('./pages/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);
const AdminItemsPage = lazy(() =>
  import('./pages/AdminItemsPage').then((m) => ({ default: m.AdminItemsPage }))
);

function RouteLoadingFallback() {
  return (
    <div
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#121215] text-[#F4F3EF]"
    >
      <Loader2 className="h-6 w-6 animate-spin text-[#A3E635]" aria-label="جاري التحميل" />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <CatalogProvider>
          <BrowserRouter>
            <Suspense fallback={<RouteLoadingFallback />}>
              <Routes>
                <Route path="/" element={<MenuPage />} />
                <Route path={SECRET_ADMIN_SIGNIN_PATH} element={<SecretSignInPage />} />
                <Route
                  path={ADMIN_DASHBOARD_PATH}
                  element={
                    <AdminLayout>
                      <AdminDashboardPage />
                    </AdminLayout>
                  }
                />
                <Route
                  path={ADMIN_ITEMS_PATH}
                  element={
                    <AdminLayout>
                      <AdminItemsPage />
                    </AdminLayout>
                  }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </CatalogProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
