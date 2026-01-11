export function AarohiLogo() {
  return (
    <svg viewBox="0 0 100 100" className="h-12 w-12" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Soft floral logo with layered petals */}
      <defs>
        <linearGradient id="flowerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D78C8C" />
          <stop offset="100%" stopColor="#2E2A4A" />
        </linearGradient>
      </defs>

      {/* Center circle */}
      <circle cx="50" cy="50" r="8" fill="#2E2A4A" />

      {/* Top petal */}
      <ellipse cx="50" cy="25" rx="8" ry="14" fill="#D78C8C" opacity="0.85" />

      {/* Top-right petal */}
      <ellipse cx="66" cy="31" rx="8" ry="14" fill="#D78C8C" opacity="0.8" transform="rotate(60 66 31)" />

      {/* Bottom-right petal */}
      <ellipse cx="66" cy="69" rx="8" ry="14" fill="#C98A8A" opacity="0.75" transform="rotate(120 66 69)" />

      {/* Bottom petal */}
      <ellipse cx="50" cy="75" rx="8" ry="14" fill="#C98A8A" opacity="0.8" />

      {/* Bottom-left petal */}
      <ellipse cx="34" cy="69" rx="8" ry="14" fill="#C98A8A" opacity="0.85" transform="rotate(-120 34 69)" />

      {/* Top-left petal */}
      <ellipse cx="34" cy="31" rx="8" ry="14" fill="#D78C8C" opacity="0.8" transform="rotate(-60 34 31)" />

      {/* Optional: decorative outer ring for elegance */}
      <circle cx="50" cy="50" r="42" fill="none" stroke="#E4B7B7" strokeWidth="0.5" opacity="0.4" />
    </svg>
  )
}
