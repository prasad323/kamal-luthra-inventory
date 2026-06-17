import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();
  const currentRole = localStorage.getItem("role") || "";
  const currentName = localStorage.getItem("username") || "User Profile";

  const isActive = (path) => location.pathname === path;

  const handleSignOut = () => {
    localStorage.clear(); // Wipes everything from browser storage (token, role, username)
    window.location.href = "/login"; // Bounces user to login screen and cleanly unmounts the app layout
  };

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-slate-300 flex flex-col justify-between p-4 border-r border-slate-800 select-none">
      <div className="flex flex-col gap-6">
        <div className="p-2 border-b border-slate-800 mb-2">
          <span className="text-xs font-black tracking-widest text-blue-500 uppercase block">ERP WORKSPACE</span>
          <h2 className="text-lg font-bold text-white tracking-tight mt-0.5">Kamal Luthra LLC</h2>
          
          <div className="mt-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-950 text-xs font-bold border border-slate-800 w-full">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
            <span className="text-slate-400 truncate capitalize">{currentName} ({currentRole})</span>
          </div>
        </div>

        <nav className="flex flex-col gap-1.5">
          {/* Dashboard View Tab - Visible to All */}
          {["admin", "accountant", "sales"].includes(currentRole) && (
            <Link to="/dashboard" className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${isActive("/dashboard") ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" : "hover:bg-slate-800 hover:text-slate-200"}`}>
              📊 Dashboard
            </Link>
          )}

          {/* Inventory View Tab - Admin Only */}
          {["admin","sales"].includes(currentRole) && (
            <Link to="/Products" className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${isActive("/Products") ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" : "hover:bg-slate-800 hover:text-slate-200"}`}>
              📦 Inventory
            </Link>
          )}

          {/* Sales Ledger View Tab - Admin and Sales Only */}
          {["admin", "sales"].includes(currentRole) && (
            <Link to="/sales" className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${isActive("/sales") ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" : "hover:bg-slate-800 hover:text-slate-200"}`}>
              💼 Sales Ledger
            </Link>
          )}



          {/* Cash Book View Tab - Admin and Accountant Only */}
          {["admin", "accountant"].includes(currentRole) && (
            <Link to="/cash" className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${isActive("/cash") ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" : "hover:bg-slate-800 hover:text-slate-200"}`}>
              💵 Cash Book
            </Link>
          )}

          {/* Bank Book View Tab - Admin and Accountant Only */}
          {["admin", "accountant"].includes(currentRole) && (
            <Link to="/bank" className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${isActive("/bank") ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" : "hover:bg-slate-800 hover:text-slate-200"}`}>
              🏦 Bank Book
            </Link>
          )}
          {/* 👥 NEW: User Management Tab - Admin Only */}
          {["admin"].includes(currentRole) && (
            <Link to="/users" className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${isActive("/users") ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" : "hover:bg-slate-800 hover:text-slate-200"}`}>
              👥 User Management
            </Link>
          )}
        </nav>
      </div>

      <div className="pt-4 border-t border-slate-800">
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold bg-rose-950/40 hover:bg-rose-900 border border-rose-900/30 text-rose-400 hover:text-rose-100 rounded-xl transition-all shadow-sm"
        >
          <span>🚪</span> Sign Out Account
        </button>
      </div>
    </aside>
  );
}