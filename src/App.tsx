import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { useState } from 'react';
import PublicLanding from './components/PublicLanding';
import Login from './components/Login';
import Signup from './components/Signup';
import ResearcherDashboard from './components/ResearcherDashboard';
import AdminPanel from './components/AdminPanel';
import AIPredictiveInterface from './components/AIPredictiveInterface';

export default function App() {
  const [user, setUser] = useState<{ role: 'researcher' | 'admin' ; name: string } | null>(null);

  const handleLogin = (role: 'researcher' | 'admin', name: string) => {
    setUser({ role, name });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicLanding />} />
        <Route path="/ai-forecaster" element={<AIPredictiveInterface userRole={user?.role || null} />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup onSignup={handleLogin} />} />
        <Route
          path="/researcher"
          element={
            user?.role === 'researcher' ? (
              <ResearcherDashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/admin"
          element={
            user?.role === 'admin' ? (
              <AdminPanel user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
