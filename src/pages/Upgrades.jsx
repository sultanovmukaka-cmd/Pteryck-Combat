import { FaArrowCircleUp } from 'react-icons/fa'
import UpgradeCard from '../components/UpgradeCard'
import { useGame } from '../context/GameContext'
import { UPGRADES } from '../data/upgrades'

export default function Upgrades() {
  const { state, dispatch } = useGame()

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 mb-1">
        <FaArrowCircleUp className="text-primary" size={22} />
        <h2 className="text-2xl font-extrabold text-white">Апгрейды</h2>
      </div>

      {UPGRADES.map((u) => (
        <UpgradeCard
          key={u.id}
          upgrade={u}
          level={state.levels[u.id] || 0}
          coins={state.coins}
          onBuy={() => dispatch({ type: 'BUY', id: u.id })}
        />
      ))}
    </div>
  )
}
