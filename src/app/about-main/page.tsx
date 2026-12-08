import { HugeiconsIcon } from "@hugeicons/react";
import { AiSearch02Icon } from "@hugeicons/core-free-icons";
import { Domine } from "next/font/google";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "About Hireginie | Remote Recruitment Firm in India",
  description: "Hireginie Talent Cloud is a pan India recruitment partner run by a fully remote team. Meet our team, mission and leaders.",
};

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const RED = "#b93743";
const GREY = "#d9d9d9";
const H2 = "text-[28px] font-semibold leading-[1.3] lg:text-[36px]";
const SUB = "mt-4 text-[16px] leading-[1.6] text-[#333] lg:text-[18px]";

const JOURNEY = [
  { y: "2021", t: "The Beginning" },
  { y: "2023", t: "Growing Together" },
  { y: "2025", t: "Scaling Impact" },
  { y: "Today", t: "Stronger Than Ever" },
];
const BELIEF = "Hireginie starts with one belief: hiring should feel like building a team.";

const MISSION = [
  "To deliver strategic, high-impact talent solutions that empower organizations to achieve sustainable growth, by combining deep market insights, trusted advisory, and a relentless focus on quality.",
  "To revolutionize talent acquisition through an AI-first marketplace, connecting businesses, talent, and partners in real time for unmatched speed, precision, and quality in hiring.",
  "To enable and empower underrepresented talent, including women, the specially abled, and those impacted by bias or personal circumstances, through skills, opportunities, and pathways to lasting careers.",
];

const DIFF = [
  { t: "Tech-enabled hiring", d: "Smart sourcing and pipeline tracking keep every role moving and visible." },
  { t: "Pan India reach", d: "A fully remote team and a talent network across metros and emerging cities." },
  { t: "Dedicated recruiters", d: "One accountable recruiter team per client who learns your business." },
  { t: "Fast turnaround", d: "Shortlists in as little as 48 hours, without compromising on fit." },
];

const CULTURE = [
  { t: "Candidates are people", d: "Technology and expertise working together to find the right talent." },
  { t: "Own the outcome", d: "We take responsibility for the hire, not just the shortlist." },
  { t: "Inclusive by design", d: "Fair hiring practices are built into how we work." },
];

const LEADERS = [
  { n: "Raziya Akhter", r: "Co-founder" },
  { n: "Saima Khan", r: "Co-founder" },
  { n: "Susan", r: "Co-founder & CEO" },
  { n: "Silky", r: "Director - CXO" },
];

export default function About() {
  return (
    <div className="page-scale bg-white text-[#3b252a]" style={{ fontFamily: "Satoshi, sans-serif" }}>
      {/* Breadcrumb strip */}
      <div style={{ background: RED }}>
        <div className="pw py-3 text-[13px] font-medium uppercase tracking-[0.04em] text-white">Home | About</div>
      </div>

      {/* Our journey */}
      <section className="pb-12 pt-12 lg:pb-[64px] lg:pt-[64px]">
        <div className="pw">
          <Reveal>
            <span style={{ color: RED }} className="block text-[13px] font-medium uppercase tracking-[0.04em]">Our journey</span>
            <h1 className="hs mt-3 max-w-[640px] text-[32px] font-semibold leading-[1.25] lg:text-[44px]">From one belief to a team of 50+ recruiters.</h1>
            <p className="mt-5 max-w-[520px] text-[17px] leading-[1.6] lg:text-[19px]">Hireginie Talent Cloud pairs dedicated recruiters with smart technology to build teams across the country.</p>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-4 sm:gap-0 lg:mt-[72px]">
            {JOURNEY.map((j, i) => (
              <Reveal key={j.y} delay={i * 0.08}>
                <div className="sm:h-full" style={{ paddingTop: `calc(${3 - i} * var(--step))` }}>
                  <div className="relative h-full border-l border-t border-[#3b252a] pb-2 pl-4 pt-4 sm:min-h-[170px]">
                    <span aria-hidden className="absolute -left-[6px] -top-[6px] h-[11px] w-[11px] rounded-full" style={{ background: RED }} />
                    <b className="hs block text-[28px] font-medium leading-[1.2] lg:text-[34px]">{j.y}</b>
                    <b className="hs mt-2 block text-[16px] font-semibold lg:text-[18px]">{j.t}</b>
                    <p style={{ color: RED }} className="mt-3 max-w-[170px] text-[13.5px] leading-[1.5]">{BELIEF}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <style>{`.hs{font-family:${domine.style.fontFamily} !important}:root{--step:0px}@media(min-width:640px){:root{--step:44px}}@media(min-width:1024px){:root{--step:56px}}`}</style>
        </div>
      </section>

      {/* Who we are */}
      <section className="pb-12 lg:pb-[64px]">
        <div className="pw">
          <div className="grid items-start gap-6 lg:grid-cols-[300px_1fr] lg:gap-[60px]">
            <Reveal><h2 className={`hs ${H2}`}>Who we are</h2></Reveal>
            <Reveal delay={0.1} className="max-w-[720px] text-[16px] leading-[1.7] text-[#333] lg:text-[18px]">
              <p>Hireginie Talent Cloud started with a simple belief: hiring should feel less like chasing résumés and more like building a team. We combine experienced recruiters with smart tools to match companies with people who fit their work and their culture.</p>
              <p className="mt-6">From tech and non-tech roles to leadership and volume hiring, we handle the process end to end, so our clients can focus on growing their business.</p>
            </Reveal>
          </div>
          <Reveal delay={0.1}><div className="mt-10 aspect-[3.2/1] w-full lg:mt-[56px]" style={{ background: GREY }} aria-hidden /></Reveal>
        </div>
      </section>

      {/* Purpose, vision and mission */}
      <section className="pb-0">
        <div className="pw text-center">
          <Reveal>
            <span style={{ color: RED }} className="block text-[12px] font-medium uppercase tracking-[0.04em]">Vision and mission</span>
            <h2 className={`hs ${H2} mt-3`}>Our Purpose for What&rsquo;s Next</h2>
            <p className={SUB}>Where we are headed, and how we get there.</p>
          </Reveal>
        </div>
        <div className="mt-10 pb-12 pt-10 text-white lg:mt-[56px] lg:pb-[72px] lg:pt-[56px]" style={{ background: RED }}>
          <div className="pw">
            <Reveal>
              <span className="block text-[15px] font-medium">Our Vision</span>
              <p className="mt-3 max-w-[900px] text-[20px] font-semibold leading-[1.5] lg:text-[26px]">To be the best tech-enabled talent management marketplace, constantly disrupting and redefining the talent ecosystem.</p>
            </Reveal>
            <Reveal delay={0.08}><span className="mt-10 block text-[15px] font-medium lg:mt-[56px]">Our Mission</span></Reveal>
            <div className="mt-4 grid gap-4 lg:grid-cols-3 lg:gap-6">
              {MISSION.map((m, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <div className="h-full rounded-xl bg-white p-6 text-[#3b252a] shadow-[0_18px_40px_-24px_rgba(59,16,32,.6)] lg:p-7">
                    <b className="block text-[16px] font-semibold">0{i + 1}</b>
                    <span className="mt-2 block h-[3px] w-[44px]" style={{ background: RED }} />
                    <p className="mt-4 text-[15px] leading-[1.65] text-[#333] lg:text-[16px]">{m}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What makes us different */}
      <section className="pb-14 pt-14 lg:pb-[80px] lg:pt-[72px]">
        <div className="pw">
          <Reveal className="text-center">
            <h2 className={`hs ${H2}`}>What makes us different</h2>
            <p className={SUB}>Comprehensive hiring support built around how you actually work.</p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-[56px] lg:grid-cols-4 lg:gap-6">
            {DIFF.map((d, i) => (
              <Reveal key={d.t} delay={i * 0.08} className="h-full">
                <div tabIndex={0} className={`group h-full rounded-xl p-6 transition lg:min-h-[210px] lg:p-7 ${i === 0 ? "shadow-[0_18px_40px_-26px_rgba(185,55,67,.5)]" : "hover:shadow-[0_18px_40px_-26px_rgba(185,55,67,.5)] focus:shadow-[0_18px_40px_-26px_rgba(185,55,67,.5)]"}`} style={i === 0 ? { background: "linear-gradient(135deg,#fbe3e6,#fdf6f7)" } : undefined}>
                  <span className="block text-[13px] text-[#6b5b5f]">0{i + 1}</span>
                  <h3 className="hs mt-3 text-[22px] font-medium leading-[1.3] lg:text-[24px]">{d.t}</h3>
                  <p className={`mt-4 text-[15px] leading-[1.6] text-[#333] ${i === 0 ? "" : "lg:hidden lg:group-hover:block lg:group-focus:block"}`}>{d.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our team culture */}
      <section className="pb-14 lg:pb-[80px]">
        <div className="pw grid items-start gap-10 lg:grid-cols-2 lg:gap-[60px]">
          <Reveal className="order-2 lg:order-none lg:pt-[24px]">
            <div className="grid aspect-[2/1] w-[78%] place-items-center text-[12px] text-[#333] lg:w-[420px]" style={{ background: GREY }}>company related images*</div>
            <div className="ml-[22%] mt-5 grid aspect-[2/1] w-[78%] place-items-center text-[12px] text-[#333] lg:ml-[130px] lg:w-[420px]" style={{ background: GREY }}>company related images*</div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className={`hs ${H2}`}>Our team culture</h2>
            <p className="mt-5 max-w-[560px] text-[16px] leading-[1.7] text-[#333] lg:text-[18px]">We are a team that learns together, shares credit and holds itself to a high bar for the people we serve.</p>
            <ul className="mt-9 space-y-8">
              {CULTURE.map((c) => (
                <li key={c.t} className="flex items-start gap-4">
                  <HugeiconsIcon icon={AiSearch02Icon} size={36} color={RED} className="mt-[2px] shrink-0" />
                  <div>
                    <b className="block text-[20px] font-medium leading-[1.3] lg:text-[22px]">{c.t}</b>
                    <p className="mt-2 text-[15px] leading-[1.6] text-[#333]">{c.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Meet the leadership */}
      <section id="team" className="pb-20 lg:pb-[100px]">
        <div className="pw">
          <Reveal className="text-center">
            <h2 className={`hs ${H2}`}>Meet the leadership</h2>
            <p className={SUB}>The people who shape Hireginie</p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-y-10 text-center lg:mt-[48px] lg:grid-cols-4">
            {LEADERS.map((l, i) => (
              <Reveal key={l.n} delay={i * 0.08}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/avatars/placeholder.png" alt={l.n} width={120} height={120} className="mx-auto h-[110px] w-[110px] rounded-full lg:h-[120px] lg:w-[120px]" />
                <b className="mt-4 block text-[17px] font-bold">{l.n}</b>
                <span className="mt-1 block text-[15px]">{l.r}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
