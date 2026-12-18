import { FaBolt } from 'react-icons/fa'

export default function EnergyBar({ energy, max }) {
  const percent = max > 0 ? Math.min(100, Math.max(0, (energy / max) * 100)) : 0

  return (
    <div className="w-full bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 shadow-lg">
      <div className="flex items-center justify-between text-sm font-semibold mb-2">
        <span className="flex items-center gap-1.5 text-amber-300">
          <FaBolt className="text-amber-400" />
          <span>Энергия</span>
        </span>
        <span className="text-white/90 tabular-nums">
          {Math.floor(energy)} / {max}
        </span>
      </div>

      {/* Custom rounded energy track with smooth yellow-orange gradient fill */}
      <div className="w-full h-3.5 bg-black/35 rounded-full overflow-hidden p-0.5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-300 transition-all duration-300 ease-out shadow-[0_0_10px_rgba(251,191,36,0.5)]"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
