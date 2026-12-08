"use client";

import ProgramQuiz from "./ProgramQuiz";
import { useEffect, useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, ArrowRight02Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { wrap } from "@/components/SitePage";

// Facts from the Hireginie Recruiter Academy introduction deck. Confirm the figures before launch.
type Program = {
  id: "beyond-bias" | "accelerator";
  tab: string;
  name: string;
  title: string;
  body: string;
  chips: string[];
  tag: string;
  who: string[];
  steps: { when: string; t: string; d: string }[];
  extras: { h: string; list: string[] }[];
  cta: string;
};

const PROGRAMS: Program[] = [
  {
    id: "beyond-bias",
    tab: "Beyond Bias",
    name: "Beyond Bias Program",
    title: "Your potential has no expiry date.",
    body: "Rediscover your professional side through free remote recruitment training and explore working as a Talent Partner.",
    chips: ["Free remote training", "Certification", "Work from home pathway", "Flexible hours", "Revenue share partnership"],
    tag: "A fresh start, with room for life.",
    who: ["Homemakers", "Women returning after a long career break", "Freshers", "Specially abled people"],
    steps: [
      { when: "Months 1 to 3", t: "Virtual classroom training", d: "Comprehensive recruitment training and practice sessions with industry experts." },
      { when: "During training", t: "On the job learning", d: "Remote training on end to end talent acquisition through guided recruitment projects with payouts." },
      { when: "After certification", t: "Elite Talent Partner", d: "Work with us from home on a 60% revenue sharing model, with the recruitment tools provided." },
    ],
    extras: [
      { h: "Earn while you learn", list: ["15% payout on successful closures you collaborate on during training", "30% payout on closures you handle end to end during training", "After training, 60% on every closure you handle end to end"] },
      { h: "How you work", list: ["Fully from home", "Flexible hours that fit around your life", "You bring your skills, we provide training and tools"] },
    ],
    cta: "Apply for Beyond Bias",
  },
  {
    id: "accelerator",
    tab: "Accelerator",
    name: "Accelerator Program",
    title: "Turn curiosity into a career.",
    body: "Learn recruitment through practical experience, work with a mentor and explore a path towards full-time remote employment.",
    chips: ["Remote internship", "Mentor guidance", "Practical experience", "Certification", "Conditional employment pathway"],
    tag: "Learn by doing. Grow through experience.",
    who: ["People who want a full time career in talent acquisition", "Those ready to commit six days a week"],
    steps: [
      { when: "Month 1", t: "Virtual classroom training", d: "The skills and knowledge needed for recruitment and HR work, including technical, communication and soft skills." },
      { when: "Months 2 and 3", t: "Practical training and certification", d: "Live recruitment mandates under close mentorship." },
      { when: "Months 4 to 6", t: "Internship", d: "For those who complete certification and meet the billing targets through end to end closures. Otherwise an extension can be requested." },
      { when: "After month 6", t: "Full time remote job", d: "For those who meet the billing targets, with a fixed salary and incentives, subject to statutory deductions." },
    ],
    extras: [
      { h: "Support along the way", list: ["A mentor with you for the whole program", "Regular performance reviews to keep you growing", "A certificate when you complete all six months"] },
      { h: "Your rhythm", list: ["Full time, six days a week, with Sundays and company holidays off", "Daily attendance, so you build real momentum", "Live recruitment mandates from the first practical weeks"] },
    ],
    cta: "Apply for Accelerator",
  },
];

export default function ProgramTabs() {
  const [which, setWhich] = useState<Program["id"]>("beyond-bias");

  // links from other pages use #beyond-bias and #accelerator
  useEffect(() => {
    const pick = () => {
      const h = window.location.hash.slice(1);
      if (h === "beyond-bias" || h === "accelerator") setWhich(h);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  const p = PROGRAMS.find((x) => x.id === which)!;

  return (
    <section id="programs-tabs" className="scroll-mt-[90px] bg-white pb-16 pt-12 lg:pb-[72px]">
      <div className={wrap}>
        {/* choose a path */}
        <div role="tablist" aria-label="Choose a program" className="mx-auto grid max-w-[760px] grid-cols-2 gap-1.5 rounded-2xl bg-[#f3eeef] p-1.5">
          {PROGRAMS.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === which} onClick={() => setWhich(x.id)} className={`rounded-xl px-4 py-3 text-[16px] font-semibold transition-all lg:text-[17px] ${x.id === which ? "bg-white text-accent shadow-[0_6px_18px_-8px_rgba(120,30,50,0.35)]" : "text-[#6b5b5f] hover:text-dark"}`}>
              {x.tab}
            </button>
          ))}
        </div>

        <div key={p.id} className="mt-10">
          <p className="text-center text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">{p.name}</p>
          <h2 className="mt-2 text-center text-[28px] font-semibold leading-[1.25] lg:text-[38px]">{p.title}</h2>
          <p className="mx-auto mt-3 max-w-[720px] text-center text-[17px] leading-[1.6] text-[#5a4a4d] lg:text-[19px]">{p.body}</p>
          <ul className="mx-auto mt-6 grid max-w-[380px] grid-cols-2 gap-2 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center lg:flex-nowrap">
            {p.chips.map((c) => (
              <li key={c} className="flex items-center gap-1.5 rounded-xl bg-[#fceced] px-3 py-2 text-[13px] font-semibold leading-tight text-accent sm:whitespace-nowrap sm:rounded-full sm:px-3.5 sm:text-[14px]">
                <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2.6} />{c}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-center text-[17px] italic text-[#6b5b5f]" style={{ fontFamily: "var(--font-domine), Georgia, serif" }}>{p.tag}</p>

          <div className="mx-auto mt-10 grid max-w-[1100px] items-stretch gap-6 lg:grid-cols-2">
            <ProgramQuiz />
            {/* right: who + apply, stays in view while reading */}
            <aside>
              <div className="pm-tile rounded-2xl p-6 shadow-[0_24px_50px_-34px_rgba(120,30,50,0.35)]">
                <h3 className="text-center text-[19px] font-semibold md:text-left">Who can join</h3>
                <ul className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
                  {p.who.map((w) => <li key={w} className="rounded-full bg-[#fceced] px-3.5 py-1.5 text-[14px] font-medium text-accent">{w}</li>)}
                </ul>
                <Link href="/contact?for=join" className="mt-6 flex h-[50px] items-center justify-center gap-2 rounded-xl bg-accent text-[16px] font-bold text-white transition-transform hover:-translate-y-0.5">
                  {p.cta} <HugeiconsIcon icon={ArrowRight02Icon} size={18} aria-hidden />
                </Link>
                <p className="mt-3 text-center text-[13px] text-[#8a7a7e]">A recruiter from our team replies within one working day.</p>
              </div>
            </aside>
          </div>
        </div>

      </div>
    </section>
  );
}
