export default function AdminPageHeader({ eyebrow, title, action }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white border border-slate-100 rounded-2xl px-6 py-4 shadow-sm shadow-slate-100/50">
      <div>
        {eyebrow && (
          <span className="text-slate-400 text-[10px] font-black uppercase tracking-wider">{eyebrow}</span>
        )}
        <h1 className="text-xl font-black text-slate-800 tracking-tight">{title}</h1>
      </div>
      {action}
    </div>
  )
}
