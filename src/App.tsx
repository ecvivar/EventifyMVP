import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { MainLayout } from './components/layout/MainLayout';
import { LoginPage } from './pages/LoginPage';
import { Dashboard } from './pages/Dashboard';
// CRM Module
import { CRMDashboard } from './pages/crm/CRMDashboard';
// Vendors Module
import { VendorsPage } from './pages/vendors/VendorsPage';
// Planning Module
import { PlanningPage } from './pages/planning/PlanningPage';
// Financial Module
import { FinancialPage } from './pages/financial/FinancialPage';
// Reports Module
import { ReportsPage } from './pages/ReportsPage';
function ProtectedRoute({
  children,
  module
}: {
  children: React.ReactNode;
  module?: string;
}) {
  const {
    user,
    hasAccess
  } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (module && !hasAccess(module)) {
    return <Navigate to="/dashboard" replace />;
  }
  return <>{children}</>;
}
function AppRoutes() {
  const {
    user
  } = useAuth();
  return <Routes>
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />} />

      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      <Route path="/dashboard" element={<ProtectedRoute>
            <MainLayout>
              <Dashboard />
            </MainLayout>
          </ProtectedRoute>} />

      {/* CRM Module */}
      <Route path="/crm/*" element={<ProtectedRoute module="crm">
            <MainLayout>
              <CRMDashboard />
            </MainLayout>
          </ProtectedRoute>} />

      {/* Vendors Module */}
      <Route path="/vendors/*" element={<ProtectedRoute module="vendors">
            <MainLayout>
              <VendorsPage />
            </MainLayout>
          </ProtectedRoute>} />

      {/* Planning Module */}
      <Route path="/planning/*" element={<ProtectedRoute module="planning">
            <MainLayout>
              <PlanningPage />
            </MainLayout>
          </ProtectedRoute>} />

      {/* Financial Module */}
      <Route path="/financial/*" element={<ProtectedRoute module="financial">
            <MainLayout>
              <FinancialPage />
            </MainLayout>
          </ProtectedRoute>} />

      {/* Reports Module */}
      <Route path="/reports/*" element={<ProtectedRoute module="reports">
            <MainLayout>
              <ReportsPage />
            </MainLayout>
          </ProtectedRoute>} />
    </Routes>;
}
export function App() {
  return <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>;
}