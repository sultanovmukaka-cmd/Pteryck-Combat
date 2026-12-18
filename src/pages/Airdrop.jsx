import CoinIcon from '../components/CoinIcon'
import { useGame } from '../context/GameContext'
import { formatBalance, formatCompact } from '../data/upgrades'

export default function Airdrop() {
  const { state, stats, dispatch } = useGame()

  const handleReset = () => {
    if (window.confirm('Сбросить весь прогресс Petryck Combat?')) {
      dispatch({ type: 'RESET' })
    }
  }

  return (
    <div className="space-y-4 py-2">
      <div className="text-center space-y-2">
        <div className="w-20 h-20 mx-auto rounded-full overflow-hidden border-2 border-[#f3ba2f] shadow-lg">
          <img src="/petryck.jpg" alt="Петрик" className="w-full h-full object-cover" />
        </div>
        <h2 className="text-2xl font-extrabold text-white">$PETRYCK Airdrop</h2>
        <p className="text-xs text-gray-400">
          Чем больше хруста и прибыли в час — тем жирнее капустный аирдроп!
        </p>
      </div>

      <div className="bg-[#272a2f] border border-white/5 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Ранг</span>
          <span className="font-bold text-white">
            {stats.level.name} (Lvl {stats.level.level})
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Всего заработано</span>
          <span className="flex items-center gap-1 font-bold text-white">
            <CoinIcon size={15} /> {formatBalance(state.total)}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Всего тапов</span>
          <span className="font-bold text-white">{formatBalance(state.taps)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Profit per hour</span>
          <span className="font-bold text-[#4cc9a0]">+{formatCompact(stats.profitPerHour)}</span>
        </div>
      </div>

      <button
        onClick={handleReset}
        className="w-full py-2.5 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-300 text-xs font-semibold transition"
      >
        Сбросить прогресс
      </button>
    </div>
  )
}
