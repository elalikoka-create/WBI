import { useEffect, useState, useCallback } from 'react'
import api from '../../api/axios'
import HumanAnatomy, { MUSCLE_GROUPS } from '../../components/HumanAnatomy'

const EXERCISE_META = {
  'Bench Press': { em: '🏋️', desc: 'Exercice fondamental pour le développement des pectoraux.', steps: ['Allongez-vous sur le banc, pieds à plat', 'Saisissez la barre légèrement plus large que les épaules', 'Descendez jusqu\'à effleurer la poitrine', 'Poussez vers le haut en expirant'] },
  'Push-ups': { em: '⬆️', desc: 'Exercice au poids de corps pour les pectoraux.', steps: ['Mains légèrement plus larges que les épaules', 'Corps aligné tête aux talons', 'Descendez jusqu\'à effleurer le sol', 'Poussez vers le haut'] },
  'Pull-ups': { em: '⬆️', desc: 'Excellent pour le grand dorsal et les biceps.', steps: ['Prise en pronation, large', 'Bras tendus en bas', 'Tirez jusqu\'au menton au-dessus de la barre', 'Descendez sous contrôle'] },
  'Deadlift': { em: '💀', desc: 'Le roi des exercices composés pour la chaîne postérieure.', steps: ['Pieds à largeur de hanches', 'Fléchissez les genoux, dos droit', 'Saisissez la barre', 'Poussez avec les jambes'] },
  'Squat': { em: '🏋️', desc: 'Le roi des exercices pour les jambes.', steps: ['Barre sur les trapèzes', 'Pieds à largeur d\'épaules', 'Descendez dos droit', 'Poussez sur les talons'] },
  'Leg Press': { em: '⬆️', desc: 'Excellent pour les quadriceps avec support lombaire.', steps: ['Réglez le siège à 90°', 'Pieds à largeur de hanches', 'Descendez à 90°', 'Poussez sans verrouiller'] },
  'Bicep Curl': { em: '💪', desc: 'Exercice de base pour les biceps.', steps: ['Prise supination', 'Coudes collés au corps', 'Fléchissez vers les épaules', 'Descendez sous contrôle'] },
  'Tricep Dip': { em: '⬇️', desc: 'Cible les triceps et la partie inférieure des pectoraux.', steps: ['Montez sur les barres parallèles', 'Inclinez le buste vers l\'avant', 'Descendez à 90 degrés', 'Poussez vers le haut'] },
  'Military Press': { em: '🏋️', desc: 'L\'exercice roi pour les épaules.', steps: ['Barre à la clavicule', 'Poussez vers le haut', 'Core contracté', 'Descendez sous contrôle'] },
  'Plank': { em: '➖', desc: 'Exercice isométrique fondamental pour le core.', steps: ['Avant-bras et pieds au sol', 'Corps aligné', 'Contractez abdos et fessiers', 'Respirez normalement'] },
}

const DEFAULT_META = {
  em: '💪',
  desc: 'Exercice ciblant ce groupe musculaire.',
  steps: ['Échauffez-vous correctement', 'Maintenez une forme contrôlée', 'Respirez régulièrement', 'Augmentez progressivement la charge'],
}

const diffClass = (d) =>
  d === 'beginner' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
  d === 'intermediate' ? 'bg-blue-50 text-blue-700 border-blue-100' :
  'bg-rose-50 text-rose-700 border-rose-100'

function mapExercise(ex) {
  const meta = EXERCISE_META[ex.name] || DEFAULT_META
  return {
    id: ex.id,
    n: ex.name,
    eq: ex.equipment || '—',
    s: ex.sets,
    r: ex.reps,
    t: ex.rest_time,
    d: ex.difficulty,
    muscle: ex.muscle_group,
    em: meta.em,
    desc: ex.description || meta.desc,
    steps: meta.steps,
  }
}

export default function Exercises() {
  const [selected, setSelected] = useState('all')
  const [exercises, setExercises] = useState([])
  const [loading, setLoading] = useState(true)
  const [popup, setPopup] = useState(null)

  const fetchExercises = useCallback(async (muscle) => {
    setLoading(true)
    try {
      const params = muscle && muscle !== 'all' ? { muscle } : {}
      const res = await api.get('/exercises', { params })
      setExercises((res.data || []).map(mapExercise))
    } catch (e) {
      console.error(e)
      setExercises([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchExercises(selected)
  }, [selected, fetchExercises])

  function handleMuscleSelect(muscle) {
    setSelected(muscle)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white border border-slate-100 rounded-2xl px-6 py-4 shadow-sm shadow-slate-100/50">
        <div>
          <span className="text-slate-400 text-[10px] font-black uppercase tracking-wider">Entraînement</span>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Muscle Explorer</h1>
        </div>
        <div className="text-right">
          <span className="text-emerald-600 font-bold text-sm">{exercises.length} exercices</span>
          <p className="text-slate-400 text-[10px]">Cliquez sur un muscle pour filtrer</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Anatomy panel — HTML/CSS clickable divs */}
        <div className="lg:col-span-4 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/50">
          <HumanAnatomy selected={selected} onSelect={handleMuscleSelect} />
        </div>

        {/* Exercise list */}
        <div className="lg:col-span-8 bg-white border border-slate-100 rounded-3xl shadow-sm shadow-slate-100/50 flex flex-col min-h-[32rem]">
          <div className="px-6 py-4 border-b border-slate-50">
            <h2 className="text-base font-black text-slate-900">
              {selected === 'all' ? 'Tous les exercices' : `Exercices — ${selected}`}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">Cliquez sur une carte pour voir les détails</p>
          </div>

          <div className="flex flex-wrap gap-2 px-6 py-3 border-b border-slate-50">
            {['all', ...MUSCLE_GROUPS].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setSelected(m)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  selected === m
                    ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm shadow-emerald-200/50'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-emerald-300 hover:text-emerald-700'
                }`}
              >
                {m === 'all' ? 'Tous' : m}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : exercises.length === 0 ? (
              <div className="text-center text-slate-400 py-16 text-sm">
                Aucun exercice pour ce muscle.
              </div>
            ) : (
              exercises.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setPopup(ex)}
                  className="w-full text-left bg-slate-50/50 border border-slate-100 rounded-2xl p-4 flex items-center gap-3
                             hover:border-emerald-200 hover:bg-emerald-50/30 transition-all cursor-pointer"
                >
                  <div className="w-12 h-12 bg-white border border-slate-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow-sm">
                    {ex.em}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-slate-900 font-bold text-sm">{ex.n}</div>
                    <div className="text-slate-400 text-xs">{ex.eq}</div>
                  </div>
                  <div className="hidden sm:flex gap-2">
                    {[{ v: ex.s, l: 'sets' }, { v: ex.r, l: 'reps' }, { v: ex.t, l: 'repos' }].map((s) => (
                      <div key={s.l} className="text-center bg-white border border-slate-100 rounded-lg px-2 py-1">
                        <div className="text-slate-900 text-xs font-bold">{s.v}</div>
                        <div className="text-slate-400 text-[10px]">{s.l}</div>
                      </div>
                    ))}
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase border ${diffClass(ex.d)}`}>
                    {ex.d}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>

      {popup && (
        <div
          className="fixed inset-0 bg-slate-900/40 flex items-center justify-center z-50 p-4"
          onClick={(e) => e.target === e.currentTarget && setPopup(null)}
        >
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl max-h-[90vh] overflow-y-auto border border-slate-100">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-black text-slate-900">{popup.n}</h3>
                <p className="text-sm text-slate-400 font-medium mt-0.5">{popup.eq} · {popup.muscle}</p>
              </div>
              <button
                type="button"
                onClick={() => setPopup(null)}
                className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors text-sm"
              >
                ✕
              </button>
            </div>

            <div className="w-full h-32 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-center text-6xl mb-4">
              {popup.em}
            </div>

            <div className="grid grid-cols-4 gap-2 mb-4">
              {[
                { v: popup.s, l: 'Sets' },
                { v: popup.r, l: 'Reps' },
                { v: popup.t, l: 'Repos' },
                { v: popup.d, l: 'Niveau' },
              ].map((s) => (
                <div key={s.l} className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center">
                  <div className="text-lg font-black text-slate-900 leading-none">{s.v}</div>
                  <div className="text-xs text-slate-400 mt-1">{s.l}</div>
                </div>
              ))}
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 mb-4">
              <p className="text-sm text-slate-600 leading-relaxed">{popup.desc}</p>
            </div>

            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Comment faire</p>
              <div className="space-y-2">
                {popup.steps.map((step, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
