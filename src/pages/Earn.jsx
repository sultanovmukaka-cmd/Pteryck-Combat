import { FaCheckCircle } from 'react-icons/fa'
import CoinIcon from '../components/CoinIcon'
import { useGame } from '../context/GameContext'
import { EARN_TASKS, formatBalance } from '../data/upgrades'

export default function Earn() {
  const { state, dispatch } = useGame()

  return (
    <div className="space-y-4 py-2">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-extrabold text-white">Задания Петрика</h2>
        <p className="text-xs text-gray-400">Выполняй задания и забирай капустные монеты</p>
      </div>

      <div className="space-y-2.5">
        {EARN_TASKS.map((task) => {
          const claimed = state.claimedTasks.includes(task.id)
          const ready = task.instant || (task.check ? task.check(state) : false)

          return (
            <div
              key={task.id}
              className="bg-[#272a2f] border border-white/5 rounded-2xl p-3.5 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-[#1c1f24] flex items-center justify-center text-xl shrink-0">
                  {task.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-white truncate">{task.title}</div>
                  <div className="text-[11px] text-gray-400 truncate">{task.desc}</div>
                  <div className="flex items-center gap-1 text-xs font-bold text-[#f3ba2f] mt-1">
                    <CoinIcon size={14} />
                    <span>+{formatBalance(task.reward)}</span>
                  </div>
                </div>
              </div>

              {claimed ? (
                <FaCheckCircle className="text-emerald-400 shrink-0" size={22} />
              ) : (
                <button
                  onClick={() => dispatch({ type: 'CLAIM_TASK', id: task.id })}
                  disabled={!ready}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition ${
                    ready
                      ? 'bg-[#5a60ff] hover:bg-[#4a50e6] text-white'
                      : 'bg-white/5 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {ready ? 'Забрать' : 'В процессе'}
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
