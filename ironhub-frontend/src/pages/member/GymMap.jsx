import { useEffect, useRef, useState, useCallback } from 'react'
import api from '../../api/axios'
import GoogleMapView from '../../components/GoogleMapView'

const POLL_INTERVAL = 15000

export default function GymMap() {
  const [location, setLocation] = useState(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(null)
  const updatedAtRef = useRef(null)

  const fetchLocation = useCallback(async (silent = false) => {
    if (!silent) setLoading(true)
    try {
      const res = await api.get('/gym-location')
      const { data, updated_at } = res.data

      if (updated_at !== updatedAtRef.current) {
        updatedAtRef.current = updated_at
        setLocation(data)
        setLastUpdated(new Date(updated_at))
      }
    } catch (e) {
      console.error(e)
    } finally {
      if (!silent) setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchLocation()

    const interval = setInterval(() => fetchLocation(true), POLL_INTERVAL)
    return () => clearInterval(interval)
  }, [fetchLocation])

  function openDirections() {
    if (!location) return
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${location.latitude},${location.longitude}&travelmode=driving`,
      '_blank'
    )
  }

  if (loading && !location) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white border border-slate-100 rounded-2xl px-6 py-4 shadow-sm shadow-slate-100/50">
        <div>
          <span className="text-slate-400 text-[10px] font-black uppercase tracking-wider">Localisation</span>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">{location?.name || 'Notre Club de Gym'}</h1>
        </div>
        <div className="text-right">
          <span className="text-emerald-600 font-bold text-sm">{location?.city}</span>
          <p className="text-slate-400 text-[10px]">{location?.country}</p>
          {lastUpdated && (
            <p className="text-emerald-500 text-[9px] font-semibold mt-1 flex items-center justify-end gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              Live · {lastUpdated.toLocaleTimeString('fr-MA', { hour: '2-digit', minute: '2-digit' })}
            </p>
          )}
        </div>
      </div>

      <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/50 space-y-6">
        <GoogleMapView
          latitude={location?.latitude}
          longitude={location?.longitude}
          name={location?.name}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: '📍', label: 'Adresse', value: location?.address },
            { icon: '🕐', label: 'Horaires', value: location?.opening_hours },
            { icon: '📞', label: 'Téléphone', value: location?.phone },
          ].map((item) => (
            <div key={item.label} className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex gap-3.5 items-center">
              <div className="w-10 h-10 bg-white border border-slate-100 rounded-xl flex items-center justify-center text-lg shadow-sm">
                {item.icon}
              </div>
              <div>
                <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">{item.label}</div>
                <div className="text-slate-900 text-xs font-semibold mt-0.5">{item.value || '—'}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between bg-emerald-50/50 border border-emerald-100 rounded-2xl px-4 py-3">
          <p className="text-xs text-emerald-700">
            Les informations se mettent à jour automatiquement lorsque l&apos;admin modifie la localisation.
          </p>
          <span className="text-[10px] text-emerald-600 font-bold whitespace-nowrap ml-4">
            Lat {Number(location?.latitude).toFixed(4)} · Lng {Number(location?.longitude).toFixed(4)}
          </span>
        </div>

        <button
          type="button"
          onClick={openDirections}
          className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-[0.99] text-white py-4 rounded-2xl
                     font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-100 text-sm"
        >
          <span>🧭</span>
          <span>Obtenir l&apos;itinéraire sur Google Maps</span>
        </button>
      </div>
    </div>
  )
}
