import { Outlet } from 'react-router-dom'
import { FaCoins, FaCrown } from 'react-icons/fa'
import Navbar from './components/Navbar'
import { useGame } from './context/GameContext'
import { formatNumber } from './data/upgrades'

export default function App() {
  const { state, stats } = useGame()

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#1a1033] via-[#17133a] to-[#0f1026] text-base-content overflow-x-hidden">
      <div className="min-h-screen max-w-md mx-auto flex flex-col px-4 pt-4 pb-24">
        {/* Glassmorphism top bar */}
        <header className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3 flex items-center justify-between shadow-lg">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 border border-primary/40 text-primary text-xs font-bold">
            <FaCrown size={12} />
            <span>{stats.level.name}</span>
          </div>

          <div className="flex items-center gap-2 text-accent text-2xl font-extrabold tracking-tight">
            <FaCoins className="text-amber-400 drop-shadow" size={22} />
            <span>{formatNumber(state.coins)}</span>
          </div>
        </header>

        <main className="flex-1 flex flex-col pt-4">
          <Outlet />
        </main>

        <Navbar />
      </div>
    </div>
  )
}
