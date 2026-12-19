import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import ProtectedRoute from './components/ProtectedRoute';
// Imported directly rather than through the barrel: the barrel re-exports
// every component, which would pull the whole library and its CSS into the
// initial bundle just to show a spinner.
import { Loading } from './components/ui/States';
import { AuthProvider } from './context/AuthContext';
import { ROLES } from './services/authService';

/**
 * Application routes.
 *
 * Pages are loaded lazily so a visitor to the public site does not download
 * the staff portal, and vice versa. Suspense shows the shared loading state
 * while a route chunk is fetched.
 *
 * Route guards here decide what is rendered. They are not a security
 * boundary: the Laravel API must enforce the same role rules server-side.
 */
const HomePage = lazy(() => import('./pages/public/HomePage'));
const DevelopmentDataPage = lazy(() =>
  import('./pages/public/DevelopmentDataPage')
);
const ContactPage = lazy(() => import('./pages/public/ContactPage'));
const AboutPage = lazy(() => import('./pages/public/AboutPage'));
const ServicesPage = lazy(() => import('./pages/public/ServicesPage'));
const AnnouncementsPage = lazy(() => import('./pages/public/AnnouncementsPage'));
const AnnouncementDetailPage = lazy(() =>
  import('./pages/public/AnnouncementDetailPage')
);
const DownloadsPage = lazy(() => import('./pages/public/DownloadsPage'));
const PolicyPage = lazy(() => import('./pages/public/PolicyPage'));
const NotFoundPage = lazy(() => import('./pages/public/NotFoundPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));

// The staff shell is lazy as well as its pages: a member of the public
// should never download the portal sidebar, its icons or its styles.
const PortalLayout = lazy(() => import('./layouts/PortalLayout'));
const DashboardPage = lazy(() => import('./pages/portal/DashboardPage'));
const DataEntryPage = lazy(() => import('./pages/portal/DataEntryPage'));
const AccomplishmentsPage = lazy(() =>
  import('./pages/portal/AccomplishmentsPage')
);
const AccountPage = lazy(() => import('./pages/portal/AccountPage'));
const AccountsAdminPage = lazy(() =>
  import('./pages/portal/AccountsAdminPage')
);
const AnnouncementsAdminPage = lazy(() =>
  import('./pages/portal/AnnouncementsAdminPage')
);
const ValidationPage = lazy(() => import('./pages/portal/ValidationPage'));

/** 404 shown inside the portal shell for signed-in staff. */
function PortalNotFound() {
  return (
    <div className="portal-page">
      <div className="portal-page__header">
        <div>
          <h1 className="portal-page__title">Page not found</h1>
          <p className="portal-page__lead">
            That page does not exist in the portal. Use the navigation to the
            left to continue.
          </p>
        </div>
      </div>
    </div>
  );
}

function RouteFallback() {
  return (
    <div className="page">
      <div className="container">
        <Loading label="Loading page" />
      </div>
    </div>
  );
}

// Injected by webpack's DefinePlugin: '/' in development, '/<repo>/' when
// the site is built for GitHub Pages. The router and the asset URLs have to
// agree on it, or every deep link 404s.
/* global __PUBLIC_PATH__ */
const BASE_PATH = __PUBLIC_PATH__;

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter basename={BASE_PATH}>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            {/* ------------------------------------------- Public site */}
            <Route element={<PublicLayout />}>
              <Route index element={<HomePage />} />
              <Route path="development-data" element={<DevelopmentDataPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="announcements" element={<AnnouncementsPage />} />
              <Route path="announcements/:slug" element={<AnnouncementDetailPage />} />
              <Route path="downloads" element={<DownloadsPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="privacy" element={<PolicyPage kind="privacy" />} />
              <Route path="accessibility" element={<PolicyPage kind="accessibility" />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            {/* ------------------------------------------- Staff portal */}
            <Route
              path="/portal"
              element={
                <ProtectedRoute>
                  <PortalLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="dashboard" replace />} />

              <Route
                path="dashboard"
                element={
                  <ProtectedRoute roles={[ROLES.ADMIN, ROLES.VALIDATOR]}>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="encoding"
                element={
                  <ProtectedRoute roles={[ROLES.FOCAL]}>
                    <DataEntryPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="validation"
                element={
                  <ProtectedRoute roles={[ROLES.ADMIN, ROLES.VALIDATOR]}>
                    <ValidationPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="accomplishments"
                element={
                  <ProtectedRoute roles={[ROLES.FOCAL]}>
                    <AccomplishmentsPage />
                  </ProtectedRoute>
                }
              />

              {/* Issuing accounts is an administrator function only. */}
              <Route
                path="accounts"
                element={
                  <ProtectedRoute roles={[ROLES.ADMIN]}>
                    <AccountsAdminPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="announcements"
                element={
                  <ProtectedRoute roles={[ROLES.ADMIN]}>
                    <AnnouncementsAdminPage />
                  </ProtectedRoute>
                }
              />

              {/* Every signed-in account manages its own details. */}
              <Route path="account" element={<AccountPage />} />

              <Route path="*" element={<PortalNotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}
