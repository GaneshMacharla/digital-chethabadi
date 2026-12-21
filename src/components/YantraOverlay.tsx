"use client";

interface YantraOverlayProps {
  active: boolean;
  blessed: boolean;
}

export function YantraOverlay({ active, blessed }: YantraOverlayProps) {
  // Rice-flour white, kumkum red and turmeric yellow, like a muggu drawn on the floor
  const outerColor = blessed ? "#facc15" : active ? "#ff2a3a" : "#f5efe0";
  const innerColor = blessed ? "#fde68a" : active ? "#facc15" : "#c1121f";

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Outer ring: clockwise */}
      <svg
        viewBox="0 0 400 400"
        aria-hidden="true"
        style={{
          filter: active
            ? `drop-shadow(0 0 10px ${outerColor})`
            : `drop-shadow(0 0 4px ${outerColor}66)`,
        }}
        className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
          active
            ? "opacity-95 animate-spin-turbo"
            : "opacity-45 animate-spin-slow"
        }`}
      >
        <circle
          cx="200"
          cy="200"
          r="186"
          fill="none"
          stroke={outerColor}
          strokeWidth="1.8"
          strokeDasharray="10 7"
        />
        <circle
          cx="200"
          cy="200"
          r="174"
          fill="none"
          stroke={outerColor}
          strokeWidth="1"
          opacity="0.7"
        />
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * 22.5 * Math.PI) / 180;
          const x1 = 200 + Math.cos(angle) * 174;
          const y1 = 200 + Math.sin(angle) * 174;
          const x2 = 200 + Math.cos(angle) * 186;
          const y2 = 200 + Math.sin(angle) * 186;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={outerColor}
              strokeWidth={i % 2 === 0 ? "2.4" : "1.2"}
            />
          );
        })}
        {/* Cardinal diamond markers */}
        {[0, 90, 180, 270].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const cx = 200 + Math.cos(rad) * 180;
          const cy = 200 + Math.sin(rad) * 180;
          return (
            <circle key={deg} cx={cx} cy={cy} r="4.5" fill={outerColor} />
          );
        })}
      </svg>

      {/* Inner star geometry: counter-clockwise */}
      <svg
        viewBox="0 0 400 400"
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
          active
            ? "opacity-85 animate-spin-reverse-turbo"
            : "opacity-30 animate-spin-reverse-slow"
        }`}
      >
        <circle
          cx="200"
          cy="200"
          r="152"
          fill="none"
          stroke={innerColor}
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <polygon
          points="200,48 332,276 68,276"
          fill="none"
          stroke={innerColor}
          strokeWidth="1.5"
          opacity="0.7"
        />
        <polygon
          points="200,352 68,124 332,124"
          fill="none"
          stroke={innerColor}
          strokeWidth="1.5"
          opacity="0.7"
        />
        <rect
          x="108"
          y="108"
          width="184"
          height="184"
          fill="none"
          stroke={outerColor}
          strokeWidth="1"
          opacity="0.35"
          transform="rotate(45 200 200)"
        />
      </svg>
    </div>
  );
}