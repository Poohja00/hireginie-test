import Link from "next/link";
import { Domine } from "next/font/google";
import Reveal from "@/components/Reveal";
import TeamMeeting from "@/components/about/TeamMeeting";
import Leaders from "@/components/about/Leaders";
import StepsSlider from "@/components/about/StepsSlider";
import LogoMarquee from "@/components/LogoMarquee";
import { HugeiconsIcon } from "@hugeicons/react";
import { Home01Icon, Rocket01Icon } from "@hugeicons/core-free-icons";
import WarmHero from "@/components/about/WarmHero";

// Local preview only. Warm About with a small hero and brand-complementing tints. Live /about is untouched.
export const metadata = {
  robots: { index: false, follow: false },
  title: "About Hireginie Talent Cloud | Recruitment Firm in India",
};

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600"] });
const hd = { fontFamily: domine.style.fontFamily };

// Brand crimson, with gold and teal as its warm complements. Tints keep it soft.
const RED = "#b93743", GOLD = "#a8853f", TEAL = "#316B64", INK = "#3b252a", SOFT = "#6b5a5d";
const TINT = { rose: "#fdeef0", gold: "#faf3e4", teal: "#e9f3f1" };

const EYEBROW = "eb text-[12px] font-semibold uppercase tracking-[0.18em]";
const H2 = "ttl text-[30px] font-medium leading-[1.15] lg:text-[42px]";
const SEC = "py-14 lg:py-[80px]";
const SOFTBG = "bg-[radial-gradient(70%_60%_at_50%_0%,#fdf1f2_0%,rgba(253,241,242,0)_70%)] bg-[#fcfafa]";
const CARD = "card rounded-[20px] border border-[#3b252a]/[0.07] bg-white";

const DRIVES = [
  { t: "Business excellence", d: "Lasting value through strategic talent solutions and trusted partnerships.", c: RED, bg: TINT.rose },
  { t: "Human potential", d: "Seeing capability beyond conventional backgrounds and career paths.", c: GOLD, bg: TINT.gold },
  { t: "Intelligent recruitment", d: "Technology, industry knowledge and human judgement, working together.", c: TEAL, bg: TINT.teal },
];

const SERVICES = ["Talent Acquisition", "Executive Search", "Volume Hiring", "Recruiter on Demand", "Employer of Record", "Reference Checks", "POSH Compliance"];

const VALUES = [
  { t: "Candidates are people.", d: "Every candidate deserves respect, clarity and consideration.", c: RED },
  { t: "Own the outcome.", d: "We communicate openly and follow through on commitments.", c: GOLD },
  { t: "Inclusive by design.", d: "We see capability beyond geography, background and career gaps.", c: TEAL },
  { t: "Better together.", d: "Individual growth strengthens the whole team.", c: RED },
  { t: "Success is shared.", d: "Clients, candidates and colleagues grow together.", c: GOLD },
];

const PROGRAMS = [
  { id: "beyond-bias", icon: Home01Icon, tag: "Free · 3 months", t: "Beyond Bias Program", d: "Free remote training for homemakers, career returners and freshers. Then work from home.", bg: "linear-gradient(150deg,#fff8ea 0%,#f6e3bb 100%)", c: GOLD },
  { id: "accelerator", icon: Rocket01Icon, tag: "Mentored · 6 months", t: "Accelerator Program", d: "Six mentored months with live mandates, and a path to a full-time remote role.", bg: "linear-gradient(150deg,#f1faf7 0%,#cfe8e1 100%)", c: TEAL },
];

const FAQ = [
  { q: "Is Hireginie a fully remote company?", a: "Yes. Our professionals work remotely from different cities across India, combining individual expertise with collaborative recruitment practices." },
  { q: "Does Hireginie support people returning to work after a career break?", a: "Yes. Through our Recruiter Academy, we offer structured training, mentorship and career development for people beginning or restarting their professional journeys." },
  { q: "How can my company partner with Hireginie?", a: "Book a consultation with our team to discuss your hiring requirements and the solutions best suited to your needs." },
  { q: "How can I explore careers with Hireginie?", a: "Visit our Careers page for open roles, or discover the Beyond Bias and Accelerator programs through our Recruiter Academy." },
];


export default function AboutWarm() {
  return (
    <div className="page-scale bg-white" style={{ fontFamily: "Satoshi, sans-serif", color: INK }}>
      <style>{`.lift,.card{transition:transform .4s cubic-bezier(.2,.7,.2,1),box-shadow .4s ease,border-color .4s ease}.card{box-shadow:0 1px 2px rgba(59,37,42,.04),0 10px 30px -18px rgba(59,37,42,.16)}.lift:hover,.card:hover{transform:translateY(-4px);box-shadow:0 1px 2px rgba(59,37,42,.05),0 24px 44px -22px rgba(59,37,42,.28)}.ttl{letter-spacing:-.015em}.eb{display:inline-flex;align-items:center;gap:10px}.hair{height:1px;background:linear-gradient(90deg,transparent,rgba(59,37,42,.12),transparent)}.kw{font-family:${domine.style.fontFamily} !important;font-style:italic;color:${RED};font-weight:400}.addr span{position:absolute;left:0;right:0;opacity:0;animation:addr 9.6s infinite}.addr span:nth-child(2){animation-delay:2.4s}.addr span:nth-child(3){animation-delay:4.8s}.addr span:nth-child(4){animation-delay:7.2s}@keyframes addr{0%{opacity:0;transform:translateY(10px)}5%,21%{opacity:1;transform:none}25%,100%{opacity:0;transform:translateY(-10px)}}@media (prefers-reduced-motion:reduce){.addr span{animation:none}.addr span:first-child{opacity:1}}`}</style>

      <WarmHero hd={hd} />

      {/* Story */}
      <section className="pb-12 pt-6 lg:pb-[64px] lg:pt-[32px]">
        <div className="pw grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-[88px]">
          <Reveal>
            <div className="card rounded-[28px] border border-[#316B64]/10 p-6 lg:p-10" style={{ background: "linear-gradient(160deg,#f5faf9 0%,#e2f0ec 100%)" }}>
              <StepsSlider fluid />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <p className={EYEBROW} style={{ color: TEAL }}>Our story</p>
            <h2 style={hd} className={`${H2} mt-3`}>It started with a <span className="kw">return to work.</span></h2>
            <div className="mt-5 space-y-4 text-[17px] leading-[1.7]" style={{ color: SOFT }}>
              <p>Hireginie began in 2021 with a simple conviction: talent is everywhere, but opportunity is not always within reach.</p>
              <p>Our founders knew this first-hand. Having taken career breaks themselves, they built a company where geography would not limit opportunity and career breaks would not define potential.</p>
              <p>Today it is a nationwide recruitment business, building great teams for clients and meaningful careers for others.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who we are */}
      <section className={`${SOFTBG} ${SEC}`}>
        <div className="pw">
          <Reveal>
            <div className="mx-auto max-w-[860px] text-center">
              <p className={EYEBROW} style={{ color: RED }}>Who we are</p>
              <h2 style={hd} className={`${H2} mt-3`}>Building businesses. <span className="kw">Advancing careers.</span></h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {DRIVES.map((d, i) => (
              <Reveal key={d.t} delay={i * 0.06} className="h-full">
                <div className={`${CARD} relative h-full overflow-hidden p-7 lg:p-8`}>
                  <span aria-hidden className="absolute inset-x-0 top-0 h-[3px]" style={{ background: `linear-gradient(90deg,${d.c},transparent)` }} />
                  <span style={{ ...hd, color: d.c }} className="text-[13px] tracking-[0.18em]">0{i + 1}</span>
                  <h3 style={hd} className="ttl mt-4 text-[22px] font-medium">{d.t}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6]" style={{ color: SOFT }}>{d.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-8 flex flex-col items-center gap-5 text-center">
              <div className="flex flex-wrap justify-center gap-2">
                {SERVICES.map((s) => (
                  <span key={s} className="rounded-full border border-[#3b252a]/[0.08] bg-white px-4 py-2 text-[14px] shadow-[0_1px_2px_rgba(59,37,42,.04)] transition hover:border-[#b93743]/40 hover:text-[#b93743]">{s}</span>
                ))}
              </div>
              <Link href="/services" className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#b93743]">Explore our solutions <span className="transition group-hover:translate-x-1">&rarr;</span></Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision and mission */}
      <section className={SEC}>
        <div className="pw grid gap-4 lg:grid-cols-2 lg:gap-5">
          <Reveal className="h-full">
            <div className="card relative h-full overflow-hidden rounded-[28px] border border-[#3b252a]/[0.06] p-8 lg:p-12" style={{ background: "linear-gradient(160deg,#f5faf9 0%,#e2f0ec 100%)" }}>
              <span aria-hidden style={{ ...hd, color: TEAL }} className="pointer-events-none absolute -right-2 -top-10 select-none text-[180px] leading-none opacity-[0.07]">&ldquo;</span>
              <p className={EYEBROW} style={{ color: TEAL }}>Our vision</p>
              <h3 style={hd} className="mt-4 text-[28px] font-medium leading-[1.2] lg:text-[34px]">A world where <span className="kw" style={{ color: TEAL }}>potential defines possibility.</span></h3>
              <p className="mt-4 text-[16px] leading-[1.7]" style={{ color: SOFT }}>A trusted talent partner that helps businesses thrive while building a more inclusive, opportunity-rich workplace.</p>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <div className="card relative h-full overflow-hidden rounded-[28px] border border-[#3b252a]/[0.06] p-8 lg:p-12" style={{ background: "linear-gradient(160deg,#fffaf0 0%,#f5e8cc 100%)" }}>
              <span aria-hidden style={{ ...hd, color: GOLD }} className="pointer-events-none absolute -right-2 -top-10 select-none text-[180px] leading-none opacity-[0.07]">&ldquo;</span>
              <p className={EYEBROW} style={{ color: GOLD }}>Our mission</p>
              <h3 style={hd} className="mt-4 text-[28px] font-medium leading-[1.2] lg:text-[34px]">Creating value <span className="kw" style={{ color: GOLD }}>through people.</span></h3>
              <p className="mt-4 text-[16px] leading-[1.7]" style={{ color: SOFT }}>High-impact talent solutions, and pathways to growth, financial independence and lasting careers for underrepresented talent.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Leaders */}
      <Leaders
        hd={hd}
        eyebrow="The people behind our purpose"
        className={`${SOFTBG} ${SEC}`}
        title={<>They returned to their careers. <span className="kw">Then built pathways for others.</span></>}
        sub=""
        footer={null}
      />

      {/* Team */}
      <TeamMeeting
        hd={hd}
        eyebrow="Meet the Hireginie team"
        className={SEC}
        sides
        speaker={false}
        title="A team of 80+, working as one."
        sub=""
        sideLeft={<p className="mt-3 text-[14px] leading-[22px] text-[#5f6877]">From big cities to small towns.</p>}
        footer={<p className="kw mt-5 text-center !text-[20px] lg:!text-[24px]">Connected by purpose, not proximity.</p>}
      />

      {/* Values */}
      <section className={`${SOFTBG} ${SEC}`}>
        <div className="pw">
          <Reveal>
            <div className="mx-auto max-w-[860px] text-center">
              <p className={EYEBROW} style={{ color: GOLD }}>What we stand for</p>
              <h2 style={hd} className={`${H2} mt-3`}>Excellence in what we&nbsp;do. <span className="kw block">Integrity in how we do&nbsp;it.</span></h2>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5 lg:gap-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.05} className="h-full">
                <div className={`${CARD} group relative flex h-full gap-4 overflow-hidden p-5 lg:block lg:p-6`}>
                  <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition duration-500 group-hover:scale-x-100" style={{ background: v.c }} />
                  <span style={{ ...hd, color: v.c }} className="shrink-0 text-[22px] leading-none opacity-80 lg:text-[30px]">0{i + 1}</span>
                  <div className="hair my-4 hidden lg:block" />
                  <div>
                    <h3 style={hd} className="ttl text-[17px] font-medium leading-[1.3] lg:text-[18px]">{v.t}</h3>
                    <p className="mt-1 text-[14px] leading-[1.6] lg:mt-2" style={{ color: SOFT }}>{v.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Academy */}
      <section className={SEC}>
        <div className="pw">
          <Reveal>
            <div className="flex flex-col gap-6 rounded-3xl px-7 py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-12 shadow-[0_30px_60px_-30px_rgba(59,16,32,.55)]" style={{ background: "radial-gradient(45% 90% at 85% 40%,rgba(224,107,98,.45) 0%,rgba(224,107,98,0) 70%),radial-gradient(50% 90% at 10% 10%,rgba(185,55,67,.55) 0%,rgba(185,55,67,0) 70%),linear-gradient(135deg,#3b1020 0%,#5a1a2c 55%,#7a2434 100%)" }}>
              <div className="max-w-[560px]">
                <p className={EYEBROW} style={{ color: "#ffc9a8" }}>Recruiter Academy</p>
                <h2 style={{ ...hd, color: "#fff" }} className="mt-3 text-[28px] font-medium leading-[1.2] lg:text-[34px]">Potential is everywhere. <span className="kw" style={{ color: "#ffc9a8" }}>Opportunity should be too.</span></h2>
                <p className="mt-3 text-[16px] leading-[1.7] text-[#f6d9de]">Pathways into talent acquisition through learning, practice and mentorship.</p>
              </div>
              <div className="grid shrink-0 gap-3 sm:grid-cols-2 lg:w-[540px]">
                {PROGRAMS.map((p) => (
                  <div key={p.id} className="lift group relative flex flex-col overflow-hidden rounded-2xl p-4 shadow-[0_14px_30px_-18px_rgba(0,0,0,0.55)] lg:p-5" style={{ background: p.bg }}>
                    <span aria-hidden className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-[0.12] transition duration-500 group-hover:scale-125" style={{ background: p.c }} />
                    <div className="flex items-center justify-between gap-2">
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/80" style={{ color: p.c }}><HugeiconsIcon icon={p.icon} size={18} /></span>
                      <span className="rounded-full bg-white/70 px-2.5 py-1 text-[11.5px] font-semibold" style={{ color: p.c }}>{p.tag}</span>
                    </div>
                    <h3 style={hd} className="mt-3 text-[17px] font-medium">{p.t}</h3>
                    <p className="mt-1 text-[13.5px] leading-[1.5]" style={{ color: SOFT }}>{p.d}</p>
                    <Link href={`/programs#${p.id}`} className="mt-3 inline-flex items-center gap-1 self-start rounded-full px-3 py-1.5 text-[13px] font-medium text-white transition hover:brightness-110" style={{ background: p.c }}>
                      Know more <span className="transition group-hover:translate-x-1">&rarr;</span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trust. 95% retention stays hidden until confirmed. */}
      <section className={`${SOFTBG} ${SEC}`}>
        <div className="pw">
          <div className="mx-auto max-w-[860px] text-center">
            <p className={EYEBROW} style={{ color: TEAL }}>Built on trust</p>
            <h2 style={hd} className={`${H2} mt-3`}>Success is something we <span className="kw">build together.</span></h2>
          </div>
          <div className="mt-8"><LogoMarquee /></div>
        </div>
      </section>

      {/* FAQ */}
      <section className={SEC}>
        <div className="pw">
          <div className="text-center"><p className={EYEBROW} style={{ color: GOLD }}>Questions</p></div>
          <h2 style={hd} className={`${H2} mt-3 text-center`}>A little more about Hireginie.</h2>
          <div className="mx-auto mt-10 max-w-[820px] space-y-3">
            {FAQ.map((f, i) => (
              <details key={f.q} open={i === 0} className={`${CARD} group px-6 py-4 open:border-[#b93743]/20 lg:px-7`}>
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-medium [&::-webkit-details-marker]:hidden">
                  <span style={hd}>{f.q}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#fdeef0] text-[20px] leading-none text-[#b93743] transition duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 pb-2 text-[16px] leading-[26px]" style={{ color: SOFT }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
