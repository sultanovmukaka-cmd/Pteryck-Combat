export default function CoinIcon({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={`inline-block shrink-0 ${className}`}
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="15" fill="url(#coinGrad)" stroke="#FFE27A" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="11.5" fill="url(#coinInner)" stroke="#D48806" strokeWidth="1" />
      <text
        x="16"
        y="21"
        textAnchor="middle"
        fill="#FFF8D6"
        fontSize="15"
        fontWeight="800"
        fontFamily="Arial, sans-serif"
      >
        $
      </text>
      <defs>
        <linearGradient id="coinGrad" x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFE57F" />
          <stop offset="0.5" stopColor="#F3BA2F" />
          <stop offset="1" stopColor="#C87D08" />
        </linearGradient>
        <linearGradient id="coinInner" x1="6" y1="6" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F8C947" />
          <stop offset="1" stopColor="#D98B0A" />
        </linearGradient>
      </defs>
    </svg>
  )
}
