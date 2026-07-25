import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';

import Sidebar from './components/layout/Sidebar';
import TopNavbar from './components/layout/TopNavbar';
import Dashboard from './pages/Dashboard';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import MyRecords from './pages/MyRecords';
import UploadRecord from './pages/UploadRecord';
import Categories from './pages/Categories';
import CategoryDetails from './pages/CategoryDetails';
import Search from './pages/Search';
import ShareCenter from './pages/ShareCenter';
import SharedRecordView from './pages/SharedRecordView';
import ShareView from './pages/ShareView';
import ActivityHistory from './pages/ActivityHistory';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

// Wrapper for dashboard routes
const DashboardLayout = () => (
  <ProtectedRoute>
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar />
        <main className="flex-1 p-6 overflow-x-hidden overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  </ProtectedRoute>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/shared/:shareId" element={<SharedRecordView />} />
          <Route path="/share/:token" element={<ShareView />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="records" element={<MyRecords />} />
            <Route path="upload" element={<UploadRecord />} />
            <Route path="categories" element={<Categories />} />
            <Route path="categories/:id" element={<CategoryDetails />} />
            <Route path="search" element={<Search />} />
            <Route path="share" element={<ShareCenter />} />
            <Route path="activity" element={<ActivityHistory />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}


export default App;
