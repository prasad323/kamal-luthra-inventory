import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import WelcomeHome from "./pages/WelcomeHome";
import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Products";
import Sales from "./pages/Sales";
import CashBook from "./pages/CashBook";
import BankBook from "./pages/BankBook";
import Users from "./pages/Users";

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function DashboardLayout() {
  return (
    <div className="flex min-h-screen w-screen bg-slate-50 overflow-x-hidden">
      <Sidebar />
      <main className="flex-1 min-w-0 overflow-y-auto">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={localStorage.getItem("token") ? <Dashboard /> : <Navigate to="/login" />}
          />
          <Route path="/users" element={<Users />} />

          <Route path="/" element={<WelcomeHome />} />

          {/* Analytical ledger view components */}
          <Route path="dashboard" element={
            <ProtectedRoute allowedRoles={["admin", "accountant", "sales"]}><Dashboard /></ProtectedRoute>
          } />
          <Route path="Products" element={
            <ProtectedRoute allowedRoles={["admin", "sales"]}><Inventory /></ProtectedRoute>
          } />
          <Route path="sales" element={
            <ProtectedRoute allowedRoles={["admin", "sales", "accountant"]}><Sales /></ProtectedRoute>
          } />
          <Route path="cash" element={
            <ProtectedRoute allowedRoles={["admin", "accountant"]}><CashBook /></ProtectedRoute>
          } />
          <Route path="bank" element={
            <ProtectedRoute allowedRoles={["admin", "accountant"]}><BankBook /></ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        {/* Base workspace navigation nested layout routes hierarchy tree */}
        <Route path="/*" element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}