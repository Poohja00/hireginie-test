"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Domine, Quicksand } from "next/font/google";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon, Agreement01Icon, FileAttachmentIcon, Search01Icon, Briefcase01Icon, Rocket01Icon, Shield01Icon, Target02Icon, Tick02Icon, UserCheck01Icon, UserGroupIcon, WorkflowSquare01Icon } from "@hugeicons/core-free-icons";
import CountUp from "@/components/CountUp";

const quick = Quicksand({ subsets: ["latin"], weight: ["400", "700"] });
const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const hd = { fontFamily: domine.style.fontFamily };

// Desktop (lg and up) sizes come from the .hm-* rules in globals.css (measured from the 1086px design).
// The Tailwind classes here are the phone and tablet layout.
const RED = "#b93743";
const TITLE = "hm-h2 text-center text-[clamp(26px,3vw,36px)] font-semibold text-[#3b252a]";
const SUB = "hm-sub mt-3 text-center text-[16px] text-[#5a4a4d]";
const CARD = "rounded-2xl bg-white shadow-[0_10px_40px_rgba(120,30,50,0.09)] ring-1 ring-black/[0.04]";
const WRAP = "hm-wrap mx-auto max-w-[88rem] px-6 lg:px-0";

const SERVICES = [
  { t: "Executive Search", d: "Confidential CXO and leadership hiring for critical roles.", i: Target02Icon },
  { t: "Talent Acquisition", d: "Permanent hiring for IT and non-IT roles at every level.", i: UserGroupIcon },
  { t: "Recruiter on Demand", d: "Dedicated recruiters for your hiring plan, without fixed costs.", i: WorkflowSquare01Icon },
  { t: "Employer of Record", d: "Hire and pay people in India without a local company.", i: Briefcase01Icon },
  { t: "Reference Check", d: "Honest, confidential feedback before key hires.", i: UserCheck01Icon },
  { t: "POSH Compliance", d: "Building compliant, safe and inclusive workplaces.", i: Shield01Icon },
];

const STEPS = [
  { t: "Brief", i: FileAttachmentIcon, d: "We sit with you to understand the role, your team and what a great hire looks like." },
  { t: "Search", i: Search01Icon, d: "We put recruiters who know your industry best on the role. They search wide and screen closely." },
  { t: "Shortlist", i: UserCheck01Icon, d: "We pick only the best few profiles for you to evaluate, so you never have to go through many that do not fit." },
  { t: "Join", i: Agreement01Icon, d: "We stay in touch with you and the candidate until joining day, and make sure every step goes smoothly." },
];

const PROOF = [
  { n: "80%", t: "Clients who hire again", d: "Most of our clients come back to us for their next hire." },
  { n: "48 hrs", t: "To first shortlist", d: "Screened profiles quickly, without compromising on fit." },
  { n: "1 day", t: "To reply", d: "Every enquiry gets a response within one working day." },
];

const PROGRAMS = [
  {
    id: "beyond-bias",
    tag: "Beyond Bias",
    t: "Beyond Bias Program",
    d: "3 months of free recruitment training and certification, then remote work as a Hireginie Talent Partner.",
    i: UserGroupIcon,
  },
  {
    id: "accelerator",
    tag: "Accelerator",
    t: "Accelerator Program",
    d: "Remote training and a paid internship in talent acquisition, with a full-time remote job offer on meeting targets.",
    i: Rocket01Icon,
  },
];

const QUOTES = [
  { n: "Pawan Kumar", hl: "helped us with our best hires, who are now our backbone", li: "https://www.linkedin.com/in/pawanthewind/", img: "/people/pawan-kumar.jpg", r: "HR Manager- Deconstruct", q: "Recruitment drained my bandwidth until Hireginie stepped in. They felt like part of our team and helped us with our best hires, who are now our backbone." },
  { n: "Dipesh Jain", hl: "true partners in the hiring journey", li: "https://www.linkedin.com/in/jaindipesh/", img: "/people/dipesh-jain.jpg", r: "Vice President TA- Elevation Capital", q: "Hireginie feels more like true partners in the hiring journey than an external agency. They take ownership, hustle with intent, and genuinely care about achieving the right outcomes." },
  { n: "Anurag Dixit", hl: "delivered talent that exceeded expectations", li: "https://www.linkedin.com/in/anurag-dixit-131838a5/", img: "/people/anurag-dixit.jpg", r: "Co Founder & CEO- CompUp", q: "Every hire matters in an early stage startup. Hireginie respected our constraints, guided us with insights, and still delivered talent that exceeded expectations." },
];

const rise = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -20% 0px" },
  transition: { delay: i * 0.08, duration: 0.55 },
});

export function HomeServices() {
  return (
    <section className="hm-sec bg-white pb-12 pt-12">
      <div className={WRAP}>
        <p className="text-center text-[13px] font-medium uppercase tracking-[0.14em] text-[#b93743]">What we do</p>
        <h2 style={{ ...hd, color: "#2f3236" }} className={`${TITLE} mt-3`}>One team for every kind of hire</h2>
        <p className={SUB}>Pick a service, or tell us the role and we will suggest the right way to hire it.</p>
        <div className="hm-pad mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.div key={s.t} {...rise(i)}>
              <Link href="/services" className="group flex h-full items-stretch gap-4 rounded-xl border border-[#efe6e8] bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#e8c7cc] hover:shadow-[0_24px_50px_-30px_rgba(120,30,50,0.35)]">
                <span className="grid w-[72px] shrink-0 place-items-center self-stretch rounded-lg bg-[#fff1f3] text-[#b93743]" aria-hidden><HugeiconsIcon icon={s.i} size={28} /></span>
                <div className="flex-1 py-1 pr-2">
                  <h3 style={hd} className="flex items-center justify-between text-[19px] font-semibold tracking-[-0.01em] text-[#3b252a]">
                    {s.t}
                    <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="text-[#b93743] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-snug text-[#6b5b5f]">{s.d}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Timeline: when it scrolls into view the line fills and each circle completes in turn, like finished tasks.
export function HomeSteps() {
  const ref = useRef<HTMLOListElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -35% 0px" });
  const still = useReducedMotion();
  const gap = still ? 0 : 1.6; // seconds between steps
  return (
    <section className="hm-sec bg-white pb-12 pt-12">
      <div className={WRAP}>
        <h2 style={{ ...hd, color: "#2f3236" }} className={TITLE}>How It Works</h2>
        <p className={SUB}>From your first call to their first day, in four steps.</p>
        <ol ref={ref} className="relative mx-auto mt-12 grid max-w-[1000px] gap-8 md:grid-cols-4 md:gap-6">
          {/* line behind the circles, grey track with a crimson fill */}
          <span aria-hidden className="absolute bottom-6 left-[27px] top-6 w-0.5 bg-[#efe6e8] md:hidden" />
          <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[27px] hidden h-0.5 bg-[#efe6e8] md:block" />
          <motion.span aria-hidden initial={{ scaleY: 0 }} animate={{ scaleY: seen ? 1 : 0 }} transition={{ duration: still ? 0 : gap * 3, ease: "linear" }} className="absolute bottom-6 left-[27px] top-6 w-0.5 origin-top bg-[#b93743] md:hidden" />
          <motion.span aria-hidden initial={{ scaleX: 0 }} animate={{ scaleX: seen ? 1 : 0 }} transition={{ duration: still ? 0 : gap * 3, ease: "linear" }} className="absolute left-[12.5%] right-[12.5%] top-[27px] hidden h-0.5 origin-left bg-[#b93743] md:block" />
          {STEPS.map((s, i) => (
            <li key={s.t} className="relative flex gap-5 md:block md:text-center">
              <motion.span
                initial={{ backgroundColor: "#ffffff", borderColor: "#e7dfe1", color: "#8a7a7e" }}
                animate={seen ? { backgroundColor: "#b93743", borderColor: "#b93743", color: "#ffffff", scale: [1, 1.18, 1] } : {}}
                transition={{ duration: 0.8, delay: i * gap }}
                style={hd}
                className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 text-[18px] font-semibold md:mx-auto"
              >
                <HugeiconsIcon icon={s.i} size={24} strokeWidth={1.8} />
                <motion.span initial={{ scale: 0 }} animate={{ scale: seen ? 1 : 0 }} transition={{ delay: i * gap + 0.3, type: "spring", stiffness: 400, damping: 14 }} className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-white text-[#b93743] ring-2 ring-[#b93743]"><HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={3} /></motion.span>
              </motion.span>
              <div className="md:mt-5">
                <h3 style={hd} className="text-[19px] font-semibold text-[#3b252a]">{s.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#6b5b5f]">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// Why Hireginie (stats, left) and client reviews (auto-sliding, right) in one section.
export function HomeProof() {
  const [i, setI] = useState(0);
  const still = useReducedMotion();
  useEffect(() => {
    if (still) return;
    const t = setInterval(() => setI((n) => (n + 1) % QUOTES.length), 3000);
    return () => clearInterval(t);
  }, [still]);
  const q = QUOTES[i];
  return (
    <section className="hm-sec hm-gap bg-white pb-20 pt-12">
      <div className={WRAP}>
        <div className="mx-auto grid max-w-[1200px] gap-10 px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <div className="flex flex-col">
            <h2 style={{ ...hd, color: "#2f3236" }} className="text-[clamp(22px,2.1vw,28px)] font-semibold leading-tight text-[#3b252a]">Why Companies Choose Hireginie</h2>
            <p className="mt-2 text-[17px] text-[#5a4a4d]">Domain recruiters, working remotely across India.</p>
            <div className="mt-5 flex flex-1 flex-col divide-y divide-[#f0e3e5] rounded-2xl border border-[#f0e3e5]">
              {PROOF.map((x, k) => (
                <motion.div key={x.t} {...rise(k)} className="flex flex-1 items-center gap-4 px-5 py-3">
                  <p style={hd} className="pm-num w-[120px] shrink-0 text-[34px] font-semibold leading-none"><CountUp value={x.n} /></p>
                  <div>
                    <p className="text-[18px] font-semibold text-[#3b252a]">{x.t}</p>
                    <p className="mt-0.5 text-[15px] leading-snug text-[#6a5559]">{x.d}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="flex flex-col">
          <h2 style={{ ...hd, color: "#2f3236" }} className="text-[clamp(22px,2.1vw,28px)] font-semibold leading-tight text-[#3b252a]">What Our Clients Say</h2>
          <p className="mt-2 text-[17px] text-[#5a4a4d]">Hiring leaders on working with Hireginie.</p>
          <div className="mt-5 grid flex-1 overflow-hidden rounded-2xl border border-[#f2d3d8] bg-[#fff8f8]">
            <div className="flex flex-col p-6 lg:p-7">
              {/* every review sits in the same cell, so the box is as tall as the longest one and never jumps */}
              <div className="grid flex-1">
                {QUOTES.map((x) => (
                  <div key={x.n} aria-hidden={x.n !== q.n} className={`col-start-1 row-start-1 flex flex-col gap-4 transition-opacity duration-500 ${x.n === q.n ? "opacity-100" : "pointer-events-none opacity-0"}`}>
                    <div className="flex items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={x.img} alt="" loading="lazy" decoding="async" className="h-[76px] w-[76px] shrink-0 rounded-full object-cover object-top ring-2 ring-white shadow-[0_6px_18px_rgba(120,30,50,0.22)]" />
                      <div className="min-w-0 flex-1">
                        <b className="block text-[18px] font-bold text-[#3b252a]">{x.n}</b>
                        <p className="text-[14px] leading-snug text-[#5a4a4d]">{x.r}</p>
                      </div>
                      <a href={x.li} target="_blank" rel="noopener noreferrer" aria-label={`${x.n} on LinkedIn`} tabIndex={x.n === q.n ? 0 : -1} className="shrink-0 transition-transform hover:-translate-y-0.5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/logo/brands/linkedin.png" alt="" loading="lazy" decoding="async" className="h-7 w-7" />
                      </a>
                    </div>
                    <div>
<p style={{ fontFamily: quick.style.fontFamily }} className="text-[21px] font-normal italic leading-[1.6] text-[#3b252a]">&ldquo;{x.q.split(x.hl).map((part, k) => (k === 0 ? part : <span key={k}><mark className="bg-transparent font-bold text-[#3b252a]">{x.hl}</mark>{part}</span>))}&rdquo;</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-end gap-2">
                {QUOTES.map((x, k) => (
                  <button key={x.n} type="button" aria-label={`Show review ${k + 1}`} onClick={() => setI(k)} className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-[#b93743]" : "w-2 bg-[#e3c4ca]"}`} />
                ))}
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePrograms() {
  return (
    <section className="hm-sec hm-prog bg-white pb-12 pt-12">
      <div className={WRAP}>
        <h2 style={{ ...hd, color: "#2f3236" }} className={TITLE}>Hireginie Recruiter Academy</h2>
        <p className={SUB}>Remote careers in recruitment for women returning to work, homemakers, freshers and specially abled people.</p>
        <div className="hm-prog-grid mx-auto mt-12 grid max-w-[1100px] gap-6 lg:grid-cols-2">
          {PROGRAMS.map((p, i) => (
            <motion.div key={p.tag} {...rise(i)}>
              <div className={`hm-prog-card flex h-full flex-col overflow-hidden sm:flex-row ${CARD}`}>
                <div className="hm-prog-img h-[230px] w-full shrink-0 overflow-hidden bg-white sm:h-auto sm:w-[38%]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/programs/${p.id}.webp`} alt="" loading="lazy" decoding="async" className="h-full w-full origin-[50%_60%] scale-[1.3] object-contain sm:scale-100 sm:object-cover sm:object-[50%_75%]" />
                </div>
                <div className="hm-prog-txt flex flex-1 flex-col justify-center p-7">
                  <h3 style={hd} className="text-[24px] font-medium text-[#3b252a]">{p.t}</h3>
                  <p className="hm-prog-d mt-3 text-[14px] leading-relaxed text-[#333]">{p.d}</p>
                  {/* plain link so the programs page opens at this section */}
                  <a href={`/programs#${p.id}`} style={{ color: RED }} className="hm-prog-a mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium transition-all hover:gap-3">
                    Learn More <HugeiconsIcon icon={ArrowRight02Icon} size={18} aria-hidden />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
