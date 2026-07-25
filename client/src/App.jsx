import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import TopNavbar from './components/layout/TopNavbar';
import Dashboard from './pages/Dashboard';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import MyRecords from './pages/MyRecords';
import ShareView from './pages/ShareView';

// Wrapper for dashboard routes
const DashboardLayout = () => (
  <div className="flex min-h-screen bg-gray-100">
    <Sidebar />
    <div className="flex-1 flex flex-col min-w-0">
      <TopNavbar />
      <main className="flex-1 p-6 overflow-x-hidden overflow-y-auto">
        <Outlet />
      </main>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/share/:token" element={<ShareView />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="records" element={<MyRecords />} />
        </Route>
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </Router>
  );
}


export default App;
