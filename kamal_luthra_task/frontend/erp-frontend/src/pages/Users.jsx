import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "admin" });
  
  // Search & Filter States
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("ALL");

  useEffect(() => { fetchUsers(); }, []);

  const getAuthHeader = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
  });

  const fetchUsers = async () => {
    const res = await API.get("/auth/users", getAuthHeader());
    setUsers(res.data || []);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await API.patch(`/auth/users/${editingId}`, formData, getAuthHeader());
      setEditingId(null);
    } else {
      await API.post("/auth/register", formData, getAuthHeader());
    }
    setFormData({ name: "", email: "", password: "", role: "admin" });
    fetchUsers();
    alert(editingId ? "User updated!" : "User created!");
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await API.delete(`/auth/users/${id}`, getAuthHeader());
      fetchUsers();
    }
  };

  const startEdit = (user) => {
    setEditingId(user._id);
    setFormData({ name: user.name, email: user.email, role: user.role });
  };

  // Filter Logic
  const filteredUsers = users.filter(u => 
    (filterRole === "ALL" || u.role === filterRole) && 
    (u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-slate-50 min-h-screen">
      <Navbar />
      <div className="p-8 max-w-[1600px] w-full mx-auto flex flex-col gap-6">
        
        {/* Header */}
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">User Management</h1>
          <p className="text-slate-500 mt-1">Manage system access, roles, and administrative permissions.</p>
        </div>

        {/* Search & Filter */}
        <div className="flex gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <input 
            className="flex-1 px-4 py-2 border border-slate-200 rounded-lg outline-none" 
            placeholder="Search by name or email..." 
            onChange={(e) => setSearch(e.target.value)} 
          />
          <select className="px-4 py-2 border border-slate-200 rounded-lg outline-none" onChange={(e) => setFilterRole(e.target.value)}>
            <option value="ALL">All Roles</option>
            <option value="admin">Admin</option>
            <option value="sales">Sales</option>
            <option value="accountant">Accountant</option>
          </select>
        </div>

        {/* Form Section */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">✨ {editingId ? "Edit User" : "Add New User"}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input className="border px-4 py-2.5 rounded-lg" placeholder="Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <input className="border px-4 py-2.5 rounded-lg" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            {!editingId && <input className="border px-4 py-2.5 rounded-lg" type="password" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} required />}
            <select className="border px-4 py-2.5 rounded-lg" value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}>
              <option value="admin">Admin</option>
              <option value="sales">Sales</option>
              <option value="accountant">Accountant</option>
            </select>
            <button type="submit" className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-700 transition">
              {editingId ? "Update User" : "+ Add User"}
            </button>
          </form>
        </div>

        {/* User Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="p-4 text-xs font-bold uppercase">Name</th>
                <th className="p-4 text-xs font-bold uppercase">Email</th>
                <th className="p-4 text-xs font-bold uppercase">Role</th>
                <th className="p-4 text-xs font-bold uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map(u => (
                <tr key={u._id} className="hover:bg-slate-50">
                  <td className="p-4 font-semibold">{u.name}</td>
                  <td className="p-4">{u.email}</td>
                  <td className="p-4 capitalize">
                    <span className="px-2 py-1 bg-slate-100 rounded text-xs font-bold text-slate-600">{u.role}</span>
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => startEdit(u)} className="text-blue-600 font-bold mr-4">Edit</button>
                    <button onClick={() => handleDelete(u._id)} className="text-rose-600 font-bold">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}