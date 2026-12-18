import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { UPGRADES, computeStats, getCost } from '../data/upgrades'

const SAVE_KEY = 'bobo-clicker-save'

const initialState = { coins: 0, total: 0, taps: 0, energy: 100, levels: {} }

function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    if (!raw) return initialState
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? { ...initialState, ...parsed } : initialState
  } catch {
    return initialState
  }
}

function reducer(state, action) {
  const stats = computeStats(state.levels, state.total)
  switch (action.type) {
    case 'TAP': {
      if (state.energy < stats.tapPower) return state
      return {
        ...state,
        coins: state.coins + stats.tapPower,
        total: state.total + stats.tapPower,
        taps: state.taps + 1,
        energy: state.energy - stats.tapPower,
      }
    }
    case 'TICK':
      return {
        ...state,
        coins: state.coins + stats.passive,
        total: state.total + stats.passive,
        energy: Math.min(stats.maxEnergy, state.energy + stats.regen),
      }
    case 'BUY': {
      const upg = UPGRADES.find((u) => u.id === action.id)
      const level = state.levels[upg.id] || 0
      const cost = getCost(upg, level)
      if (state.coins < cost) return state
      return {
        ...state,
        coins: state.coins - cost,
        levels: { ...state.levels, [upg.id]: level + 1 },
      }
    }
    case 'RESET':
      return initialState
    default:
      return state
  }
}

const GameContext = createContext(null)

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  const stats = useMemo(() => computeStats(state.levels, state.total), [state.levels, state.total])

  // Each second: add passive income and regenerate energy
  useEffect(() => {
    const id = setInterval(() => dispatch({ type: 'TICK' }), 1000)
    return () => clearInterval(id)
  }, [])

  // Auto-save game state
  useEffect(() => {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state))
  }, [state])

  return (
    <GameContext.Provider value={{ state, stats, dispatch }}>{children}</GameContext.Provider>
  )
}

export const useGame = () => useContext(GameContext)
