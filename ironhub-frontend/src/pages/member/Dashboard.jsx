import { useEffect, useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import api from '../../api/axios'
import useAuthStore from '../../store/authStore'

const weeklyActivityData = [
  { name: 'Lun', minutes: 0, kcal: 0 },
  { name: 'Mar', minutes: 0, kcal: 0 },
  { name: 'Mer', minutes: 0, kcal: 0 },
  { name: 'Jeu', minutes: 0, kcal: 0 },
  { name: 'Ven', minutes: 0, kcal: 0 },
  { name: 'Sam', minutes: 0, kcal: 0 },
  { name: 'Dim', minutes: 0, kcal: 0 },
]

export default function MemberDashboard() {
  const { user, setUser } = useAuthStore()
  const [membership, setMembership] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notifOpen, setNotifOpen] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        const [meRes, memRes] = await Promise.all([
          api.get('/me'),
          api.get('/membership/status')
        ])
        setUser(meRes.data)
        setMembership(memRes.data)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"/>
    </div>
  )

  const activeWorkoutsCount = weeklyActivityData.filter(d => d.minutes > 0).length
  const totalMinutes = weeklyActivityData.reduce((acc, d) => acc + d.minutes, 0)
  const totalKcal = weeklyActivityData.reduce((acc, d) => acc + d.kcal, 0)

  return (
    <div className="space-y-8">
      {/* ── Top Navbar Redesign ─────────────────────── */}
      <div className="flex justify-between items-center bg-white border border-slate-100 rounded-2xl px-6 py-4 shadow-sm shadow-slate-100/50">
        <div>
          <span className="text-slate-400 text-[10px] font-black uppercase tracking-wider">Dashboard</span>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Bonjour, {user?.name} 👋</h1>
        </div>

        {/* Notifications and Profile */}
        <div className="flex items-center gap-4 relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="w-10 h-10 bg-slate-50 hover:bg-slate-100/80 rounded-xl flex items-center justify-center relative border border-slate-100 transition-colors"
          >
            <span className="text-lg">🔔</span>
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white animate-pulse" />
          </button>

          {/* Interactive Notifications Panel */}
          {notifOpen && (
            <div className="absolute right-0 top-12 w-80 bg-white border border-slate-100 rounded-2xl shadow-xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <h4 className="text-slate-900 font-bold text-xs uppercase tracking-wider mb-3">Notifications</h4>
              <div className="space-y-2.5">
                <div className="p-2.5 bg-slate-50 rounded-xl text-[11px] border border-slate-100">
                  <div className="font-bold text-slate-900">Nouveau supplément disponible 💊</div>
                  <div className="text-slate-500 mt-0.5">La Whey Isolate est de retour en stock.</div>
                </div>
                <div className="p-2.5 bg-slate-50 rounded-xl text-[11px] border border-slate-100">
                  <div className="font-bold text-slate-900">Entraînement validé ⚡</div>
                  <div className="text-slate-500 mt-0.5">Cardio HIIT synchronisé avec succès.</div>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 border-l border-slate-100 pl-4">
            <div className="w-9 h-9 bg-emerald-100 text-emerald-700 font-black rounded-xl flex items-center justify-center text-xs">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-slate-900 text-xs font-bold leading-tight">{user?.name}</div>
              <div className="text-slate-400 text-[9px] font-bold uppercase tracking-wider mt-0.5">{user?.role}</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Layout Grid ───────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Side: Stats and Chart */}
        <div className="lg:col-span-2 space-y-6">

          {/* Stats Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Calories',     value: '0 kcal', target: 'sur 2,400', progress: 0,  icon: '🔥', color: 'text-orange-500' },
              { label: 'Protéines',    value: '0g',       target: 'sur 165g',  progress: 0,  icon: '🥩', color: 'text-emerald-500' },
              { label: 'Entraînements',value: `${activeWorkoutsCount} / 7`, target: 'cette semaine', progress: Math.round((activeWorkoutsCount/7)*100) || 0, icon: '⚡', color: 'text-yellow-500' },
              { label: 'Poids Actuel', value: '-- kg',    target: '-0 kg ce mois', progress: 0, icon: '⚖️', color: 'text-indigo-500' },
            ].map((s) => (
              <div key={s.label} className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm shadow-slate-100/50 hover:shadow-md transition-all">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-base">{s.icon}</span>
                  <span className={`text-[10px] font-black uppercase tracking-wider ${s.color}`}>{s.label}</span>
                </div>
                <div className="text-slate-950 font-black text-base">{s.value}</div>
                <div className="text-slate-400 text-[10px] font-semibold mt-0.5">{s.target}</div>
                {/* Micro progress bar */}
                <div className="h-1 bg-slate-100 rounded-full mt-3 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${s.progress}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Weekly Graph Card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/50">
            <div className="flex justify-between items-center mb-6">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Activité Physique</span>
                <h3 className="text-base font-black text-slate-900 tracking-tight">Performances Hebdomadaires</h3>
              </div>
              <div className="text-right">
                <span className="text-emerald-500 font-bold text-sm">+{totalMinutes} mins</span>
                <p className="text-slate-400 text-[10px]">Total d'entraînement</p>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyActivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorKcal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ background: '#ffffff', border: '1px solid #f1f5f9', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}
                    labelStyle={{ fontWeight: 'bold', color: '#0f172a' }}
                  />
                  <Area type="monotone" dataKey="kcal" name="Calories (kcal)" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorKcal)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Side: Membership Status & Alerts */}
        <div className="space-y-6">

          {/* Membership Card */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl shadow-slate-900/10 relative overflow-hidden">
            {/* Visual gradient background */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl -z-0 pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Carte d'adhésion</span>
                  <h2 className="text-lg font-black text-white tracking-tight mt-0.5">{user?.name}</h2>
                  <p className="text-slate-400 text-[10px] mt-0.5">Membre depuis {new Date(user?.created_at).getFullYear()}</p>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold
                  ${membership?.has_membership ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${membership?.has_membership ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`} />
                  {membership?.has_membership ? 'Actif' : 'Expiré'}
                </span>
              </div>

              {membership?.has_membership && (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-400 font-medium">
                    <span>{membership.days_left} jours restants</span>
                    <span>sur 29 jours</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all"
                      style={{ width: `${((29 - membership.days_left) / 29) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                <div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Date de début</div>
                  <div className="text-xs font-bold text-slate-200 mt-0.5">{membership?.start_date?.slice(0, 10) || '—'}</div>
                </div>
                <div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Date de fin</div>
                  <div className="text-xs font-bold text-slate-200 mt-0.5">{membership?.end_date?.slice(0, 10) || '—'}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Alert Expiration */}
          {membership?.days_left <= 5 && membership?.has_membership && (
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex gap-3 shadow-sm shadow-amber-50/50">
              <span className="text-2xl">⚠️</span>
              <div>
                <p className="text-amber-800 font-bold text-xs">Abonnement expire bientôt!</p>
                <p className="text-amber-700/80 text-[11px] mt-0.5 leading-relaxed">
                  Il vous reste {membership.days_left} jours. Contactez l'administration pour procéder au renouvellement.
                </p>
              </div>
            </div>
          )}

          {/* Quick Diet Targets Card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/50 space-y-4">
            <h3 className="text-slate-900 font-black text-sm tracking-tight">Objectif Journalier</h3>
            <div className="space-y-3">
              {[
                { name: 'Lipides', value: '0g / 65g', pct: 0, color: 'bg-amber-400' },
                { name: 'Glucides', value: '0g / 280g', pct: 0, color: 'bg-blue-400' },
                { name: 'Fibres', value: '0g / 35g', pct: 0, color: 'bg-purple-400' },
              ].map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500 font-medium">{item.name}</span>
                    <span className="font-bold text-slate-800">{item.value}</span>
                  </div>
                  <div className="h-1.5 bg-slate-50 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}