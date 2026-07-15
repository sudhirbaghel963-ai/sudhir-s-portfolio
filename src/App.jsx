import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { SeoHead } from './components/seo/SeoHead';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogPostDetailPage } from './pages/BlogPostDetailPage';
import { ContactPage } from './pages/ContactPage';
import { FoundationPage } from './pages/FoundationPage';

// Admin CMS Components
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminGuard } from './components/admin/AdminGuard';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminDashboardHome } from './components/admin/AdminDashboardHome';
import { AdminProjectsManager } from './components/admin/AdminProjectsManager';
import { AdminBlogManager } from './components/admin/AdminBlogManager';
import { AdminSettings } from './components/admin/AdminSettings';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <SeoHead />
      <Routes>
        {/* Standalone Admin Login Route */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Routes with Dashboard Layout */}
        <Route
          path="/admin/*"
          element={
            <AdminGuard>
              <AdminLayout>
                <Routes>
                  <Route path="/" element={<AdminDashboardHome />} />
                  <Route path="projects" element={<AdminProjectsManager />} />
                  <Route path="blog" element={<AdminBlogManager />} />
                  <Route path="settings" element={<AdminSettings />} />
                  <Route path="*" element={<AdminDashboardHome />} />
                </Routes>
              </AdminLayout>
            </AdminGuard>
          }
        />

        {/* Public Website Routes with Main Layout & Cinematic Transitions */}
        <Route
          path="*"
          element={
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/portfolio" element={<PortfolioPage />} />
                <Route path="/blog" element={<BlogIndexPage />} />
                <Route path="/blog/:slug" element={<BlogPostDetailPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/foundation" element={<FoundationPage />} />
                <Route path="*" element={<FoundationPage />} />
              </Routes>
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
