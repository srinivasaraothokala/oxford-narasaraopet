import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ROUTE_PATHS } from './routePaths';
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';
import Loader from '../components/ui/Loader';

const Home = lazy(() => import('../pages/Home'));
const About = lazy(() => import('../pages/About'));
const Infrastructure = lazy(() => import('../pages/Infrastructure'));
const Gallery = lazy(() => import('../pages/Gallery'));
const Admissions = lazy(() => import('../pages/Admissions'));
const Certificates = lazy(() => import('../pages/Certificates'));
const Contact = lazy(() => import('../pages/Contact'));
const Transport = lazy(() => import('../pages/Transport'));
const News = lazy(() => import('../pages/News'));
const NotFound = lazy(() => import('../pages/NotFound'));

const AdminLogin = lazy(() => import('../pages/AdminLogin'));
const AdminDashboard = lazy(() => import('../pages/AdminDashboard'));
const AdminAnnouncements = lazy(() => import('../pages/admin/AdminAnnouncements'));
const AdminNews = lazy(() => import('../pages/admin/AdminNews'));
const AdminGallery = lazy(() => import('../pages/admin/AdminGallery'));
const AdminAdmissions = lazy(() => import('../pages/admin/AdminAdmissions'));
const AdminSettings = lazy(() => import('../pages/admin/AdminSettings'));

export const AppRoutes = () => {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={ROUTE_PATHS.HOME} element={<Home />} />
          <Route path={ROUTE_PATHS.ABOUT} element={<About />} />
          <Route path={ROUTE_PATHS.INFRASTRUCTURE} element={<Infrastructure />} />
          <Route path={ROUTE_PATHS.GALLERY} element={<Gallery />} />
          <Route path={ROUTE_PATHS.ADMISSIONS} element={<Admissions />} />
          <Route path={ROUTE_PATHS.CERTIFICATES} element={<Certificates />} />
          <Route path={ROUTE_PATHS.CONTACT} element={<Contact />} />
          <Route path={ROUTE_PATHS.TRANSPORT} element={<Transport />} />
          <Route path={ROUTE_PATHS.NEWS} element={<News />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route element={<AdminLayout />}>
          <Route path={ROUTE_PATHS.ADMIN_LOGIN} element={<AdminLogin />} />
          <Route path={ROUTE_PATHS.ADMIN_DASHBOARD} element={<AdminDashboard />} />
          <Route path="/admin/announcements" element={<AdminAnnouncements />} />
          <Route path="/admin/news" element={<AdminNews />} />
          <Route path="/admin/gallery" element={<AdminGallery />} />
          <Route path="/admin/admissions" element={<AdminAdmissions />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
