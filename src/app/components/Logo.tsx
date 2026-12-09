export function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} transition-transform duration-300 hover:scale-110`}
    >
      {/* Define Gradients */}
      <defs>
        <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6B6B" />
          <stop offset="50%" stopColor="#FF8E53" />
          <stop offset="100%" stopColor="#FFA07A" />
        </linearGradient>
        <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#FFA500" />
        </linearGradient>
        <linearGradient id="planeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F0F0F0" />
        </linearGradient>
      </defs>
      
      {/* Rounded Square Background with Gradient */}
      <rect x="4" y="4" width="112" height="112" rx="28" fill="url(#bgGradient)" />
      
      {/* Mountain Shape (Simplified, Bold) */}
      <path
        d="M20 85 L40 50 L50 62 L70 35 L90 60 L100 50 L100 85 Z"
        fill="rgba(255, 255, 255, 0.25)"
      />
      
      {/* Stylized Paper Plane - Modern & Bold */}
      <g transform="translate(35, 25)">
        <path
          d="M5 35 L45 5 L30 35 L45 40 L5 35 Z"
          fill="url(#planeGradient)"
          stroke="#FF6B6B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Plane Trail Dots */}
        <circle cx="25" cy="25" r="2.5" fill="url(#accentGradient)" />
        <circle cx="18" cy="28" r="2" fill="url(#accentGradient)" opacity="0.8" />
        <circle cx="12" cy="31" r="1.5" fill="url(#accentGradient)" opacity="0.6" />
      </g>
      
      {/* Sun/Compass Element - Top Right */}
      <circle cx="92" cy="28" r="8" fill="url(#accentGradient)" opacity="0.9" />
      <circle cx="92" cy="28" r="4" fill="#FFFFFF" opacity="0.4" />
    </svg>
  );
}
