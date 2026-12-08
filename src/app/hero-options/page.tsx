import { Domine } from "next/font/google";
import { HugeiconsIcon } from "@hugeicons/react";
import IndiaNetwork from "./IndiaNetwork";
import { Tick02Icon, UserSearch01Icon, Crown03Icon, AddTeamIcon, Briefcase01Icon } from "@hugeicons/core-free-icons";

// Local preview only: options for the Home hero right side. Never push.
export const metadata = { robots: { index: false, follow: false }, title: "Hero options" };

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600"] });
const hd = { fontFamily: domine.style.fontFamily };
const BG = "bg-gradient-to-b from-[#fcd9df] via-[#fde8ec] to-white";

const Left = () => (
  <div>
    <p className="text-[14px] font-semibold text-[#3b252a]">IT and Non-IT Recruitment for Growing Teams</p>
    <p style={hd} className="mt-2 text-[46px] font-semibold leading-[1.2] text-[#3b252a]">Your Next Great Hire<br /><span className="text-[#b93743]">Starts Here.</span></p>
    <p className="mt-5 max-w-[480px] text-[16px] leading-relaxed text-[#3b252a]">We help startups and enterprises across India hire for IT, non-IT, leadership and volume roles, with recruiters who know your industry.</p>
    <div className="mt-6 flex gap-3">
      <span className="rounded-lg bg-gradient-to-r from-[#c0344f] to-[#ee6a76] px-8 py-3.5 text-[14px] font-semibold text-white">Start Hiring</span>
      <span className="rounded-lg border-[1.5px] border-[#b93743] bg-white/70 px-8 py-3.5 text-[14px] font-semibold text-[#b93743]">Join Us</span>
    </div>
  </div>
);
const Label = ({ n, t }: { n: string; t: string }) => (
  <p className="mx-auto max-w-[1200px] px-6 pb-3 pt-12 text-[13px] font-bold uppercase tracking-[0.2em] text-[#b93743]">Option {n}: {t}</p>
);
const Hero = ({ children, center }: { children: React.ReactNode; center?: boolean }) => (
  <section className={`relative mx-auto max-w-[1200px] overflow-hidden rounded-[28px] ${BG}`}>
    <span aria-hidden className="ho-blob left-[45%] top-[-80px] h-[320px] w-[460px] bg-[#f6e3bd]" />
    <div className={`relative grid min-h-[520px] items-center gap-10 px-12 py-14 ${center ? "" : "grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"}`}>{children}</div>
  </section>
);

const CANDS = [
  { n: "Ananya R.", r: "8 yrs, fintech", m: 94 },
  { n: "Karan M.", r: "10 yrs, SaaS", m: 91 },
  { n: "Sneha P.", r: "7 yrs, payments", m: 88 },
];
const STEPS = [
  { i: Briefcase01Icon, t: "Brief shared", d: "Role, team and must-haves agreed" },
  { i: UserSearch01Icon, t: "Search begins", d: "Domain recruiters map the market" },
  { i: AddTeamIcon, t: "Shortlist sent", d: "Screened, relevant profiles only" },
  { i: Crown03Icon, t: "Offer accepted", d: "Joining followed through to day one" },
];
const ROLES = ["Head of Sales", "CTO", "50 Engineers", "CFO", "Product Lead", "HR Director", "Data Scientists", "Plant Head"];

export default function HeroOptions() {
  return (
    <div className="bg-[#f3f0ef] pb-20" style={{ fontFamily: "Satoshi, sans-serif", color: "#3b252a" }}>
      <style>{`
        .ho-blob{position:absolute;border-radius:9999px;filter:blur(80px);opacity:.55;pointer-events:none;animation:ho-d 14s ease-in-out infinite alternate}
        @keyframes ho-d{to{transform:translate(-60px,40px) scale(1.1)}}
        .ho-num{font-family:${domine.style.fontFamily};background:linear-gradient(180deg,#e3c27f,#b08a45);-webkit-background-clip:text;background-clip:text;color:transparent}
        .ho-in{opacity:0;animation:ho-in .7s cubic-bezier(.2,.7,.2,1) forwards}@keyframes ho-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
        .ho-bar{animation:ho-bar 1.6s cubic-bezier(.2,.7,.2,1) forwards;width:0}@keyframes ho-bar{to{width:var(--w)}}
        .ho-run{animation:ho-run 8s linear infinite;height:0}@keyframes ho-run{0%{height:0;opacity:1}80%,92%{height:100%;opacity:1}100%{height:100%;opacity:0}}
        ${STEPS.map((_, i) => `.ho-s${i}{animation:ho-s${i} 8s linear infinite}@keyframes ho-s${i}{0%,${i * 26}%{background:#fff;color:#b93743}${i * 26 + 1}%,92%{background:linear-gradient(135deg,#d9b56f,#b08a45);color:#fff}100%{background:#fff;color:#b93743}}`).join("")}
        .ho-word{animation:ho-word 12s infinite}
        @keyframes ho-word{${ROLES.slice(0, 4).map((_, i) => `${i * 25}%,${i * 25 + 20}%{transform:translateY(-${i * 25}%)}`).join("")}100%{transform:translateY(0)}}
        .ho-float{animation:ho-f 6s ease-in-out infinite alternate}@keyframes ho-f{to{transform:translateY(-10px)}}
      `}</style>

      {/* E: animated pan-India network */}
      <Label n="E" t="Animated India hiring network" />
      <Hero>
        <Left />
        <IndiaNetwork />
      </Hero>

      {/* F and G: AI 3D scenes from OpenArt (watermarked on the Free plan) */}
      <Label n="F" t="AI 3D scene: the chosen one" />
      <Hero>
        <Left />
        <div className="ho-in relative min-w-0"><img src="/hero-ai/ai-chosen.webp" alt="A gold figure chosen from a crowd of crimson figures, linked to floating profile cards" className="w-full [mask-image:radial-gradient(ellipse_at_center,#000_60%,transparent_100%)]" /></div>
      </Hero>

      <Label n="G" t="AI 3D scene: the journey to the golden door" />
      <Hero>
        <Left />
        <div className="ho-in relative min-w-0"><img src="/hero-ai/ai-journey.webp" alt="Small figures walk up crimson platforms from a brief to a glowing gold door" className="w-full [mask-image:radial-gradient(ellipse_at_center,#000_60%,transparent_100%)]" /></div>
      </Hero>

      {/* A: a live shortlist card, shows the product of our work */}
      <Label n="A" t="Live shortlist card" />
      <Hero>
        <Left />
        <div className="relative">
          <div className="ho-in relative rounded-[24px] border border-white/70 bg-white/85 p-6 shadow-[0_30px_60px_-30px_rgba(120,30,50,.45)] backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#b08a45]">Shortlist ready</p>
                <p style={hd} className="mt-1 text-[22px] font-medium">VP Sales, Fintech</p>
              </div>
              <span className="rounded-full bg-[#eaf6ef] px-3 py-1 text-[12px] font-semibold text-[#2f7a52]">Day 6</span>
            </div>
            <div className="mt-5 space-y-3">
              {CANDS.map((c, i) => (
                <div key={c.n} className="ho-in flex items-center gap-3 rounded-2xl border border-[#3b252a]/[0.06] bg-white p-3" style={{ animationDelay: `${0.3 + i * 0.2}s` }}>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[14px] font-semibold text-white" style={{ background: "#b93743" }}>{c.n[0]}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-semibold">{c.n}</p>
                    <p className="text-[13px] text-[#6b5a5d]">{c.r}</p>
                    <div className="mt-1.5 h-1.5 rounded-full bg-[#f3e8ea]"><div className="ho-bar h-full rounded-full bg-gradient-to-r from-[#c9a15a] to-[#ffd99a]" style={{ ["--w" as string]: `${c.m}%`, animationDelay: `${0.6 + i * 0.2}s` }} /></div>
                  </div>
                  <span className="ho-num text-[20px] font-semibold">{c.m}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="ho-float absolute -bottom-6 -left-8 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-20px_rgba(120,30,50,.4)]">
            <span className="grid h-7 w-7 place-items-center rounded-full text-white" style={{ background: "linear-gradient(135deg,#d9b56f,#b08a45)" }}><HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.4} /></span>
            <span className="text-[14px] font-semibold">Offer accepted</span>
          </div>
        </div>
      </Hero>

      {/* B: the hiring journey, a gold line runs down and lights each step */}
      <Label n="B" t="Hiring journey with a running gold line" />
      <Hero>
        <Left />
        <div className="relative mx-auto w-full max-w-[440px] rounded-[24px] bg-white/80 p-7 shadow-[0_30px_60px_-30px_rgba(120,30,50,.4)] backdrop-blur">
          <div className="relative">
            <span className="absolute bottom-6 left-[21px] top-6 w-0.5 bg-[#3b252a]/10" />
            <span className="ho-run absolute left-[21px] top-6 w-0.5 bg-gradient-to-b from-[#c9a15a] to-[#ffd99a] shadow-[0_0_10px_rgba(255,217,154,.8)]" style={{ maxHeight: "calc(100% - 48px)" }} />
            <div className="space-y-6">
              {STEPS.map((s, i) => (
                <div key={s.t} className="relative flex items-center gap-4">
                  <span className={`ho-s${i} grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#c9a15a]/40`}><HugeiconsIcon icon={s.i} size={20} strokeWidth={1.6} /></span>
                  <div>
                    <p style={hd} className="text-[17px] font-medium">{s.t}</p>
                    <p className="text-[14px] text-[#6b5a5d]">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Hero>

      {/* C: no picture, a rotating role line with floating role chips */}
      <Label n="C" t="Rotating roles and floating chips (no picture)" />
      <Hero>
        <Left />
        <div className="relative h-[380px]">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#b08a45]">Currently hiring</p>
            <div className="mt-2 h-[52px] overflow-hidden">
              <div className="ho-word">
                {ROLES.slice(0, 4).map((r) => <p key={r} style={hd} className="h-[52px] text-[40px] font-medium leading-[52px] text-[#b93743]">{r}</p>)}
              </div>
            </div>
          </div>
          {ROLES.slice(4).concat(ROLES.slice(0, 2)).map((r, i) => {
            const pos = [["4%", "6%"], ["62%", "2%"], ["0%", "72%"], ["66%", "78%"], ["30%", "88%"], ["34%", "-2%"]][i];
            return <span key={r + i} className="ho-float absolute rounded-full border border-white bg-white/80 px-4 py-2 text-[14px] font-medium shadow-[0_14px_30px_-18px_rgba(120,30,50,.45)] backdrop-blur" style={{ left: pos[0], top: pos[1], animationDelay: `${i * 0.7}s` }}>{r}</span>;
          })}
        </div>
      </Hero>

      {/* D: centred text, no right side at all, glows and the four solution tiles below */}
      <Label n="D" t="Centred, no picture, solution tiles below" />
      <Hero center>
        <div className="mx-auto max-w-[760px] text-center">
          <p className="text-[14px] font-semibold text-[#3b252a]">IT and Non-IT Recruitment for Growing Teams</p>
          <p style={hd} className="mt-2 text-[52px] font-semibold leading-[1.15] text-[#3b252a]">Your Next Great Hire <span className="text-[#b93743]">Starts Here.</span></p>
          <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-relaxed">We help startups and enterprises across India hire for IT, non-IT, leadership and volume roles, with recruiters who know your industry.</p>
          <div className="mt-6 flex justify-center gap-3">
            <span className="rounded-lg bg-gradient-to-r from-[#c0344f] to-[#ee6a76] px-8 py-3.5 text-[14px] font-semibold text-white">Start Hiring</span>
            <span className="rounded-lg border-[1.5px] border-[#b93743] bg-white/70 px-8 py-3.5 text-[14px] font-semibold text-[#b93743]">Join Us</span>
          </div>
          <div className="mt-10 grid grid-cols-4 gap-3">
            {STEPS.map((s, i) => (
              <div key={s.t} className="ho-in rounded-2xl bg-white/80 p-4 text-left shadow-[0_14px_30px_-20px_rgba(120,30,50,.4)]" style={{ animationDelay: `${0.2 + i * 0.12}s` }}>
                <span className="grid h-9 w-9 place-items-center rounded-xl text-white" style={{ background: "#b93743" }}><HugeiconsIcon icon={s.i} size={18} strokeWidth={1.6} /></span>
                <p className="mt-3 text-[14px] font-semibold">{["Executive Search", "Talent Search", "Volume Hiring", "Employer of Record"][i]}</p>
              </div>
            ))}
          </div>
        </div>
      </Hero>
    </div>
  );
}
