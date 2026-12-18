import { NavLink } from 'react-router-dom'
import { FaHome, FaArrowCircleUp, FaChartBar } from 'react-icons/fa'

const navItems = [
  { to: '/', label: 'Главная', icon: FaHome },
  { to: '/upgrades', label: 'Апгрейды', icon: FaArrowCircleUp },
  { to: '/stats', label: 'Статистика', icon: FaChartBar },
]

export default function Navbar() {
  return (
    <nav className="fixed bottom-4 left-0 right-0 z-40 px-4 pointer-events-none">
      <div className="max-w-md mx-auto pointer-events-auto bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl p-1.5 grid grid-cols-3 gap-1.5 shadow-2xl">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center py-2 px-3 rounded-xl text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-primary/25 text-white border border-primary/40 shadow-[0_0_16px_rgba(255,143,171,0.45)]'
                  : 'text-white/65 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <Icon size={18} className="mb-1" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
