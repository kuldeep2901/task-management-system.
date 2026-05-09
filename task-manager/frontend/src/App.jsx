import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import TasksPage from './pages/TasksPage.jsx';
import { useAuth } from './hooks/useAuth.js';

export default function App() {
  const { token } = useAuth();

  return (
    <Routes>
      <Route
        path="/"
        element={token ? <Navigate to="/tasks" replace /> : <Navigate to="/login" replace />}
      />
      <Route path="/login" element={!token ? <LoginPage /> : <Navigate to="/tasks" replace />} />
      <Route
        path="/register"
        element={!token ? <RegisterPage /> : <Navigate to="/tasks" replace />}
      />
      <Route path="/tasks" element={token ? <TasksPage /> : <Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

