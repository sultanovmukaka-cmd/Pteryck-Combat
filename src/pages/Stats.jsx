import { FaBolt, FaChartLine, FaCoins, FaHandPointer, FaTrashAlt, FaTrophy } from 'react-icons/fa'
import { useGame } from '../context/GameContext'
import { formatNumber } from '../data/upgrades'

export default function Stats() {
  const { state, stats, dispatch } = useGame()
  const next = stats.nextLevel
  const progress = next
    ? Math.min(100, Math.max(0, ((state.total - stats.level.from) / (next.from - stats.level.from)) * 100))
    : 100

  const statCards = [
    {
      label: 'Всего заработано',
      value: formatNumber(state.total),
      icon: FaCoins,
      color: 'text-accent',
    },
    {
      label: 'Кликов',
      value: formatNumber(state.taps),
      icon: FaHandPointer,
      color: 'text-primary',
    },
    {
      label: 'За клик',
      value: `+${stats.tapPower}`,
      icon: FaBolt,
      color: 'text-amber-300',
    },
    {
      label: 'Пассивный доход',
      value: `${stats.passive}/с`,
      icon: FaChartLine,
      color: 'text-secondary',
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-extrabold text-white">Статистика</h2>

      {/* Level progress card */}
      <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 font-bold text-white">
            <FaTrophy className="text-amber-400" />
            <span>{stats.level.name}</span>
          </div>
          <span className="text-xs text-white/60">{Math.floor(progress)}%</span>
        </div>

        <div className="w-full h-2.5 bg-black/35 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-amber-300 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="text-xs text-white/65 mt-2">
          {next
            ? `До «${next.name}»: ${formatNumber(Math.max(0, next.from - state.total))}`
            : 'Максимальный уровень!'}
        </div>
      </div>

      {/* Stat cards grid */}
      <div className="grid grid-cols-2 gap-3">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 shadow-lg"
          >
            <div className="flex items-center gap-1.5 text-xs text-white/65">
              <Icon className={color} size={13} />
              <span>{label}</span>
            </div>
            <div className={`text-xl font-extrabold mt-1 ${color}`}>{value}</div>
          </div>
        ))}
      </div>

      {/* Danger outline reset button */}
      <button
        className="btn btn-error btn-outline rounded-2xl gap-2 mt-1"
        onClick={() => window.confirm('Сбросить весь прогресс?') && dispatch({ type: 'RESET' })}
      >
        <FaTrashAlt size={14} />
        <span>Сбросить прогресс</span>
      </button>
    </div>
  )
}
