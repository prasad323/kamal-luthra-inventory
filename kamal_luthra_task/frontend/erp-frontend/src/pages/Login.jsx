import React, { useState } from "react";
import API from "../api/axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("admin"); 
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      const response = await API.post("/auth/login", { email, password });
      const { token, user } = response.data;

      if (user.role !== selectedRole) {
        throw new Error(`The credentials entered do not match the ${selectedRole} permission matrix.`);
      }

      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);
      localStorage.setItem("username", user.name);

      window.location.href = "/";
    } catch (error) {
      console.error(error);
      setErrorMessage(error.response?.data?.message || error.message || "Invalid credentials provided.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 w-screen h-screen flex items-center justify-center bg-slate-950 z-50 overflow-hidden">
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl text-left shadow-2xl max-w-sm w-full mx-4">
        <div className="mb-6">
          <span className="text-xs font-black tracking-widest text-blue-500 uppercase block">CORE ERP GATEWAY</span>
          <h2 className="text-2xl font-bold tracking-tight text-white mt-1">Kamal Luthra LLC</h2>
          <p className="text-xs text-slate-400 mt-1">Select workspace clearance to unlock modules.</p>
        </div>

        {errorMessage && (
          <div className="bg-rose-950/50 border border-rose-900 text-rose-400 text-xs font-semibold px-4 py-2.5 rounded-xl mb-4">
            ⚠️ {errorMessage}
          </div>
        )}

        <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5 tracking-wide">Workspace Profile</label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full border border-slate-800 bg-slate-950 px-4 py-2.5 rounded-xl text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm transition font-semibold cursor-pointer"
            >
              <option value="admin">💼 System Administrator</option>
              <option value="accountant">💵 Corporate Accountant</option>
              <option value="sales">📦 Sales Executive</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5 tracking-wide">Email Coordinates</label>
            <input 
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-800 bg-slate-950 px-4 py-2.5 rounded-xl text-slate-200 placeholder-slate-600 focus:ring-2 focus:ring-blue-500 outline-none text-sm transition"
              placeholder="name@company.com"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5 tracking-wide">Access Password</label>
            <input 
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-slate-800 bg-slate-950 px-4 py-2.5 rounded-xl text-slate-200 placeholder-slate-600 focus:ring-2 focus:ring-blue-500 outline-none text-sm transition"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold transition-all text-sm shadow-lg shadow-blue-600/20 disabled:opacity-50 mt-2"
          >
            {loading ? "Authenticating Session..." : `Sign In as ${selectedRole.toUpperCase()}`}
          </button>
        </form>
      </div>
    </div>
  );
}