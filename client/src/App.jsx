import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Layout
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public pages
import Home from './pages/Home';
import OrganisationDetails from './pages/about/OrganisationDetails';
import OrgChart from './pages/about/OrgChart';
import Achievements from './pages/about/Achievements';
import Circulars from './pages/documents/Circulars';
import StoresInstructions from './pages/documents/StoresInstructions';
import RbInstructions from './pages/documents/RbInstructions';
import Jpos from './pages/documents/Jpos';
import Officers from './pages/officers/Officers';
import TransferOrders from './pages/officers/TransferOrders';
import WorkDistribution from './pages/officers/WorkDistribution';
import MeetingMinutes from './pages/meetings/MeetingMinutes';
import Inspections from './pages/meetings/Inspections';

// Admin pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminOfficers from './pages/admin/AdminOfficers';
import AdminOrg from './pages/admin/AdminOrg';
import AdminCirculars from './pages/admin/pages/AdminCirculars';
import AdminStoresInstructions from './pages/admin/pages/AdminStoresInstructions';
import AdminRbInstructions from './pages/admin/pages/AdminRbInstructions';
import AdminJpos from './pages/admin/pages/AdminJpos';
import AdminAchievements from './pages/admin/pages/AdminAchievements';
import AdminTransferOrders from './pages/admin/pages/AdminTransferOrders';
import AdminWorkDistribution from './pages/admin/pages/AdminWorkDistribution';
import AdminMeetingMinutes from './pages/admin/pages/AdminMeetingMinutes';
import AdminInspections from './pages/admin/pages/AdminInspections';

function PublicLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}

function NotFound() {
  return (
    <div className="text-center py-24 px-4">
      <h1 className="text-6xl font-bold text-gray-200">404</h1>
      <p className="text-xl text-gray-600 mt-4">Page not found</p>
      <a href="/" className="mt-6 inline-block btn-primary">
        Return to Home
      </a>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route
            path="/"
            element={
              <PublicLayout>
                <Home />
              </PublicLayout>
            }
          />
          <Route
            path="/about/organisation"
            element={
              <PublicLayout>
                <OrganisationDetails />
              </PublicLayout>
            }
          />
          <Route
            path="/about/org-chart"
            element={
              <PublicLayout>
                <OrgChart />
              </PublicLayout>
            }
          />
          <Route
            path="/about/achievements"
            element={
              <PublicLayout>
                <Achievements />
              </PublicLayout>
            }
          />
          <Route
            path="/documents/circulars"
            element={
              <PublicLayout>
                <Circulars />
              </PublicLayout>
            }
          />
          <Route
            path="/documents/stores-instructions"
            element={
              <PublicLayout>
                <StoresInstructions />
              </PublicLayout>
            }
          />
          <Route
            path="/documents/rb-instructions"
            element={
              <PublicLayout>
                <RbInstructions />
              </PublicLayout>
            }
          />
          <Route
            path="/documents/jpos"
            element={
              <PublicLayout>
                <Jpos />
              </PublicLayout>
            }
          />
          <Route
            path="/officers"
            element={
              <PublicLayout>
                <Officers />
              </PublicLayout>
            }
          />
          <Route
            path="/officers/transfer-orders"
            element={
              <PublicLayout>
                <TransferOrders />
              </PublicLayout>
            }
          />
          <Route
            path="/officers/work-distribution"
            element={
              <PublicLayout>
                <WorkDistribution />
              </PublicLayout>
            }
          />
          <Route
            path="/meetings/minutes"
            element={
              <PublicLayout>
                <MeetingMinutes />
              </PublicLayout>
            }
          />
          <Route
            path="/meetings/inspections"
            element={
              <PublicLayout>
                <Inspections />
              </PublicLayout>
            }
          />

          {/* Admin routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="circulars" element={<AdminCirculars />} />
            <Route path="stores-instructions" element={<AdminStoresInstructions />} />
            <Route path="rb-instructions" element={<AdminRbInstructions />} />
            <Route path="jpos" element={<AdminJpos />} />
            <Route path="achievements" element={<AdminAchievements />} />
            <Route path="transfer-orders" element={<AdminTransferOrders />} />
            <Route path="work-distribution" element={<AdminWorkDistribution />} />
            <Route path="meeting-minutes" element={<AdminMeetingMinutes />} />
            <Route path="inspections" element={<AdminInspections />} />
            <Route path="officers" element={<AdminOfficers />} />
            <Route path="org" element={<AdminOrg />} />
          </Route>

          {/* 404 */}
          <Route
            path="*"
            element={
              <PublicLayout>
                <NotFound />
              </PublicLayout>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
