"use client";

import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Agreement01Icon, Tick02Icon } from "@hugeicons/core-free-icons";

// The hero infographic drawn in code, laid out exactly like the original picture: crisp at any size, every part animated.
// Everything sits on the original 816 x 673 grid and scales with the box through --u.
const RED = "#b93743", INK = "#2f3236", SOFT = "#6b5a5d";
const star = (cx: number, cy: number, r: number) => Array.from({ length: 10 }, (_, i) => { const a = (Math.PI / 5) * i - Math.PI / 2, q = i % 2 ? r * 0.42 : r; return `${i ? "L" : "M"}${(cx + q * Math.cos(a)).toFixed(1)} ${(cy + q * Math.sin(a)).toFixed(1)}`; }).join("") + "Z";
const px = (n: number) => `calc(${n} * var(--u))`;
const pos = (x: number, y: number, w?: number, h?: number): React.CSSProperties => ({ position: "absolute", left: `${(x / 816) * 100}%`, top: `${(y / 673) * 100}%`, width: w ? `${(w / 816) * 100}%` : undefined, height: h ? `${(h / 673) * 100}%` : undefined });

// network nodes and the lines between them, traced from the original picture
const NODES: [number, number][] = [[341, 157], [294, 298], [394, 350], [557, 95], [737, 239], [516, 320], [449, 392], [498, 437], [433, 561], [675, 532]];
const LINES = [
  "M233 88 C292 88 332 118 341 157", "M341 157 C306 200 288 250 294 298", "M294 298 C334 298 378 316 394 350",
  "M449 392 C472 394 496 410 498 437", "M498 437 C496 490 470 530 433 561",
  "M557 95 C522 100 500 120 485 148", "M737 239 C705 214 650 204 612 224", "M433 561 C510 578 620 572 675 532", "M516 320 C478 322 453 350 449 392",
];
// faint background web: one even mesh of grey nodes and thin lines across the whole picture, so it also runs behind the map
const rnd = (() => { let t = 7; return () => { t = (t + 0x6d2b79f5) | 0; let r = Math.imul(t ^ (t >>> 15), 1 | t); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; })();
const WEBN: [number, number][] = [];
for (let y = 0; y <= 700; y += 78) for (let x = 0; x <= 840; x += 84) WEBN.push([x + (rnd() - 0.5) * 52 + (y / 78 % 2 ? 42 : 0), y + (rnd() - 0.5) * 52]);
const WEBP: string[] = [];
WEBN.forEach(([x, y], i) => WEBN.forEach(([x2, y2], j) => { if (j > i && Math.hypot(x - x2, y - y2) < 112) WEBP.push(`M${x.toFixed(0)} ${y.toFixed(0)} L${x2.toFixed(0)} ${y2.toFixed(0)}`); }));
// a few long thin arcs, like the original
WEBP.push("M94 253 Q130 200 219 147 Q270 120 312 108", "M433 91 Q455 82 473 81 Q505 77 537 78 L575 78", "M650 80 Q690 85 705 93 Q735 110 753 137", "M756 360 Q750 395 745 420 Q735 445 715 462 Q700 520 675 572 Q620 630 538 651", "M432 559 Q470 540 514 536 Q600 528 676 532");

const sv = { viewBox: "0 0 24 24", width: "100%", height: "100%" };
const IC = {
  user: <svg {...sv} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round"><circle cx="12" cy="8" r="3.7" /><path d="M5 19.5c0-3.2 3.1-4.9 7-4.9s7 1.7 7 4.9z" /></svg>,
  case: <svg {...sv} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round"><rect x="3.5" y="8" width="17" height="11.5" rx="2" /><path d="M9 8V6.6c0-.9.7-1.6 1.6-1.6h2.8c.9 0 1.6.7 1.6 1.6V8M3.5 13.2h17" /><rect x="10.4" y="11.6" width="3.2" height="3" fill="#fff" stroke="none" /></svg>,
  caseFill: <svg {...sv}><path d="M9 8V6.6c0-.9.7-1.6 1.6-1.6h2.8c.9 0 1.6.7 1.6 1.6V8" fill="none" stroke="#fff" strokeWidth="1.8" /><rect x="3" y="8" width="18" height="12" rx="2.2" fill="#fff" /><path d="M3 13.4h18" stroke={RED} strokeWidth="1.4" /><rect x="10.3" y="12" width="3.4" height="3" rx=".6" fill={RED} /></svg>,
  group: <svg {...sv} fill={RED}><circle cx="9" cy="7.6" r="3.2" /><path d="M2.6 19c0-3.6 2.9-5.6 6.4-5.6s6.4 2 6.4 5.6z" /><circle cx="17" cy="9" r="2.5" /><path d="M16.4 13.2c3.2-.2 5.2 1.6 5.2 4.4v1.4h-4.4c0-2.2-.3-4.2-.8-5.8z" /></svg>,
  bars: <svg {...sv} fill="#fff"><rect x="3" y="13" width="4" height="8" rx="2" /><rect x="10" y="9" width="4" height="12" rx="2" /><rect x="17" y="11" width="4" height="10" rx="2" /><circle cx="5" cy="9" r="2" /><circle cx="12" cy="5" r="2" /><circle cx="19" cy="7" r="2" /></svg>,
  spark: <svg {...sv} fill="#fff"><path d="M10.5 4c.8 4.6 3.9 7.7 8.5 8.5-4.6.8-7.7 3.9-8.5 8.5-.8-4.6-3.9-7.7-8.5-8.5C6.6 11.7 9.7 8.6 10.5 4z" /><path d="M19 2.5c.3 1.6 1 2.3 2.5 2.5-1.5.3-2.200.9-2.5 2.500-.3-1.600-1-2.200-2.500-2.500 1.500-.2 2.200-.9 2.500-2.500z" /></svg>,
};

function useCount(to: number, ms = 1600, delay = 500) {
  const [v, setV] = useState(to);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setV(0);
    let raf = 0;
    const t0 = performance.now() + delay;
    const tick = (t: number) => {
      const k = Math.max(0, Math.min((t - t0) / ms, 1));
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, ms, delay]);
  return v;
}

const Card = ({ x, y, w, h, d = 0, children, className = "" }: { x: number; y: number; w: number; h: number; d?: number; children: React.ReactNode; className?: string }) => (
  <div style={{ ...pos(x, y, w, h), animationDelay: `${d}s` }} className={`hi-card ${className}`}>
    <div className="hi-float" style={{ animationDelay: `${d * 2}s`, padding: px(14), borderRadius: px(14), overflow: "hidden" }}>{children}</div>
  </div>
);

const Avatar = ({ cx, cy, r, src, d }: { cx: number; cy: number; r: number; src: string; d: number }) => (
  <div style={{ ...pos(cx - r, cy - r, r * 2, r * 2), animationDelay: `${d}s` }} className="hi-card hi-avatar">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className="hi-float" src={src} alt="" style={{ borderRadius: "999px", objectFit: "cover" }} />
  </div>
);

const Dot = ({ x, y, r, children, d }: { x: number; y: number; r: number; children: React.ReactNode; d: number }) => (
  <div style={{ ...pos(x - r, y - r, r * 2, r * 2), animationDelay: `${d}s` }} className="hi-card">
    <div className="hi-float hi-ico" style={{ borderRadius: "999px", width: "100%", height: "100%" }}><span style={{ width: "58%", height: "58%", display: "block" }}>{children}</span></div>
  </div>
);

export default function HeroInfographic() {
  const req = useCount(24, 1200, 700), sl = useCount(128, 1500, 900), pl = useCount(5426, 1900, 1000), tot = useCount(248, 1600, 900);
  // ring shares drawn like the original picture (about 35 / 27 / 25 / 13 percent)
  const seg = [["#ffffff", 30], ["#c8303d", 21], ["#e9707e", 24], ["#f6c9cf", 25]] as const;
  const sum = 100, R = 62, C = 2 * Math.PI * R;
  let acc = 0;

  return (
    <div className="hi" role="img" aria-label="Hiring across India: matched candidates, shortlists, placements and a live hiring pipeline">
      <style>{`
        .hi{container-type:inline-size;--u:calc(100cqw / 816);position:relative;width:100%;aspect-ratio:816/673;font-family:Satoshi,sans-serif;color:${INK}}
        .hi *{box-sizing:border-box}
        .hi-card{opacity:0;transform:translateY(18px) scale(.97);animation:hi-in .8s cubic-bezier(.2,.7,.2,1) forwards}
        @keyframes hi-in{to{opacity:1;transform:none}}
        .hi-float{width:100%;height:100%;background:#fff;box-shadow:0 ${px(14)} ${px(34)} -${px(18)} rgba(120,30,50,.35),0 0 0 1px rgba(239,230,232,.9);animation:hi-f 6s ease-in-out infinite}
        .hi-avatar .hi-float{border:${px(1.6)} solid #c9606c;background:#fff}
        .hi-ico{background:linear-gradient(145deg,#e9707e,${RED});display:grid;place-items:center}
        @keyframes hi-f{50%{transform:translateY(calc(-5 * var(--u)))}}
        .hi-line{fill:none;stroke:#d8707c;stroke-width:1.5;stroke-linecap:round}
        .hi-web{fill:none;stroke:#ebd2d6;stroke-width:1}
        .hi-ring{transform-box:fill-box;transform-origin:center;animation:hi-ring 3.2s ease-out infinite}
        @keyframes hi-ring{0%{transform:scale(.5);opacity:.7}100%{transform:scale(3.2);opacity:0}}
        .hi-spark{stroke-dasharray:1;stroke-dashoffset:1;animation:hi-draw 1.8s .9s ease-out forwards}
        @keyframes hi-draw{to{stroke-dashoffset:0}}
        .hi-seg{animation:hi-seg 1.4s cubic-bezier(.2,.7,.2,1) forwards}
        @keyframes hi-seg{from{stroke-dasharray:0 ${C}}to{stroke-dasharray:var(--len) ${C}}}
        .hi-star{opacity:0;transform-box:fill-box;transform-origin:center;animation:hi-pop .5s ease forwards}
        @keyframes hi-pop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:scale(1)}}
        .hi-chip{animation:hi-glow 4s ease-in-out infinite}
        @keyframes hi-glow{50%{box-shadow:0 0 0 ${px(6)} rgba(185,55,67,.15)}}
        @media (prefers-reduced-motion:reduce){.hi *{animation:none!important}.hi-card{opacity:1;transform:none}.hi-spark{stroke-dashoffset:0}.hi-star{opacity:1}}
      `}</style>

      {/* map, web and network */}
      <svg viewBox="0 0 816 673" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <pattern id="hiDots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.7" fill="#c98d97" /></pattern>
          <radialGradient id="hiFadeG" cx=".5" cy=".5" r=".62"><stop offset=".55" stopColor="#fff" /><stop offset="1" stopColor="#000" /></radialGradient>
          <mask id="hiFade" maskUnits="userSpaceOnUse" x="0" y="0" width="816" height="673"><rect width="816" height="673" fill="url(#hiFadeG)" /></mask>
          <mask id="hiIndia" maskUnits="userSpaceOnUse" x="0" y="0" width="816" height="673"><image href="/india-mask.png" x="190" y="12" width="570" height="590" preserveAspectRatio="none" /></mask>
        </defs>
        <g mask="url(#hiFade)">
          {WEBP.map((d, i) => <path key={i} d={d} className="hi-web" />)}
          {WEBN.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.2" fill="#e6c6cb" />)}
        </g>
        <rect x="150" y="0" width="680" height="673" fill="url(#hiDots)" mask="url(#hiIndia)" />
        {LINES.map((d, i) => <path key={i} d={d} className="hi-line" />)}
        {NODES.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="7" fill="none" stroke={RED} strokeWidth="2" className="hi-ring" style={{ animationDelay: `${(i * 0.37) % 3.2}s` }} />
            <circle cx={x} cy={y} r="9" fill={RED} opacity=".18" /><circle cx={x} cy={y} r="5" fill="#fff4f5" stroke={RED} strokeWidth="2.2" />
          </g>
        ))}
        {LINES.map((d, i) => (
          <circle key={"t" + i} r="3.6" fill={RED} stroke="#fff" strokeWidth="1.4"><animateMotion dur={`${7 + (i % 3) * 1.5}s`} begin={`${i * 0.8}s`} repeatCount="indefinite" path={d} /></circle>
        ))}
      </svg>

      <Avatar cx={200} cy={82} r={36} src="/candidates/c1.webp" d={0.1} />
      <Avatar cx={612} cy={80} r={36} src="/candidates/c4.webp" d={0.25} />
      <Avatar cx={760} cy={260} r={30} src="/candidates/c3.webp" d={0.4} />
      <Avatar cx={718} cy={528} r={36} src="/candidates/c5.webp" d={0.55} />
      <Dot x={122} y={136} r={21} d={0.2}>{IC.user}</Dot>
      <Dot x={674} y={128} r={21} d={0.35}>{IC.case}</Dot>

      {/* Matched */}
      <Card x={203} y={186} w={127} h={56} d={0.5}>
        <div className="flex h-full items-center gap-[calc(10*var(--u))]">
          <span className="grid shrink-0 place-items-center rounded-full" style={{ width: px(30), height: px(30), background: RED }}><span style={{ width: px(16), height: px(16), display: "block" }}><HugeiconsIcon icon={Tick02Icon} size="100%" color="#fff" strokeWidth={2.6} /></span></span>
          <b style={{ fontSize: px(16), fontWeight: 600 }}>Matched</b>
        </div>
      </Card>

      {/* candidate */}
      <Card x={345} y={148} w={267} h={128} d={0.6}>
        <div className="flex items-start gap-[calc(14*var(--u))]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/candidates/c2.webp" alt="" className="shrink-0 object-cover" style={{ width: px(62), height: px(62), borderRadius: px(10) }} />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <svg viewBox="0 0 100 18" style={{ width: px(96), height: px(18) }}>{[0, 1, 2, 3, 4].map((k) => <path key={k} className="hi-star" style={{ animationDelay: `${1 + k * 0.15}s` }} fill={RED} d={star(10 + k * 20, 9, 8)} />)}</svg>
              <span className="grid place-items-center rounded-full" style={{ width: px(22), height: px(22), background: "#fde8eb" }}><span style={{ width: px(13), height: px(13), display: "block" }}><HugeiconsIcon icon={Tick02Icon} size="100%" color={RED} strokeWidth={2.6} /></span></span>
            </div>
            <div className="mt-[calc(8*var(--u))] h-[calc(5*var(--u))] w-[85%] rounded-full bg-[#ece4e6]" />
            <div className="mt-[calc(6*var(--u))] h-[calc(5*var(--u))] w-[60%] rounded-full bg-[#ece4e6]" />
          </div>
        </div>
        <div className="mt-[calc(10*var(--u))] flex gap-[calc(6*var(--u))]">
          {[["Skills Matched", true], ["Culture Fit", false], ["Available", false]].map(([t, on]) => (
            <span key={t as string} className="rounded-md" style={{ fontSize: px(11), fontWeight: 600, padding: `${px(4)} ${px(8)}`, background: on ? RED : "#f6eaec", color: on ? "#fff" : SOFT }}>{t as string}</span>
          ))}
        </div>
      </Card>

      {/* Active requirements */}
      <Card x={4} y={257} w={203} h={113} d={0.7}>
        <p style={{ fontSize: px(13), color: SOFT }}>Active Requirements</p>
        <div className="mt-[calc(5*var(--u))] flex items-center gap-[calc(12*var(--u))]">
          <span className="grid shrink-0 place-items-center rounded-full" style={{ width: px(34), height: px(34), background: RED }}><span style={{ width: "62%", height: "62%", display: "block" }}>{IC.caseFill}</span></span>
          <b className="tabular-nums" style={{ fontSize: px(28), color: RED, lineHeight: 1 }}>{req}</b>
        </div>
        <svg viewBox="0 0 170 26" className="mt-[calc(4*var(--u))] w-full" style={{ height: px(24) }}>
          <defs><linearGradient id="hiArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={RED} stopOpacity=".22" /><stop offset="1" stopColor={RED} stopOpacity="0" /></linearGradient></defs>
          <path className="hi-area" d="M4 22 L4 20 C30 19 40 16 60 14 S92 15 108 10 S140 8 164 4 L164 22 Z" fill="url(#hiArea)" />
          <path pathLength={1} className="hi-spark" d="M4 20 C30 19 40 16 60 14 S92 15 108 10 S140 8 164 4" fill="none" stroke={RED} strokeWidth="2" strokeLinecap="round" />
          <circle className="hi-star" style={{ animationDelay: "2.4s" }} cx="164" cy="4" r="3" fill="#fff" stroke={RED} strokeWidth="1.8" />
        </svg>
      </Card>

      {/* Shortlisted */}
      <Card x={265} y={351} w={180} h={82} d={0.8}>
        <div className="flex h-full items-center gap-[calc(14*var(--u))]">
          <span className="grid shrink-0 place-items-center rounded-full" style={{ width: px(42), height: px(42), background: "#fde8eb" }}><span style={{ width: "56%", height: "56%", display: "block" }}>{IC.group}</span></span>
          <div><p style={{ fontSize: px(12), color: SOFT }}>Shortlisted</p><b className="tabular-nums" style={{ fontSize: px(30), color: INK, lineHeight: 1 }}>{sl}</b></div>
        </div>
      </Card>

      {/* Placements */}
      <Card x={546} y={291} w={172} h={105} d={0.9}>
        <p style={{ fontSize: px(13), color: SOFT }}>Placements</p>
        <b className="block tabular-nums" style={{ fontSize: px(30), color: RED, lineHeight: 1.1 }}>{pl.toLocaleString("en-IN")}+</b>
        <div className="relative" style={{ height: px(24) }}><span className="absolute bottom-0 left-0" style={{ fontSize: px(12), color: SOFT }}>This Year</span>
          <svg viewBox="0 0 100 30" className="absolute bottom-0 right-0" style={{ width: px(84), height: px(24) }}><path pathLength={1} className="hi-spark" d="M2 27 C10 24 14 20 22 23 S34 14 44 17 S58 20 66 13 S82 8 98 3" fill="none" stroke={RED} strokeWidth="1.8" strokeLinecap="round" /></svg></div>
      </Card>

      {/* Pipeline */}
      <Card x={49} y={443} w={311} h={190} d={1}>
        <p style={{ fontSize: px(14), fontWeight: 500 }}>Hiring Pipeline</p>
        <div className="mt-[calc(6*var(--u))] flex items-center gap-[calc(22*var(--u))]">
          <div className="relative shrink-0" style={{ width: px(130), height: px(130) }}>
            <svg viewBox="0 0 150 150" className="h-full w-full -rotate-90">
              <circle cx="75" cy="75" r={R} fill="none" stroke="#f6eaec" strokeWidth="26" />
              {seg.map(([c, n], i) => { const len = (n / sum) * C; const off = acc; acc += len; return <circle key={i} cx="75" cy="75" r={R} fill="none" stroke={c} strokeWidth="26" className="hi-seg" style={{ ["--len" as string]: len - 2, strokeDashoffset: -off, animationDelay: `${1.2 + i * 0.25}s`, strokeDasharray: `0 ${C}` }} />; })}
            </svg>
            <div className="absolute inset-0 grid place-items-center text-center"><div><b className="tabular-nums" style={{ fontSize: px(28), lineHeight: 1 }}>{tot}</b><p style={{ fontSize: px(11), color: SOFT }}>Total</p></div></div>
          </div>
          <ul className="flex-1" style={{ fontSize: px(13), display: "grid", gap: px(9) }}>
            {[["Applied", 248, "#ffffff"], ["Screening", 128, "#c8303d"], ["Interview", 64, "#e9707e"], ["Offered", 32, "#f6c9cf"]].map(([l, n, c]) => (
              <li key={l as string} className="flex items-center justify-between"><span className="flex items-center gap-[calc(8*var(--u))]"><i style={{ width: px(9), height: px(9), borderRadius: 99, background: c as string, display: "inline-block", boxShadow: "inset 0 0 0 1px #e5d3d6" }} />{l as string}</span><b className="tabular-nums">{n as number}</b></li>
            ))}
          </ul>
        </div>
      </Card>

      {/* Offer */}
      <Card x={517} y={420} w={161} h={74} d={1.1}>
        <div className="flex h-full items-center gap-[calc(12*var(--u))]">
          <span className="grid shrink-0 place-items-center rounded-full" style={{ width: px(40), height: px(40), background: RED }}><span style={{ width: px(20), height: px(20), display: "block" }}><HugeiconsIcon icon={Agreement01Icon} size="100%" color="#fff" /></span></span>
          <b style={{ fontSize: px(15), fontWeight: 500, lineHeight: 1.25 }}>Offer<br />Extended</b>
        </div>
      </Card>

      {/* Analytics */}
      <div style={{ ...pos(530, 578, 160, 44), animationDelay: "1.2s" }} className="hi-card flex items-center gap-[calc(12*var(--u))]">
        <span className="hi-ico grid place-items-center rounded-full" style={{ width: px(40), height: px(40) }}>
          <span style={{ width: "58%", height: "58%", display: "block" }}>{IC.bars}</span>
        </span>
        <span style={{ fontSize: px(16), fontWeight: 500 }}>Analytics</span>
      </div>

      {/* sparkle button, right edge */}
      <div style={{ ...pos(776, 306, 38, 38), animationDelay: "0.7s" }} className="hi-card">
        <div className="hi-float grid place-items-center" style={{ borderRadius: "999px", background: "linear-gradient(145deg,#f4a3ab,#e57f8b)" }}>
          <span style={{ width: "56%", height: "56%", display: "block" }}>{IC.spark}</span>
        </div>
      </div>
    </div>
  );
}
