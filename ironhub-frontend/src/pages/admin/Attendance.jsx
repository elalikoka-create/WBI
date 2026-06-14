import { useEffect, useState } from 'react'
import api from '../../api/axios'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import AdminCard, { AdminTable, AdminStatusBadge } from '../../components/admin/AdminCard'

export default function Attendance() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/attendance/logs').then((r) => setLogs(r.data.data)).finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-6">
      <AdminPageHeader eyebrow="IoT RFID" title="Présence" />

      <div className="bg-emerald-50 border border-emerald-100 rounded-2xl px-5 py-4 flex items-center gap-3">
        <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
        <span className="text-emerald-700 text-sm font-semibold">Arduino connecté — en écoute RFID</span>
      </div>

      <AdminCard>
        <AdminTable columns={['Membre', 'Carte RFID', 'Heure', 'Accès']} loading={loading} colSpan={4}>
          {!loading && logs.length === 0 ? (
            <tr>
              <td colSpan={4} className="text-center text-slate-400 py-12 text-sm">Aucun scan aujourd&apos;hui</td>
            </tr>
          ) : !loading && logs.map((l) => (
            <tr key={l.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors">
              <td className="px-4 py-4 text-slate-900 text-sm font-semibold">{l.user?.name}</td>
              <td className="px-4 py-4 text-slate-500 text-sm font-mono">{l.card_uid}</td>
              <td className="px-4 py-4 text-slate-500 text-sm">
                {new Date(l.scanned_at).toLocaleString('fr-MA')}
              </td>
              <td className="px-4 py-4">
                <AdminStatusBadge
                  active={l.access_granted}
                  activeLabel="Accordé"
                  inactiveLabel="Refusé"
                />
              </td>
            </tr>
          ))}
        </AdminTable>
      </AdminCard>
    </div>
  )
}
