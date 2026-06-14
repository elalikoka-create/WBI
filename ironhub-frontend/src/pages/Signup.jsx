import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

export default function Signup() {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    password: '',
    password_confirmation: ''
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    
    if (formData.password !== formData.password_confirmation) {
      toast.error('Les mots de passe ne correspondent pas.')
      return
    }

    setLoading(true)
    try {
      // Assuming you have an API instance or we use axios directly
      // Adjust the URL if you have a configured axios instance in api/
      const apiURL = import.meta.env.VITE_API_URL || 'http://localhost:8000'
      await axios.post(`${apiURL}/api/auth/register`, formData)
      toast.success('Inscription réussie! Vous pouvez maintenant vous connecter.')
      navigate('/login')
    } catch (error) {
      const message = error?.response?.data?.message || error?.response?.data?.error || 'Erreur lors de l\'inscription.'
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50/50 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-emerald-100/40 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-slate-200/30 blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md shadow-emerald-200/50">
            <span className="text-white text-xl">🏋️</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">IronHub</h1>
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mt-1">Créer un compte</p>
        </div>

        <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-xl shadow-slate-100/70">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Inscription</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex space-x-4">
              <div className="w-1/2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Nom</label>
                <input
                  type="text"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  placeholder="Doe"
                  required
                  className="w-full bg-slate-50/80 border border-slate-200 rounded-2xl
                             px-4 py-3 text-slate-900 placeholder-slate-400 text-sm
                             focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
                />
              </div>
              <div className="w-1/2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Prénom</label>
                <input
                  type="text"
                  name="prenom"
                  value={formData.prenom}
                  onChange={handleChange}
                  placeholder="John"
                  required
                  className="w-full bg-slate-50/80 border border-slate-200 rounded-2xl
                             px-4 py-3 text-slate-900 placeholder-slate-400 text-sm
                             focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Adresse Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
                className="w-full bg-slate-50/80 border border-slate-200 rounded-2xl
                           px-4 py-3 text-slate-900 placeholder-slate-400 text-sm
                           focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Mot de passe</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full bg-slate-50/80 border border-slate-200 rounded-2xl
                           px-4 py-3 text-slate-900 placeholder-slate-400 text-sm
                           focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Confirmer le mot de passe</label>
              <input
                type="password"
                name="password_confirmation"
                value={formData.password_confirmation}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full bg-slate-50/80 border border-slate-200 rounded-2xl
                           px-4 py-3 text-slate-900 placeholder-slate-400 text-sm
                           focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-[0.99] disabled:opacity-50
                         text-white font-semibold py-3.5 rounded-2xl transition-all shadow-lg shadow-emerald-100 mt-4 text-sm"
            >
              {loading ? 'Inscription en cours...' : "S'inscrire"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link to="/login" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
              Déjà un compte ? Se connecter
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
