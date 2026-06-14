export default function AdminCard({ title, subtitle, action, children, className = '' }) {
  return (
    <div className={`bg-white border border-slate-100 rounded-3xl shadow-sm shadow-slate-100/50 ${className}`}>
      {(title || action) && (
        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-slate-50">
          <div>
            {subtitle && (
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{subtitle}</span>
            )}
            {title && <h2 className="text-base font-black text-slate-800 tracking-tight">{title}</h2>}
          </div>
          {action}
        </div>
      )}
      <div className={title || action ? 'p-6' : 'p-6'}>{children}</div>
    </div>
  )
}

export function AdminTable({ columns, children, emptyMessage, loading, colSpan }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-100">
            {columns.map((col) => (
              <th
                key={col}
                className="text-left text-slate-400 text-[10px] font-black uppercase tracking-wider px-4 py-3"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={colSpan} className="text-center text-slate-400 py-12 text-sm">
                Chargement...
              </td>
            </tr>
          ) : children}
        </tbody>
      </table>
    </div>
  )
}

export function AdminStatusBadge({ active, activeLabel, inactiveLabel }) {
  return (
    <span
      className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${
        active
          ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
          : 'bg-rose-50 text-rose-700 border-rose-100'
      }`}
    >
      {active ? activeLabel : inactiveLabel}
    </span>
  )
}
