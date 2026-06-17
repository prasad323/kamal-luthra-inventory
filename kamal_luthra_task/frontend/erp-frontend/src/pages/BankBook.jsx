import React, { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

export default function BankBook() {
  const [data, setData] = useState([]);
  const [runningBalance, setRunningBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/bankbook")
      .then((res) => {
        const entries = res?.data?.data || [];
        setData(entries);

        const total = entries.reduce((acc, item) => {
          return item.type === "IN" ? acc + item.amount : acc - item.amount;
        }, 0);
        setRunningBalance(total);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load bank records:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <Navbar />
      <div className="p-6 max-w-[1600px] w-full mx-auto flex flex-col gap-6">
        <div className="p-8 w-full min-h-screen bg-slate-50">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Bank Ledger Book</h1>
              <p className="text-slate-500 mt-1 text-sm">Real-time breakdown of automated digital clearings</p>
            </div>
            <div className="bg-white px-6 py-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-bold text-slate-400 uppercase">Institution Asset Balance</span>
              <div className="text-2xl font-mono font-bold text-blue-600 mt-1">
                AED {runningBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-slate-200">
                    <th className="p-4 pl-6">Reference Description</th>
                    <th className="p-4">Customer / Source</th> {/* NEW COLUMN */}
                    <th className="p-4">Payment Mode</th>
                    <th className="p-4">Flow Routing</th>
                    <th className="p-4 pr-6 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                  {data.map((item) => (
                    <tr key={item._id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-4 pl-6 font-medium text-slate-800">{item.description}</td>
                      
                      {/* Customer Name Display */}
                      <td className="p-4 font-medium text-slate-700">
                        {item.saleId?.customerName || <span className="text-slate-400 italic">Direct Entry</span>}
                      </td>

                      <td className="p-4">
                        <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs font-bold font-mono">
                          {item.paymentMode || "UPI"}
                        </span>
                      </td>

                      <td className="p-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          item.type === "IN" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
                        }`}>
                          {item.type === "IN" ? "DEPOSIT" : "WITHDRAWAL"}
                        </span>
                      </td>

                      <td className={`p-4 pr-6 text-right font-mono font-bold ${
                        item.type === "IN" ? "text-emerald-600" : "text-rose-600"
                      }`}>
                        {item.type === "IN" ? "+" : "-"} AED {item.amount?.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}