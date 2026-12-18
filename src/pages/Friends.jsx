import { useState } from 'react'
import { FaUserPlus } from 'react-icons/fa'
import CoinIcon from '../components/CoinIcon'
import { useGame } from '../context/GameContext'

export default function Friends() {
  const { state, dispatch } = useGame()
  const [copied, setCopied] = useState(false)

  const handleInvite = () => {
    navigator.clipboard?.writeText('https://petryck-combat.meme/ref/petryck')
    dispatch({ type: 'INVITE_FRIEND' })
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="space-y-4 py-2">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-extrabold text-white">Пригласи друзей!</h2>
        <p className="text-xs text-gray-400">
          Позови друзей похрустеть капустой с Петриком и получи бонус
        </p>
      </div>

      <div className="bg-[#272a2f] border border-white/5 rounded-2xl p-4 flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-[#f3ba2f]/15 text-[#f3ba2f] flex items-center justify-center text-2xl shrink-0">
          🥬
        </div>
        <div className="flex-1">
          <div className="text-sm font-bold text-white">Пригласить друга</div>
          <div className="flex items-center gap-1 text-xs text-[#f3ba2f] font-semibold mt-0.5">
            <CoinIcon size={14} />
            <span>+5,000 для тебя и друга</span>
          </div>
        </div>
      </div>

      <div className="bg-[#272a2f] border border-white/5 rounded-2xl p-4">
        <div className="text-xs text-gray-400">Список твоих друзей</div>
        <div className="text-lg font-bold text-white mt-1">
          Приглашено кроликов: {state.friendsCount}
        </div>
      </div>

      <button
        onClick={handleInvite}
        className="w-full py-3.5 rounded-2xl bg-[#5a60ff] hover:bg-[#4a50e6] active:scale-[0.99] text-white font-bold text-sm flex items-center justify-center gap-2 transition shadow-lg"
      >
        <FaUserPlus size={16} />
        <span>{copied ? 'Ссылка скопирована! +5,000 начислено' : 'Пригласить друга (+5,000)'}</span>
      </button>
    </div>
  )
}
