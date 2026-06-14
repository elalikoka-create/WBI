import { useEffect, useRef, useState } from 'react'
import { Loader } from '@googlemaps/js-api-loader'

export default function GoogleMapView({ latitude, longitude, name, className = '' }) {
  const mapRef = useRef(null)
  const mapInstance = useRef(null)
  const markerRef = useRef(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY

  useEffect(() => {
    if (!apiKey) {
      setError('Clé API Google Maps manquante. Ajoutez VITE_GOOGLE_MAPS_API_KEY dans .env')
      setLoading(false)
      return
    }

    if (!mapRef.current || !latitude || !longitude) return

    let cancelled = false

    async function initMap() {
      try {
        const loader = new Loader({
          apiKey,
          version: 'weekly',
        })

        const google = await loader.load()
        if (cancelled || !mapRef.current) return

        const center = { lat: Number(latitude), lng: Number(longitude) }

        if (!mapInstance.current) {
          mapInstance.current = new google.maps.Map(mapRef.current, {
            center,
            zoom: 16,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: true,
            styles: [
              { featureType: 'poi', elementType: 'labels', stylers: [{ visibility: 'off' }] },
            ],
          })

          markerRef.current = new google.maps.Marker({
            position: center,
            map: mapInstance.current,
            title: name || 'IronHub Gym',
            animation: google.maps.Animation.DROP,
          })
        } else {
          mapInstance.current.setCenter(center)
          markerRef.current?.setPosition(center)
          if (name) markerRef.current?.setTitle(name)
        }

        setError(null)
      } catch (e) {
        console.error(e)
        setError('Impossible de charger Google Maps. Vérifiez votre clé API.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    initMap()

    return () => { cancelled = true }
  }, [apiKey, latitude, longitude, name])

  if (error) {
    return (
      <div className={`bg-slate-50 border border-slate-200 rounded-2xl flex flex-col items-center justify-center p-8 text-center ${className}`}>
        <span className="text-3xl mb-3">🗺️</span>
        <p className="text-slate-600 text-sm font-medium">{error}</p>
        <p className="text-slate-400 text-xs mt-2 max-w-sm">
          Consultez la documentation de configuration Google Maps dans le README du projet.
        </p>
      </div>
    )
  }

  return (
    <div className={`relative rounded-2xl overflow-hidden border border-slate-200 ${className}`}>
      {loading && (
        <div className="absolute inset-0 bg-slate-50 flex items-center justify-center z-10">
          <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      <div ref={mapRef} className="w-full h-80" />
    </div>
  )
}
