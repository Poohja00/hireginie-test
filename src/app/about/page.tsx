import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { FlashIcon, Rocket01Icon, UserMultiple02Icon } from "@hugeicons/core-free-icons";
import { Domine } from "next/font/google";
import Reveal from "@/components/Reveal";
import Leaders from "@/components/about/Leaders";
import LogoMarquee from "@/components/LogoMarquee";
import WarmHero from "@/components/about/WarmHero";

export const metadata = {
  title: "About Hireginie Talent Cloud | Recruitment Firm in India",
  description:
    "Hireginie Talent Cloud is a Pan India, fully remote and women-led recruitment firm. Learn how we help businesses hire IT and non-IT talent, and open careers for people ready to return to work.",
};

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600"] });
const hd = { fontFamily: domine.style.fontFamily };

// Brand crimson, with gold and teal as its warm complements. Tints keep it soft.
const RED = "#b93743", GOLD = "#b93743", TEAL = "#b93743", INK = "#3b252a", SOFT = "#6b5a5d";
const TINT = { rose: "#fdeef0", gold: "#fdeef0", teal: "#fdeef0" };

const EYEBROW = "eb text-[15px] font-semibold uppercase tracking-[0.18em]";
const SUB = "mx-auto mt-5 max-w-[1200px] text-[19px] leading-[1.7] lg:text-[22px]";
const H2 = "ttl text-[34px] font-medium leading-[1.15] lg:text-[50px]";
const SEC = "py-8 lg:py-[40px]";
const SOFTBG = "bg-white";
const CARD = "card rounded-[20px] border border-[#3b252a]/[0.07] bg-white";

const MISSION = [
  { i: Rocket01Icon, t: "Business excellence", d: "To deliver strategic, high-impact talent solutions that empower organizations to achieve sustainable growth, by combining deep market insights, trusted advisory, and a relentless focus on quality." },
  { i: FlashIcon, t: "Intelligent recruitment", d: "To revolutionize talent acquisition through an AI-first marketplace, connecting businesses, talent, and partners in real time for unmatched speed, precision, and quality in hiring." },
  { i: UserMultiple02Icon, t: "Human potential", d: "To enable and empower underrepresented talent, including women, the specially abled, and those impacted by bias or personal circumstances, through skills, opportunities, and pathways to lasting careers." },
];

const VALUES = [
  { t: "Candidates are people.", d: "Every candidate deserves respect, clarity and consideration.", c: RED },
  { t: "Own the outcome.", d: "We communicate openly and follow through on commitments.", c: GOLD },
  { t: "Inclusive by design.", d: "We see capability beyond geography, background and career gaps.", c: TEAL },
  { t: "Better together.", d: "Individual growth strengthens the whole team.", c: RED },
  { t: "Success is shared.", d: "Clients, candidates and colleagues grow together.", c: GOLD },
];

const PROGRAMS = [
  { id: "beyond-bias", tag: "Free · 3 months", t: "Beyond Bias Program", d: "Free remote training for homemakers, career returners and freshers. Then work from home.", bg: "#fdeef0", c: GOLD },
  { id: "accelerator", tag: "Mentored · 6 months", t: "Accelerator Program", d: "Six mentored months with live mandates, and a path to a full-time remote role.", bg: "#fdf6f7", c: TEAL },
];

const FAQ = [
  { q: "Is Hireginie a fully remote company?", a: "Yes. Our professionals work remotely from different cities across India, combining individual expertise with collaborative recruitment practices." },
  { q: "Does Hireginie support people returning to work after a career break?", a: "Yes. Through our Recruiter Academy, we offer structured training, mentorship and career development for people beginning or restarting their professional journeys." },
  { q: "How can my company partner with Hireginie?", a: "Book a consultation with our team to discuss your hiring requirements and the solutions best suited to your needs." },
  { q: "How can I explore careers with Hireginie?", a: "Visit our Careers page for open roles, or discover the Beyond Bias and Accelerator programs through our Recruiter Academy." },
];


const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "AboutPage", name: "About Hireginie Talent Cloud", description: "Hireginie Talent Cloud is a fully remote recruitment firm in India, founded in 2021.", inLanguage: "en-IN" },
    { "@type": "Organization", name: "Hireginie Talent Cloud", foundingDate: "2021", areaServed: "IN", description: "A fully remote recruitment firm in India." },
    { "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

export default function About() {
  return (
    <div className="page-scale bg-white" style={{ fontFamily: "Satoshi, sans-serif", color: INK }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <style>{`.lift,.card{transition:transform .4s cubic-bezier(.2,.7,.2,1),box-shadow .4s ease,border-color .4s ease}.card{box-shadow:0 1px 2px rgba(59,37,42,.04),0 10px 30px -18px rgba(59,37,42,.16)}.lift:hover,.card:hover{transform:translateY(-4px);box-shadow:0 1px 2px rgba(59,37,42,.05),0 24px 44px -22px rgba(59,37,42,.28)}.ttl{letter-spacing:-.015em}.eb{display:inline-flex;align-items:center;gap:10px}.hair{height:1px;background:linear-gradient(90deg,transparent,rgba(59,37,42,.12),transparent)}.kw{font-family:${domine.style.fontFamily} !important;font-style:italic;color:#b93743;font-weight:400}`}</style>

      <WarmHero hd={hd} tiles={[]} />

      {/* Story */}
      <section className="pb-12 pt-6 lg:pb-[64px] lg:pt-[32px]">
        <div className="pw">
          <Reveal delay={0.06} className="mx-auto max-w-[1300px] text-center">
            <h2 style={hd} className={H2}>It started with a <span className="kw">return to work.</span></h2>
            <div className="mt-6 space-y-5 text-[19px] leading-[1.7] lg:text-[22px]" style={{ color: SOFT }}>
              <p>Hireginie began in 2021 with a simple conviction: talent is everywhere, but opportunity is not always within reach.</p>
              <p>Our founders knew this first-hand. Having taken career breaks themselves, they built a company where geography would not limit opportunity and career breaks would not define potential.</p>
              <p>Today it is a nationwide recruitment business, building great teams for clients and meaningful careers for others.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision and mission */}
      <section className={`${SOFTBG} ${SEC}`}>
        <div className="pw">
          <Reveal>
            <div className="mx-auto mb-14 max-w-[1300px] text-center">
              <h2 style={hd} className={H2}>Building businesses. <span className="kw">Advancing careers.</span></h2>
            </div>
          </Reveal>
          <Reveal className="text-center">
            <p className={EYEBROW} style={{ color: RED }}>Our vision</p>
            <h2 style={hd} className="ttl mx-auto mt-3 max-w-[1300px] text-[28px] font-medium leading-[1.3]">To be the best tech-enabled talent management marketplace, <span className="kw">constantly disrupting and redefining the talent ecosystem.</span></h2>
          </Reveal>
          <Reveal className="text-center">
            <p className={`${EYEBROW} mt-16`} style={{ color: RED }}>Our mission</p>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3 lg:gap-7">
            {MISSION.map((m, i) => (
              <Reveal key={m.t} delay={i * 0.06}>
                <div className="pm-tile flex h-full gap-4 rounded-2xl p-5">
                  <span className="pm-ico pm-ico-soft grid h-11 w-11 shrink-0 place-items-center rounded-xl"><HugeiconsIcon icon={m.i} size={21} strokeWidth={1.6} /></span>
                  <div>
                    <h3 className="text-[19px] font-semibold leading-snug">{m.t}</h3>
                    <p className="mt-1.5 text-[16px] leading-[1.6] text-[#4a3a3d]">{m.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leaders */}
      <Leaders
        hd={hd}
                className={`${SOFTBG} ${SEC}`}
        title={<>They returned to their careers. <span className="kw">Then built pathways for others.</span></>}
        sub=""
        footer={null}
      />

      {/* Values */}
      <section className={`relative overflow-hidden ${SOFTBG} ${SEC}`}>
        <div className="pw relative">
          <Reveal>
            <div className="mx-auto max-w-[1300px] text-center">
              <h2 style={hd} className={H2}>Excellence in what we&nbsp;do. <span className="kw block">Integrity in how we do&nbsp;it.</span></h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
            {VALUES.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.05} className="text-center">
                <span style={{ ...hd, color: RED }} className="text-[20px] tracking-[0.12em]">0{i + 1}</span>
                <h3 style={hd} className="ttl mt-3 text-[24px] font-medium leading-[1.3]">{v.t}</h3>
                <p className="mt-2 text-[18px] leading-[1.6]" style={{ color: SOFT }}>{v.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Academy */}
      <section className={SEC}>
        <div className="pw">
          <Reveal>
            <div className="mx-auto max-w-[1300px] text-center">
              <h2 style={hd} className={H2}>Potential is everywhere. <span className="kw">Opportunity should be too.</span></h2>
              <p className={SUB} style={{ color: SOFT }}>Pathways into talent acquisition through learning, practice and mentorship.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {PROGRAMS.map((p, i) => (
                  <Link key={p.id} href={`/programs#${p.id}`} className={i === 0 ? "rounded-lg bg-[#b93743] px-7 py-3.5 text-[17px] font-medium text-white transition hover:bg-[#9c2d39]" : "rounded-lg border border-[#3b252a]/20 bg-white px-7 py-3.5 text-[17px] font-medium transition hover:border-[#b93743] hover:text-[#b93743]"}>{p.t}</Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trust. 95% retention stays hidden until confirmed. */}
      <section className={`${SOFTBG} ${SEC}`}>
        <div className="pw">
          <div className="mx-auto max-w-[1300px] text-center">
            <h2 style={hd} className={H2}>Success is something we <span className="kw">build together.</span></h2>
          </div>
          <div className="mt-8"><LogoMarquee /></div>
        </div>
      </section>

    </div>
  );
}
