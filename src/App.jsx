
import {
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AppLayout from './components/AppLayout';
import Projects from './pages/Projects';
import Tasks from './pages/Tasks';
import ProjectDetails from './pages/ProjectDetails';
import ProtectedRoute from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <Routes>
      {/* Login Page */}
      <Route path="/" element={<Login />} />

      {/* Protected Pages */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
          <Route path="/tasks" element={<Tasks />} />
        </Route>
      </Route>

      {/* Invalid URL */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
          </Routes>
    </ErrorBoundary>
  );
}

export default App;
