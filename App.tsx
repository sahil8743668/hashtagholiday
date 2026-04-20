
import React, { Suspense } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import AITools from './pages/AITools';
import Packages from './pages/Packages';
import Corporate from './pages/Corporate';
import PackageDetail from './pages/PackageDetail';
import Login from './pages/Login';
import TeamLogin from './pages/TeamLogin';

import { AuthProvider } from './components/AuthContext';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';

import CRM from './pages/CRM';
import Profile from './pages/Profile';
import RoleProtectedRoute from './components/RoleProtectedRoute';
import ProtectedRoute from './components/ProtectedRoute';

const LoadingFallback = () => (
  <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-[200]">
    <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
    <p className="mt-4 text-slate-400 font-black text-xs uppercase tracking-widest animate-pulse">Curating Your Adventure</p>
  </div>
);

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <div className="min-h-screen flex flex-col bg-slate-50">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/team-login" element={<TeamLogin />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="*" element={
              <>
                <Navbar />
                <main className="flex-grow pb-24 md:pb-0">
                  <Suspense fallback={<LoadingFallback />}>
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/ai-tools" element={<AITools />} />
                      <Route path="/packages" element={<Packages />} />
                      <Route path="/package/:id" element={<PackageDetail />} />
                      <Route path="/corporate" element={<Corporate />} />
                      <Route path="/crm" element={
                        <RoleProtectedRoute allowedRoles={['admin', 'travel-expert']}>
                          <CRM />
                        </RoleProtectedRoute>
                      } />
                      <Route path="/profile" element={
                        <ProtectedRoute>
                          <Profile />
                        </ProtectedRoute>
                      } />
                      <Route path="*" element={<Home />} />
                    </Routes>
                  </Suspense>
                </main>
                <div className="md:hidden">
                  <BottomNav />
                </div>
              </>
            } />
          </Routes>

          {/* Desktop only Floating WhatsApp - only if not on auth pages */}
          <Routes>
            <Route path="/login" element={null} />
            <Route path="/register" element={null} />
            <Route path="/forgot-password" element={null} />
            <Route path="*" element={
            <a 
              href="https://wa.me/yournumber" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden md:flex fixed bottom-10 right-10 z-40 bg-emerald-500 text-white p-5 rounded-full shadow-[0_20px_50px_rgba(16,185,129,0.3)] hover:scale-110 active:scale-95 transition-all items-center justify-center group"
              aria-label="Contact on WhatsApp"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.406.832 3.391 1.437 5.248 1.438 5.461 0 9.907-4.448 9.91-9.913.002-2.646-1.029-5.133-2.902-7.007-1.874-1.874-4.359-2.907-7.01-2.909-5.462 0-9.908 4.448-9.91 9.913-.001 2.136.546 3.73 1.584 5.321l-1.01 3.691 3.78-1.033z" />
              </svg>
            </a>
          } />
        </Routes>
      </div>
    </HashRouter>
    </AuthProvider>
  );
};

export default App;
