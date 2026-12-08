// Abstract pan-India hiring network: cities placed by real coordinates, no map borders drawn.
const K = 15, X0 = 66.5, Y0 = 36; // degrees to px
const p = (lon: number, lat: number) => [Math.round((lon - X0) * K), Math.round((Y0 - lat) * K)] as const;

const CITIES: [string, number, number, boolean?][] = [
  ["Delhi NCR", 77.2, 28.6, true], ["Mumbai", 72.9, 19.1, true], ["Bengaluru", 77.6, 12.97, true], ["Hyderabad", 78.5, 17.4, true],
  ["Chennai", 80.3, 13.1], ["Pune", 73.9, 18.5], ["Kolkata", 88.4, 22.6, true], ["Ahmedabad", 72.6, 23.0],
  ["Jaipur", 75.8, 26.9], ["Lucknow", 80.9, 26.8], ["Chandigarh", 76.8, 30.7], ["Kochi", 76.3, 9.9],
  ["Indore", 75.9, 22.7], ["Bhubaneswar", 85.8, 20.3], ["Guwahati", 91.7, 26.1],
];
const HUB = p(79.1, 21.1);
const EVENTS = [
  ["Shortlist sent", "Head of Sales, Bengaluru"],
  ["Offer accepted", "CFO, Mumbai"],
  ["Interviews booked", "12 engineers, Hyderabad"],
  ["Search started", "Plant Head, Pune"],
];

export default function IndiaNetwork() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <style>{`
        .in-line{stroke-dasharray:4 6;animation:in-dash 1.6s linear infinite}@keyframes in-dash{to{stroke-dashoffset:-20}}
        .in-ping{transform-box:fill-box;transform-origin:center;animation:in-ping 3s ease-out infinite}@keyframes in-ping{0%{transform:scale(.6);opacity:.9}100%{transform:scale(3.2);opacity:0}}
        .in-hub{transform-box:fill-box;transform-origin:center;animation:in-hub 4s ease-in-out infinite}@keyframes in-hub{50%{transform:scale(1.08)}}
        .in-ev{position:absolute;opacity:0;animation:in-ev 12s infinite}@keyframes in-ev{0%{opacity:0;transform:translateY(8px)}3%,22%{opacity:1;transform:none}25%,100%{opacity:0;transform:translateY(-8px)}}
        .in-flt{animation:in-flt 6s ease-in-out infinite alternate}@keyframes in-flt{to{transform:translateY(-8px)}}
        @media (prefers-reduced-motion:reduce){.in-line,.in-ping,.in-hub,.in-ev,.in-flt{animation:none}.in-ev:first-child{opacity:1}}
      `}</style>

      {/* soft glass disc behind the network */}
      <div aria-hidden className="absolute inset-[4%] rounded-full" style={{ background: "radial-gradient(circle at 50% 45%,rgba(255,255,255,.95) 0%,rgba(255,255,255,.6) 45%,rgba(255,255,255,0) 70%)" }} />

      <svg viewBox="0 0 440 440" className="relative h-full w-full" role="img" aria-label="Hireginie recruiter network across India">
        <defs>
          <radialGradient id="in-g" cx="50%" cy="40%"><stop offset="0" stopColor="#ffd99a" /><stop offset="1" stopColor="#b08a45" /></radialGradient>
          <linearGradient id="in-r" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#b93743" /><stop offset="1" stopColor="#e06b62" /></linearGradient>
          <pattern id="in-dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.1" fill="#b93743" opacity=".12" /></pattern>
        </defs>
        <circle cx="220" cy="215" r="200" fill="url(#in-dots)" />

        {CITIES.map(([n, lon, lat], i) => {
          const [x, y] = p(lon, lat);
          const d = `M${HUB[0]},${HUB[1]} Q${(x + HUB[0]) / 2 + (i % 2 ? 30 : -30)},${(y + HUB[1]) / 2 - 30} ${x},${y}`;
          return (
            <g key={n}>
              <path d={d} fill="none" stroke="#c9a15a" strokeOpacity=".55" strokeWidth="1.3" className="in-line" />
              <circle r="2.6" fill="#ffd99a" style={{ filter: "drop-shadow(0 0 4px #ffd99a)" }}>
                <animateMotion dur={`${3 + (i % 4) * 0.6}s`} begin={`${i * 0.35}s`} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear" path={d} />
              </circle>
            </g>
          );
        })}

        {CITIES.map(([n, lon, lat, big], i) => {
          const [x, y] = p(lon, lat);
          return (
            <g key={n + "c"}>
              <circle cx={x} cy={y} r={big ? 6 : 4} fill="#b93743" opacity=".35" className="in-ping" style={{ animationDelay: `${i * 0.4}s` }} />
              <circle cx={x} cy={y} r={big ? 5 : 3.5} fill="url(#in-r)" stroke="#fff" strokeWidth="1.5" />
              {big && <text x={x + 9} y={y + 4} fontSize="11" fontWeight="600" fill="#3b252a">{n}</text>}
            </g>
          );
        })}

        <g className="in-hub">
          <circle cx={HUB[0]} cy={HUB[1]} r="30" fill="url(#in-g)" opacity=".25" />
          <circle cx={HUB[0]} cy={HUB[1]} r="19" fill="url(#in-g)" stroke="#fff" strokeWidth="3" style={{ filter: "drop-shadow(0 8px 14px rgba(176,138,69,.5))" }} />
          <text x={HUB[0]} y={HUB[1] + 5} fontSize="14" fontWeight="700" fill="#fff" textAnchor="middle">H</text>
        </g>
      </svg>

      {/* live activity card, cycles through recent hiring moments */}
      <div className="in-flt absolute bottom-[6%] left-[-4%] h-[64px] w-[250px] rounded-2xl border border-white/80 bg-white/90 shadow-[0_24px_44px_-22px_rgba(120,30,50,.5)] backdrop-blur">
        {EVENTS.map(([t, d], i) => (
          <div key={t} className="in-ev inset-0 flex items-center gap-3 px-3.5" style={{ animationDelay: `${i * 3}s` }}>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[15px] text-white" style={{ background: "linear-gradient(135deg,#d9b56f,#b08a45)" }}>✓</span>
            <span><b className="block text-[14px] font-semibold text-[#3b252a]">{t}</b><span className="text-[12.5px] text-[#6b5a5d]">{d}</span></span>
          </div>
        ))}
      </div>

      {/* two proof chips */}
      <div className="in-flt absolute right-[-2%] top-[8%] rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-[0_24px_44px_-22px_rgba(120,30,50,.5)] backdrop-blur" style={{ animationDelay: "1.5s" }}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b08a45]">Successful hires</p>
        <p className="text-[24px] font-semibold leading-tight" style={{ background: "linear-gradient(180deg,#e3c27f,#b08a45)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>750+</p>
      </div>
      <div className="in-flt absolute bottom-[26%] right-[-4%] rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-[0_24px_44px_-22px_rgba(120,30,50,.5)] backdrop-blur" style={{ animationDelay: "3s" }}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b08a45]">Recruiters</p>
        <p className="text-[24px] font-semibold leading-tight" style={{ background: "linear-gradient(180deg,#e3c27f,#b08a45)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>50+ across India</p>
      </div>
    </div>
  );
}
