import { useEffect, useRef, useState } from 'react'
import { useGame } from '../context/GameContext'

export default function MascotButton() {
  const { state, stats, dispatch } = useGame()
  const [cabbages, setCabbages] = useState([])
  const [pressed, setPressed] = useState(false)
  const containerRef = useRef(null)
  const nextId = useRef(0)
  const timersRef = useRef([])

  const canTap = state.energy >= stats.tapPower

  // Clean up any pending removal timers on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id))
    }
  }, [])

  const spawnCabbage = (clientX, clientY) => {
    const rect = containerRef.current?.getBoundingClientRect()
    const x = rect ? clientX - rect.left : 120
    const y = rect ? clientY - rect.top : 120

    // Random horizontal drift (-40px..+40px) and rotation (-30deg..+30deg)
    const dx = `${Math.round(Math.random() * 80 - 40)}px`
    const rot = `${Math.round(Math.random() * 60 - 30)}deg`
    const id = nextId.current++

    setCabbages((prev) => [...prev.slice(-20), { id, x, y, dx, rot, value: stats.tapPower }])

    const timerId = setTimeout(() => {
      setCabbages((prev) => prev.filter((item) => item.id !== id))
      timersRef.current = timersRef.current.filter((t) => t !== timerId)
    }, 900)
    timersRef.current.push(timerId)
  }

  const handlePointerDown = (e) => {
    if (!canTap) return
    setPressed(true)
    dispatch({ type: 'TAP' })
    spawnCabbage(e.clientX, e.clientY)
  }

  const handleKeyDown = (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    if (!canTap) return
    const rect = containerRef.current?.getBoundingClientRect()
    setPressed(true)
    dispatch({ type: 'TAP' })
    spawnCabbage(
      rect ? rect.left + rect.width / 2 : 120,
      rect ? rect.top + rect.height / 2 : 120,
    )
    setTimeout(() => setPressed(false), 110)
  }

  return (
    <div className="relative flex items-center justify-center my-4 overflow-visible">
      {/* Soft radial glow behind the mascot */}
      <div
        className="absolute w-72 h-72 md:w-80 md:h-80 rounded-full bg-radial pointer-events-none blur-2xl opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.45) 0%, rgba(79, 70, 229, 0.2) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerUp={() => setPressed(false)}
        onPointerCancel={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label="Тапнуть по кролику Бобо"
        className={`relative overflow-visible w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full cursor-pointer select-none transition-transform duration-100 ease-out ${
          pressed ? 'scale-90' : 'scale-100 hover:scale-[1.02]'
        } ${!canTap ? 'opacity-60 cursor-not-allowed' : ''}`}
      >
        {/* Outer glowing ring + breathing mascot */}
        <div className="w-full h-full rounded-full p-2 bg-gradient-to-b from-indigo-400/50 via-purple-500/40 to-indigo-900/60 shadow-[0_18px_40px_rgba(79,70,229,0.45)] mascot-breathe">
          <div className="w-full h-full rounded-full overflow-hidden bg-[#1b1640] ring-2 ring-white/15">
            <img
              src={`${import.meta.env.BASE_URL}petryck.jpg`}
              alt="Кролик Бобо с капустой"
              draggable={false}
              className="w-full h-full object-cover pointer-events-none select-none"
            />
          </div>
        </div>

        {/* Flying cabbage emojis with +N */}
        {cabbages.map((item) => (
          <div
            key={item.id}
            style={{
              left: item.x,
              top: item.y,
              '--dx': item.dx,
              '--rot': item.rot,
            }}
            className="cabbage-fly absolute z-30 flex flex-col items-center pointer-events-none select-none"
          >
            <span className="text-[2.5rem] leading-none drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]">
              🥬
            </span>
            <span className="text-xs font-extrabold text-amber-300 bg-black/50 px-1.5 py-0.5 rounded-full -mt-1 shadow">
              +{item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
