import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from '@/components/layout/Sidebar';
import { Dashboard } from '@/pages/Dashboard';
import { FrameworkPage } from '@/pages/Framework';
import { PlanPage } from '@/pages/Plan';
import { LogPage } from '@/pages/Log';
import { SubjectsPage } from '@/pages/Subjects';
import { SubjectDetailPage } from '@/pages/SubjectDetail';
import { LoginPage } from '@/pages/Login';
import { useAuth } from '@/hooks/useAuth';
import { useAppStore } from '@/store/useAppStore';
import { useEffect } from 'react';
import pageBgImg from '@/assets/images/003177588c6c24c951d8abc591b07bbe.jpg';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  const { syncFromCloud } = useAppStore();

  useEffect(() => {
    if (user) {
      syncFromCloud();
    }
  }, [user, syncFromCloud]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return user ? <>{children}</> : <Navigate to="/login" />;
};

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return user ? <Navigate to="/" /> : <>{children}</>;
};

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
                <Route path="*" element={
                    <ProtectedRoute>
                        <div className="flex">
                            <Sidebar />
                            <div className="flex-1 ml-64 relative">
                                <div className="fixed inset-0 ml-64 pointer-events-none z-0">
                                    <img 
                                        src={pageBgImg} 
                                        alt="Page Background" 
                                        className="w-full h-full object-cover opacity-15"
                                    />
                                </div>
                                <div className="relative z-10">
                                    <Routes>
                                        <Route path="/" element={<Dashboard />} />
                                        <Route path="/framework" element={<FrameworkPage />} />
                                        <Route path="/plan" element={<PlanPage />} />
                                        <Route path="/log" element={<LogPage />} />
                                        <Route path="/subjects" element={<SubjectsPage />} />
                                        <Route path="/subject/:id" element={<SubjectDetailPage />} />
                                    </Routes>
                                </div>
                            </div>
                        </div>
                    </ProtectedRoute>
                } />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
