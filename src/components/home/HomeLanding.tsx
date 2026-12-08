"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Domine } from "next/font/google";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BankIcon, Building03Icon, Car01Icon, CogIcon, Coins01Icon, ComputerProgramming01Icon, CorporateIcon, CrownIcon, Diamond02Icon, Factory02Icon, FlashIcon, GraduationScrollIcon, Home01Icon, Hospital01Icon, Hotel01Icon, Location01Icon, MoneyBag02Icon, Package01Icon, PerfumeIcon, Rocket01Icon, Shield01Icon, ShoppingBag01Icon, ShoppingCart02Icon, StethoscopeIcon, TShirtIcon, TruckDeliveryIcon, UserCheck01Icon, UserGroupIcon, Wallet01Icon,
} from "@hugeicons/core-free-icons";
import { HomeServices, HomeProof, HomePrograms } from "@/components/home/HomeSections";
import { HomeInsights } from "@/components/home/HomeMore";
import CountUp from "@/components/CountUp";

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
type IconSvgObject = React.ComponentProps<typeof HugeiconsIcon>["icon"];


// where each stage sits on the hero picture, in percent

const STATS = [
  // TODO-CLEANUP: 750+ is a stand-in number, replace with the real count before launch
  { n: "750+", l: "Successful hires", i: UserCheck01Icon },
  { n: "18+", l: "Industries served", i: CorporateIcon },
  { n: "Pan India", l: "Talent network", i: Location01Icon },
  { n: "50+", l: "Specialised recruiters", i: UserGroupIcon },
];

// per-logo heights for the carousel: normalised so every logo has about the same visual area (scaled 0.88 from a 190px width / 64px height cap)
export const LOGO_H: Record<string, string> = {
  "ACT-t.png": "h-[31px]",
  "ihx_logo.svg": "h-[43px]",
  "MyGate_new_logo_1-01-1-t.png": "h-[24px]",
  "images-t.png": "h-[29px]",
  "synapx-s.png": "h-[41px]",
  "logo_Black-t.png": "h-[47px]",
  "awign-t.png": "h-[36px]",
  "nxtwave.svg": "h-[52px]",
  "scripbox.svg": "h-[40px]",
  "appsforbharat.svg": "h-[18px]",
  "iiitdm-t.webp": "h-[47px]",
  "wealthmax.png": "h-[51px]",
  "travclan.png": "h-[40px]",
  "hyperthink.png": "h-[51px]",
  "wishlink.png": "h-[58px]",
  "flxho.png": "h-[62px]",
  "noventiq.png": "h-[31px]",
  "shopdeck.png": "h-[32px]",
  "mikelegal.png": "h-[44px]",
};

// client names for the logo alt text
export const LOGO_NAME: Record<string, string> = {
  "ACT-t.png": "ACT Fibernet",
  "ihx_logo.svg": "IHX",
  "MyGate_new_logo_1-01-1-t.png": "MyGate",
  "images-t.png": "Nova Benefits",
  "synapx-s.png": "Synapx",
  "logo_Black-t.png": "BigBadBikes",
  "awign-t.png": "Awign",
  "nxtwave.svg": "NxtWave",
  "scripbox.svg": "Scripbox",
  "appsforbharat.svg": "AppsForBharat",
  "iiitdm-t.webp": "IIITDM",
  "wealthmax.png": "Wealthmax",
  "travclan.png": "TravClan",
  "hyperthink.png": "Hyperthink",
  "wishlink.png": "Wishlink",
  "flxho.png": "FlxHo",
  "noventiq.png": "Noventiq",
  "shopdeck.png": "ShopDeck",
  "mikelegal.png": "MikeLegal",
};

export const LOGOS = [
  "ACT-t.png",
  "ihx_logo.svg",
  "MyGate_new_logo_1-01-1-t.png",
  "images-t.png",
  "synapx-s.png",
  "logo_Black-t.png",
  // clients added 2026-10-21 (full logos where found, 256px icons where only the icon was available)
  "awign-t.png",
  "nxtwave.svg",
  "scripbox.svg",
  "appsforbharat.svg",
  "iiitdm-t.webp",
  "wealthmax.png",
  "travclan.png",
  "hyperthink.png",
  "wishlink.png",
  "flxho.png",
  "noventiq.png",
  "shopdeck.png",
  "mikelegal.png",
];

// Hugeicons (free, stroke rounded) for each industry. List taken from the pitch deck.
// phones and tablets have no hover, so a tap must open and close the list on its own
const canHover = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (min-width: 1024px)").matches;
const MOBILE_EXTRA = "Fintech"; // one more icon on phones so the grid fills 3 by 3
const FEATURED = ["IT & Software", "Education", "Logistics", "E-commerce", "FMCG", "Jewellery", "BFSI"];
const INDUSTRIES: { n: string; i: IconSvgObject }[] = [
  { n: "IT & Software", i: ComputerProgramming01Icon },
  { n: "Education", i: GraduationScrollIcon },
  { n: "Fintech", i: Wallet01Icon },
  { n: "BFSI", i: BankIcon },
  { n: "HealthTech", i: Hospital01Icon },
  { n: "E-commerce", i: ShoppingCart02Icon },
  { n: "FMCG", i: Factory02Icon },
  { n: "Insurance", i: Shield01Icon },
  { n: "WealthTech", i: MoneyBag02Icon },
  { n: "NBFC", i: Coins01Icon },
  { n: "MedTech", i: StethoscopeIcon },
  { n: "D2C Brands", i: ShoppingBag01Icon },
  { n: "Jewellery", i: Diamond02Icon },
  { n: "Luxury Retail", i: CrownIcon },
  { n: "Beauty & Care", i: PerfumeIcon },
  { n: "Apparel", i: TShirtIcon },
  { n: "Logistics", i: TruckDeliveryIcon },
  { n: "Supply Chain", i: Package01Icon },
  { n: "Manufacturing", i: CogIcon },
  { n: "Automobile", i: Car01Icon },
  { n: "Real Estate", i: Home01Icon },
  { n: "Hospitality", i: Hotel01Icon },
  { n: "Infrastructure", i: Building03Icon },
];

const rise = {
  hidden: { opacity: 1, y: 14 }, // slide only: text stays visible so mobile LCP is not held back by a fade
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.2, 0.7, 0.3, 1] as const } }),
};

const hd = { fontFamily: domine.style.fontFamily };

export default function HomeLanding() {
  const [allInd, setAllInd] = useState(false);
  return (
    <main className="bg-white text-[#3b252a] [&_h1]:[font-family:inherit] [&_h2]:[font-family:inherit] [&_h3]:[font-family:inherit]" style={{ fontFamily: "Satoshi, sans-serif" }}>
      <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap" precedence="default" />
      {/* Hero: cinematic. Centred headline, the hiring journey wide underneath and blended into the background, numbers below */}
      <section className="relative overflow-hidden bg-[#feedf0]">
        <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(45% 50% at 15% 10%,rgba(252,217,223,.9) 0%,rgba(252,217,223,0) 70%)" }} />
        <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-white" />
        <div className="pw relative pb-10 pt-[100px] lg:pb-8 lg:pt-[112px]">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-6">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.h1 initial={false} className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#b93743]/20 bg-white/75 px-4 py-2 text-[13px] font-semibold text-[#3b252a] lg:text-[14px]">
            <span aria-hidden className="h-2 w-2 rounded-full bg-[#b93743]" />IT and Non-IT Recruitment for Growing Teams
          </motion.h1>
          <motion.p initial={false} className="mt-6 text-[42px] font-bold leading-[1.05] tracking-[-0.04em] text-[#3b252a] lg:text-[68px]">
            Your next great hire <span style={{ whiteSpace: "nowrap", color: "#b93743" }}>starts here.</span>
          </motion.p>
          <motion.p initial={false} className="mt-6 max-w-[620px] text-[17px] leading-[1.6] text-[#4a3a3d] lg:text-[19px]">
            We help startups and enterprises across India hire for IT, non-IT, leadership and volume roles, with recruiters who know your industry.
          </motion.p>
          <motion.div initial={false} className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link href="/contact" className="rounded-lg bg-[#b93743] px-14 py-2 text-[16px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#9c2d39]">Start Hiring</Link>
            <Link href="/contact?for=join" className="rounded-lg border border-[#b93743] bg-transparent px-14 py-2 text-[16px] font-semibold text-[#b93743] transition hover:-translate-y-0.5 hover:bg-white">Join Us</Link>
          </motion.div>
          </div>
          <div className="relative ml-auto aspect-[816/673] w-full lg:h-[clamp(380px,calc(100svh-260px),660px)] lg:w-auto" style={{ maskImage: "linear-gradient(90deg,transparent,#000 22%,#000 80%,transparent),linear-gradient(transparent,#000 18%,#000 82%,transparent)", maskComposite: "intersect", WebkitMaskComposite: "source-in" }}><Image src="/hero-illustration-red-v4.webp" alt="Hiring across India: matched candidates, shortlists, placements and a live hiring pipeline" fill priority unoptimized className="object-cover mix-blend-multiply" /></div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-y-5 rounded-2xl border border-white/80 bg-white/70 py-5 text-center backdrop-blur md:grid-cols-4 md:text-left">
            {STATS.map((x, i) => (
              <div key={x.l} className={`px-5 lg:px-7 ${i % 2 ? "border-l border-[#3b252a]/10" : ""} ${i === 2 ? "md:border-l md:border-[#3b252a]/10" : ""}`}>
                <p className="text-[#2f3236] text-[26px] font-extrabold leading-none tracking-[-0.02em] lg:text-[32px]"><CountUp value={x.n} /></p>
                <p className="mt-1.5 text-[13px] font-medium text-[#6b5a5d] lg:text-[14px]">{x.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted by */}
      <section className="hm-trusted hm-gap bg-white pb-12 pt-8">
        <h2 className="text-center text-[clamp(16px,1.6vw,19px)] font-semibold"><span className="text-[#8a7a7e]">Trusted by growing businesses across India</span></h2>
        <div className="marquee marquee-mask mt-8 overflow-hidden">
          <div className="animate-marquee flex w-max">
            {[...LOGOS, ...LOGOS].map((f, i) => (
              <div key={i} className="flex h-[72px] shrink-0 items-center px-8">
                {/* no fixed cell width, so the gap between neighbouring logos stays equal */}
                <Image src={`/logo/${f}`} alt={i < LOGOS.length ? `${LOGO_NAME[f]} logo` : ""} width={130} height={46} unoptimized loading="eager" className={`${LOGO_H[f]} w-auto max-w-none object-contain`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomeServices />
      <HomeProof />
      <svg width="0" height="0" className="absolute" aria-hidden><defs><linearGradient id="indGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2707f" /><stop offset="1" stopColor="#c9243f" /></linearGradient></defs></svg>
      {/* Industries */}
      <section id="industries" className="hm-sec hm-gap hm-ind bg-white pb-12 pt-12">
        <div className="hm-wrap mx-auto max-w-[88rem] px-6 text-center lg:px-0">
          <h2 style={hd} className="hm-h2 mt-4 text-[clamp(26px,3vw,36px)] font-semibold">Industries We Hire For</h2>
          <div onMouseLeave={() => canHover() && setAllInd(false)}>
          <p className="hm-sub mt-3 text-[17px] text-[#5a4a4d]">18+ industries, from IT, BFSI and fintech to healthcare, D2C, FMCG and manufacturing.</p>
          <div className="hm-ind-row mt-14 grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-8">
            {[...INDUSTRIES.filter((x) => FEATURED.includes(x.n)).sort((a, b) => FEATURED.indexOf(a.n) - FEATURED.indexOf(b.n)), INDUSTRIES.find((x) => x.n === MOBILE_EXTRA)!].map((x, k) => (
              <motion.div key={x.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (k % 8) * 0.05, duration: 0.5 }} className={`hm-ind-cell group ${x.n === MOBILE_EXTRA ? "lg:hidden" : ""}`}>
                <div className="hm-ind-circle mx-auto grid h-[68px] w-[68px] place-items-center rounded-full bg-[#fdf1f0] transition-all duration-300 group-hover:-translate-y-1.5">
                  <HugeiconsIcon icon={x.i} size={34} className="ind-grad" />
                </div>
                <p className="hm-ind-label mt-3 text-center text-[14px] font-semibold text-[#3b252a]">{x.n}</p>
              </motion.div>
            ))}
            <button type="button" aria-expanded={allInd} onMouseEnter={() => canHover() && setAllInd(true)} onClick={() => setAllInd((v) => !v)} className="flex items-center justify-center gap-1.5 self-start pt-[22px] text-[#3b252a]">
              <span className="text-[22px] font-semibold">+ <span className="max-lg:hidden">{INDUSTRIES.length - FEATURED.length}</span><span className="lg:hidden">{INDUSTRIES.length - FEATURED.length - 1}</span></span><span className="text-[13px] text-[#6b5a5d]">more</span>
            </button>
            {allInd && INDUSTRIES.filter((x) => !FEATURED.includes(x.n)).map((x, k) => (
              <motion.div key={x.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (k % 8) * 0.05, duration: 0.5 }} className={`hm-ind-cell group ${x.n === MOBILE_EXTRA ? "max-lg:hidden" : ""}`}>
                <div className="hm-ind-circle mx-auto grid h-[68px] w-[68px] place-items-center rounded-full bg-[#fdf1f0] transition-all duration-300 group-hover:-translate-y-1.5">
                  <HugeiconsIcon icon={x.i} size={34} className="ind-grad" />
                </div>
                <p className="hm-ind-label mt-3 text-center text-[14px] font-semibold text-[#3b252a]">{x.n}</p>
              </motion.div>
            ))}
            {allInd && (
              <button type="button" onClick={() => setAllInd(false)} className="col-span-full mt-2 justify-self-center rounded-full border border-[#efe6e8] px-6 py-2.5 text-[14px] font-semibold text-[#b93743] lg:hidden">Show less</button>
            )}
          </div>
          </div>
        </div>
      </section>

      <HomePrograms />
      <HomeInsights />
    </main>
  );
}
