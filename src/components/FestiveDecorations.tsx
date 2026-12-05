import { useId } from 'react';

export function BannerGarland() {
  return (
    <svg
      className="absolute top-0 left-0 w-full h-2.5 sm:h-3 pointer-events-none opacity-90"
      preserveAspectRatio="none"
      viewBox="0 0 1200 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 4 Q 60 12, 120 4 T 240 4 T 360 4 T 480 4 T 600 4 T 720 4 T 840 4 T 960 4 T 1080 4 T 1200 4"
        stroke="#22C55E"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="120" cy="5" r="3" fill="#EEC14B" />
      <circle cx="360" cy="5" r="3" fill="#FF8980" />
      <circle cx="600" cy="5" r="3" fill="#EEC14B" />
      <circle cx="840" cy="5" r="3" fill="#FF8980" />
      <circle cx="1080" cy="5" r="3" fill="#EEC14B" />
    </svg>
  );
}

export function LogoLights() {
  return (
    <svg
      className="absolute -top-1.5 sm:-top-2 left-0 w-36 sm:w-48 h-3.5 sm:h-4 pointer-events-none"
      viewBox="0 0 180 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 3 Q 30 11, 60 3 T 120 3 T 178 3"
        stroke="#15803D"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="18" cy="7" r="3" fill="#DC2626" className="xmas-bulb" />
      <circle cx="45" cy="6" r="3" fill="#FACC15" className="xmas-bulb-delay" />
      <circle cx="75" cy="7" r="3" fill="#22C55E" className="xmas-bulb" />
      <circle cx="105" cy="6" r="3" fill="#DC2626" className="xmas-bulb-delay" />
      <circle cx="135" cy="7" r="3" fill="#FACC15" className="xmas-bulb" />
      <circle cx="162" cy="6" r="3" fill="#22C55E" className="xmas-bulb-delay" />
    </svg>
  );
}

export function HeroLights() {
  return (
    <svg
      className="absolute top-0 left-0 w-full h-6 sm:h-7 z-20 pointer-events-none"
      preserveAspectRatio="none"
      viewBox="0 0 600 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 4 Q 50 18, 100 4 T 200 4 T 300 4 T 400 4 T 500 4 T 600 4"
        stroke="#15803D"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="35" cy="11" r="4.5" fill="#DC2626" className="xmas-bulb" />
      <circle cx="85" cy="8" r="4.5" fill="#FACC15" className="xmas-bulb-delay" />
      <circle cx="135" cy="11" r="4.5" fill="#22C55E" className="xmas-bulb" />
      <circle cx="185" cy="8" r="4.5" fill="#DC2626" className="xmas-bulb-delay" />
      <circle cx="235" cy="11" r="4.5" fill="#FACC15" className="xmas-bulb" />
      <circle cx="285" cy="8" r="4.5" fill="#22C55E" className="xmas-bulb-delay" />
      <circle cx="335" cy="11" r="4.5" fill="#DC2626" className="xmas-bulb" />
      <circle cx="385" cy="8" r="4.5" fill="#FACC15" className="xmas-bulb-delay" />
      <circle cx="435" cy="11" r="4.5" fill="#22C55E" className="xmas-bulb" />
      <circle cx="485" cy="8" r="4.5" fill="#DC2626" className="xmas-bulb-delay" />
      <circle cx="535" cy="11" r="4.5" fill="#FACC15" className="xmas-bulb" />
      <circle cx="575" cy="8" r="4.5" fill="#22C55E" className="xmas-bulb-delay" />
    </svg>
  );
}

export function ModalLights() {
  return (
    <svg
      className="absolute top-0 left-0 w-full h-4 pointer-events-none"
      preserveAspectRatio="none"
      viewBox="0 0 400 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 3 Q 40 12, 80 3 T 160 3 T 240 3 T 320 3 T 400 3"
        stroke="#15803D"
        strokeWidth="2.5"
      />
      <circle cx="40" cy="8" r="3" fill="#DC2626" className="xmas-bulb" />
      <circle cx="120" cy="8" r="3" fill="#FACC15" className="xmas-bulb-delay" />
      <circle cx="200" cy="8" r="3" fill="#22C55E" className="xmas-bulb" />
      <circle cx="280" cy="8" r="3" fill="#DC2626" className="xmas-bulb-delay" />
      <circle cx="360" cy="8" r="3" fill="#FACC15" className="xmas-bulb" />
    </svg>
  );
}

export function SantaHat() {
  return (
    <svg
      className="absolute -top-5 -left-2.5 lg:-top-6 lg:-left-3 w-7 h-7 lg:w-9 lg:h-9 pointer-events-none -rotate-12"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <path d="M6 24 C10 8, 22 6, 30 14 L24 26 Z" fill="#8B0D14" />
      <rect
        x="4"
        y="23"
        width="22"
        height="5"
        rx="2.5"
        fill="#FFFFFF"
        stroke="#E1BFBB"
        strokeWidth="1"
      />
      <circle
        cx="30"
        cy="14"
        r="3.5"
        fill="#FFFFFF"
        stroke="#E1BFBB"
        strokeWidth="1"
      />
    </svg>
  );
}

export function LogoSantaCap({ className = '' }: { className?: string }) {
  const uid = useId();
  const redId = `kis-cap-red-${uid}`;
  const furId = `kis-cap-fur-${uid}`;
  const shadowId = `kis-cap-shadow-${uid}`;

  return (
    <svg
      className={`pointer-events-none select-none ${className}`}
      viewBox="0 0 100 68"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={redId} x1="22" y1="6" x2="78" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="45%" stopColor="#B91C1C" />
          <stop offset="100%" stopColor="#640008" />
        </linearGradient>
        <linearGradient id={furId} x1="50" y1="30" x2="50" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EFE3E1" />
        </linearGradient>
        <filter id={shadowId} x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.6" floodColor="#261817" floodOpacity="0.32" />
        </filter>
      </defs>

      <g filter={`url(#${shadowId})`}>
        {/* Red velvet dome curving over the full crown and drooping softly to the right */}
        <path
          d="M12 49 C14 21, 32 4, 57 6 C76 7, 89 18, 91 31 C84 24, 77 24, 73 30 C79 34, 85 41, 88 49 C74 36, 26 36, 12 49 Z"
          fill={`url(#${redId})`}
          stroke="#52070C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Soft velvet highlight along the upper curve */}
        <path
          d="M22 36 C27 18, 42 10, 62 11"
          stroke="#FCA5A5"
          strokeOpacity="0.45"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Curved scalloped white fur cuff hugging the round top arc of the logo */}
        <path
          d="M7 51 C5.5 47, 8 42.5, 13 41 C17 36, 24 33, 30 33.5 C36 29.5, 44 28.5, 50 30 C56 28.5, 64 29.5, 70 33.5 C76 33, 83 36, 87 41 C92 42.5, 94.5 47, 93 51 C91 55.5, 85.5 56.5, 81 53.5 C73 46.5, 62 43, 50 43 C38 43, 27 46.5, 19 53.5 C14.5 56.5, 9 55.5, 7 51 Z"
          fill={`url(#${furId})`}
          stroke="#D8C3C0"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        {/* Soft inner sheen on fur cuff */}
        <path
          d="M17 44 C30 35, 70 35, 83 44"
          stroke="#FFFFFF"
          strokeOpacity="0.8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Fluffy white pom-pom at tip */}
        <circle
          cx="90.5"
          cy="32"
          r="7"
          fill={`url(#${furId})`}
          stroke="#D8C3C0"
          strokeWidth="1.1"
        />
        <circle cx="88.5" cy="29.8" r="2.2" fill="#FFFFFF" fillOpacity="0.85" />
      </g>
    </svg>
  );
}

export function ChristmasTree({ className = 'w-12 h-16 lg:w-16 lg:h-20 shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 80" fill="none" aria-hidden="true">
      <polygon
        points="32,4 35,11 42,11 36,16 38,23 32,19 26,23 28,16 22,11 29,11"
        fill="#EEC14B"
        className="xmas-bulb"
      />
      <polygon points="32,16 14,38 50,38" fill="#15803D" />
      <polygon points="32,28 10,54 54,54" fill="#166534" />
      <polygon points="32,42 6,68 58,68" fill="#14532D" />
      <rect x="27" y="68" width="10" height="10" rx="2" fill="#78350F" />
      <circle cx="28" cy="33" r="3" fill="#DC2626" className="xmas-bulb" />
      <circle cx="39" cy="35" r="2.5" fill="#EEC14B" className="xmas-bulb-delay" />
      <circle cx="22" cy="49" r="3" fill="#EEC14B" className="xmas-bulb" />
      <circle cx="42" cy="48" r="3" fill="#DC2626" className="xmas-bulb-delay" />
      <circle cx="18" cy="62" r="3" fill="#DC2626" className="xmas-bulb" />
      <circle cx="34" cy="60" r="3" fill="#EEC14B" className="xmas-bulb-delay" />
      <circle cx="46" cy="63" r="3" fill="#DC2626" className="xmas-bulb" />
    </svg>
  );
}
