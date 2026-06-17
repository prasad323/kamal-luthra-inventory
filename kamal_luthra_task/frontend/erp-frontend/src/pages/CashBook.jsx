import React, { useState, useEffect } from "react";
import { fetchCashEntries } from "../api/axios";
import Navbar from "../components/Navbar";

export default function CashBook() {
  const [data, setData] = useState([]);
  const [runningBalance, setRunningBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCashLedger();
  }, []);

  const getCashLedger = async () => {
    try {
      const res = await fetchCashEntries();
      const entries = res?.data?.data || [];
      setData(entries);

      const total = entries.reduce((acc, item) => {
        return item.type === "IN" ? acc + item.amount : acc - item.amount;
      }, 0);
      setRunningBalance(total);
      setLoading(false);
    } catch (err) {
      console.error("Failed to load cash records:", err);
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-slate-50 min-h-screen">
      <Navbar />
      <div className="p-6 max-w-[1600px] w-full mx-auto flex flex-col gap-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Cash Ledger Book</h1>
            <p className="text-slate-500 mt-1 text-sm">Real-time tracking of physical currency vault operations</p>
          </div>

          <div className="bg-white px-6 py-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col min-w-[220px]">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Vault Liquid Balance</span>
            <span className="text-2xl font-mono font-bold text-amber-600 mt-1">
              AED {runningBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* Content Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <h2 className="font-bold text-slate-700">Cash Transaction Log</h2>
            <span className="text-xs font-semibold bg-slate-200/60 text-slate-600 px-2.5 py-1 rounded-full font-mono">
              {data.length} Records
            </span>
          </div>

          {loading ? (
            <div className="p-12 text-center text-slate-400 italic">Syncing vault ledger...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
  <thead>
    <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-slate-200/60">
      <th className="p-4 pl-6">Reference Description</th>
      <th className="p-4">Transaction Type</th> {/* Kept this */}
      <th className="p-4">Customer/Source</th>
      <th className="p-4">Flow Routing</th>   {/* Added this */}
      <th className="p-4 pr-6 text-right">Amount</th>
    </tr>
  </thead>
  <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
    {data.map((item) => (
      <tr key={item._id} className="hover:bg-slate-50/60 transition-colors">
        <td className="p-4 pl-6 font-medium text-slate-800">{item.description}</td>
        
        {/* Transaction Type */}
        <td className="p-4 font-bold text-slate-600">
          {item.type === "IN" ? "CASH IN" : "CASH OUT"}
        </td>
        
        {/* Customer Source */}
        <td className="p-4 text-slate-600">{item.saleId?.customerName || "General"}</td>
        
        {/* Flow Routing Badge */}
        <td className="p-4">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide border ${
            item.type === "IN" 
              ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
              : "bg-rose-50 text-rose-700 border-rose-200"
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${item.type === "IN" ? "bg-emerald-500" : "bg-rose-500"}`}></span>
            {item.type === "IN" ? "DEPOSIT" : "WITHDRAWAL"}
          </span>
        </td>

        {/* Amount */}
        <td className={`p-4 pr-6 text-right font-mono font-bold text-base ${
          item.type === "IN" ? "text-emerald-600" : "text-rose-600"
        }`}>
          {item.type === "IN" ? "+" : "-"} AED {item.amount?.toFixed(2)}
        </td>
      </tr>
    ))}
  </tbody>
</table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}