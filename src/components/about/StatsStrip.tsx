"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { to: 2021, from: 2000, suffix: "", label: "The year our journey began." },
  { to: 80, from: 0, suffix: "+", label: "Professionals working across India." },
  { to: 100, from: 0, suffix: "%", label: "Remote operations." },
  { text: "Pan India", label: "Our recruitment reach." },
] as const;

// Four facts in one band. The numbers count up once, the first time the band scrolls into view.
export default function StatsStrip({ hd }: { hd: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setP(1);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min((t - t0) / 1600, 1);
        setP(1 - Math.pow(1 - k, 3));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="mt-8 rounded-[20px] border border-[#efe6e8] bg-[#fffdfb] px-4 py-7 shadow-[0_20px_40px_-28px_rgba(185,55,67,0.35)] lg:px-8">
      <p className="text-center font-mono text-[12px] uppercase tracking-[0.16em] text-[#b93743]">Our journey at a glance</p>
      <div className="mt-5 grid grid-cols-2 gap-y-6 lg:grid-cols-4 lg:gap-y-0">
        {STATS.map((s, i) => (
          <div key={i} className={`px-4 text-center ${i > 0 ? "lg:border-l lg:border-[#b93743]/20" : ""} ${i === 2 ? "max-lg:border-t-0" : ""}`}>
            <b style={hd} className="block text-[34px] font-semibold leading-none tabular-nums text-[#b93743] lg:text-[48px]">
              {"to" in s ? Math.round(s.from + (s.to - s.from) * p) : s.text}
              {"to" in s ? s.suffix : ""}
            </b>
            <span className="mx-auto mt-3 block max-w-[210px] text-[14px] leading-[21px] text-[#3b252a]/75">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
