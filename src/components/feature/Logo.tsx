export function Logo({ className = "h-12 w-auto", showSubtitle = true }: { className?: string; showSubtitle?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      {/* Dragonfly & FT Monogram SVG matching the luxury logo */}
      <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6C567" />
            <stop offset="50%" stopColor="#C5A059" />
            <stop offset="100%" stopColor="#8A6F27" />
          </linearGradient>
          <linearGradient id="tealWingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A9D8F" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#218380" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#155D57" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Outer Glow / Aura */}
        <circle cx="60" cy="60" r="54" stroke="url(#goldGrad)" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.6" />

        {/* Dragonfly Wings */}
        {/* Upper Left Wing */}
        <path d="M60 45 C 35 20, 10 32, 28 55 C 42 68, 52 52, 60 52 Z" fill="url(#tealWingGrad)" stroke="url(#goldGrad)" strokeWidth="1.2" />
        {/* Upper Right Wing */}
        <path d="M60 45 C 85 20, 110 32, 92 55 C 78 68, 68 52, 60 52 Z" fill="url(#tealWingGrad)" stroke="url(#goldGrad)" strokeWidth="1.2" />
        {/* Lower Left Wing */}
        <path d="M60 58 C 38 48, 18 60, 32 75 C 46 88, 56 68, 60 65 Z" fill="url(#tealWingGrad)" fillOpacity="0.85" stroke="url(#goldGrad)" strokeWidth="1" />
        {/* Lower Right Wing */}
        <path d="M60 58 C 82 48, 102 60, 88 75 C 74 88, 64 68, 60 65 Z" fill="url(#tealWingGrad)" fillOpacity="0.85" stroke="url(#goldGrad)" strokeWidth="1" />

        {/* Dragonfly Body / Tail */}
        <ellipse cx="60" cy="60" rx="3" ry="25" fill="url(#goldGrad)" />
        {/* Head & Antennas */}
        <circle cx="60" cy="31" r="4.5" fill="url(#goldGrad)" />
        <path d="M60 26 C 55 18, 48 15, 45 12" stroke="url(#goldGrad)" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M60 26 C 65 18, 72 15, 75 12" stroke="url(#goldGrad)" strokeWidth="1.2" strokeLinecap="round" />

        {/* Intertwined F and T monogram in center */}
        <path d="M 53 47 L 67 47 M 57 47 L 57 67" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 60 47 L 60 64" stroke="url(#goldGrad)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      <div className="flex flex-col">
        <span className="font-serif text-lg font-bold tracking-wider text-stone-900 leading-tight">
          FRANCIELE TRINDADE
        </span>
        {showSubtitle && (
          <span className="text-[9px] tracking-[0.25em] text-[#C5A059] font-semibold uppercase">
            Transformação Profunda
          </span>
        )}
      </div>
    </div>
  );
}
