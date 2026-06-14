import { useEffect, useState } from 'react'
import api from '../../api/axios'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import AdminCard, { AdminTable } from '../../components/admin/AdminCard'

export default function Payments() {
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/payments').then((r) => setPayments(r.data.data)).finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-6">
      <AdminPageHeader eyebrow="Finances" title="Paiements" />

      <AdminCard>
        <AdminTable columns={['Membre', 'Montant', 'Date', 'Méthode']} loading={loading} colSpan={4}>
          {!loading && payments.map((p) => (
            <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors">
              <td className="px-4 py-4 text-slate-900 text-sm font-semibold">{p.user?.name}</td>
              <td className="px-4 py-4 text-emerald-600 font-black text-sm">+{p.amount} DH</td>
              <td className="px-4 py-4 text-slate-500 text-sm">{p.payment_date}</td>
              <td className="px-4 py-4">
                <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-full text-slate-600 text-[10px] font-bold uppercase capitalize">
                  {p.payment_method}
                </span>
              </td>
            </tr>
          ))}
        </AdminTable>
      </AdminCard>
    </div>
  )
}
