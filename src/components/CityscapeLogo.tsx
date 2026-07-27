import React from "react";

interface CityscapeLogoProps {
  variant?: "header" | "full" | "icon" | "banner" | "footer";
  theme?: "dark" | "light" | "auto";
  className?: string;
  showWebsite?: boolean;
}

export const CityscapeLogo: React.FC<CityscapeLogoProps> = ({
  variant = "header",
  theme = "auto",
  className = "",
  showWebsite = false,
}) => {
  // Determine text color based on theme
  const textColorClass =
    theme === "dark"
      ? "text-white"
      : theme === "light"
      ? "text-slate-900"
      : "text-slate-900 dark:text-white";

  const subTextColorClass =
    theme === "dark"
      ? "text-amber-400/90"
      : theme === "light"
      ? "text-slate-700"
      : "text-slate-700 dark:text-amber-400/90";

  // Pure SVG Emblem Mark (The Orb + Orbit Ring + Skyline inside)
  const OrbEmblem = ({ size = 42 }: { size?: number }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 drop-shadow-md"
    >
      <defs>
        {/* Bronze/Gold Metallic Gradient for Orb */}
        <radialGradient id="orbGrad" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#f3a663" />
          <stop offset="45%" stopColor="#c86d28" />
          <stop offset="85%" stopColor="#7a370e" />
          <stop offset="100%" stopColor="#3d1803" />
        </radialGradient>

        {/* Orbit Ring Gradient */}
        <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffe2c4" />
          <stop offset="50%" stopColor="#e89241" />
          <stop offset="100%" stopColor="#96440c" />
        </linearGradient>

        {/* Dark Background for Orb Depth */}
        <radialGradient id="innerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#222" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.6" />
        </radialGradient>
      </defs>

      {/* Base Orb Circle */}
      <circle cx="50" cy="50" r="32" fill="url(#orbGrad)" />
      <circle cx="50" cy="50" r="32" fill="url(#innerGlow)" />

      {/* Back Half of Orbit Ring */}
      <path
        d="M 12 56 C 12 36, 88 36, 88 56"
        fill="none"
        stroke="url(#ringGrad)"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.5"
      />

      {/* White City Skyline inside the Orb */}
      <g fill="#FFFFFF" className="drop-shadow-xs">
        {/* Tower 1 (Left) */}
        <rect x="28" y="44" width="7" height="20" rx="0.5" />
        <polygon points="28,44 31.5,40 35,44" />
        
        {/* Tower 2 (Mid-Left Tall Spire) */}
        <rect x="37" y="34" width="9" height="30" rx="0.5" />
        <polygon points="37,34 41.5,26 46,34" />
        {/* Windows */}
        <rect x="39" y="38" width="2" height="2" fill="#c86d28" />
        <rect x="42" y="38" width="2" height="2" fill="#c86d28" />
        <rect x="39" y="43" width="2" height="2" fill="#c86d28" />
        <rect x="42" y="43" width="2" height="2" fill="#c86d28" />

        {/* Tower 3 (Center Skyscraper) */}
        <rect x="48" y="30" width="10" height="34" rx="0.5" />
        <polygon points="48,30 53,22 58,30" />
        <rect x="50" y="34" width="2" height="3" fill="#c86d28" />
        <rect x="54" y="34" width="2" height="3" fill="#c86d28" />
        <rect x="50" y="40" width="2" height="3" fill="#c86d28" />
        <rect x="54" y="40" width="2" height="3" fill="#c86d28" />

        {/* Tower 4 (Mid-Right) */}
        <rect x="60" y="38" width="8" height="26" rx="0.5" />
        <polygon points="60,38 64,32 68,38" />

        {/* Tower 5 (Right Short) */}
        <rect x="70" y="48" width="6" height="16" rx="0.5" />
      </g>

      {/* Front Half of Orbit Ring (3D Envelope wrapping over front) */}
      <path
        d="M 10 54 C 10 74, 90 74, 90 54"
        fill="none"
        stroke="url(#ringGrad)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );

  // Bottom Line-Art Architectural Skyline Motif (With Orange Buildings & Green Trees)
  const BottomSkylineMotif = () => (
    <svg
      viewBox="0 0 320 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-xs mx-auto my-1"
    >
      <defs>
        <linearGradient id="archLine" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d47a32" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#f3a663" />
          <stop offset="100%" stopColor="#d47a32" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* Background Horizon Arch */}
      <path
        d="M 40 62 A 120 40 0 0 1 280 62"
        stroke="url(#archLine)"
        strokeWidth="1.5"
        strokeDasharray="3 3"
        fill="none"
      />

      {/* Building Outlines - Warm Copper/Orange (#d47a32) */}
      <g stroke="#d47a32" strokeWidth="2" strokeLinejoin="round" fill="none">
        {/* Far Left Skyscraper */}
        <path d="M 60 68 L 60 25 L 80 12 L 100 25 L 100 68 Z" />
        <line x1="70" y1="20" x2="70" y2="68" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="90" y1="20" x2="90" y2="68" strokeWidth="1" strokeDasharray="2 2" />

        {/* Left Medium Building */}
        <path d="M 105 68 L 105 38 L 135 30 L 135 68 Z" />
        <line x1="120" y1="35" x2="120" y2="68" strokeWidth="1" />

        {/* Center Modern Angled Tower */}
        <path d="M 140 68 L 140 48 L 160 42 L 160 68 Z" />

        {/* Center-Right Tower */}
        <path d="M 165 68 L 165 32 L 195 24 L 205 68 Z" />
        <rect x="172" y="32" width="6" height="6" strokeWidth="1" />
        <rect x="184" y="32" width="6" height="6" strokeWidth="1" />
        <rect x="172" y="42" width="6" height="6" strokeWidth="1" />
        <rect x="184" y="42" width="6" height="6" strokeWidth="1" />

        {/* Right High Rise Skyscraper */}
        <path d="M 210 68 L 210 18 L 245 10 L 260 20 L 260 68 Z" />
        <line x1="225" y1="15" x2="225" y2="68" strokeWidth="1" />
        <line x1="240" y1="15" x2="240" y2="68" strokeWidth="1" />
      </g>

      {/* Flanking Green Cypress Trees (#10B981) */}
      <g fill="#10B981">
        {/* Left Tree 1 */}
        <path d="M 50 68 C 45 55, 45 42, 50 35 C 55 42, 55 55, 50 68 Z" />
        <rect x="49" y="68" width="2" height="4" fill="#64748b" />

        {/* Left Tree 2 */}
        <path d="M 38 68 C 34 58, 34 48, 38 42 C 42 48, 42 58, 38 68 Z" />

        {/* Right Tree 1 */}
        <path d="M 270 68 C 265 55, 265 42, 270 35 C 275 42, 275 55, 270 68 Z" />
        <rect x="269" y="68" width="2" height="4" fill="#64748b" />

        {/* Right Tree 2 */}
        <path d="M 282 68 C 278 58, 278 48, 282 42 C 286 48, 286 58, 282 68 Z" />
      </g>
    </svg>
  );

  if (variant === "icon") {
    return <OrbEmblem size={40} />;
  }

  if (variant === "header") {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <OrbEmblem size={44} />
        <div className="flex flex-col">
          <span
            className={`font-black text-xl tracking-tight uppercase leading-none font-sans ${textColorClass}`}
            style={{ letterSpacing: "0.04em" }}
          >
            Cityscape
          </span>
          <span
            className={`text-[9px] font-bold uppercase tracking-[0.22em] mt-1 font-serif ${subTextColorClass}`}
          >
            Luxury Properties
          </span>
        </div>
      </div>
    );
  }

  if (variant === "footer" || variant === "full") {
    return (
      <div className={`flex flex-col items-center text-center space-y-2 ${className}`}>
        {/* Orb Emblem */}
        <OrbEmblem size={56} />

        {/* Brand Name */}
        <div className="space-y-0.5">
          <h2
            className={`font-black text-2xl sm:text-3xl tracking-widest uppercase ${textColorClass}`}
            style={{ letterSpacing: "0.08em" }}
          >
            CITYSCAPE
          </h2>
          <p
            className={`text-xs font-serif font-bold uppercase tracking-[0.3em] ${subTextColorClass}`}
          >
            LUXURY PROPERTIES
          </p>
        </div>

        {/* Architectural Outline Motif */}
        <BottomSkylineMotif />

        {/* Official Web Domain */}
        {showWebsite && (
          <p className="text-[11px] font-semibold text-slate-400 tracking-wider">
            www.cityscape.com.ng
          </p>
        )}
      </div>
    );
  }

  if (variant === "banner") {
    return (
      <div className="p-8 rounded-3xl bg-slate-950 text-white border border-slate-800 shadow-2xl relative overflow-hidden flex flex-col items-center justify-center space-y-4">
        {/* Subtle Blue/Bronze Ambient Glow */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-amber-600/20 rounded-full blur-3xl pointer-events-none" />

        <OrbEmblem size={68} />

        <div className="text-center space-y-1 z-10">
          <h1 className="text-3xl sm:text-4xl font-black tracking-widest uppercase text-white">
            CITYSCAPE
          </h1>
          <p className="text-xs sm:text-sm font-serif font-bold tracking-[0.3em] text-amber-400">
            LUXURY PROPERTIES
          </p>
        </div>

        <div className="w-full max-w-sm z-10">
          <BottomSkylineMotif />
        </div>

        <p className="text-xs text-slate-400 tracking-widest font-mono z-10">
          www.cityscape.com.ng
        </p>
      </div>
    );
  }

  return null;
};
