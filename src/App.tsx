/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import AdminProjects from './pages/admin/AdminProjects';
import AdminUsers from './pages/admin/AdminUsers';
import UserProjects from './pages/user/UserProjects';
import UploadVideo from './pages/user/UploadVideo';
import UserUploads from './pages/user/UserUploads';
import QCVideos from './pages/qc/QCVideos';

function DashboardRouter() {
  const { currentUser } = useAppContext();

  if (!currentUser) return <Navigate to="/login" replace />;

  if (currentUser.role === 'Admin') {
    return (
      <Routes>
        <Route path="/" element={<AdminProjects />} />
        <Route path="/users" element={<AdminUsers />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  if (currentUser.role === 'User') {
    return (
      <Routes>
        <Route path="/" element={<UserProjects />} />
        <Route path="/upload/:projectId" element={<UploadVideo />} />
        <Route path="/uploads" element={<UserUploads />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  if (currentUser.role === 'QC') {
    return (
      <Routes>
        <Route path="/" element={<QCVideos />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  return <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<Layout />}>
            <Route path="/*" element={<DashboardRouter />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
