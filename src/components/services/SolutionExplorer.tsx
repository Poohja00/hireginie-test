"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  UserSearch01Icon, Crown03Icon, UserGroup03Icon, AddTeamIcon, Briefcase01Icon, DocumentValidationIcon, ShieldUserIcon, Tick02Icon,
} from "@hugeicons/core-free-icons";

const RED = "#b93743", GOLD = "#a8853f", TEAL = "#316B64", SOFT = "#6b5a5d"; // GOLD/TEAL kept on data (c) but the UI is single-accent

export const SOLUTIONS = [
  { id: "talent-search", icon: UserSearch01Icon, c: RED, t: "Talent Search & Advisory", tag: "Find the talent that moves your business forward.",
    d: "Domain-focused recruiters combine strategic sourcing and structured screening to find relevant professionals across IT and non-IT functions, for startups building core teams and enterprises entering new markets.",
    caps: ["Permanent IT and non-IT hiring", "Specialist and niche roles", "Mid and senior-level hiring", "Cross-functional recruitment", "Screening and interview coordination", "Offer and joining follow-ups"],
    ideal: "Teams that need one dependable partner across many roles, functions and levels.", cta: "Discuss your hiring requirements" },
  { id: "executive-search", icon: Crown03Icon, c: GOLD, t: "Executive Search", tag: "Exceptional leadership changes a business.",
    d: "Confidential search strategies, targeted headhunting and focused evaluation for the leadership roles that shape your direction.",
    caps: ["CXO and C-suite hiring", "Senior and functional leadership", "Confidential, discreet searches", "Targeted headhunting", "Leadership talent mapping", "Discreet reference checks"],
    ideal: "Founders, boards and organisations hiring for growth or transformation.", cta: "Find your next leader" },
  { id: "recruiter-on-demand", icon: UserGroup03Icon, c: TEAL, t: "Recruiter on Demand (RPO)", tag: "Recruitment expertise, when you need it.",
    d: "Experienced recruiters who work as an extension of your talent acquisition team, so you can scale hiring without adding permanent recruitment headcount.",
    caps: ["Dedicated recruiters", "Recruitment process outsourcing", "Support for in-house TA teams", "Mandate management", "Scalable sourcing and screening", "Flexible engagement"],
    ideal: "Lean HR teams and businesses with changing or high-volume hiring demand.", cta: "Extend your recruitment team" },
  { id: "volume-hiring", icon: AddTeamIcon, c: RED, t: "Volume Hiring", tag: "Build at scale without losing the individual.",
    d: "A distributed recruiter network and structured screening to run many mandates across locations, functions and levels, with consistent evaluation.",
    caps: ["Large and multi-position hiring", "Workforce ramp-ups", "Multi-location recruitment", "Coordinated screening", "Pipeline management", "Scheduling and joining support"],
    ideal: "New teams, new markets and fast workforce expansion.", cta: "Plan your next expansion" },
  { id: "employer-of-record", icon: Briefcase01Icon, c: GOLD, t: "Employer of Record (EOR)", tag: "You grow the business. We handle employment.",
    d: "Your designated employees sit on our payroll while you keep day-to-day oversight of their work. We support the administrative side of employment.",
    caps: ["Onboarding and documentation", "Payroll administration", "Salary disbursement", "Benefits administration", "Statutory compliance support", "Employment records"],
    ideal: "Growing organisations that want less employment administration.", cta: "Discuss workforce requirements" },
  { id: "reference-checks", icon: DocumentValidationIcon, c: TEAL, t: "Discreet Reference Checks", tag: "Clarity before critical hiring decisions.",
    d: "Confidential insights from former colleagues and professional associates, with the right authorisation, to complement your own evaluation.",
    caps: ["Confidential professional references", "Employment history insights", "Capability feedback", "Leadership and collaboration insights", "Support for senior hires", "Confidential reporting"],
    ideal: "Leadership appointments, specialist hires and other critical decisions.", cta: "Hire with confidence" },
  { id: "posh", icon: ShieldUserIcon, c: RED, t: "POSH Compliance Support", tag: "Respectful workplaces build stronger teams.",
    d: "Support to strengthen how your organisation prevents sexual harassment and builds a culture of respect, responsibility and workplace safety, so every person can contribute with dignity.",
    caps: [], ideal: "Organisations strengthening workplace safety and compliance.", cta: "Discuss POSH compliance" },
];

// Tabbed explorer: one solution open at a time. Links to #<id> (from the hero chips, footer or elsewhere) open that tab.
export default function SolutionExplorer({ hd }: { hd: React.CSSProperties }) {
  const [a, setA] = useState(0);

  useEffect(() => {
    const sync = () => {
      const i = SOLUTIONS.findIndex((s) => `#${s.id}` === location.hash);
      if (i >= 0) setA(i);
    };
    sync();
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);

  const s = SOLUTIONS[a];
  return (
    <div className="relative grid gap-4 lg:grid-cols-[340px_1fr] lg:gap-6">
      {/* anchors so /services#id lands here */}
      {SOLUTIONS.map((x) => <span key={x.id} id={x.id} className="svc absolute top-0" aria-hidden />)}

      <div role="tablist" aria-label="Solutions" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
        {SOLUTIONS.map((x, i) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={i === a}
            onClick={() => { setA(i); history.replaceState(null, "", `#${x.id}`); }}
            className={`group flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left transition lg:rounded-2xl lg:py-3.5 border ${i === a ? "border-[#c9a15a]/45 bg-white shadow-[0_1px_2px_rgba(59,37,42,.05),0_14px_30px_-16px_rgba(185,55,67,.35)]" : "border-transparent hover:bg-white/70"}`}
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl transition" style={{ background: i === a ? "#b93743" : "#fbf0f1", color: i === a ? "#fff" : RED, boxShadow: i === a ? "0 8px 18px -8px rgba(185,55,67,.6)" : "none" }}>
              <HugeiconsIcon icon={x.icon} size={18} strokeWidth={1.6} />
            </span>
            <span className={`whitespace-nowrap text-[16px] lg:whitespace-normal ${i === a ? "font-semibold" : "font-medium text-[#3b252a]/75"}`}>{x.t}</span>
            <span className={`ml-auto hidden text-[#b08a45] transition lg:block ${i === a ? "opacity-100" : "opacity-0 group-hover:opacity-40"}`}>&rarr;</span>
          </button>
        ))}
      </div>

      <div key={s.id} role="tabpanel" className="se-in relative overflow-hidden rounded-[28px] border border-[#b93743]/10 bg-gradient-to-br from-white via-white to-[#fdf5f5] p-7 shadow-[0_1px_2px_rgba(59,37,42,.04),0_24px_50px_-28px_rgba(59,37,42,.28)] lg:p-12">
        <style>{`.se-in{animation:se-in .45s cubic-bezier(.2,.7,.2,1)}@keyframes se-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes se-shine{to{background-position:-200% 0}}@media (prefers-reduced-motion:reduce){.se-in{animation:none}}`}</style>
        <span aria-hidden className="absolute inset-x-0 top-0 h-[3px]" style={{ background: "linear-gradient(90deg,#c9a15a,#ffd99a,#c9a15a)", backgroundSize: "200% 100%", animation: "se-shine 4s linear infinite" }} />
        <span aria-hidden style={{ ...hd, background: "linear-gradient(180deg,#e3c27f,#b08a45)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }} className="pointer-events-none absolute right-7 top-4 text-[90px] leading-none opacity-25 lg:right-12 lg:text-[130px]">{String(a + 1).padStart(2, "0")}</span>
        <div className="relative flex items-center gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white" style={{ background: "#b93743", boxShadow: "0 14px 28px -12px rgba(185,55,67,.6)" }}><HugeiconsIcon icon={s.icon} size={26} strokeWidth={1.6} /></span>
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#b08a45]">Solution {String(a + 1).padStart(2, "0")} of {SOLUTIONS.length}</p>
        </div>
        <h3 style={hd} className="relative mt-5 text-[28px] font-medium leading-[1.15] tracking-[-0.015em] lg:text-[38px]">{s.t}</h3>
        <p style={{ ...hd, color: "#b93743" }} className="mt-2 text-[18px] italic lg:text-[20px]">{s.tag}</p>
        <p className="mt-5 max-w-[640px] text-[16px] leading-[1.7]" style={{ color: SOFT }}>{s.d}</p>
        {s.caps.length > 0 && (
          <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {s.caps.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-[16px]">
                <span className="mt-[1px] grid h-5 w-5 shrink-0 place-items-center rounded-full" style={{ background: "linear-gradient(135deg,#d9b56f,#b08a45)", color: "#fff" }}><HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.2} /></span>
                {c}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-8 flex flex-col gap-4 border-t border-[#3b252a]/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[420px] text-[15.5px] leading-[1.6]" style={{ color: SOFT }}><b className="font-semibold text-[#3b252a]">Ideal for:</b> {s.ideal}</p>
          <Link href="/contact" className="shrink-0 self-start rounded-lg bg-[#b93743] px-5 py-3 text-[15.5px] font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#9c2d39] sm:self-center">{s.cta}</Link>
        </div>
      </div>
    </div>
  );
}
