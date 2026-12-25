/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { BusinessPage } from './pages/BusinessPage';
import { GovernancePage } from './pages/GovernancePage';
import { NewsPage } from './pages/NewsPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { CareersPage } from './pages/CareersPage';
import { CareerDetailPage } from './pages/CareerDetailPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DataProvider>
          <Routes>
            {/* Panel Admin terpisah dari tata letak publik */}
            <Route path="/admin" element={<AdminDashboardPage />} />

            {/* Halaman Situs Profil Perusahaan */}
            <Route
              path="/"
              element={
                <Layout>
                  <HomePage />
                </Layout>
              }
            />
            <Route
              path="/about"
              element={
                <Layout>
                  <AboutPage />
                </Layout>
              }
            />
            <Route
              path="/business"
              element={
                <Layout>
                  <BusinessPage />
                </Layout>
              }
            />
            <Route
              path="/governance"
              element={
                <Layout>
                  <GovernancePage />
                </Layout>
              }
            />
            <Route
              path="/news"
              element={
                <Layout>
                  <NewsPage />
                </Layout>
              }
            />
            <Route
              path="/news/:slug"
              element={
                <Layout>
                  <NewsDetailPage />
                </Layout>
              }
            />
            <Route
              path="/careers"
              element={
                <Layout>
                  <CareersPage />
                </Layout>
              }
            />
            <Route
              path="/careers/:slug"
              element={
                <Layout>
                  <CareerDetailPage />
                </Layout>
              }
            />
            <Route
              path="/contact"
              element={
                <Layout>
                  <ContactPage />
                </Layout>
              }
            />
            <Route
              path="*"
              element={
                <Layout>
                  <NotFoundPage />
                </Layout>
              }
            />
          </Routes>
        </DataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
