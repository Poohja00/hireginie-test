import Link from "next/link";
import { Domine } from "next/font/google";
import Reveal from "@/components/Reveal";
import TeamMeeting from "@/components/about/TeamMeeting";
import Leaders from "@/components/about/Leaders";
import StepsSlider from "@/components/about/StepsSlider";
import StatsStrip from "@/components/about/StatsStrip";
import LogoMarquee from "@/components/LogoMarquee";

// Local preview only. Minimal, warm About rebuild. Live /about is untouched.
export const metadata = {
  robots: { index: false, follow: false },
  title: "About Hireginie Talent Cloud | Recruitment Firm in India",
};

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600"] });
const hd = { fontFamily: domine.style.fontFamily };

const RED = "#b93743";
const INK = "#3b252a";
const SOFT = "#6b5a5d";
const CREAM = "bg-[#fff8f2]";
const EYEBROW = "text-[13px] font-medium tracking-[0.04em]";
const H2 = "text-[30px] font-medium leading-[1.2] lg:text-[42px]";
const SEC = "py-14 lg:py-[88px]";
const btn = "inline-block rounded-lg bg-[#b93743] px-6 py-3 text-[15px] font-medium text-white transition hover:bg-[#9c2d39]";
const link = "inline-block border-b border-[#b93743] pb-0.5 text-[15px] font-medium text-[#b93743]";

const VALUES = [
  { t: "Candidates are people.", d: "Behind every résumé is a person with aspirations and a future. Every candidate deserves respect, clarity and consideration." },
  { t: "Own the outcome.", d: "We communicate openly, follow through on commitments and hold ourselves accountable for the quality we deliver." },
  { t: "Inclusive by design.", d: "We see capability beyond geography, background and career gaps." },
  { t: "Better together.", d: "We share knowledge and believe individual growth strengthens the whole team." },
  { t: "Success is shared.", d: "The progress of our clients, candidates and colleagues is connected." },
];

const FAQ = [
  { q: "Is Hireginie a fully remote company?", a: "Yes. Our professionals work remotely from different cities across India, combining individual expertise with collaborative recruitment practices." },
  { q: "Does Hireginie support people returning to work after a career break?", a: "Yes. Through our Recruiter Academy, we offer structured training, mentorship and career development for people beginning or restarting their professional journeys." },
  { q: "How can my company partner with Hireginie?", a: "Book a consultation with our team to discuss your hiring requirements and the solutions best suited to your needs." },
  { q: "How can I explore careers with Hireginie?", a: "Visit our Careers page for open roles, or discover the Beyond Bias and Accelerator programs through our Recruiter Academy." },
];

export default function AboutNew() {
  return (
    <div className="page-scale bg-white" style={{ fontFamily: "Satoshi, sans-serif", color: INK }}>
      <style>{`.kw{font-family:${domine.style.fontFamily} !important;font-style:italic;color:${RED};font-weight:400}.addr span{position:absolute;left:0;right:0;opacity:0;animation:addr 9.6s infinite}.addr span:nth-child(2){animation-delay:2.4s}.addr span:nth-child(3){animation-delay:4.8s}.addr span:nth-child(4){animation-delay:7.2s}@keyframes addr{0%{opacity:0;transform:translateY(10px)}5%,21%{opacity:1;transform:none}25%,100%{opacity:0;transform:translateY(-10px)}}@media (prefers-reduced-motion:reduce){.addr span{animation:none}.addr span:first-child{opacity:1}}`}</style>

      {/* Story */}
      <section className={`${CREAM} pb-14 pt-12 lg:pb-[88px] lg:pt-[72px]`}>
        <div className="pw grid gap-10 lg:grid-cols-[minmax(0,440px)_1fr] lg:gap-x-[96px] lg:gap-y-[56px]">
          <Reveal>
            <p className={EYEBROW} style={{ color: RED }}>Our story</p>
            <h2 style={hd} className="mt-3 text-[36px] font-medium leading-[1.1] lg:text-[52px]">Talent has no single <span className="kw">address.</span></h2>
            <StepsSlider />
          </Reveal>
          <Reveal delay={0.06}>
            <div className="space-y-5 text-[17px] leading-[1.7] lg:text-[18px]" style={{ color: SOFT }}>
              <p>Hireginie began in 2021 with a simple conviction: talent is everywhere, but opportunity is not always within reach.</p>
              <p>Our founders knew this first-hand. Having taken career breaks themselves, they built a company where geography would not limit opportunity and career breaks would not define potential.</p>
              <p>What began as a return to work is now a nationwide recruitment business, helping organisations build exceptional teams while opening meaningful careers for others.</p>
            </div>
            <p style={hd} className="mt-8 text-[22px] leading-[1.4] lg:text-[26px]">We believe where you come from should never limit <span className="kw">where you can go.</span></p>
          </Reveal>
          <div className="lg:col-span-2"><StatsStrip hd={hd} /></div>
        </div>
      </section>

      {/* Who we are */}
      <section className={SEC}>
        <div className="pw">
          <Reveal>
            <div className="mx-auto max-w-[860px] text-center">
              <p className={EYEBROW} style={{ color: RED }}>Who we are</p>
              <h2 style={hd} className={`${H2} mt-3`}>Building businesses. <span className="kw">Advancing careers.</span></h2>
              <p className="mt-5 text-[17px] leading-[1.7] lg:text-[18px]" style={{ color: SOFT }}>A talent search and advisory company helping organisations find the people they need to grow, innovate and succeed, through technology, industry knowledge and human judgement.</p>
              <Link href="/services" className={`${link} mt-6`}>Explore our solutions</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision and mission */}
      <section className={`${CREAM} ${SEC}`}>
        <div className="pw grid gap-12 lg:grid-cols-2 lg:gap-[96px]">
          <Reveal>
            <p className={EYEBROW} style={{ color: RED }}>Our vision</p>
            <h3 style={hd} className="mt-3 text-[28px] font-medium leading-[1.2] lg:text-[34px]">A world where <span className="kw">potential defines possibility.</span></h3>
            <p className="mt-4 text-[16px] leading-[1.7]" style={{ color: SOFT }}>To build a trusted talent search and advisory organisation that helps businesses thrive while contributing to a more inclusive, opportunity-rich professional landscape.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className={EYEBROW} style={{ color: RED }}>Our mission</p>
            <h3 style={hd} className="mt-3 text-[28px] font-medium leading-[1.2] lg:text-[34px]">Creating value <span className="kw">through people.</span></h3>
            <p className="mt-4 text-[16px] leading-[1.7]" style={{ color: SOFT }}>To deliver strategic, high-impact talent solutions, and to create pathways to growth, financial independence and lasting careers for underrepresented talent.</p>
          </Reveal>
        </div>
      </section>

      {/* Leaders */}
      <Leaders
        hd={hd}
        eyebrow="The people behind our purpose"
        className={SEC}
        title={<>They returned to their careers. <span className="kw">Then built pathways for others.</span></>}
        sub=""
        footer={null}
      />

      {/* Team */}
      <TeamMeeting
        hd={hd}
        eyebrow="Meet the Hireginie team"
        className={`${CREAM} ${SEC}`}
        sides
        title="A team of 80+, working as one."
        sub=""
        sideLeft={
          <div className="mt-5">
            <p className="text-[18px] font-medium leading-[26px]">Our office is</p>
            <span className="addr relative mt-1 block h-[90px] text-[22px] font-medium leading-[30px]" style={{ color: RED }}>
              <span>a kitchen table.</span>
              <span>a spare room.</span>
              <span>a balcony desk.</span>
              <span>a quiet corner at home.</span>
            </span>
          </div>
        }
        footer={
          <div className="mt-5 text-center">
            <p className="kw !text-[20px] lg:!text-[24px]">Connected by purpose, not proximity.</p>
            <div className="mt-4 flex items-center justify-center gap-x-2 text-[20px] min-[1200px]:hidden">
              <span className="font-medium">Our office is</span>
              <span className="addr relative block h-[32px] w-[260px] text-left font-medium leading-[32px]" style={{ color: RED }}>
                <span>a kitchen table.</span>
                <span>a spare room.</span>
                <span>a balcony desk.</span>
                <span>a quiet corner at home.</span>
              </span>
            </div>
          </div>
        }
      />

      {/* Values */}
      <section className={SEC}>
        <div className="pw grid gap-10 lg:grid-cols-[0.8fr_1.3fr] lg:gap-[96px]">
          <Reveal>
            <p className={EYEBROW} style={{ color: RED }}>What we stand for</p>
            <h2 style={hd} className="mt-3 text-[32px] font-medium leading-[1.15] lg:text-[44px]">Excellence in what we do. <span className="kw block">Integrity in how we do it.</span></h2>
          </Reveal>
          <div className="border-t border-[#3b252a]/10">
            {VALUES.map((c, i) => (
              <Reveal key={c.t} delay={i * 0.04}>
                <div className="border-b border-[#3b252a]/10 py-5">
                  <h3 style={hd} className="text-[21px] font-medium leading-[28px]">{c.t}</h3>
                  <p className="mt-1 text-[15px] leading-[24px]" style={{ color: SOFT }}>{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Academy */}
      <section className={`${CREAM} ${SEC}`}>
        <div className="pw">
          <Reveal>
            <div className="mx-auto max-w-[860px] text-center">
              <p className={EYEBROW} style={{ color: RED }}>Recruiter Academy</p>
              <h2 style={hd} className={`${H2} mt-3`}>Potential is everywhere. <span className="kw">Opportunity should be too.</span></h2>
              <p className="mt-5 text-[17px] leading-[1.7]" style={{ color: SOFT }}>Pathways into talent acquisition, through structured learning, practical experience and mentorship.</p>
              <Link href="/programs" className={`${link} mt-6`}>Explore programs</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trust. 95% retention stays hidden until confirmed. */}
      <section className={SEC}>
        <div className="pw">
          <div className="mx-auto max-w-[860px] text-center">
            <p className={EYEBROW} style={{ color: RED }}>Built on trust</p>
            <h2 style={hd} className={`${H2} mt-3`}>Success is something we <span className="kw">build together.</span></h2>
          </div>
          <div className="mt-8"><LogoMarquee /></div>
        </div>
      </section>

      {/* FAQ */}
      <section className={`${CREAM} ${SEC}`}>
        <div className="pw">
          <h2 style={hd} className={`${H2} text-center`}>A little more about Hireginie.</h2>
          <div className="mx-auto mt-10 max-w-[800px]">
            {FAQ.map((f, i) => (
              <details key={f.q} open={i === 0} className="group border-t border-[#3b252a]/10 py-5 last:border-b">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-medium [&::-webkit-details-marker]:hidden">
                  <span style={hd}>{f.q}</span>
                  <span className="text-[24px] leading-none text-[#b93743] transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[16px] leading-[26px]" style={{ color: SOFT }}>{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/contact" className={btn}>Let&rsquo;s build your next great team</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
