import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import toast from 'react-hot-toast'

export default function Login() {
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [loading,  setLoading]  = useState(false)
  const login    = useAuthStore((s) => s.login)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    const trimmedEmail = email.trim()

    if (!trimmedEmail || !password) {
      toast.error('Veuillez entrer un email et un mot de passe valides.')
      setLoading(false)
      return
    }

    try {
      const user = await login(trimmedEmail, password)
      toast.success(`Welcome back, ${user.name}!`)
      if (user.role === 'admin') navigate('/admin')
      else navigate('/dashboard')
    } catch (error) {
      const serverMessage = error?.response?.data?.error
      const message = serverMessage ||
        (error?.request && !error?.response)
          ? "Impossible de joindre le serveur. Vérifiez que l'API backend est en marche sur localhost:8000."
          : error?.message || 'Invalid email or password'
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50/50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative gradient shapes */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-emerald-100/40 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-slate-200/30 blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md shadow-emerald-200/50">
            <span className="text-white text-xl">🏋️</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">IronHub</h1>
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mt-1">Gym Management Platform</p>
        </div>

        {/* Form Card */}
        <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-xl shadow-slate-100/70">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Connexion</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@ironhub.ma"
                required
                className="w-full bg-slate-50/80 border border-slate-200 rounded-2xl
                           px-4 py-3 text-slate-900 placeholder-slate-400 text-sm
                           focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
              {loading ? 'Connexion en cours...' : 'Se connecter'}
            </button>
          </form>

          <div className="mt-4 flex flex-col items-center space-y-2">
            <Link to="/forgot-password" className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors">
              Mot de passe oublié ?
            </Link>
            <Link to="/signup" className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
              Créer un compte
            </Link>
          </div>

          {/* Test accounts */}
          <div className="mt-8 p-4 bg-slate-50 border border-slate-100 rounded-2xl">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Comptes de test</p>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Admin:</span>
                <span className="font-semibold text-slate-800">admin@ironhub.ma</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Membre:</span>
                <span className="font-semibold text-slate-800">yassine@test.ma</span>
              </div>
              <div className="flex justify-between items-center text-xs pt-1 border-t border-slate-100">
                <span className="text-slate-500">Mot de passe:</span>
                <span className="font-bold text-emerald-600">password123</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}