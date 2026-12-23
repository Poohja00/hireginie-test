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

// One quiet eyebrow style for every section: a short rule and small caps in the accent.
const EYEBROW = "eb text-[13px] font-semibold uppercase tracking-[0.2em]";
const H2 = "ttl text-[28px] font-medium leading-[1.15] lg:text-[36px]";
const SEC = "py-8 lg:py-[40px]";
const SEC_LG = "py-10 lg:py-[56px]";
const LINE = "border-[#3b252a]/[0.08]";

const NEEDS = [
  { t: "a specialist", h: "#talent-search" },
  { t: "a leader", h: "#executive-search" },
  { t: "more recruiters", h: "#recruiter-on-demand" },
  { t: "a whole team", h: "#volume-hiring" },
  { t: "payroll support", h: "#employer-of-record" },
  { t: "a reference check", h: "#reference-checks" },
];

const HERO_CARDS = [
  { t: "Strategic talent search", d: "Finding and engaging the right people for the roles that matter most to your business." },
  { t: "Hiring advisory", d: "Guidance on the role, the talent available and the best approach to hiring for it." },
  { t: "Recruitment solutions", d: "High-impact recruitment support, shaped around what your organization needs." },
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
        .kwb{font-family:${domine.style.fontFamily} !important;font-style:normal;color:#4D6D8A;font-weight:400}
        .kw{font-family:${domine.style.fontFamily} !important;font-style:italic;color:#b93743;font-weight:400}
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
        .sv-gold{background:linear-gradient(90deg,#b93743,#b93743,#b93743);background-size:200% 100%;animation:sv-shine 4s linear infinite}
        @keyframes sv-shine{to{background-position:-200% 0}}
        .sv-line{background:linear-gradient(${RED},${RED}) no-repeat 0 100%/0 2px;animation:sv-line 1.1s .6s ease forwards}
        @keyframes sv-line{to{background-size:100% 2px}}
        .sv-ico{background:#b93743;color:#fff;box-shadow:0 10px 22px -10px rgba(185,55,67,.6);transition:transform .4s cubic-bezier(.2,.7,.2,1)}
        .sv-tile{position:relative;overflow:hidden;background:linear-gradient(180deg,#fff 0%,#fffafa 100%);border:1px solid rgba(185,55,67,.10);box-shadow:0 1px 2px rgba(59,37,42,.04),0 14px 30px -22px rgba(59,37,42,.25);transition:transform .45s cubic-bezier(.2,.7,.2,1),box-shadow .45s ease,border-color .45s ease}
        .sv-tile::before{content:"";position:absolute;left:0;top:0;height:2px;width:0;background:linear-gradient(90deg,#b93743,#b93743);transition:width .6s cubic-bezier(.2,.7,.2,1)}
        .sv-tile:hover{transform:translateY(-5px);border-color:rgba(185,55,67,.45);box-shadow:0 1px 2px rgba(59,37,42,.04),0 26px 50px -26px rgba(185,55,67,.38)}
        .sv-tile:hover::before{width:100%}.sv-tile:hover .sv-ico{transform:scale(1.08) rotate(-4deg)}
        .sv-num{font-family:${domine.style.fontFamily};background:linear-gradient(180deg,#b93743,#b93743);-webkit-background-clip:text;background-clip:text;color:transparent}
        .sv-chipi{transition:all .35s ease}.sv-chipi .sv-ci{transition:all .35s ease}
        .sv-chipi:hover{transform:translateY(-3px);border-color:rgba(185,55,67,.3);box-shadow:0 16px 30px -20px rgba(185,55,67,.45);color:${RED}}
        .sv-chipi:hover .sv-ci{background:#b93743;color:#fff}
        @media (prefers-reduced-motion:reduce){.sv-in,.sv-glow,.sv-gold{animation:none;opacity:1;transform:none}.sv-line{animation:none;background-size:100% 2px}}
      `}</style>

      {/* Hero: quiet, centred, generous whitespace */}

      {/* Hero */}
      <section className="pb-6 pt-10 md:pt-[72px] lg:pt-[96px]">
        <div className="pw text-center">
          <Reveal>
            <h1 className="mx-auto max-w-[1000px] text-[36px] font-bold leading-[1.1] tracking-[-0.02em] !text-[#555] lg:text-[56px]">Hire people who stay &amp; grow.</h1>
            <p className="mx-auto mt-5 max-w-[680px] text-[17px] leading-[1.6] text-[#555] lg:text-[20px]">Anyone can send you resumes. We find the people who fit your role, your team and your next stage of growth.</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-[16px] font-medium">
              <a href="#talent-search-advisory" className="text-[#b93743] hover:underline">Talent Search &amp; Advisory &rarr;</a>
              <a href="#hireginie-ai" className="text-[#555] hover:underline">Hireginie.ai &rarr;</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Talent Search & Advisory */}
      <section id="talent-search-advisory" className="svc pb-10 pt-12 lg:pb-[56px] lg:pt-[72px]">
        <div className="pw">
          <Reveal>
            <h2 style={hd} className="mx-auto max-w-[900px] text-center text-[28px] font-medium leading-[1.15] text-[#3b252a] lg:text-[40px]">Talent Search &amp; Advisory</h2>
            <p className="mx-auto mt-4 max-w-[640px] text-center text-[16px] leading-[1.6] text-[#555] lg:text-[19px]">Strategic search and high-impact recruitment that drives growth, innovation and long-term success.</p>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-8">
            {HERO_CARDS.map((c, i) => (
              <Reveal key={c.t} delay={i * 0.06} className="h-full">
                <div className="h-full rounded-t-2xl border-t-2 border-[#b93743]/70 bg-[#fdfcfc] p-6 shadow-[0_18px_30px_-26px_rgba(59,37,42,0.25)]">
                  <h3 style={hd} className="text-[20px] font-medium leading-snug text-[#3b252a] lg:text-[22px]">{c.t}</h3>
                  <p className="mt-4 text-[16px] leading-[1.6] text-[#555] lg:text-[17px]">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="solutions" className={`svc bg-white ${SEC}`}>
        <div className="pw">
          <Reveal>
            <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <h2 className={H2}>Different hiring needs. <span className="kwb">Dedicated solutions.</span></h2>
              <p className="max-w-[400px] text-[16px] leading-[1.75]" style={{ color: SOFT }}>We understand your business before we search for your people. Reach out and we will walk you through the rest.</p>
            </div>
          </Reveal>
          <SolutionExplorer hd={hd} />
        </div>
      </section>

      {/* The other two businesses */}
      <section className={SEC}>
        <div className="pw">
          <div className="grid gap-4 md:grid-cols-2 lg:gap-8">
            <div id="hireginie-ai" className="svc rounded-2xl bg-gradient-to-b from-white to-[#fff6f7] p-7 text-center lg:p-10">
              <span className="inline-block rounded-lg border border-[#b93743]/40 px-4 py-1.5 text-[13px] font-semibold text-[#b93743]">Coming Soon</span>
              <h2 style={hd} className="mt-5 text-[26px] font-medium text-[#3b252a] lg:text-[32px]">Hireginie.ai</h2>
              <p className="mx-auto mt-3 max-w-[460px] text-[16px] leading-[1.65] text-[#555]">Our AI First Talent Marketplace. An AI-powered platform that brings businesses, talent and partners together for faster hiring and seamless collaboration.</p>
            </div>
            <div className="rounded-2xl bg-gradient-to-b from-white to-[#fff6f7] p-7 text-center lg:p-10">
              <span className="inline-block rounded-lg border border-[#4D6D8A]/40 px-4 py-1.5 text-[13px] font-semibold text-[#4D6D8A]">Programs</span>
              <h2 style={hd} className="mt-5 text-[26px] font-medium text-[#3b252a] lg:text-[32px]">Recruiter Academy</h2>
              <p className="mx-auto mt-3 max-w-[460px] text-[16px] leading-[1.65] text-[#555]">Empowering underrepresented talent, including women and the specially abled, to build recruitment careers.</p>
              <Link href="/programs" className="mt-4 inline-block text-[15px] font-medium text-[#b93743] hover:underline">Explore programs &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust. 95% retention stays hidden until confirmed. */}
      <section className={`border-t ${LINE} bg-white ${SEC}`}>
        <div className="pw">
          <div className="mx-auto max-w-[860px] text-center">
            <p className={EYEBROW}>Trusted across industries</p>
            <h2 className={`${H2} mt-4`}>Great partnerships are built <span className="kw">on shared success.</span></h2>
          </div>
          <div className="mt-8"><LogoMarquee /></div>
        </div>
      </section>

    </div>
  );
}
