import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

export default function ForgotPassword() {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [token, setToken] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const apiURL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

  async function handleSendOtp(e) {
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post(`${apiURL}/api/auth/forgot-password/send-otp`, { email })
      toast.success('Code envoyé à votre adresse email.')
      setStep(2)
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Erreur lors de l\'envoi du code.')
    } finally {
      setLoading(false)
    }
  }

  async function handleVerifyOtp(e) {
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post(`${apiURL}/api/auth/forgot-password/verify-otp`, { email, token })
      toast.success('Code validé.')
      setStep(3)
    } catch (error) {
      toast.error(error?.response?.data?.error || 'Code invalide.')
    } finally {
      setLoading(false)
    }
  }

  async function handleResetPassword(e) {
    e.preventDefault()
    if (password !== passwordConfirmation) {
      toast.error('Les mots de passe ne correspondent pas.')
      return
    }
    setLoading(true)
    try {
      await axios.post(`${apiURL}/api/auth/forgot-password/reset-password`, {
        email,
        token,
        password,
        password_confirmation: passwordConfirmation
      })
      toast.success('Mot de passe réinitialisé avec succès!')
      navigate('/login')
    } catch (error) {
      toast.error(error?.response?.data?.error || 'Erreur lors de la réinitialisation.')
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
            <span className="text-white text-xl">🔒</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Mot de passe oublié</h1>
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mt-1">
            {step === 1 && 'Entrez votre email'}
            {step === 2 && 'Vérification du code'}
            {step === 3 && 'Nouveau mot de passe'}
          </p>
        </div>

        <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-xl shadow-slate-100/70">
          
          {step === 1 && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Adresse Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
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
                {loading ? 'Envoi en cours...' : 'Envoyer le code'}
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Code à 6 chiffres</label>
                <input
                  type="text"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  placeholder="123456"
                  required
                  maxLength={6}
                  className="w-full bg-slate-50/80 border border-slate-200 rounded-2xl
                             px-4 py-3 text-slate-900 placeholder-slate-400 text-sm tracking-widest text-center
                             focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-[0.99] disabled:opacity-50
                           text-white font-semibold py-3.5 rounded-2xl transition-all shadow-lg shadow-emerald-100 mt-4 text-sm"
              >
                {loading ? 'Vérification...' : 'Vérifier le code'}
              </button>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Nouveau mot de passe</label>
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
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Confirmer le mot de passe</label>
                <input
                  type="password"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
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
                {loading ? 'Réinitialisation...' : 'Réinitialiser'}
              </button>
            </form>
          )}

          <div className="mt-6 text-center">
            <Link to="/login" className="text-sm font-semibold text-slate-500 hover:text-slate-700 transition-colors">
              Retour à la connexion
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
