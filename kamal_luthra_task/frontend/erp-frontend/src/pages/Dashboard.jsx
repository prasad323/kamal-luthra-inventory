import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import SummaryCard from "../components/SummaryCard";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from "recharts";

export default function Dashboard() {
  const [summary, setSummary] = useState({});
  const [chart, setChart] = useState([]);
  const currentRole = localStorage.getItem("role") || "";

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const [s, c] = await Promise.all([
        API.get("/dashboard/summary"),
        API.get("/dashboard/sales-chart")
      ]);
      setSummary(s.data.data || {});
      setChart(c.data.data || []);
    } catch (err) {
      console.error("Dashboard data sync failed:", err);
    }
  };

  const formatAED = (val) => `AED ${Number(val || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}`;

  return (
    <div className="flex-1 bg-slate-50 min-h-screen">
      <Navbar />
      <main className="p-8 max-w-[1600px] w-full mx-auto space-y-8">
        
        {/* ROW 1: Financial Command */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {["admin", "accountant"].includes(currentRole) && (
            <>
              <SummaryCard title="Vault Cash" value={formatAED(summary.cashBalance)} highlight />
              <SummaryCard title="Bank Balance" value={formatAED(summary.bankBalance)} />
            </>
          )}
          {["admin", "sales"].includes(currentRole) && (
            <SummaryCard title="Total Sales" value={formatAED(summary.totalSales)} />
          )}
        </div>

        {/* ROW 2: Operational Inventory Stats */}
        {["admin", "sales"].includes(currentRole) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <SummaryCard title="Products" value={summary.totalProducts ?? 0} />
            <SummaryCard title="Current Stock" value={summary.totalStock ?? 0} />
            <SummaryCard title="Stock In" value={`${summary.stockIn ?? 0} units`} />
            <SummaryCard title="Stock Out" value={`${summary.stockOut ?? 0} units`} />
          </div>
        )}

        {/* ROW 3 & 4: Charts Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Monthly Sales Velocity */}
          {["admin", "sales"].includes(currentRole) && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm">
              <h2 className="text-xl font-black text-slate-900 mb-8">Monthly Sales Velocity</h2>
              <div className="w-full h-80">
                {chart.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chart} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `AED ${value}`} />
                      <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} formatter={(value) => [formatAED(value), "Sales"]} />
                      <Bar dataKey="sales" fill="#3b82f6" radius={[8, 8, 0, 0]} maxBarSize={50} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-slate-400 font-bold">No sales data available.</div>
                )}
              </div>
            </div>
          )}

  

          {/* Payment Method Distribution */}
          {["admin", "accountant"].includes(currentRole) && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm">
              <h2 className="text-xl font-black text-slate-900 mb-8">Payment Method Distribution</h2>
              <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={[{ name: 'CASH', value: summary.cashBalance || 0 }, { name: 'BANK', value: summary.bankBalance || 0 }]} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={5} dataKey="value">
                      <Cell fill="#10b981" /><Cell fill="#3b82f6" />
                    </Pie>
                    <Tooltip formatter={(val) => formatAED(val)} />
                    <Legend verticalAlign="bottom" height={36}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}


        </div>
      </main>
    </div>
  );
}