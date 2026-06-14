import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'

const DEFAULT_MEALS = []

export default function Nutrition() {
  // Calculator State
  const [form, setForm] = useState({
    weight: 75, height: 175, age: 25,
    gender: 'male', activity: 1.55, goal: 'bulk'
  })

  // Meal Log State
  const [meals, setMeals] = useState(() => {
    const saved = localStorage.getItem('ironhub_meals')
    return saved ? JSON.parse(saved) : DEFAULT_MEALS
  })

  // Modal State
  const [modalOpen, setModalOpen] = useState(false)
  const [newMeal, setNewMeal] = useState({
    name: '', category: 'breakfast', cal: '', protein: '', carbs: '', fat: ''
  })

  useEffect(() => {
    localStorage.setItem('ironhub_meals', JSON.stringify(meals))
  }, [meals])

  const f = form
  const bmr = f.gender === 'male'
    ? 10 * f.weight + 6.25 * f.height - 5 * f.age + 5
    : 10 * f.weight + 6.25 * f.height - 5 * f.age - 161
  const tdee    = Math.round(bmr * f.activity)
  const cal     = f.goal === 'bulk' ? tdee + 300 : tdee - 400
  const bmi     = (f.weight / ((f.height / 100) ** 2)).toFixed(1)
  const protein = Math.round(f.weight * 2.2)
  const fat     = Math.round(cal * 0.25 / 9)
  const carbs   = Math.round((cal - protein * 4 - fat * 9) / 4)
  const fiber   = f.goal === 'bulk' ? 38 : 35

  function upd(k, v) { setForm(p => ({ ...p, [k]: v })) }

  // Food totals
  const totalCal = meals.reduce((acc, m) => acc + Number(m.cal || 0), 0)
  const totalProt = meals.reduce((acc, m) => acc + Number(m.protein || 0), 0)
  const totalCarb = meals.reduce((acc, m) => acc + Number(m.carbs || 0), 0)
  const totalFat = meals.reduce((acc, m) => acc + Number(m.fat || 0), 0)

  function handleAddMeal(e) {
    e.preventDefault()
    if (!newMeal.name) return
    const meal = {
      id: Date.now(),
      name: newMeal.name,
      category: newMeal.category,
      cal: Number(newMeal.cal || 0),
      protein: Number(newMeal.protein || 0),
      carbs: Number(newMeal.carbs || 0),
      fat: Number(newMeal.fat || 0)
    }
    setMeals(p => [...p, meal])
    toast.success('Repas ajouté au journal!')
    setModalOpen(false)
    setNewMeal({ name: '', category: 'breakfast', cal: '', protein: '', carbs: '', fat: '' })
  }

  function handleDeleteMeal(id) {
    setMeals(p => p.filter(m => m.id !== id))
    toast.success('Repas supprimé!')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white border border-slate-100 rounded-2xl px-6 py-4 shadow-sm shadow-slate-100/50">
        <div>
          <span className="text-slate-400 text-[10px] font-black uppercase tracking-wider">Nutrition</span>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Suivi & Objectifs Calories</h1>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-4 py-2 rounded-xl transition-all shadow-md shadow-emerald-100 text-xs flex items-center gap-1.5"
        >
          <span>➕</span>
          <span>Ajouter repas</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ── Left Column: Targets & Calculator ─────────── */}
        <div className="lg:col-span-4 space-y-6">

          {/* Calculator Inputs */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/50 space-y-4">
            <h3 className="text-slate-900 font-black text-sm tracking-tight border-b border-slate-50 pb-2">
              Calculateur BMR & TDEE
            </h3>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Poids (kg)', key: 'weight' },
                { label: 'Taille (cm)', key: 'height' },
                { label: 'Âge (ans)', key: 'age' },
              ].map(({ label, key }) => (
                <div key={key}>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">{label}</label>
                  <input
                    type="number"
                    value={form[key]}
                    onChange={e => upd(key, +e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white"
                  />
                </div>
              ))}
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Genre</label>
              <div className="flex gap-2">
                {[
                  { value: 'male', label: '👨 Homme' },
                  { value: 'female', label: '👩 Femme' }
                ].map(g => (
                  <button
                    key={g.value}
                    onClick={() => upd('gender', g.value)}
                    className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      form.gender === g.value
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Activité</label>
              <select
                value={form.activity}
                onChange={e => upd('activity', +e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 text-xs font-semibold focus:outline-none focus:border-emerald-500"
              >
                <option value={1.2}>Sédentaire</option>
                <option value={1.375}>Légèrement actif</option>
                <option value={1.55}>Modérément actif</option>
                <option value={1.725}>Très actif</option>
                <option value={1.9}>Extrêmement actif</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Objectif</label>
              <div className="flex gap-2">
                {[
                  { value: 'bulk', label: '💪 Prise de masse' },
                  { value: 'cut', label: '🔥 Sèche' }
                ].map(g => (
                  <button
                    key={g.value}
                    onClick={() => upd('goal', g.value)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                      form.goal === g.value
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Calculator Results */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/50 space-y-4">
            <h3 className="text-slate-900 font-black text-sm tracking-tight border-b border-slate-50 pb-2">
              Vos Cibles Journalières
            </h3>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'BMI', value: bmi },
                { label: 'BMR', value: `${Math.round(bmr)} kcal` },
                { label: 'TDEE', value: `${tdee} kcal` },
              ].map(s => (
                <div key={s.label} className="bg-slate-50 border border-slate-100 rounded-2xl p-2.5 text-center">
                  <div className="text-slate-900 font-black text-xs">{s.value}</div>
                  <div className="text-slate-400 text-[9px] font-bold uppercase mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-center">
              <span className="text-[10px] font-black text-emerald-800 uppercase tracking-widest">Calories Cibles</span>
              <div className="text-xl font-black text-emerald-950 mt-1">{cal} kcal / jour</div>
            </div>

            {/* Target Breakdown Macros */}
            <div className="space-y-3 pt-2">
              {[
                { label: 'Protéines', target: protein, current: totalProt, unit: 'g', color: 'bg-emerald-500' },
                { label: 'Glucides',  target: carbs,   current: totalCarb, unit: 'g', color: 'bg-blue-500' },
                { label: 'Lipides',   target: fat,     current: totalFat,  unit: 'g', color: 'bg-amber-500' },
              ].map(m => {
                const pct = Math.round((m.current / m.target) * 100)
                return (
                  <div key={m.label} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-500">{m.label}</span>
                      <span className="text-slate-900">{m.current}{m.unit} / {m.target}{m.unit} <span className="text-[10px] text-slate-400">({pct}%)</span></span>
                    </div>
                    <div className="h-2 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                      <div className={`h-full ${m.color} rounded-full transition-all`} style={{ width: `${Math.min(pct, 100)}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* ── Right Column: Food Log Diary ──────────────── */}
        <div className="lg:col-span-8 space-y-6">

          {/* Daily Tracker Dashboard */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/50">
            <div className="flex justify-between items-center mb-6">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Journal Alimentaire</span>
                <h3 className="text-base font-black text-slate-900 tracking-tight">Total Consommé</h3>
              </div>
              <div className="text-right">
                <span className="text-emerald-500 font-black text-lg">{totalCal} / {cal} kcal</span>
                <p className="text-slate-400 text-[10px]">Restant: {Math.max(cal - totalCal, 0)} kcal</p>
              </div>
            </div>

            <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-100/50 mb-6">
              <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${Math.min((totalCal / cal) * 100, 100)}%` }} />
            </div>

            {/* Food entries grouped by meal category */}
            <div className="space-y-6">
              {['breakfast', 'lunch', 'dinner', 'snacks'].map(cat => {
                const catMeals = meals.filter(m => m.category === cat)
                const catCal = catMeals.reduce((acc, m) => acc + m.cal, 0)
                return (
                  <div key={cat} className="space-y-2">
                    <div className="flex justify-between items-center border-b border-slate-50 pb-1.5">
                      <span className="text-[11px] font-black uppercase text-slate-400 tracking-wider">
                        {cat === 'breakfast' ? '🍳 Petit-déjeuner' : cat === 'lunch' ? '🥩 Déjeuner' : cat === 'dinner' ? '🥗 Dîner' : '🍏 En-cas'}
                      </span>
                      <span className="text-xs font-bold text-slate-500">{catCal} kcal</span>
                    </div>

                    <div className="space-y-2">
                      {catMeals.length === 0 ? (
                        <p className="text-[11px] text-slate-400 italic py-1 pl-2">Aucun aliment enregistré.</p>
                      ) : (
                        catMeals.map(m => (
                          <div key={m.id} className="bg-slate-50/50 border border-slate-100 hover:border-slate-200 rounded-xl p-3 flex justify-between items-center transition-all group">
                            <div>
                              <div className="text-slate-800 font-bold text-xs">{m.name}</div>
                              <div className="flex gap-2 text-[10px] text-slate-400 font-semibold mt-0.5">
                                <span>P: {m.protein}g</span>
                                <span>C: {m.carbs}g</span>
                                <span>L: {m.fat}g</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-bold text-slate-800">{m.cal} kcal</span>
                              <button
                                onClick={() => handleDeleteMeal(m.id)}
                                className="text-slate-300 hover:text-red-500 text-xs transition-colors p-1"
                              >
                                ❌
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── Add Meal Modal ───────────────────────────── */}
      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 w-full max-w-md shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-slate-900 font-black text-base tracking-tight mb-4">Ajouter un repas au journal</h3>

            <form onSubmit={handleAddMeal} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Nom de l'aliment</label>
                <input
                  type="text"
                  required
                  placeholder="ex: Poulet grillé"
                  value={newMeal.name}
                  onChange={e => setNewMeal(p => ({ ...p, name: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Repas</label>
                  <select
                    value={newMeal.category}
                    onChange={e => setNewMeal(p => ({ ...p, category: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                  >
                    <option value="breakfast">Petit-déjeuner</option>
                    <option value="lunch">Déjeuner</option>
                    <option value="dinner">Dîner</option>
                    <option value="snacks">En-cas</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Calories (kcal)</label>
                  <input
                    type="number"
                    placeholder="300"
                    value={newMeal.cal}
                    onChange={e => setNewMeal(p => ({ ...p, cal: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Protéines (g)</label>
                  <input
                    type="number"
                    placeholder="25"
                    value={newMeal.protein}
                    onChange={e => setNewMeal(p => ({ ...p, protein: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Glucides (g)</label>
                  <input
                    type="number"
                    placeholder="40"
                    value={newMeal.carbs}
                    onChange={e => setNewMeal(p => ({ ...p, carbs: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Lipides (g)</label>
                  <input
                    type="number"
                    placeholder="10"
                    value={newMeal.fat}
                    onChange={e => setNewMeal(p => ({ ...p, fat: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold py-2.5 rounded-xl text-xs transition-colors border border-slate-200"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2.5 rounded-xl text-xs transition-colors shadow-md shadow-emerald-100"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}