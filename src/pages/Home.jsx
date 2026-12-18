import { FaBolt, FaCoins, FaHandPointer } from 'react-icons/fa'
import EnergyBar from '../components/EnergyBar'
import MascotButton from '../components/MascotButton'
import { useGame } from '../context/GameContext'

export default function Home() {
  const { state, stats } = useGame()

  return (
    <div className="flex-1 flex flex-col justify-between gap-4">
      {/* Compact stats summary pills */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl py-2 px-2.5 text-center">
          <div className="text-[11px] text-white/60 flex items-center justify-center gap-1">
            <FaHandPointer size={10} className="text-primary" />
            <span>За клик</span>
          </div>
          <div className="text-sm font-bold text-white mt-0.5">+{stats.tapPower}</div>
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl py-2 px-2.5 text-center">
          <div className="text-[11px] text-white/60 flex items-center justify-center gap-1">
            <FaCoins size={10} className="text-accent" />
            <span>В секунду</span>
          </div>
          <div className="text-sm font-bold text-secondary mt-0.5">+{stats.passive}/с</div>
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl py-2 px-2.5 text-center">
          <div className="text-[11px] text-white/60 flex items-center justify-center gap-1">
            <FaBolt size={10} className="text-amber-400" />
            <span>Реген</span>
          </div>
          <div className="text-sm font-bold text-amber-300 mt-0.5">+{stats.regen}/с</div>
        </div>
      </div>

      {/* Central mascot tap button */}
      <div className="flex-1 flex items-center justify-center">
        <MascotButton />
      </div>

      {/* Energy progress bar */}
      <EnergyBar energy={state.energy} max={stats.maxEnergy} />
    </div>
  )
}
