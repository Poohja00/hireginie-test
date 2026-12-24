"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon, Download01Icon } from "@hugeicons/core-free-icons";
import { wrap } from "@/components/SitePage";

// Content follows the two program brochures (public/programs/*.pdf). Confirm the figures before launch.
type Program = {
  id: "beyond-bias" | "accelerator";
  tab: string;
  name: string;
  title: string;
  body: string;
  whoTitle: string;
  who: string[];
  steps: { when: string; t: string; d: string }[];
  cta: string;
  brochure: string;
};

const PROGRAMS: Program[] = [
  {
    id: "beyond-bias",
    tab: "Beyond Bias",
    name: "Beyond Bias Program",
    title: "Your potential has no expiry date.",
    body: "Three months of free recruitment training and certification with industry experts, then work from home as an Elite Talent Partner.",
    whoTitle: "Who can join",
    who: ["Homemakers", "Women on a long career break", "Freshers", "Specially abled people", "Retired professionals"],
    steps: [
      { when: "Months 1 to 3", t: "Virtual classroom training", d: "Comprehensive recruitment training and practice sessions with industry experts." },
      { when: "During training", t: "On the job learning", d: "Remote training on end to end talent acquisition, with guided recruitment projects and payouts." },
      { when: "After certification", t: "Elite Talent Partner", d: "Work with us from home on a revenue sharing model, with the recruitment tools provided." },
    ],
    cta: "Apply for Beyond Bias",
    brochure: "/programs/Beyond-Bias-Programme-Brochure.pdf",
  },
  {
    id: "accelerator",
    tab: "Accelerator",
    name: "Accelerator Program",
    title: "Turn curiosity into a career.",
    body: "A six month remote internship in Talent Acquisition and HR, with a full time remote job at Hireginie after.",
    whoTitle: "Eligibility",
    who: ["Graduate or post graduate", "Passionate about a Talent Acquisition role", "Excellent communication"],
    steps: [
      { when: "Months 1 to 3", t: "Recruitment training", d: "An unpaid internship covering technical, soft skills, strategy, communication and managerial training." },
      { when: "Months 4 to 6", t: "On the job training", d: "A paid internship with hands-on experience in Talent Acquisition." },
      { when: "After month 6", t: "Full time remote job", d: "A full time remote opportunity with Hireginie." },
    ],
    cta: "Apply for Accelerator",
    brochure: "/programs/Accelerate-Programme-Brochure.pdf",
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
    <section id="programs-tabs" className="scroll-mt-[90px] bg-white pb-8 pt-4 lg:pb-[32px]">
      <div className={wrap}>
        <div role="tablist" aria-label="Choose a program" className="mx-auto flex max-w-[420px] justify-center gap-8 border-b border-[#3b252a]/10">
          {PROGRAMS.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === which} onClick={() => setWhich(x.id)} className={`-mb-px border-b-2 px-1 pb-3 text-[16px] font-medium transition-colors ${x.id === which ? "border-[#4D6D8A] text-[#4D6D8A]" : "border-transparent text-[#6b5b5f] hover:text-[#2f3236]"}`}>
              {x.tab}
            </button>
          ))}
        </div>

        <div key={p.id} className="mx-auto mt-7 max-w-[1000px]">
          <div className="text-center">
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#4D6D8A]">{p.name}</p>
            <h2 className="mt-3 text-[28px] font-medium leading-[1.2] !text-[#555] lg:text-[38px]">{p.title}</h2>
            <p className="mx-auto mt-3 max-w-[640px] text-[16px] leading-[1.7] text-[#6b5a5d] lg:text-[18px]">{p.body}</p>
          </div>

          <div className="mt-5 text-center">
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#4D6D8A]">{p.whoTitle}</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-2">
              {p.who.map((w) => <li key={w} className="rounded-full border border-[#3b252a]/12 px-4 py-1.5 text-[14px] text-[#3b252a]">{w}</li>)}
            </ul>
          </div>

          <ol className={`mt-7 grid gap-5 ${p.steps.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
            {p.steps.map((s, i) => (
              <li key={s.t} className="border-t border-[#3b252a]/10 pt-4">
                <span className="text-[14px] tracking-[0.12em] text-[#4D6D8A]">0{i + 1}</span>
                <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8a7a7e]">{s.when}</p>
                <h3 className="mt-2 text-[18px] font-medium leading-snug text-[#2f3236]">{s.t}</h3>
                <p className="mt-1.5 text-[15px] leading-[1.6] text-[#6b5a5d]">{s.d}</p>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact?for=join" className="inline-flex h-[48px] items-center gap-2 rounded-lg bg-accent px-7 text-[16px] font-medium text-white transition hover:bg-[#9c2d39]">
              {p.cta} <HugeiconsIcon icon={ArrowRight02Icon} size={18} aria-hidden />
            </Link>
            <a href={p.brochure} download className="inline-flex h-[48px] items-center gap-2 rounded-lg border border-[#4D6D8A] px-6 text-[16px] font-medium text-[#4D6D8A] transition hover:bg-[#4D6D8A]/10">
              <HugeiconsIcon icon={Download01Icon} size={18} aria-hidden /> Download brochure
            </a>
          </div>
          <p className="mt-2 text-center text-[13px] text-[#8a7a7e]">A recruiter from our team replies within one working day.</p>
        </div>

      </div>
    </section>
  );
}
