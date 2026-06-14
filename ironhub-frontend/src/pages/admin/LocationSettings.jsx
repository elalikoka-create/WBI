import { useEffect, useState } from 'react'
import api from '../../api/axios'
import toast from 'react-hot-toast'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import AdminCard from '../../components/admin/AdminCard'
import GoogleMapView from '../../components/GoogleMapView'

const DEFAULT_FORM = {
  name: '',
  address: '',
  city: '',
  country: 'Maroc',
  latitude: '',
  longitude: '',
  phone: '',
  opening_hours: '',
}

export default function LocationSettings() {
  const [form, setForm] = useState(DEFAULT_FORM)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    api.get('/gym-location')
      .then((res) => {
        const data = res.data.data
        setForm({
          name: data.name || '',
          address: data.address || '',
          city: data.city || '',
          country: data.country || 'Maroc',
          latitude: String(data.latitude ?? ''),
          longitude: String(data.longitude ?? ''),
          phone: data.phone || '',
          opening_hours: data.opening_hours || '',
        })
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await api.put('/gym-location', {
        ...form,
        latitude: parseFloat(form.latitude),
        longitude: parseFloat(form.longitude),
      })
      toast.success('Localisation mise à jour — visible par les membres en temps réel')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur lors de la sauvegarde')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Configuration"
        title="Localisation du club"
      />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <AdminCard title="Informations du club" subtitle="Données affichées aux membres">
          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { name: 'name', label: 'Nom du club', type: 'text' },
              { name: 'address', label: 'Adresse', type: 'text' },
              { name: 'city', label: 'Ville', type: 'text' },
              { name: 'country', label: 'Pays', type: 'text' },
              { name: 'phone', label: 'Téléphone', type: 'text' },
              { name: 'opening_hours', label: 'Horaires', type: 'text' },
              { name: 'latitude', label: 'Latitude', type: 'number', step: 'any' },
              { name: 'longitude', label: 'Longitude', type: 'number', step: 'any' },
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1.5">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  step={field.step}
                  value={form[field.name]}
                  onChange={handleChange}
                  required={['name', 'address', 'city', 'latitude', 'longitude'].includes(field.name)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900
                             placeholder-slate-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all"
                />
              </div>
            ))}

            <button
              type="submit"
              disabled={saving}
              className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 text-white py-3.5 rounded-xl
                         font-bold text-sm transition-all shadow-sm shadow-emerald-200/50"
            >
              {saving ? 'Enregistrement...' : 'Enregistrer les modifications'}
            </button>
          </form>
        </AdminCard>

        <AdminCard title="Aperçu carte" subtitle="Google Maps">
          <GoogleMapView
            latitude={form.latitude}
            longitude={form.longitude}
            name={form.name}
          />
          <p className="text-xs text-slate-400 mt-4 leading-relaxed">
            Les membres voient cette carte sur la page Location. Les changements sont synchronisés automatiquement
            toutes les 15 secondes sans rechargement de page.
          </p>
        </AdminCard>
      </div>
    </div>
  )
}
