/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SplashScreen from './components/SplashScreen';
import { AuthProvider } from './hooks/AuthContext';

// Lazy loaded page components
const AgendaPage = lazy(() => import('./pages/AgendaPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const PartnersPage = lazy(() => import('./pages/PartnersPage'));
const CharterPage = lazy(() => import('./pages/CharterPage'));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const DepartmentsPage = lazy(() => import('./pages/DepartmentsPage'));
const ApplyPage = lazy(() => import('./pages/ApplyPage'));
const ArticlesPage = lazy(() => import('./pages/ArticlesPage'));
const PressPage = lazy(() => import('./pages/PressPage'));
const AnnouncementsPage = lazy(() => import('./pages/AnnouncementsPage'));
const TrainingPage = lazy(() => import('./pages/TrainingPage'));
const ActivitiesPage = lazy(() => import('./pages/ActivitiesPage'));
const EventsPage = lazy(() => import('./pages/EventsPage'));
const CustomFormPage = lazy(() => import('./pages/CustomFormPage'));
const ArchivesPage = lazy(() => import('./pages/ArchivesPage'));
const EventProposalPage = lazy(() => import('./pages/EventProposalPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const SignupPage = lazy(() => import('./pages/SignupPage'));
const Dashboard = lazy(() => import('./components/Dashboard'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'));

// High-performance loading fallback
const PageLoader = () => (
  <div className="min-h-screen bg-slate-50 dark:bg-[#030712] flex items-center justify-center transition-colors">
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-4 border-[#00209F]/10 dark:border-[#00209F]/10"></div>
        <div className="absolute inset-0 rounded-full border-4 border-t-[#00209F] animate-spin"></div>
      </div>
      <p className="text-[10px] font-black uppercase tracking-widest text-[#00209F] dark:text-[#00209F]/80 animate-pulse">
        Chargement...
      </p>
    </div>
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <SplashScreen />
      <BrowserRouter>
        <div className="w-full max-w-full overflow-x-hidden relative flex flex-col min-h-screen">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
              <Route path="/realisations" element={<AchievementsPage />} />
              <Route path="/agenda" element={<AgendaPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/organisation/galerie" element={<GalleryPage />} />
              <Route path="/partners" element={<PartnersPage />} />
              <Route path="/charte" element={<CharterPage />} />
              <Route path="/team/equipe" element={<TeamPage />} />
              <Route path="/team/departements" element={<DepartmentsPage />} />
              <Route path="/team/postuler" element={<ApplyPage />} />
              <Route path="/media/articles" element={<ArticlesPage />} />
              <Route path="/media/presse" element={<PressPage />} />
              <Route path="/media/annonces" element={<AnnouncementsPage />} />
              <Route path="/programme/formations" element={<TrainingPage />} />
              <Route path="/programme/activites" element={<ActivitiesPage />} />
              <Route path="/programme/evenements" element={<EventsPage />} />
              <Route path="/programme/evenements/proposer" element={<EventProposalPage />} />
              <Route path="/inscription/:formId" element={<CustomFormPage />} />
              <Route path="/programme/archives" element={<ArchivesPage />} />
            </Routes>
          </Suspense>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
