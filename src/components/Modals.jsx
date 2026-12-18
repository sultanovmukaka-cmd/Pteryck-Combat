import { useEffect, useState } from 'react'
import { IoClose } from 'react-icons/io5'
import { FaBolt, FaBatteryFull } from 'react-icons/fa'
import { useGame } from '../context/GameContext'
import {
  FULL_ENERGY_COOLDOWN_MS,
  PROFIT_CARDS,
  TAP_TIERS,
  formatBalance,
  formatCompact,
  getCardCost,
  getCardNextProfitDelta,
  getEnergyUpgradeCost,
} from '../data/upgrades'
import CoinIcon from './CoinIcon'

export function ProfitPerHourModal({ open, onClose }) {
  const { state, dispatch } = useGame()
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm bg-[#272a2f] border border-white/10 rounded-3xl p-4 shadow-2xl max-h-[75vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base font-bold text-white">Profit per hour</h2>
            <p className="text-xs text-gray-400">Пассивный доход от капустных карточек</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-300"
            aria-label="Закрыть"
          >
            <IoClose size={20} />
          </button>
        </div>

        <div className="space-y-2.5 overflow-y-auto pr-1">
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
                className={`w-full text-left bg-[#1f2227] border border-white/5 rounded-2xl p-3 transition ${
                  canAfford ? 'hover:bg-[#2c3037] active:scale-[0.99]' : 'opacity-60 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#2c3038] flex items-center justify-center text-xl font-extrabold text-[#f3ba2f] shrink-0">
                    {card.badge}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-white truncate">{card.name}</div>
                    <div className="text-[11px] text-gray-400 mt-0.5">Profit per hour</div>
                    <div className="flex items-center gap-1 text-xs font-semibold text-white mt-0.5">
                      <CoinIcon size={14} />
                      <span>+{formatCompact(delta)}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center gap-4 text-xs">
                  <span className="text-gray-400 font-medium">lvl {level + 1}</span>
                  <div className="flex items-center gap-1.5 font-bold text-white">
                    <CoinIcon size={15} />
                    <span>{formatCompact(cost)}</span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function EarnPerTapModal({ open, onClose }) {
  const { state, dispatch } = useGame()
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px] flex items-start justify-center pt-24 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xs bg-[#272a2f] border border-white/10 rounded-3xl p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-white">Earn per tap</h2>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-300"
            aria-label="Закрыть"
          >
            <IoClose size={18} />
          </button>
        </div>

        <div className="space-y-2">
          {TAP_TIERS.map((tier) => {
            const bought = state.purchasedTapTiers.includes(tier.level)
            const canAfford = state.coins >= tier.cost

            return (
              <button
                key={tier.level}
                onClick={() => dispatch({ type: 'BUY_TAP_TIER', level: tier.level })}
                disabled={bought || !canAfford}
                className={`w-full flex items-center justify-between bg-[#1f2227] border border-white/5 rounded-xl px-3 py-2 text-xs transition ${
                  bought
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                    : canAfford
                      ? 'hover:bg-[#2c3037] text-white'
                      : 'opacity-55 text-gray-300 cursor-not-allowed'
                }`}
              >
                <span className="font-semibold text-gray-300">lvl {tier.level}</span>
                <span className="flex items-center gap-1 font-bold text-white">
                  +{tier.bonus} <CoinIcon size={14} />
                </span>
                <span className="flex items-center gap-1 font-semibold">
                  {bought ? (
                    <span className="text-emerald-400">Куплено</span>
                  ) : (
                    <>
                      <span>-{formatBalance(tier.cost)}</span>
                      <CoinIcon size={14} />
                    </>
                  )}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function BoostModal({ open, onClose }) {
  const { state, stats, dispatch } = useGame()
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    if (!open) return
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(id)
  }, [open])

  if (!open) return null

  const remainingMs = Math.max(0, FULL_ENERGY_COOLDOWN_MS - (now - state.lastFullEnergyAt))
  const canRefill = remainingMs === 0 && state.energy < stats.maxEnergy
  const energyCost = getEnergyUpgradeCost(state.energyLevel)
  const canUpgradeEnergy = state.coins >= energyCost

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm bg-[#272a2f] border border-white/10 rounded-3xl p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-white">Boosts</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-300"
            aria-label="Закрыть"
          >
            <IoClose size={20} />
          </button>
        </div>

        <div className="space-y-2.5">
          <button
            onClick={() => dispatch({ type: 'FULL_ENERGY' })}
            disabled={!canRefill}
            className={`w-full flex items-center justify-between bg-[#1f2227] border border-white/5 rounded-2xl p-3.5 text-left transition ${
              canRefill ? 'hover:bg-[#2c3037]' : 'opacity-55 cursor-not-allowed'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
                <FaBolt size={18} />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Full Energy</div>
                <div className="text-xs text-gray-400">
                  {remainingMs > 0
                    ? `Перезарядка: ${Math.ceil(remainingMs / 1000)}с`
                    : state.energy >= stats.maxEnergy
                      ? 'Энергия уже полная'
                      : 'Мгновенно восстановить энергию'}
                </div>
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-400">FREE</span>
          </button>

          <button
            onClick={() => dispatch({ type: 'UPGRADE_ENERGY' })}
            disabled={!canUpgradeEnergy}
            className={`w-full flex items-center justify-between bg-[#1f2227] border border-white/5 rounded-2xl p-3.5 text-left transition ${
              canUpgradeEnergy ? 'hover:bg-[#2c3037]' : 'opacity-55 cursor-not-allowed'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
                <FaBatteryFull size={18} />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">
                  Energy Limit <span className="text-xs text-gray-400">lvl {state.energyLevel + 1}</span>
                </div>
                <div className="text-xs text-gray-400">+500 к макс. энергии и +1/сек</div>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-white">
              <CoinIcon size={15} />
              <span>{formatCompact(energyCost)}</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
