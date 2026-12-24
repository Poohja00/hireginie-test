"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { titleSans, titleAccent } from "@/lib/titleFonts";

const RED = "#b93743", GOLD = "#b93743", TEAL = "#b93743", SOFT = "#6b5a5d";
const WORDS = ["a small town.", "a career break.", "a home office.", "every corner of India."];
export type Tile = { l: string; bg: string; c: string } & ({ to: number; from: number; s: string } | { text: string });
const TILES: Tile[] = [
  { to: 2021, from: 2000, s: "", l: "Founded", bg: "#fdeef0", c: RED },
  { to: 80, from: 0, s: "+", l: "Recruiters and specialists", bg: "#fdeef0", c: GOLD },
  { to: 100, from: 0, s: "%", l: "Remote, always", bg: "#fdeef0", c: TEAL },
  { text: "Pan India", l: "Hiring reach", bg: "#ffffff", c: RED },
];
const ABOUT = {
  eyebrow: "About Hireginie",
  lead: "Sometimes it lives in",
  sub: "A fully remote, Pan India recruitment firm helping businesses hire well, and opening careers for people ready to return to work.",
  primary: { href: "/contact", label: "Book a consultation" },
  secondary: { href: "/programs", label: "Explore programs" },
};

// Small warm hero: drifting brand-tint glows, a rotating line, and stat tiles that count up on load. Defaults are the About page's.: drifting brand-tint glows, a rotating line, and stat tiles that count up on load.
export default function WarmHero({
  hd, title, eyebrow = ABOUT.eyebrow, lead = ABOUT.lead, words = WORDS, sub = ABOUT.sub,
  primary = ABOUT.primary, secondary = ABOUT.secondary, tiles = TILES,
}: {
  hd: React.CSSProperties; title?: React.ReactNode; eyebrow?: string; lead?: string; words?: string[]; sub?: string;
  primary?: { href: string; label: string }; secondary?: { href: string; label: string }; tiles?: Tile[];
}) {
  // Starts at the real numbers so server HTML and no-JS visitors see them; the browser replays the count-up before first paint.
  const [p, setP] = useState(1);
  const [w, setW] = useState(0);

  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setP(0);
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min((t - t0) / 1800, 1);
      setP(1 - Math.pow(1 - k, 3));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const id = setInterval(() => setW((x) => (x + 1) % words.length), 2400);
    return () => { cancelAnimationFrame(raf); clearInterval(id); };
  }, [words.length]);

  return (
    <section className="relative overflow-hidden bg-white py-8 lg:py-[40px]">
      <style>{`
        .wh-blob{position:absolute;border-radius:9999px;filter:blur(70px);opacity:.55;animation:wh-drift 14s ease-in-out infinite alternate}
        @keyframes wh-drift{to{transform:translate(40px,30px) scale(1.12)}}
        .wh-in{opacity:0;transform:translateY(16px);animation:wh-in .8s cubic-bezier(.2,.7,.2,1) forwards}
        @keyframes wh-in{to{opacity:1;transform:none}}
        .wh-word{display:inline-block;animation:wh-word .5s ease both}
        @keyframes wh-word{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
        .wh-line{background:linear-gradient(${RED},${RED}) no-repeat 0 100%/0 3px;animation:wh-line 1s .7s ease forwards}
        @keyframes wh-line{to{background-size:100% 3px}}
        .wh-dot{animation:wh-pulse 2s ease-in-out infinite}
        @keyframes wh-pulse{50%{box-shadow:0 0 0 6px rgba(185,55,67,.15)}}
        .wh-tile{transition:transform .3s ease,box-shadow .3s ease}
        .wh-tile:hover{transform:translateY(-4px);box-shadow:0 18px 30px -20px rgba(59,37,42,.35)}
        @media (prefers-reduced-motion:reduce){.wh-blob,.wh-in,.wh-word,.wh-line,.wh-dot{animation:none;opacity:1;transform:none}.wh-line{background-size:100% 3px}}
      `}</style>

      <div className="pw relative grid items-center gap-10 text-center">
        <div className="mx-auto max-w-[1300px]">
          <h1 style={{ ...hd, animationDelay: ".1s" }} className={`wh-in ${titleSans.className} !text-[#555] text-[36px] font-normal leading-[1.1] tracking-[-0.02em] lg:text-[56px]`}>
            {title ?? <>Talent has no single <span className={titleAccent.className} style={{ color: "#2f3236", fontWeight: 700, fontStyle: "italic" }}>address.</span></>}
          </h1>
          <p style={{ color: SOFT, animationDelay: ".3s" }} className="wh-in mx-auto mt-5 max-w-[1200px] text-[19px] leading-[1.7] lg:text-[22px]">
            {sub}
          </p>
          <div style={{ animationDelay: ".4s" }} className="wh-in mt-8 flex flex-wrap justify-center gap-3">
            <Link href={primary.href} className="rounded-lg bg-[#b93743] px-7 py-3.5 text-[17px] font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#9c2d39]">{primary.label}</Link>
            <Link href={secondary.href} className="rounded-lg border border-[#3b252a]/20 bg-white px-7 py-3.5 text-[17px] font-medium transition hover:-translate-y-0.5 hover:border-[#b93743] hover:text-[#b93743]">{secondary.label}</Link>
          </div>
        </div>

        {tiles.length > 0 && <div className="grid grid-cols-2 gap-3">
          {tiles.map((t, i) => (
            <div key={t.l} style={{ background: t.bg, animationDelay: `${0.2 + i * 0.1}s` }} className="wh-in wh-tile rounded-2xl border border-[#3b252a]/[0.06] p-5 lg:p-6">
              <p style={{ ...hd, color: t.c }} className="text-[30px] font-medium leading-none tabular-nums lg:text-[38px]">
                {"to" in t ? Math.round(t.from + (t.to - t.from) * p) + t.s : t.text}
              </p>
              <p className="mt-2 text-[15.5px]" style={{ color: SOFT }}>{t.l}</p>
            </div>
          ))}
        </div>}
      </div>
    </section>
  );
}
