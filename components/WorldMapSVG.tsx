/**
 * WorldMapSVG
 * Reusable animated SVG world map used by Hero and LightTheWorld.
 * Accepts an optional `id` prefix to avoid duplicate SVG filter IDs.
 */
interface Props {
  idPrefix?: string;
  /** Extra <g> content appended inside the SVG (e.g. dynamic lights) */
  children?: React.ReactNode;
}

export default function WorldMapSVG({ idPrefix = "wm", children }: Props) {
  const f = idPrefix; // shorthand for filter IDs

  return (
    <svg
      viewBox="0 0 560 340"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full block"
    >
      <defs>
        <radialGradient id={`${f}-bg`} cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#0d1e38" />
          <stop offset="100%" stopColor="#060d18" />
        </radialGradient>
        <radialGradient id={`${f}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#E9C46A" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#E9C46A" stopOpacity="0" />
        </radialGradient>
        <filter id={`${f}-dot`}>
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>

      {/* Background */}
      <rect width="560" height="340" fill={`url(#${f}-bg)`} rx="4" />
      <ellipse cx="280" cy="170" rx="240" ry="155" fill={`url(#${f}-glow)`} />

      {/* Continents */}
      <path d="M72,75 Q92,67 113,72 Q127,68 134,78 Q140,88 136,100 Q141,108 138,120 Q130,130 120,135 Q110,140 103,137 Q88,130 80,120 Q69,108 68,96 Q66,84 72,75Z"
        fill="#0e2448" opacity="0.85" />
      <path d="M118,164 Q130,158 144,165 Q152,176 149,195 Q147,212 140,222 Q131,232 120,229 Q110,226 106,214 Q101,201 103,187 Q106,172 118,164Z"
        fill="#0e2448" opacity="0.85" />
      <path d="M246,63 Q260,57 272,63 Q284,59 291,68 Q297,78 290,87 Q283,93 273,93 Q263,97 256,90 Q245,83 244,74 Q243,67 246,63Z"
        fill="#0e2448" opacity="0.85" />
      <path d="M258,108 Q274,102 288,108 Q300,114 304,130 Q307,148 303,168 Q298,184 289,195 Q280,204 267,202 Q254,198 248,185 Q241,169 243,151 Q246,133 252,120 Q255,113 258,108Z"
        fill="#0e2448" opacity="0.85" />
      <path d="M303,54 Q334,44 374,49 Q400,53 420,63 Q436,73 440,88 Q442,102 434,113 Q421,123 405,126 Q389,130 373,124 Q356,119 341,112 Q325,104 315,93 Q304,83 301,71 Q299,61 303,54Z"
        fill="#0e2448" opacity="0.85" />
      <path d="M408,190 Q427,183 443,188 Q454,194 456,208 Q457,221 447,228 Q434,234 420,230 Q406,226 399,213 Q393,203 399,193Z"
        fill="#0e2448" opacity="0.85" />

      {/* Network edges */}
      <line x1="113" y1="104" x2="248" y2="79"
        stroke="#E9C46A" strokeWidth="0.7" opacity="0.22" />
      <line x1="134" y1="78"  x2="248" y2="79"
        stroke="#E9C46A" strokeWidth="1"   opacity="0.3"
        style={{ animation: "edgeDrift 5.8s linear infinite", strokeDasharray: "7 5" }} />
      <line x1="272" y1="93"  x2="278" y2="108"
        stroke="#E9C46A" strokeWidth="0.9" opacity="0.28" />
      <line x1="290" y1="72"  x2="308" y2="66"
        stroke="#E9C46A" strokeWidth="0.9" opacity="0.28" />
      <line x1="374" y1="68"  x2="400" y2="78"
        stroke="#E9C46A" strokeWidth="0.7" opacity="0.22" />
      <line x1="434" y1="114" x2="444" y2="190"
        stroke="#E9C46A" strokeWidth="0.7" opacity="0.2"
        style={{ animation: "edgeDrift 6.9s linear infinite 1.1s", strokeDasharray: "6 4" }} />
      <line x1="144" y1="186" x2="250" y2="158"
        stroke="#E9C46A" strokeWidth="0.7" opacity="0.2"
        style={{ animation: "edgeDrift 8.1s linear infinite 2.2s", strokeDasharray: "6 4" }} />

      {/* Hub nodes */}
      {[
        { cx: 113, cy: 104, r: 2.5, delay: "0s",    dur: "3.2s" },
        { cx: 275, cy: 79,  r: 3,   delay: "0.4s",  dur: "2.8s" },
        { cx: 375, cy: 73,  r: 3.5, delay: "0.2s",  dur: "3.5s" },
        { cx: 280, cy: 155, r: 2.5, delay: "0.7s",  dur: "3.1s" },
        { cx: 130, cy: 196, r: 2,   delay: "0.9s",  dur: "3.8s" },
        { cx: 435, cy: 208, r: 2,   delay: "0.55s", dur: "2.6s" },
      ].map((hub) => (
        <g key={`${hub.cx}-${hub.cy}`}
          style={{ animation: `nodeGlow ${hub.dur} ease-in-out infinite ${hub.delay}` }}>
          <circle cx={hub.cx} cy={hub.cy} r={hub.r * 2.2}
            fill="#E9C46A" opacity="0.2" filter={`url(#${f}-dot)`} />
          <circle cx={hub.cx} cy={hub.cy} r={hub.r}
            fill="#E9C46A" />
        </g>
      ))}

      {/* Scatter dots */}
      <g fill="#FFE08A"
        style={{ animation: "nodeGlow2 4s ease-in-out infinite" }}>
        {[
          [86,86,1.5],[103,118,1.2],[126,74,1.5],[254,66,1.2],[282,62,1.4],
          [264,90,1.1],[342,60,1.5],[402,78,1.4],[354,92,1.2],[392,53,1.4],
          [320,82,1.2],[262,146,1.4],[294,184,1.1],
        ].map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} opacity="0.68" />
        ))}
      </g>

      {/* Slot for dynamic children (e.g. user-added lights) */}
      {children}
    </svg>
  );
}
