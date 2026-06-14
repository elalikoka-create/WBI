import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import toast from 'react-hot-toast'

const DEFAULT_WORKOUTS = []

export default function Workouts() {
  const [workouts, setWorkouts] = useState(() => {
    const saved = localStorage.getItem('ironhub_workouts')
    return saved ? JSON.parse(saved) : DEFAULT_WORKOUTS
  })

  const [form, setForm] = useState({
    name: '', duration: '', kcal: '', intensity: 'moderate'
  })

  useEffect(() => {
    localStorage.setItem('ironhub_workouts', JSON.stringify(workouts))
  }, [workouts])

  function handleAdd(e) {
    e.preventDefault()
    if (!form.name || !form.duration || !form.kcal) {
      return toast.error('Veuillez remplir tous les champs')
    }
    const session = {
      id: Date.now(),
      date: new Date().toISOString().slice(0, 10),
      name: form.name,
      duration: Number(form.duration),
      kcal: Number(form.kcal),
      intensity: form.intensity
    }
    setWorkouts(p => [session, ...p])
    toast.success('Séance d\'entraînement enregistrée!')
    setForm({ name: '', duration: '', kcal: '', intensity: 'moderate' })
  }

  function handleDelete(id) {
    setWorkouts(p => p.filter(w => w.id !== id))
    toast.success('Séance supprimée!')
  }

  // Calculate totals
  const totalSessions = workouts.length
  const totalMinutes = workouts.reduce((acc, w) => acc + w.duration, 0)
  const totalCalories = workouts.reduce((acc, w) => acc + w.kcal, 0)

  // Chart data: reverse list to show chronological order
  const chartData = [...workouts].reverse().map(w => ({
    name: w.date.slice(5),
    kcal: w.kcal,
    duration: w.duration
  }))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white border border-slate-100 rounded-2xl px-6 py-4 shadow-sm shadow-slate-100/50">
        <div>
          <span className="text-slate-400 text-[10px] font-black uppercase tracking-wider">Entraînements</span>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Mes Entraînements</h1>
        </div>
        <div className="text-right">
          <span className="text-emerald-500 font-bold text-sm">{totalSessions}</span>
          <p className="text-slate-400 text-[10px]">Séances complétées</p>
        </div>
      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Durée totale', value: `${totalMinutes} mins`, desc: 'Temps passé sous tension', icon: '⏱️' },
          { label: 'Calories brûlées', value: `${totalCalories} kcal`, desc: 'Estimation énergétique', icon: '🔥' },
          { label: 'Fréquence', value: `${workouts.filter(w => new Date(w.date) > new Date(Date.now() - 7 * 24 * 3600 * 1000)).length} / sem`, desc: 'Séances cette semaine', icon: '📅' },
        ].map((s, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm shadow-slate-100/50">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{s.icon}</span>
              <div>
                <span className="text-slate-400 text-[9px] font-black uppercase tracking-wider">{s.label}</span>
                <div className="text-slate-950 font-black text-lg mt-0.5">{s.value}</div>
                <p className="text-[10px] text-slate-400 font-medium mt-0.5">{s.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ── Left Side: Form & Chart ────────────────── */}
        <div className="lg:col-span-8 space-y-6">

          {/* Chart card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/50">
            <h3 className="text-slate-900 font-black text-sm tracking-tight mb-6">
              Évolution Calories Brûlées
            </h3>
            <div className="h-64">
              {chartData.length === 0 ? (
                <div className="flex items-center justify-center h-full text-slate-400 text-xs">
                  Aucune donnée disponible pour tracer le graphique.
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{ background: '#ffffff', border: '1px solid #f1f5f9', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}
                      labelStyle={{ fontWeight: 'bold', color: '#0f172a' }}
                    />
                    <Line type="monotone" dataKey="kcal" name="Calories" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 4 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* History List card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/50">
            <h3 className="text-slate-900 font-black text-sm tracking-tight mb-4">Historique des séances</h3>
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              {workouts.length === 0 ? (
                <div className="text-center text-slate-400 py-12">
                  <span className="text-3xl">🏋️</span>
                  <p className="text-xs font-bold mt-2">Aucun entraînement enregistré.</p>
                </div>
              ) : (
                workouts.map(w => (
                  <div key={w.id} className="bg-slate-50/50 border border-slate-100 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                        🏋️
                      </div>
                      <div>
                        <div className="text-slate-900 font-bold text-xs">{w.name}</div>
                        <div className="text-[10px] text-slate-400 font-semibold mt-0.5">{w.date} · {w.duration} mins</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      <span className="text-xs font-bold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-lg">
                        🔥 {w.kcal} kcal
                      </span>
                      <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider
                        ${w.intensity === 'high'     ? 'bg-rose-50 text-rose-700 border border-rose-100' :
                          w.intensity === 'moderate' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                                                       'bg-emerald-50 text-emerald-700 border border-emerald-100'}`}>
                        {w.intensity === 'high' ? 'Intense' : w.intensity === 'moderate' ? 'Moyen' : 'Léger'}
                      </span>
                      <button
                        onClick={() => handleDelete(w.id)}
                        className="text-slate-300 hover:text-red-500 text-xs p-1"
                      >
                        ❌
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* ── Right Side: Log Form Panel ──────────────── */}
        <div className="lg:col-span-4 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/50">
          <h3 className="text-slate-900 font-black text-sm tracking-tight border-b border-slate-50 pb-2 mb-4">
            Enregistrer une séance
          </h3>

          <form onSubmit={handleAdd} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Nom de la séance</label>
              <input
                type="text"
                placeholder="ex: Push Day / Course tapis"
                value={form.name}
                onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Durée (mins)</label>
                <input
                  type="number"
                  placeholder="60"
                  value={form.duration}
                  onChange={e => setForm(p => ({ ...p, duration: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Calories (kcal)</label>
                <input
                  type="number"
                  placeholder="450"
                  value={form.kcal}
                  onChange={e => setForm(p => ({ ...p, kcal: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Intensité</label>
              <div className="flex gap-2">
                {[
                  { value: 'low', label: '🟢 Léger' },
                  { value: 'moderate', label: '🟡 Moyen' },
                  { value: 'high', label: '🔴 Intense' }
                ].map(item => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setForm(p => ({ ...p, intensity: item.value }))}
                    className={`flex-1 py-2 rounded-xl text-[10px] font-bold border transition-all ${
                      form.intensity === item.value
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-xl transition-all shadow-md shadow-emerald-100 text-xs mt-2"
            >
              Enregistrer l'entraînement
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
