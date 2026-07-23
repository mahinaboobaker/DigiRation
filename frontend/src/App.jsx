import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

// User Pages
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Family from "./pages/Family";
import RationCard from "./pages/RationCard";
import Quota from "./pages/Quota";
import Transactions from "./pages/Transactions";
import Notifications from "./pages/Notifications";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import StockManagement from "./pages/StockManagement";
import UserManagement from "./pages/UserManagement";

function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* User */}
        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />

        <Route
          path="/family"
          element={
            <Layout>
              <Family />
            </Layout>
          }
        />

        <Route
          path="/ration-card"
          element={
            <Layout>
              <RationCard />
            </Layout>
          }
        />

        <Route
          path="/quota"
          element={
            <Layout>
              <Quota />
            </Layout>
          }
        />

        <Route
          path="/transactions"
          element={
            <Layout>
              <Transactions />
            </Layout>
          }
        />

        <Route
          path="/notifications"
          element={
            <Layout>
              <Notifications />
            </Layout>
          }
        />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <Layout>
              <AdminDashboard />
            </Layout>
          }
        />

        <Route
          path="/stock-management"
          element={
            <Layout>
              <StockManagement />
            </Layout>
          }
        />

        <Route
          path="/users"
          element={
            <Layout>
              <UserManagement />
            </Layout>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;