import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthScreen     from './components/auth/AuthScreen';
import Sidebar        from './components/layout/Sidebar';
import Topbar         from './components/layout/Topbar';
import Dashboard      from './components/pages/Dashboard';
import ResumeAnalyzer from './components/pages/ResumeAnalyzer';
import CareerPaths    from './components/pages/CareerPaths';
import InterviewPrep  from './components/pages/InterviewPrep';
import JobTracker     from './components/pages/JobTracker';
import './App.css';

function PrivateLayout() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-body">
        <Topbar />
        <main className="app-main">
          <Routes>
            <Route path="/"          element={<Dashboard />} />
            <Route path="/resume"    element={<ResumeAnalyzer />} />
            <Route path="/careers"   element={<CareerPaths />} />
            <Route path="/interview" element={<InterviewPrep />} />
            <Route path="/jobs"      element={<JobTracker />} />
            <Route path="*"          element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<AuthScreen />} />
          <Route path="/*"     element={<PrivateLayout />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
