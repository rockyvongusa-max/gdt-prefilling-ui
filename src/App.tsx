import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import LoginPage from './pages/Login/LoginPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import EnterpriseListPage from './pages/EnterpriseList/EnterpriseListPage';
import DeclarationFormPage from './pages/DeclarationForm/DeclarationFormPage';
import InvoiceDetailPage from './pages/InvoiceDetail/InvoiceDetailPage';
import TaxPaymentPage from './pages/TaxPayment/TaxPaymentPage';
import BusinessProfilePage from './pages/BusinessProfile/BusinessProfilePage';
import ServiceCardsPage from './pages/ServiceCards/ServiceCardsPage';

// Auth guard
const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token = localStorage.getItem('gdt_token');
  return token ? <>{children}</> : <Navigate to="/login" replace />;
};

// Main app layout with sidebar + header
const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeItem, setActiveItem] = useState('dashboard');
  const navigate = useNavigate();

  const handleNav = (id: string) => {
    setActiveItem(id);
    const routes: Record<string, string> = {
      dashboard: '/dashboard',
      enterprise: '/enterprise',
      declaration: '/declaration',
      invoice: '/invoice',
      payment: '/payment',
      report: '/dashboard',
      setup: '/profile',
      user: '/profile',
    };
    navigate(routes[id] || '/dashboard');
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activeItem={activeItem} onNavigate={handleNav} />
      <div className="flex-1 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/dashboard"
          element={<PrivateRoute><AppLayout><DashboardPage /></AppLayout></PrivateRoute>}
        />
        <Route
          path="/enterprise"
          element={<PrivateRoute><AppLayout><EnterpriseListPage /></AppLayout></PrivateRoute>}
        />
        <Route
          path="/declaration"
          element={<PrivateRoute><AppLayout><DeclarationFormPage /></AppLayout></PrivateRoute>}
        />
        <Route
          path="/invoice"
          element={<PrivateRoute><AppLayout><InvoiceDetailPage /></AppLayout></PrivateRoute>}
        />
        <Route
          path="/payment"
          element={<PrivateRoute><AppLayout><TaxPaymentPage /></AppLayout></PrivateRoute>}
        />
        <Route
          path="/profile"
          element={<PrivateRoute><AppLayout><BusinessProfilePage /></AppLayout></PrivateRoute>}
        />
        <Route
          path="/services"
          element={<PrivateRoute><AppLayout><ServiceCardsPage /></AppLayout></PrivateRoute>}
        />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
