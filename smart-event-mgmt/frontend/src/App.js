import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import AdminLoginPage from './pages/AdminLoginPage';
import MyEventsPage from './pages/MyEventsPage';
import AdminPage from './pages/AdminPage';

function AppContent() {
  const { role } = useAuth();
  const [page, setPage] = useState('home');

  const navigate = (p) => {
    setPage(p);
    window.scrollTo(0, 0); // Scroll to top on navigation
  };

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'login':
        return role === 'student' ? <HomePage onNavigate={navigate} /> : <LoginPage onNavigate={navigate} />;
      case 'admin-login':
        return role === 'admin' ? <AdminPage onNavigate={navigate} /> : <AdminLoginPage onNavigate={navigate} />;
      case 'my-events':
        return role === 'student' ? <MyEventsPage onNavigate={navigate} /> : <LoginPage onNavigate={navigate} />;
      case 'admin':
        return role === 'admin' ? <AdminPage onNavigate={navigate} /> : <AdminLoginPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="app-wrapper">
      <Navbar onNavigate={navigate} currentPage={page} />
      <main>
        {renderPage()}
      </main>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#13132a',
            color: '#f8fafc',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '12px',
            fontSize: '14px',
            fontFamily: 'Inter, sans-serif',
          },
          success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
