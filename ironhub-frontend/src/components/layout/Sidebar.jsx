import { NavLink } from 'react-router-dom'
import useAuthStore from '../../store/authStore'

const memberLinks = [
  { to: '/dashboard',  icon: '📊', label: 'Dashboard'      },
  { to: '/workouts',   icon: '⚡', label: 'Workouts'       },
  { to: '/exercises',  icon: '💪', label: 'Muscle Explorer' },
  { to: '/nutrition',  icon: '🍏', label: 'Nutrition'      },
  { to: '/supplements',icon: '💊', label: 'Supplements'    },
  { to: '/map',        icon: '📍', label: 'Location'       },
]

const adminLinks = [
  { to: '/admin',           icon: '📊', label: 'Dashboard'   },
  { to: '/admin/members',   icon: '👥', label: 'Membres'     },
  { to: '/admin/payments',  icon: '💳', label: 'Paiements'   },
  { to: '/admin/attendance',icon: '📡', label: 'Présence IoT'},
  { to: '/admin/analytics', icon: '📈', label: 'Analytiques' },
  { to: '/admin/location',  icon: '📍', label: 'Localisation'  },
]

export default function Sidebar() {
  const { user, logout } = useAuthStore()
  const links = user?.role === 'admin' ? adminLinks : memberLinks

  return (
    <aside className="w-56 bg-white border-r border-slate-100 flex flex-col h-screen fixed left-0 top-0 z-30 shadow-sm shadow-slate-100/50">

      {/* Logo */}
      <div className="p-5 border-b border-slate-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-sm shadow-emerald-200">
            🏋️
          </div>
          <div>
            <div className="text-slate-800 font-bold text-base tracking-tight">IronHub</div>
            <div className="text-slate-400 text-[10px] font-semibold uppercase tracking-wider">Gym SaaS</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1.5 overflow-y-auto mt-4">
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-3">
          {user?.role === 'admin' ? 'Administration' : 'Menu'}
        </div>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/admin' || link.to === '/dashboard'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
              ${isActive
                ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-200/50 scale-[1.02]'
                : 'text-slate-500 hover:bg-slate-50 hover:text-emerald-900'}`
            }>
            <span className="text-base">{link.icon}</span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-3 px-1 mb-3">
          <div className="w-9 h-9 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center text-sm font-bold shadow-inner">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="text-slate-800 text-xs font-semibold truncate leading-tight">{user?.name}</div>
            <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider capitalize mt-0.5">{user?.role}</div>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 text-slate-500
                     hover:bg-red-50 hover:text-red-600 rounded-xl text-xs font-semibold transition-all duration-200">
          <span>🚪</span>
          <span>Log out</span>
        </button>
      </div>
    </aside>
  )
}