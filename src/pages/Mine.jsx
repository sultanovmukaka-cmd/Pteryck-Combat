import CoinIcon from '../components/CoinIcon'
import { useGame } from '../context/GameContext'
import {
  PROFIT_CARDS,
  formatBalance,
  formatCompact,
  getCardCost,
  getCardNextProfitDelta,
} from '../data/upgrades'

export default function Mine() {
  const { state, stats, dispatch } = useGame()

  return (
    <div className="space-y-4 py-2">
      <div className="bg-[#272a2f] border border-white/5 rounded-2xl p-4 flex items-center justify-between">
        <div>
          <div className="text-xs text-gray-400">Баланс</div>
          <div className="flex items-center gap-2 text-2xl font-extrabold text-white mt-0.5">
            <CoinIcon size={24} />
            <span>{formatBalance(state.coins)}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-[#4cc9a0] font-medium">Profit per hour</div>
          <div className="flex items-center justify-end gap-1 text-base font-bold text-white mt-0.5">
            <CoinIcon size={16} />
            <span>+{formatCompact(stats.profitPerHour)}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {PROFIT_CARDS.map((card) => {
          const level = state.cards[card.id] || 0
          const cost = getCardCost(card, level)
          const delta = getCardNextProfitDelta(card, level)
          const canAfford = state.coins >= cost

          return (
            <button
              key={card.id}
              onClick={() => dispatch({ type: 'BUY_CARD', id: card.id })}
              disabled={!canAfford}
              className={`text-left bg-[#272a2f] border border-white/5 rounded-2xl p-3 flex flex-col justify-between transition ${
                canAfford ? 'hover:bg-[#2f333a] active:scale-[0.98]' : 'opacity-60 cursor-not-allowed'
              }`}
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#1c1f24] flex items-center justify-center text-lg font-extrabold text-[#f3ba2f] shrink-0">
                    {card.badge}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white leading-tight line-clamp-2">
                      {card.name}
                    </div>
                  </div>
                </div>
                <div className="text-[11px] text-gray-400 mt-2">Profit per hour</div>
                <div className="flex items-center gap-1 text-xs font-bold text-white mt-0.5">
                  <CoinIcon size={13} />
                  <span>+{formatCompact(delta)}</span>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-xs">
                <span className="text-gray-400">lvl {level + 1}</span>
                <div className="flex items-center gap-1 font-bold text-white">
                  <CoinIcon size={14} />
                  <span>{formatCompact(cost)}</span>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
