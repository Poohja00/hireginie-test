// Animated hero infographic: four isometric hiring stages, a walker climbs them along a gold line
// and steps through the golden door. Pure SVG and CSS, one 8s loop.
const W = 62, H = 31, T = 16;
const P = [[130, 352], [270, 274], [410, 196], [545, 118]] as const;
const STAGES = ["Brief", "Search", "Shortlist", "Offer"];
const LINE = P.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");

const top = (x: number, y: number) => `${x},${y - H} ${x + W},${y} ${x},${y + H} ${x - W},${y}`;
const left = (x: number, y: number) => `${x - W},${y} ${x},${y + H} ${x},${y + H + T} ${x - W},${y + T}`;
const right = (x: number, y: number) => `${x},${y + H} ${x + W},${y} ${x + W},${y + T} ${x},${y + H + T}`;

export default function HeroJourney() {
  return (
    <svg viewBox="0 0 640 450" className="h-full w-full" role="img" aria-label="The Hireginie hiring journey: brief, search, shortlist, then the offer">
      <style>{`
        .hj-bob{transform-box:fill-box;animation:hj-bob 5s ease-in-out infinite alternate}@keyframes hj-bob{to{transform:translateY(-6px)}}
        .hj-draw{stroke-dasharray:1;stroke-dashoffset:1;animation:hj-draw 8s linear infinite}@keyframes hj-draw{0%{stroke-dashoffset:1;opacity:1}75%,92%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
        ${P.map((_, i) => `.hj-on${i}{opacity:0;animation:hj-on${i} 8s linear infinite}@keyframes hj-on${i}{0%,${i * 25}%{opacity:0}${i * 25 + 2}%,92%{opacity:1}100%{opacity:0}}`).join("")}
        .hj-door{transform-box:fill-box;transform-origin:left center;animation:hj-door 8s ease-in-out infinite}@keyframes hj-door{0%,70%{transform:scaleX(1)}80%,92%{transform:scaleX(.35)}100%{transform:scaleX(1)}}
        .hj-light{opacity:.25;animation:hj-light 8s ease-in-out infinite}@keyframes hj-light{0%,70%{opacity:.25}80%,92%{opacity:1}100%{opacity:.25}}
        .hj-toast{opacity:0;transform-box:fill-box;animation:hj-toast 8s ease-out infinite}@keyframes hj-toast{0%,76%{opacity:0;transform:translateY(10px)}80%,94%{opacity:1;transform:none}100%{opacity:0}}
        @media (prefers-reduced-motion:reduce){.hj-bob,.hj-draw,.hj-door,.hj-light,.hj-toast,${P.map((_, i) => `.hj-on${i}`).join(",")}{animation:none;opacity:1;stroke-dashoffset:0}}
      `}</style>
      <defs>
        <linearGradient id="hj-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e06b62" /><stop offset="1" stopColor="#c4414e" /></linearGradient>
        <linearGradient id="hj-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b93743" /><stop offset=".5" stopColor="#b93743" /><stop offset="1" stopColor="#b93743" /></linearGradient>
        <radialGradient id="hj-glow"><stop offset="0" stopColor="#fcd9df" /><stop offset="1" stopColor="#fcd9df" stopOpacity="0" /></radialGradient>
        <radialGradient id="hj-shadow"><stop offset="0" stopColor="#b93743" stopOpacity=".22" /><stop offset="1" stopColor="#b93743" stopOpacity="0" /></radialGradient>
        <filter id="hj-soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#8f2633" floodOpacity=".25" /></filter>
      </defs>

      {/* slabs, shadows, active glow and labels */}
      {P.map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y + H + T + 22} rx={W + 8} ry="14" fill="url(#hj-shadow)" />
          <g filter="url(#hj-soft)" strokeLinejoin="round" strokeWidth="8">
            <polygon points={left(x, y)} fill="#9e2c39" stroke="#9e2c39" />
            <polygon points={right(x, y)} fill="#b2333f" stroke="#b2333f" />
            <polygon points={top(x, y)} fill="url(#hj-top)" stroke="url(#hj-top)" />
          </g>
          <polygon points={top(x, y)} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" className={`hj-on${i}`} />
          <text x={x - W + 4} y={y + H + T + 30} fontSize="12" fontWeight="700" fill="#b93743" letterSpacing="1.5">0{i + 1}</text>
          <text x={x - W + 26} y={y + H + T + 30} fontSize="14" fontWeight="600" fill="#3b252a">{STAGES[i]}</text>
        </g>
      ))}

      {/* gold line linking the stages, drawn as the walker climbs */}
      <path d={LINE} fill="none" stroke="#e8c7cc" strokeWidth="2" strokeDasharray="3 6" opacity=".7" />
      <path d={LINE} pathLength={1} fill="none" stroke="url(#hj-gold)" strokeWidth="3" strokeLinecap="round" className="hj-draw"  />

      {/* 1 brief */}
      <g className="hj-bob">
        <g transform={`translate(${P[0][0] - 18} ${P[0][1] - 56}) rotate(-8)`}>
          <rect width="36" height="44" rx="5" fill="#fff" stroke="#f1dadd" />
          {[10, 17, 24, 31].map((yy) => <rect key={yy} x="7" y={yy} width={yy === 31 ? 14 : 22} height="3" rx="1.5" fill="#e8c7cc" />)}
        </g>
      </g>
      {/* 2 search */}
      <g className="hj-bob" style={{ animationDelay: "-1.2s" }}>
        <circle cx={P[1][0] - 4} cy={P[1][1] - 44} r="17" fill="#fff" fillOpacity=".55" stroke="url(#hj-gold)" strokeWidth="6" />
        <line x1={P[1][0] + 8} y1={P[1][1] - 31} x2={P[1][0] + 20} y2={P[1][1] - 17} stroke="url(#hj-gold)" strokeWidth="7" strokeLinecap="round" />
      </g>
      {/* 3 shortlist */}
      <g className="hj-bob" style={{ animationDelay: "-2.4s" }}>
        {[12, 6, 0].map((o, k) => (
          <rect key={o} x={P[2][0] - 18 + o} y={P[2][1] - 62 - o} width="36" height="44" rx="6" fill="#fff" fillOpacity={k === 2 ? 1 : 0.7} stroke="#f1dadd" />
        ))}
        <circle cx={P[2][0]} cy={P[2][1] - 46} r="6" fill="url(#hj-gold)" />
        <path d={`M${P[2][0] - 10},${P[2][1] - 26} a10,9 0 0 1 20,0 z`} fill="url(#hj-gold)" />
      </g>
      {/* 4 the golden door */}
      <ellipse cx={P[3][0] + 6} cy={P[3][1] - 36} rx="54" ry="56" fill="url(#hj-glow)" className="hj-light" />
      <rect x={P[3][0] - 14} y={P[3][1] - 80} width="40" height="70" rx="3" fill="url(#hj-gold)" />
      <rect x={P[3][0] - 9} y={P[3][1] - 75} width="30" height="65" fill="#fdeef0" className="hj-light" />
      <rect x={P[3][0] - 9} y={P[3][1] - 75} width="30" height="65" fill="url(#hj-gold)" className="hj-door" />

      {/* the walker, climbs the path then steps through the door */}
      <g>
        <animateMotion dur="8s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.75;1" calcMode="linear" path={`${LINE} l0,0`} />
        <g transform="translate(0 -4)">
          <rect x="-6" y="-26" width="12" height="20" rx="6" fill="#b93743" />
          <circle cy="-32" r="6" fill="#f1d3c0" />
          <rect x="-5" y="-8" width="4" height="9" rx="2" fill="#7e2430" />
          <rect x="1" y="-8" width="4" height="9" rx="2" fill="#7e2430" />
        </g>
      </g>

      {/* end of the loop: offer accepted */}
      <g className="hj-toast">
        <rect x="350" y="250" width="200" height="56" rx="16" fill="#fff" filter="url(#hj-soft)" />
        <circle cx="378" cy="278" r="14" fill="url(#hj-gold)" />
        <path d="M371,278 l5,5 l9,-10" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <text x="402" y="274" fontSize="14" fontWeight="700" fill="#3b252a">Offer accepted</text>
        <text x="402" y="292" fontSize="12" fill="#6b5a5d">Joining on day one</text>
      </g>
    </svg>
  );
}
