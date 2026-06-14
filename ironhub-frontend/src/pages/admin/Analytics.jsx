import { useEffect, useState } from 'react'
import api from '../../api/axios'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import AdminCard from '../../components/admin/AdminCard'

export default function Analytics() {
  const [stats, setStats] = useState(null)
  const [revenue, setRevenue] = useState([])
  const [peaks, setPeaks] = useState([])

  useEffect(() => {
    Promise.all([
      api.get('/analytics/dashboard'),
      api.get('/analytics/revenue'),
      api.get('/analytics/peak-hours'),
    ]).then(([s, r, p]) => {
      setStats(s.data)
      setRevenue(r.data)
      setPeaks(p.data)
    })
  }, [])

  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc']
  const maxRev = Math.max(...revenue.map((r) => r.total), 1)
  const maxPeak = Math.max(...peaks.map((p) => p.count), 1)

  return (
    <div className="space-y-6">
      <AdminPageHeader eyebrow="Rapports" title="Analytiques" />

      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Membres actifs', value: stats.active_members, icon: '✅' },
            { label: 'Revenus ce mois', value: `${stats.revenue_this_month} DH`, icon: '💰' },
            { label: 'Présences aujourd\'hui', value: stats.attendance_today, icon: '📡' },
            { label: 'Nouveaux membres', value: stats.new_members_month, icon: '🆕' },
          ].map((item) => (
            <div key={item.label} className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm shadow-slate-100/50">
              <div className="text-lg mb-2">{item.icon}</div>
              <div className="text-slate-950 font-black text-xl">{item.value}</div>
              <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AdminCard title="Revenus mensuels" subtitle="Finances">
          <div className="flex items-end gap-2 h-40">
            {revenue.map((r) => (
              <div key={r.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="text-[10px] text-slate-400 font-semibold">{r.total} DH</div>
                <div
                  className="w-full bg-emerald-500 rounded-t-lg transition-all"
                  style={{ height: `${(r.total / maxRev) * 100}px` }}
                />
                <div className="text-[10px] text-slate-400 font-bold">{months[r.month - 1]}</div>
              </div>
            ))}
            {revenue.length === 0 && (
              <div className="flex-1 text-center text-slate-400 text-sm py-8">Pas de données</div>
            )}
          </div>
        </AdminCard>

        <AdminCard title="Heures de pointe" subtitle="Affluence">
          <div className="flex items-end gap-1 h-40">
            {peaks.map((p) => (
              <div key={p.hour} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-emerald-400 rounded-t-lg"
                  style={{ height: `${(p.count / maxPeak) * 100}px`, opacity: 0.6 + 0.4 * (p.count / maxPeak) }}
                />
                <div className="text-[10px] text-slate-400 font-bold">{p.hour}h</div>
              </div>
            ))}
            {peaks.length === 0 && (
              <div className="flex-1 text-center text-slate-400 text-sm py-8">Pas de données</div>
            )}
          </div>
        </AdminCard>
      </div>
    </div>
  )
}
