import { FaBatteryFull, FaBolt, FaCoins, FaHandPointer, FaSeedling } from 'react-icons/fa'
import { getCost, formatNumber } from '../data/upgrades'

const UPGRADE_ICONS = {
  tap: FaHandPointer,
  passive: FaSeedling,
  energy: FaBatteryFull,
  regen: FaBolt,
}

export default function UpgradeCard({ upgrade, level, coins, onBuy }) {
  const cost = getCost(upgrade, level)
  const canBuy = coins >= cost
  const Icon = UPGRADE_ICONS[upgrade.id] || FaCoins

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 shadow-lg transition-all duration-200 hover:bg-white/15 hover:-translate-y-0.5 active:translate-y-0">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-indigo-500/25 border border-indigo-400/30 text-amber-300 flex items-center justify-center shrink-0">
            <Icon size={20} />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bold text-white text-sm sm:text-base truncate">{upgrade.name}</h3>
              <span className="badge badge-secondary badge-sm font-semibold">ур. {level}</span>
            </div>
            <p className="text-xs text-white/70 mt-0.5">{upgrade.desc}</p>
          </div>
        </div>

        <button
          className={`btn btn-sm shrink-0 gap-1.5 transition-transform duration-150 ${
            canBuy
              ? 'btn-primary shadow-md hover:scale-105 active:scale-95'
              : 'btn-disabled bg-white/5 text-white/35 border-white/10 cursor-not-allowed'
          }`}
          disabled={!canBuy}
          onClick={onBuy}
        >
          <FaCoins className={canBuy ? 'text-amber-900' : 'text-white/35'} />
          <span>{formatNumber(cost)}</span>
        </button>
      </div>
    </div>
  )
}
