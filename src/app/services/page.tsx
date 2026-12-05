import { HomeFaqs } from "@/components/home/HomeMore";
import Link from "next/link";
import { Domine } from "next/font/google";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Rocket01Icon, ChartIncreaseIcon, Building03Icon, UserGroup03Icon, BankIcon, CreditCardIcon, ComputerIcon, ShoppingCart01Icon,
  ShoppingBag01Icon, Diamond01Icon, Hospital01Icon, Factory01Icon, DeliveryTruck01Icon, Building06Icon,
  Globe02Icon, UserStar01Icon, Target02Icon, Resize01Icon, AiBrain01Icon, Agreement01Icon, Tick02Icon,
} from "@hugeicons/core-free-icons";
import Reveal from "@/components/Reveal";
import LogoMarquee from "@/components/LogoMarquee";
import SolutionExplorer from "@/components/services/SolutionExplorer";

// Local preview only. Solutions rebuilt with its own look (explorer, maroon process band, editorial rows). Live /services is untouched.
export const metadata = {
  robots: { index: false, follow: false },
  title: "Recruitment Services in India | Hireginie Talent Cloud",
  description:
    "IT and non-IT recruitment, executive search, volume hiring, Recruiter on Demand, Employer of Record, discreet reference checks and POSH compliance support from Hireginie Talent Cloud.",
};

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600"] });
const hd = { fontFamily: domine.style.fontFamily };

const RED = "#b93743", WINE = "#b93743", INK = "#3b252a", SOFT = "#6b5a5d";
const MAROON = "radial-gradient(45% 90% at 85% 40%,rgba(224,107,98,.45) 0%,rgba(224,107,98,0) 70%),radial-gradient(50% 90% at 10% 10%,rgba(185,55,67,.55) 0%,rgba(185,55,67,0) 70%),linear-gradient(135deg,#3b1020 0%,#5a1a2c 55%,#7a2434 100%)";

// One quiet eyebrow style for every section: a short rule and small caps in the accent.
const EYEBROW = "eb text-[12px] font-semibold uppercase tracking-[0.2em]";
const H2 = "ttl text-[28px] font-medium leading-[1.15] lg:text-[36px]";
const SEC = "py-12 lg:py-[64px]";
const SEC_LG = "py-16 lg:py-[96px]"; // only the seven solutions keep the big spacing
const LINE = "border-[#3b252a]/[0.08]";

const NEEDS = [
  { t: "a specialist", h: "#talent-search" },
  { t: "a leader", h: "#executive-search" },
  { t: "more recruiters", h: "#recruiter-on-demand" },
  { t: "a whole team", h: "#volume-hiring" },
  { t: "payroll support", h: "#employer-of-record" },
  { t: "a reference check", h: "#reference-checks" },
];

const STEPS = [
  { t: "Discover", d: "Your business, role and timelines" },
  { t: "Strategise", d: "Talent pools and channels" },
  { t: "Source", d: "Engage relevant people" },
  { t: "Screen", d: "Go beyond the résumé" },
  { t: "Shortlist", d: "Profiles that count" },
  { t: "Coordinate", d: "Interviews and feedback" },
  { t: "Onboard", d: "Offer to joining" },
];

const ADVANTAGES = [
  { icon: Globe02Icon, t: "Collaborative sourcing", d: "A nationwide network widens every search beyond conventional channels." },
  { icon: UserStar01Icon, t: "Domain-led recruiters", d: "Industry-focused people who understand your market and your roles." },
  { icon: Target02Icon, t: "Precision over volume", d: "Relevant candidates, not a flood of résumés." },
  { icon: Resize01Icon, t: "Flexible as you grow", d: "Solutions that adapt to your hiring volume and business stage." },
  { icon: AiBrain01Icon, t: "Technology with judgement", d: "Tools for speed, with human understanding at the centre." },
  { icon: Agreement01Icon, t: "Shared success", d: "Accountability, clear communication and lasting relationships." },
];

const PARTNERS = [
  { t: "Startups", tag: "Build your foundation.", icon: Rocket01Icon },
  { t: "Growing businesses", tag: "Build for your next stage.", icon: ChartIncreaseIcon },
  { t: "Established enterprises", tag: "Build with precision.", icon: Building03Icon },
  { t: "HR and TA teams", tag: "Extend your capabilities.", icon: UserGroup03Icon },
];

const INDUSTRIES = [
  { t: "Banking & Financial Services", d: "Banking, insurance, NBFCs and investment advisory", icon: BankIcon },
  { t: "FinTech, WealthTech & InsurTech", d: "Digital financial products and experiences", icon: CreditCardIcon },
  { t: "Technology & SaaS", d: "Software, product companies and digital platforms", icon: ComputerIcon },
  { t: "E-commerce & Quick Commerce", d: "Online marketplaces and fast commerce", icon: ShoppingCart01Icon },
  { t: "Consumer Brands & FMCG", d: "Beauty, personal care, lifestyle and apparel", icon: ShoppingBag01Icon },
  { t: "D2C & Luxury Retail", d: "Direct-to-consumer brands, jewellery and premium retail", icon: Diamond01Icon },
  { t: "Healthcare & HealthTech", d: "Healthcare services and medical technology", icon: Hospital01Icon },
  { t: "Manufacturing & Automotive", d: "Industrial products and automotive", icon: Factory01Icon },
  { t: "Logistics & Supply Chain", d: "Logistics, distribution and supply chain operations", icon: DeliveryTruck01Icon },
  { t: "Real Estate & Infrastructure", d: "Real estate, hospitality, infrastructure and events", icon: Building06Icon },
];

const FAQ = [
  { q: "Do you recruit for both IT and non-IT positions?", a: "Yes. We hire across technology and non-technology functions, including specialist, operational, managerial and leadership roles." },
  { q: "Do you provide recruitment services across India?", a: "Yes. Our fully remote model lets us support hiring across cities, industries and locations throughout India." },
  { q: "How quickly can you share candidate profiles?", a: "It depends on the role, seniority and talent availability. We agree expected timelines with you at the start of the engagement." },
  { q: "Can you handle confidential leadership hiring?", a: "Yes. Our executive search practice supports discreet leadership recruitment, including senior management and CXO mandates." },
  { q: "How much do your recruitment services cost?", a: "It depends on the service, hiring requirements and scope of work. Speak with our team for a proposal that fits your needs." },
  { q: "How do we get started?", a: "Book a consultation or share your hiring requirements. We will recommend an approach and agree next steps." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", name: "Recruitment Services | Hireginie Talent Cloud", inLanguage: "en-IN" },
    { "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

export default function Solutions() {
  return (
    <div className="page-scale bg-white" style={{ fontFamily: "Satoshi, sans-serif", color: INK }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <style>{`
        .ttl{letter-spacing:-.02em}
        .kw{font-family:${domine.style.fontFamily} !important;font-style:italic;color:${WINE};font-weight:400}
        .eb{display:inline-flex;align-items:center;gap:12px;color:${RED}}
                .svc{scroll-margin-top:110px}
        .sv-in{opacity:0;transform:translateY(14px);animation:sv-in .9s cubic-bezier(.2,.7,.2,1) forwards}
        @keyframes sv-in{to{opacity:1;transform:none}}
        .sv-need{position:relative;transition:color .3s ease}
        .sv-need::after{content:"";position:absolute;left:0;right:0;bottom:-3px;height:1px;background:currentColor;opacity:.25;transition:opacity .3s ease}
        .sv-need:hover{color:${RED}}.sv-need:hover::after{opacity:1}
        .sv-row{transition:padding .35s ease}.sv-row:hover{padding-left:12px}
        .sv-card{transition:transform .4s cubic-bezier(.2,.7,.2,1),box-shadow .4s ease,border-color .4s ease}
        .sv-card:hover{transform:translateY(-4px);border-color:rgba(185,55,67,.18);box-shadow:0 1px 2px rgba(59,37,42,.04),0 24px 48px -28px rgba(59,37,42,.3)}
        .sv-ind{transition:background .3s ease,color .3s ease}.sv-ind:hover{background:#fbf6f6;color:${RED}}
        .sv-glow{position:absolute;border-radius:9999px;filter:blur(80px);pointer-events:none;animation:sv-drift 16s ease-in-out infinite alternate}
        @keyframes sv-drift{to{transform:translate(40px,24px) scale(1.12)}}
        .sv-gold{background:linear-gradient(90deg,#c9a15a,#ffd99a,#c9a15a);background-size:200% 100%;animation:sv-shine 4s linear infinite}
        @keyframes sv-shine{to{background-position:-200% 0}}
        .sv-line{background:linear-gradient(${RED},${RED}) no-repeat 0 100%/0 2px;animation:sv-line 1.1s .6s ease forwards}
        @keyframes sv-line{to{background-size:100% 2px}}
        .sv-ico{background:linear-gradient(135deg,#b93743,#e06b62);color:#fff;box-shadow:0 10px 22px -10px rgba(185,55,67,.6);transition:transform .4s cubic-bezier(.2,.7,.2,1)}
        .sv-tile{position:relative;overflow:hidden;background:linear-gradient(180deg,#fff 0%,#fffafa 100%);border:1px solid rgba(185,55,67,.10);box-shadow:0 1px 2px rgba(59,37,42,.04),0 14px 30px -22px rgba(59,37,42,.25);transition:transform .45s cubic-bezier(.2,.7,.2,1),box-shadow .45s ease,border-color .45s ease}
        .sv-tile::before{content:"";position:absolute;left:0;top:0;height:2px;width:0;background:linear-gradient(90deg,#c9a15a,#ffd99a);transition:width .6s cubic-bezier(.2,.7,.2,1)}
        .sv-tile:hover{transform:translateY(-5px);border-color:rgba(201,161,90,.45);box-shadow:0 1px 2px rgba(59,37,42,.04),0 26px 50px -26px rgba(185,55,67,.38)}
        .sv-tile:hover::before{width:100%}.sv-tile:hover .sv-ico{transform:scale(1.08) rotate(-4deg)}
        .sv-num{font-family:${domine.style.fontFamily};background:linear-gradient(180deg,#d9b56f,#b08a45);-webkit-background-clip:text;background-clip:text;color:transparent}
        .sv-chipi{transition:all .35s ease}.sv-chipi .sv-ci{transition:all .35s ease}
        .sv-chipi:hover{transform:translateY(-3px);border-color:rgba(185,55,67,.3);box-shadow:0 16px 30px -20px rgba(185,55,67,.45);color:${RED}}
        .sv-chipi:hover .sv-ci{background:linear-gradient(135deg,#b93743,#e06b62);color:#fff}
        @media (prefers-reduced-motion:reduce){.sv-in,.sv-glow,.sv-gold{animation:none;opacity:1;transform:none}.sv-line{animation:none;background-size:100% 2px}}
      `}</style>

      {/* Hero: quiet, centred, generous whitespace */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#fbf5f5] to-white py-10 lg:py-[52px]">
        <span aria-hidden className="sv-glow left-[8%] top-[-120px] h-[320px] w-[420px] bg-[#f3cfd4] opacity-70" />
        <span aria-hidden className="sv-glow bottom-[-160px] right-[8%] h-[320px] w-[420px] bg-[#f6e3bd] opacity-70" style={{ animationDelay: "-7s" }} />
        <div className="pw relative text-center">
          <p className={`sv-in ${EYEBROW}`}>Our solutions</p>
          <h1 style={{ ...hd, animationDelay: ".1s" }} className="sv-in ttl mx-auto mt-4 max-w-[900px] text-[36px] font-medium leading-[1.08] lg:text-[54px]">
            The right talent. <span className="kw sv-line">The right direction.</span>
          </h1>
          <p style={{ color: SOFT, animationDelay: ".2s" }} className="sv-in mx-auto mt-4 max-w-[560px] text-[16px] leading-[1.7] lg:text-[17px]">
            Recruitment services for IT and non-IT hiring across India, from one critical hire to a whole new team.
          </p>
          <div style={{ animationDelay: ".3s" }} className="sv-in mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <Link href="/contact" className="rounded-lg bg-[#b93743] px-7 py-3.5 text-[15px] font-medium text-white shadow-[0_12px_28px_-14px_rgba(185,55,67,.7)] transition hover:-translate-y-0.5 hover:bg-[#9c2d39]">Book a consultation</Link>
            <a href="#solutions" className="group text-[15px] font-medium">See all solutions <span className="inline-block transition group-hover:translate-x-1">&rarr;</span></a>
          </div>
          <p style={{ animationDelay: ".4s", color: SOFT }} className="sv-in mx-auto mt-6 flex max-w-[760px] flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[15px] leading-[1.8]">
            <span style={hd} className="italic text-[#3b252a]">I need</span>
            {NEEDS.map((n, i) => (
              <span key={n.t} className="inline-flex items-center gap-3 whitespace-nowrap">
                <a href={n.h} className="sv-need">{n.t}</a>
                {i < NEEDS.length - 1 && <span aria-hidden className="opacity-40">/</span>}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* Solutions explorer */}
      <section id="solutions" className={`svc border-t ${LINE} bg-[#faf8f7] ${SEC_LG}`}>
        <div className="pw">
          <Reveal>
            <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className={EYEBROW}>Seven solutions</p>
                <h2 style={hd} className={`${H2} mt-4`}>Different hiring needs. <span className="kw">Dedicated solutions.</span></h2>
              </div>
              <p className="max-w-[400px] text-[16px] leading-[1.75]" style={{ color: SOFT }}>We understand your business before we search for your people. Pick a need to see how we help.</p>
            </div>
          </Reveal>
          <SolutionExplorer hd={hd} />
          <Reveal>
            <p className="mt-10 text-center text-[15px]" style={{ color: SOFT }}>
              Not sure which fits? <Link href="/contact" className="font-medium text-[#b93743] hover:underline">Tell us the goal and we will suggest an approach &rarr;</Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Process: maroon band. A gold line runs across the fixed steps and lights each one as it passes (8s loop). */}
      <section className="relative overflow-hidden py-10 text-white lg:py-[48px]" style={{ background: MAROON }}>
        <style>{`
          .pr-dot{border-color:rgba(255,255,255,.2);background:#4a1526;color:#fff}
          .pr-fill{width:0;animation:pr-fill 8s linear infinite}
          @keyframes pr-fill{0%{width:0;opacity:1}75%{width:86%;opacity:1}90%{width:86%;opacity:1}100%{width:86%;opacity:0}}
          ${STEPS.map((_, i) => `.pr-d${i}{animation:pr-d${i} 8s linear infinite}@keyframes pr-d${i}{0%${i ? `,${i * 12.5 - 0.5}%` : ""}{border-color:rgba(255,255,255,.2);background:#4a1526;color:#fff;box-shadow:none}${i * 12.5}%,90%{border-color:#e8c27a;background:#e8c27a;color:#3b1020;box-shadow:0 0 0 6px rgba(232,194,122,.18)}100%{border-color:rgba(255,255,255,.2);background:#4a1526;color:#fff;box-shadow:none}}`).join("")}
          @media (prefers-reduced-motion:reduce){.pr-fill{display:none}${STEPS.map((_, i) => `.pr-d${i}`).join(",")}{animation:none}}
        `}</style>
        <div className="pw relative">
          <Reveal>
            <div className="text-center">
              <p className={EYEBROW} style={{ color: "#ffc9a8" }}>Clarity at every step</p>
              <h2 style={{ ...hd, color: "#fff" }} className="ttl mt-3 text-[24px] font-medium leading-[1.2] lg:text-[30px]">From understanding your vision <span className="kw" style={{ color: "#ffc9a8" }}>to finding your people.</span></h2>
            </div>
          </Reveal>
          <ol className="relative mt-8 grid gap-4 lg:grid-cols-7 lg:gap-4">
            <span aria-hidden className="absolute left-[7%] right-[7%] top-[18px] hidden h-px bg-white/20 lg:block" />
            <span aria-hidden className="pr-fill absolute left-[7%] top-[17.5px] hidden h-[2px] rounded-full bg-gradient-to-r from-[#c9a15a] to-[#ffd99a] shadow-[0_0_10px_rgba(255,217,154,.6)] lg:block" />
            {STEPS.map((s, i) => (
              <li key={s.t} className="relative flex items-center gap-4 lg:flex-col lg:items-center lg:text-center">
                <span style={hd} className={`pr-dot pr-d${i} grid h-9 w-9 shrink-0 place-items-center rounded-full border text-[12px] tracking-wide`}>{String(i + 1).padStart(2, "0")}</span>
                <div className="lg:mt-3">
                  <h3 style={{ ...hd, color: "#fff" }} className="ttl text-[16px] font-medium">{s.t}</h3>
                  <p className="mt-0.5 text-[13px] leading-[1.5] text-[#f6d9de]/80">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Advantages: centred heading, 3 x 2 cards below; cards with gold numbers, a faint icon watermark and a gold glow that moves card to card. */}
      <section className={`relative overflow-hidden ${SEC}`}>
        <style>{`
          .ad{position:relative;overflow:hidden;border-radius:22px;padding:24px;transition:transform .45s cubic-bezier(.2,.7,.2,1),box-shadow .45s ease}
          .ad:hover{transform:translateY(-4px)}
          @media (max-width:639px){.ad{padding:18px}.ad .sv-num{font-size:22px}.ad h3{margin-top:10px}.ad-mark{width:80px;height:80px}}
          .ad-w{background:radial-gradient(90% 70% at 0% 0%,rgba(255,217,154,.16) 0%,rgba(255,217,154,0) 60%),linear-gradient(160deg,#fff 0%,#fff 50%,#fcefef 100%);border:1px solid rgba(185,55,67,.10);box-shadow:0 1px 2px rgba(59,37,42,.04);animation:ad-lift 9s ease-in-out infinite}
          .ad-w::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;background:linear-gradient(135deg,#e8c27a,#ffd99a,#c9a15a);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;opacity:0;pointer-events:none;animation:ad-glow 9s ease-in-out infinite;animation-delay:inherit}
          @keyframes ad-glow{0%,100%{opacity:0}7%,13%{opacity:1}22%{opacity:0}}
          @keyframes ad-lift{0%,100%{box-shadow:0 1px 2px rgba(59,37,42,.04)}7%,13%{box-shadow:0 22px 44px -26px rgba(201,161,90,.75)}22%{box-shadow:0 1px 2px rgba(59,37,42,.04)}}
          .ad-w:hover{box-shadow:0 24px 46px -28px rgba(185,55,67,.4)}
          @media (prefers-reduced-motion:reduce){.ad-w,.ad-w::after{animation:none}}
          .ad-mark{position:absolute;right:-14px;bottom:-14px;color:rgba(185,55,67,.11);transition:transform .6s cubic-bezier(.2,.7,.2,1),color .4s ease}
          .ad:hover .ad-mark{transform:rotate(-8deg) scale(1.08);color:rgba(185,55,67,.2)}
        `}</style>
        <div className="pw relative">
          <Reveal>
            <div className="mx-auto max-w-[760px] text-center">
              <p className={EYEBROW}>What makes us different</p>
              <h2 style={hd} className={`${H2} mt-4`}>Greater reach. Deeper expertise. <span className="kw">Better hiring conversations.</span></h2>
            </div>
          </Reveal>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((a, i) => (
            <Reveal key={a.t} delay={i * 0.05}>
              <div className="ad ad-w h-full" style={{ animationDelay: `${i * 1.5}s` }}>
                <HugeiconsIcon icon={a.icon} size={110} strokeWidth={1.2} className="ad-mark" aria-hidden />
                <span className="sv-num text-[28px] leading-none" style={hd}>{String(i + 1).padStart(2, "0")}</span>
                <h3 style={hd} className="ttl relative mt-5 text-[19px] font-medium">{a.t}</h3>
                <p className="relative mt-1.5 text-[14.5px] leading-[1.6]" style={{ color: SOFT }}>{a.d}</p>
              </div>
            </Reveal>
          ))}
          </div>
        </div>
      </section>

      {/* Who we partner with: statement left, gold-tick checklist right (option C) */}
      <section className={SEC}>
        <div className="pw">
          <div className="grid items-center gap-12 rounded-[28px] bg-white lg:grid-cols-[0.9fr_1.4fr]">
            <Reveal>
              <div>
                <p className={EYEBROW}>Every stage of growth</p>
                <h2 style={hd} className={`${H2} mt-4`}>Wherever you are headed, <span className="kw">the right people take you further.</span></h2>
                <p className="mt-4 max-w-[380px] text-[15px] leading-[1.7]" style={{ color: SOFT }}>From a first hire to a full department, we shape the search around where your business is today.</p>
              </div>
            </Reveal>
            <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {PARTNERS.map((p, i) => (
                <Reveal key={p.t} delay={i * 0.05}>
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-white" style={{ background: "linear-gradient(135deg,#d9b56f,#b08a45)" }}><HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.2} /></span>
                    <div>
                      <h3 style={hd} className="text-[17px] font-medium">{p.t}</h3>
                      <p className="mt-1 text-[14px] leading-[1.55]" style={{ color: SOFT }}>{p.tag}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Industries: centred heading, full-width 5 x 2 grid of small cards */}
      <section className={SEC}>
        <div className="pw">
          <Reveal>
            <div className="mx-auto max-w-[760px] text-center">
              <p className={EYEBROW}>Industries we hire for</p>
              <h2 style={hd} className={`${H2} mt-4`}>Every industry is different. <span className="kw">We hire accordingly.</span></h2>
              <p className="mx-auto mt-4 max-w-[520px] text-[16px] leading-[1.7]" style={{ color: SOFT }}>Recruiters who know the language, the talent pools and the pace of your sector.</p>
            </div>
          </Reveal>
          <div className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5 lg:gap-4">
            {INDUSTRIES.map((x, i) => (
              <Reveal key={x.t} delay={i * 0.03}>
                <div className="sv-chipi h-full rounded-2xl border border-[#b93743]/10 bg-white p-4 shadow-[0_1px_2px_rgba(59,37,42,.04)] lg:p-5">
                  <span className="sv-ci grid h-10 w-10 place-items-center rounded-xl bg-[#fbf0f1] text-[#b93743]"><HugeiconsIcon icon={x.icon} size={19} strokeWidth={1.6} /></span>
                  <span className="mt-3 block text-[15px] font-medium leading-tight">{x.t}</span>
                  <span className="mt-1 block text-[12.5px] leading-snug" style={{ color: SOFT }}>{x.d}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust. 95% retention stays hidden until confirmed. */}
      <section className={`border-t ${LINE} ${SEC}`}>
        <div className="pw">
          <div className="mx-auto max-w-[860px] text-center">
            <p className={EYEBROW}>Trusted across industries</p>
            <h2 style={hd} className={`${H2} mt-4`}>Great partnerships are built <span className="kw">on shared success.</span></h2>
          </div>
          <div className="mt-8"><LogoMarquee /></div>
        </div>
      </section>

      <HomeFaqs items={FAQ} />
    </div>
  );
}
