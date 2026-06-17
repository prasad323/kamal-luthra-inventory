import React, { useEffect, useState } from "react";
import { fetchSales, fetchProducts, createSale } from "../api/axios";
import Navbar from "../components/Navbar";

export default function Sales() {
  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ 
    customerName: "", 
    productId: "", 
    quantity: 1, 
    paymentMethod: "CASH" 
  });
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  useEffect(() => { 
    loadData(); 
  }, []);

  const loadData = async () => {
    try {
      const [sRes, pRes] = await Promise.all([fetchSales(), fetchProducts()]);
      setSales(Array.isArray(sRes.data) ? sRes.data : (sRes.data?.data || []));
      setProducts(Array.isArray(pRes.data) ? pRes.data : (pRes.data?.data || []));
    } catch (err) {
      console.error("Failed to fetch data:", err);
    }
  };

  const selectedProduct = products.find(p => p._id === form.productId);
  const total = selectedProduct ? selectedProduct.sellingPrice * form.quantity : 0;

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await createSale({ ...form, amount: total });
      setForm({ customerName: "", productId: "", quantity: 1, paymentMethod: "CASH" });
      loadData();
      alert("Sale Completed Successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to complete sale");
    }
  };

  const filteredSales = sales.filter(s => 
    (filter === "ALL" || s.paymentMethod === filter) && 
    (s.customerName?.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="flex-1 bg-slate-50 min-h-screen">
      <Navbar />
      
      {/* EVERYTHING IS NOW NESTED INSIDE THIS CONTAINER */}
      <main className="p-8 max-w-[1600px] w-full mx-auto space-y-6">
        
        {/* Header Section */}
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Sales Registry</h1>
          <p className="text-slate-500 mt-1">Record new sales and track historical transaction logs.</p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <input 
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
            placeholder="Search customer..." 
            onChange={(e) => setSearch(e.target.value)} 
          />
          <select className="px-4 py-2 border rounded-lg bg-white" onChange={(e) => setFilter(e.target.value)}>
            <option value="ALL">All Methods</option>
            <option value="CASH">Physical Cash</option>
            <option value="UPI">Digital UPI</option>
            <option value="NEFT">Bank Wire (NEFT)</option>
          </select>
        </div>

        {/* New Sale Form */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 mb-6">✨ Record New Sale</h2>
          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-400 uppercase">Customer Name</label>
              <input required className="w-full px-4 py-2.5 border rounded-lg" value={form.customerName} onChange={e => setForm({...form, customerName: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-400 uppercase">Product</label>
              <select required className="w-full px-4 py-2.5 border rounded-lg" value={form.productId} onChange={e => setForm({...form, productId: e.target.value})}>
                <option value="">-- Select Item --</option>
                {products.map(p => <option key={p._id} value={p._id}>{p.name} (Stock: {p.stock})</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-400 uppercase">Quantity</label>
              <input type="number" className="w-full px-4 py-2.5 border rounded-lg" value={form.quantity} onChange={e => setForm({...form, quantity: Number(e.target.value)})} />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-400 uppercase">Payment Gateway</label>
              <select className="w-full px-4 py-2.5 border rounded-lg" value={form.paymentMethod} onChange={e => setForm({...form, paymentMethod: e.target.value})}>
                <option value="CASH">Physical Cash</option>
                <option value="UPI">Digital UPI</option>
                <option value="NEFT">Direct Bank Wire</option>
              </select>
            </div>
            <div className="md:col-span-2 flex justify-between items-center bg-slate-50 p-4 rounded-lg">
              <span className="font-bold text-lg text-slate-800">Total Invoice: AED {total.toFixed(2)}</span>
              <button type="submit" className="bg-emerald-600 text-white px-8 py-2.5 rounded-lg font-bold hover:bg-emerald-700">Complete Sale</button>
            </div>
          </form>
        </div>

        {/* Transaction Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-900 text-white">
                <tr>{["CUSTOMER", "PRODUCT", "QTY", "AMOUNT", "GATEWAY", "TIMESTAMP"].map(h => <th key={h} className="p-4 text-xs font-bold">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredSales.map(s => (
                  <tr key={s._id} className="hover:bg-slate-50">
                    <td className="p-4 font-bold">{s.customerName}</td>
                    <td className="p-4">{s.productId?.name || "N/A"}</td>
                    <td className="p-4">{s.quantity}</td>
                    <td className="p-4 font-bold text-emerald-600">AED {s.amount?.toFixed(2)}</td>
                    <td className="p-4"><span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-bold">{s.paymentMethod}</span></td>
                    <td className="p-4 text-xs text-slate-500">{new Date(s.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
      </main>
    </div>
  );
}