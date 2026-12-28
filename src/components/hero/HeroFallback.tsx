import type { HeroFeature } from '@/config/heroFeatures';
import { shiftLightness } from '@/lib/color';

type HeroFallbackProps = {
  feature: HeroFeature;
  code: string;
  tileColor: string;
  paperColor: string;
  bg: string;
};

/**
 * Clean static SVG/CSS fallback shown while Three.js lazy-loads
 * or when WebGL is unavailable. Uses two-letter uppercase display codes only.
 */
export function HeroFallback({
  code,
  tileColor,
  paperColor,
  bg,
}: HeroFallbackProps) {
  const cordColor = shiftLightness(tileColor, -0.2);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
      aria-hidden="true"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMid slice"
      >
        <line
          x1="600"
          y1="-400"
          x2="860"
          y2="472"
          stroke={cordColor}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="860" cy="472" r="4" fill={cordColor} />
        <g transform="translate(868, 524) rotate(14)">
          <circle cx="0" cy="-54" r="7" fill="none" stroke={cordColor} strokeWidth="3.5" />
          <rect
            x="-48"
            y="-48"
            width="96"
            height="96"
            rx="22"
            fill={tileColor}
            style={{ filter: 'drop-shadow(18px 22px 22px rgba(24,10,2,0.34))' }}
          />
          <rect
            x="-38"
            y="-38"
            width="76"
            height="76"
            rx="16"
            fill="none"
            stroke={paperColor}
            strokeOpacity="0.18"
            strokeWidth="2"
          />
          <circle cx="28" cy="-28" r="4" fill={bg} />
          <text
            x="0"
            y="12"
            textAnchor="middle"
            fill={paperColor}
            fontSize="40"
            fontWeight="900"
            fontFamily="Archivo, system-ui, sans-serif"
          >
            {code.toUpperCase().slice(0, 2)}
          </text>
        </g>
      </svg>
    </div>
  );
}
