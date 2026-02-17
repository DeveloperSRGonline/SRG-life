import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from './stores/authStore';
import AppLayout from './components/layout/AppLayout';
import ProtectedRoute from './components/layout/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ProjectListPage from './pages/ProjectListPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import IssueListView from './pages/IssueListView';
import KanbanView from './pages/KanbanView';
import CalendarView from './pages/CalendarView';
import CyclesPage from './pages/CyclesPage';
import ModulesPage from './pages/ModulesPage';
import PagesPage from './pages/PagesPage';
import ProfilePage from './pages/ProfilePage';
import './index.css';

export default function App() {
  const loadUser = useAuthStore((s) => s.loadUser);

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="projects" element={<ProjectListPage />} />
          <Route path="project/:projectId" element={<ProjectDetailPage />}>
            <Route path="issues" element={<IssueListView />} />
            <Route path="board" element={<KanbanView />} />
            <Route path="calendar" element={<CalendarView />} />
            <Route path="cycles" element={<CyclesPage />} />
            <Route path="modules" element={<ModulesPage />} />
            <Route path="pages" element={<PagesPage />} />
          </Route>
          <Route path="cycles" element={<CyclesPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
