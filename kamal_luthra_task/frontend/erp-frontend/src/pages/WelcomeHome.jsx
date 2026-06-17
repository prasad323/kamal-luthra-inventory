import React from "react";
import { useNavigate } from "react-router-dom";

export default function WelcomeHome() {
  const navigate = useNavigate();
  const currentRole = localStorage.getItem("role") || "";
  const currentName = localStorage.getItem("username") || "Team Member";

  // Quick navigation shortcuts mapped dynamically based on selected role
  const getQuickLinks = () => {
    switch (currentRole) {
      case "admin":
        return [
          { name: "View Overview Dashboard", path: "/dashboard", emoji: "📊" },
          { name: "Manage Inventory Stocks", path: "/Products", emoji: "📦" },
          { name: "Review Cash & Bank Books", path: "/cash", emoji: "💵" }
        ];
      case "accountant":
        return [
          { name: "Review Financial Dashboard", path: "/dashboard", emoji: "📊" },
          { name: "Open Cash Book Ledger", path: "/cash", emoji: "💵" },
          { name: "Open Bank Book Ledger", path: "/bank", emoji: "🏦" }
        ];
      case "sales":
        return [
          { name: "Sales Operations Center", path: "/dashboard", emoji: "📊" },
          { name: "Check Product Inventory", path: "/Products", emoji: "📦" },
          { name: "Register New Core Sale", path: "/sales", emoji: "💼" }
        ];
      default:
        return [{ name: "Go to Dashboard", path: "/dashboard", emoji: "📊" }];
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto flex flex-col justify-center min-h-[80vh] gap-6">
      {/* Hero Welcome Card Frame Layout */}
      <div className="bg-white border border-slate-200/80 shadow-sm p-10 rounded-3xl relative overflow-hidden">
        {/* Decorative corner ambient glow background badge */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/5 blur-3xl rounded-full"></div>
        
        <span className="text-xs font-black tracking-widest text-blue-600 uppercase block mb-2">SYSTEM ACCESS GRANTED</span>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
          Welcome back, <span className="text-blue-600 capitalize">{currentName}</span>!
        </h1>
        <p className="text-slate-500 mt-2 max-w-xl">
          You have successfully logged into the Kamal Luthra General Trading LLC management portal with 
          <strong className="text-slate-800 capitalize"> {currentRole} </strong> authorization clearings.
        </p>

        <div className="mt-4 flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">All Secure Systems Nominal</span>
        </div>
      </div>

      {/* Workspace Quick-Links Routing Matrix Navigation Tree Options */}
      <div>
        <h3 className="text-xs font-bold uppercase text-slate-400 tracking-widest mb-3 px-1">Your Quick Access Modules</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {getQuickLinks().map((link, idx) => (
            <button
              key={idx}
              onClick={() => navigate(link.path)}
              className="group text-left p-5 bg-white hover:bg-slate-900 border border-slate-200 hover:border-slate-800 rounded-2xl transition-all duration-200 shadow-sm flex flex-col gap-3 cursor-pointer"
            >
              <div className="text-2xl p-2 rounded-xl bg-slate-50 group-hover:bg-slate-800 w-fit transition-colors">
                {link.emoji}
              </div>
              <div>
                <h4 className="font-bold text-slate-800 group-hover:text-white text-sm transition-colors">{link.name}</h4>
                <p className="text-xs text-slate-400 mt-0.5 group-hover:text-slate-500 transition-colors">Launch workspace workspace view</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}