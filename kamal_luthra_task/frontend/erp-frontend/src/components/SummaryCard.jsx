export default function SummaryCard({ title, value, highlight = false }) {
  return (
    <div className={`p-6 rounded-3xl border transition-all duration-300 ${
      highlight 
        ? "bg-slate-900 border-slate-900 shadow-xl text-white" 
        : "bg-white border-slate-200/60 shadow-sm text-slate-800"
    }`}>
      <h3 className={`text-[10px] font-black uppercase tracking-widest mb-2 ${
        highlight ? "text-slate-400" : "text-slate-400"
      }`}>
        {title}
      </h3>
      <h1 className={`text-3xl font-black tracking-tight ${
        highlight ? "text-white" : "text-slate-900"
      }`}>
        {value ?? 0}
      </h1>
    </div>
  );
}