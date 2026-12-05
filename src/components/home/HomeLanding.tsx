"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Domine } from "next/font/google";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BankIcon, Building03Icon, Car01Icon, CogIcon, Coins01Icon, ComputerProgramming01Icon, CorporateIcon, CrownIcon, Diamond02Icon, Factory02Icon, FlashIcon, Home01Icon, Hospital01Icon, Hotel01Icon, Location01Icon, MoneyBag02Icon, Package01Icon, PerfumeIcon, Rocket01Icon, Shield01Icon, ShoppingBag01Icon, ShoppingCart02Icon, StethoscopeIcon, TShirtIcon, TruckDeliveryIcon, UserCheck01Icon, UserGroupIcon, Wallet01Icon,
} from "@hugeicons/core-free-icons";
import { HomeServices, HomeProof, HomePrograms } from "@/components/home/HomeSections";
import { HomeInsights, HomeFaqs } from "@/components/home/HomeMore";
import CountUp from "@/components/CountUp";

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
type IconSvgObject = React.ComponentProps<typeof HugeiconsIcon>["icon"];


// where each stage sits on the hero picture, in percent
const HERO_STAGES = [["Brief", 21, 80], ["Search", 43, 64], ["Shortlist", 63, 50], ["Offer", 82, 37]] as const;

const STATS = [
  // TODO-CLEANUP: 750+ is a stand-in number, replace with the real count before launch
  { n: "750+", l: "Successful hires", i: UserCheck01Icon },
  { n: "25+", l: "Industries served", i: CorporateIcon },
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
const INDUSTRIES: { n: string; i: IconSvgObject }[] = [
  { n: "SaaS & Tech", i: ComputerProgramming01Icon },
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
  { n: "Quick Commerce", i: FlashIcon },
  { n: "Beauty & Care", i: PerfumeIcon },
  { n: "Apparel", i: TShirtIcon },
  { n: "Logistics", i: TruckDeliveryIcon },
  { n: "Supply Chain", i: Package01Icon },
  { n: "Startups", i: Rocket01Icon },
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
  return (
    <main className="bg-white text-[#3b252a] [&_h1]:[font-family:inherit] [&_h2]:[font-family:inherit] [&_h3]:[font-family:inherit]" style={{ fontFamily: "Satoshi, sans-serif" }}>
      <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap" precedence="default" />
      {/* Hero: cinematic. Centred headline, the hiring journey wide underneath and blended into the background, numbers below */}
      <section className="relative overflow-hidden bg-[#feedf0]">
        <style>{`.hm-shine::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.9) 50%,transparent 70%);transform:translateX(-100%);animation:hm-shine 4s ease-in-out infinite}@keyframes hm-shine{60%,100%{transform:translateX(100%)}}@media (prefers-reduced-motion:reduce){.hm-shine::after{display:none}}`}</style>
        <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(40% 40% at 78% 62%,rgba(255,226,170,.35) 0%,rgba(255,226,170,0) 70%),radial-gradient(45% 50% at 15% 10%,rgba(252,217,223,.9) 0%,rgba(252,217,223,0) 70%)" }} />
        <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />
        <div className="pw relative pb-10 pt-[100px] lg:pb-12 lg:pt-[112px]">
          <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-4">
          <div>
          <motion.h1 variants={rise} custom={0} initial="hidden" animate="show" className="hm-shine relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#c9a15a]/50 bg-white/75 px-4 py-2 text-[13px] font-semibold text-[#3b252a] lg:text-[14px]">
            <span aria-hidden className="h-2 w-2 rounded-full bg-[#c9a15a] shadow-[0_0_10px_#ffd99a]" />IT and Non-IT Recruitment for Growing Teams
          </motion.h1>
          <motion.p variants={rise} custom={1} initial="hidden" animate="show" className="mt-6 text-[42px] font-bold leading-[1.05] tracking-[-0.04em] text-[#3b252a] sm:text-[56px] lg:text-[64px]">
            Your next great hire <span style={{ whiteSpace: "nowrap", background: "linear-gradient(90deg,#b93743,#e06b62 55%,#c9a15a)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>starts here.</span>
          </motion.p>
          <motion.p variants={rise} custom={2} initial="hidden" animate="show" className="mt-6 max-w-[540px] text-[17px] leading-[1.6] text-[#4a3a3d] lg:text-[19px]">
            We help startups and enterprises across India hire for IT, non-IT, leadership and volume roles, with recruiters who know your industry.
          </motion.p>
          <motion.div variants={rise} custom={3} initial="hidden" animate="show" className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full px-8 py-4 text-[15px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(185,55,67,.7)] transition-transform hover:-translate-y-0.5 lg:text-[16px]" style={{ background: "linear-gradient(135deg,#b93743,#e06b62)" }}>Start Hiring</Link>
            <Link href="/contact?for=join" className="rounded-full border border-[#b93743]/40 bg-white/60 px-8 py-4 text-[15px] font-semibold text-[#b93743] transition-colors hover:border-[#b93743] hover:bg-white lg:text-[16px]">Join Us</Link>
          </motion.div>
          </div>
          <div className="relative aspect-video w-full lg:scale-[1.12] lg:origin-left">
            <div className="absolute inset-0" style={{ maskImage: "linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(transparent,#000 16%,#000 82%,transparent)", maskComposite: "intersect", WebkitMaskComposite: "source-in" }}><Image src="/hero-journey.webp" alt="Professionals climb from a hiring brief, through search and shortlist, to a glowing gold door" fill priority unoptimized className="object-cover" /></div>
            {HERO_STAGES.map(([t, x, y], i) => (
              <span key={t} className="absolute flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/80 bg-white/85 px-2 py-0.5 text-[10px] font-semibold shadow-[0_10px_24px_-14px_rgba(120,30,50,.5)] sm:px-2.5 sm:py-1 sm:text-[12px]" style={{ left: `${x}%`, top: `${y + 9}%` }}>
                <span className="pm-num font-bold">0{i + 1}</span>{t}
              </span>
            ))}
          </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-y-5 rounded-2xl border border-white/80 bg-white/70 py-5 text-left backdrop-blur md:grid-cols-4">
            {STATS.map((x, i) => (
              <div key={x.l} className={`px-5 lg:px-7 ${i % 2 ? "border-l border-[#3b252a]/10" : ""} ${i === 2 ? "md:border-l md:border-[#3b252a]/10" : ""}`}>
                <p className="pm-num text-[26px] font-extrabold leading-none tracking-[-0.02em] lg:text-[32px]"><CountUp value={x.n} /></p>
                <p className="mt-1.5 text-[13px] font-medium text-[#6b5a5d] lg:text-[14px]">{x.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted by */}
      <section className="hm-trusted bg-[#fffafa] pb-12 pt-20">
        <h2 className="text-center text-[clamp(16px,1.6vw,19px)] font-semibold"><span className="pm-num">Trusted by growing businesses across India</span></h2>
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
      <section id="industries" className="hm-sec hm-ind bg-[#fbf9f9] pb-12 pt-12">
        <div className="hm-wrap mx-auto max-w-[88rem] px-6 text-center pb-14 lg:px-0">
          <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-[#b93743]">Industries</p>
          <h2 style={{ ...hd, color: "#2f3236" }} className="hm-h2 mt-3 text-[clamp(26px,3vw,36px)] font-semibold">Where we hire</h2>
          <p className="hm-sub mt-3 text-[17px] text-[#5a4a4d]">24 industries, from fintech and BFSI to D2C, FMCG and manufacturing.</p>
          <div className="hm-pad mx-auto mt-10 flex flex-wrap justify-center gap-2.5">
            {INDUSTRIES.map((x, k) => (
              <motion.span key={x.n} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -15% 0px" }} transition={{ delay: (k % 8) * 0.04, duration: 0.45 }} className="pm-chip inline-flex items-center gap-2 rounded-full border border-[#efe6e8] bg-white px-4 py-2 text-[14px] text-[#3a2c30]">
                <HugeiconsIcon icon={x.i} size={16} className="text-[#b93743]" />{x.n}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      <HomePrograms />
      <HomeInsights />
      <HomeFaqs />
    </main>
  );
}
