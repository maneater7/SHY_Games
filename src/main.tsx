import { StrictMode, lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import StaffDashboard from './staff/StaffDashboard.tsx';

// eslint-disable-next-line react-refresh/only-export-components -- entry point has no exports; fast refresh doesn't apply
const AdminApp = lazy(() => import('./admin/AdminApp.tsx'));

const isAdminRoute = window.location.pathname === '/admin' || window.location.pathname.startsWith('/admin/');
const isDoctorRoute = window.location.pathname === '/doctor' || window.location.pathname.startsWith('/doctor/');
const isPeerRoute = window.location.pathname === '/peer' || window.location.pathname.startsWith('/peer/');
if (isAdminRoute) document.title = 'SHY admin';
if (isDoctorRoute) document.title = 'SHY doctor workspace';
if (isPeerRoute) document.title = 'SHY peer workspace';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isAdminRoute ? (
      <Suspense fallback={<main className="mx-auto max-w-md px-5 py-24 text-center font-semibold">Loading…</main>}>
        <AdminApp />
      </Suspense>
    ) : isDoctorRoute ? (
      <StaffDashboard role="doctor" />
    ) : isPeerRoute ? (
      <StaffDashboard role="peer" />
    ) : (
      <App />
    )}
  </StrictMode>
);
