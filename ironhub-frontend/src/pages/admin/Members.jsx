import { useEffect, useState } from 'react'
import api from '../../api/axios'
import toast from 'react-hot-toast'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import AdminCard, { AdminTable, AdminStatusBadge } from '../../components/admin/AdminCard'

export default function Members() {
  const [members, setMembers] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchMembers() }, [search])

  async function fetchMembers() {
    try {
      const res = await api.get('/members', { params: { search } })
      setMembers(res.data.data)
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  async function deleteMember(id) {
    if (!confirm('Supprimer ce membre?')) return
    await api.delete(`/members/${id}`)
    toast.success('Membre supprimé')
    fetchMembers()
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader eyebrow="Gestion" title="Membres" />

      <AdminCard>
        <input
          type="text"
          placeholder="Rechercher un membre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900
                     placeholder-slate-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 mb-6 transition-all"
        />

        <AdminTable columns={['Membre', 'Téléphone', 'Statut', 'Actions']} loading={loading} colSpan={4}>
          {!loading && members.map((m) => (
            <tr key={m.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors">
              <td className="px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center text-xs font-bold">
                    {m.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-slate-900 text-sm font-bold">{m.name}</div>
                    <div className="text-slate-400 text-xs">{m.email}</div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-4 text-slate-500 text-sm">{m.phone || '—'}</td>
              <td className="px-4 py-4">
                <AdminStatusBadge
                  active={m.memberships?.[0]?.status === 'active'}
                  activeLabel={m.memberships?.[0]?.status || 'Actif'}
                  inactiveLabel={m.memberships?.[0]?.status || 'Aucun'}
                />
              </td>
              <td className="px-4 py-4">
                <button
                  type="button"
                  onClick={() => deleteMember(m.id)}
                  className="text-rose-500 hover:text-rose-600 text-sm font-semibold transition-colors"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </AdminTable>
      </AdminCard>
    </div>
  )
}
