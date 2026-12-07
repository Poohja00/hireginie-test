import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  UserSearch01Icon, Crown03Icon, UserGroup03Icon, AddTeamIcon, Briefcase01Icon, DocumentValidationIcon, ShieldUserIcon,
} from "@hugeicons/core-free-icons";

const RED = "#b93743", GOLD = "#b93743", TEAL = "#b93743", SOFT = "#6b5a5d"; // GOLD/TEAL kept on data (c) but the UI is single-accent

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

// Simple grid: icon with name and one line beside it. Boxes keep the #<id> anchors used by hero chips and the footer.
export default function SolutionExplorer({ hd }: { hd: React.CSSProperties }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {SOLUTIONS.map((x) => (
        <Link key={x.id} id={x.id} href="/contact" className="svc group flex items-center gap-4 rounded-xl border border-[#efe6e8] bg-white p-5 transition hover:-translate-y-1 hover:border-[#e8c7cc]">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#fff1f3] text-[#b93743]"><HugeiconsIcon icon={x.icon} size={24} strokeWidth={1.6} /></span>
          <div>
            <h3 style={hd} className="text-[19px] font-medium leading-snug text-[#3b252a]">{x.t}</h3>
            <p className="mt-1 text-[15px] leading-snug" style={{ color: SOFT }}>{x.tag}</p>
          </div>
        </Link>
      ))}
      <Link href="/contact" className="group flex items-center justify-between gap-4 rounded-xl bg-[#b93743] p-5 text-white transition hover:-translate-y-1 hover:bg-[#9c2d39]">
        <h3 style={{ ...hd, color: "#fff" }} className="!text-white text-[19px] font-medium leading-snug">Not sure which fits? Tell us the goal and we will suggest an approach</h3>
        <span className="!text-white text-[22px]">&rarr;</span>
      </Link>
    </div>
  );
}
