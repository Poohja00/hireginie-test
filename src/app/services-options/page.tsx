import { Domine } from "next/font/google";
import { HugeiconsIcon } from "@hugeicons/react";
import { Globe02Icon, UserStar01Icon, Target02Icon, Resize01Icon, AiBrain01Icon, Agreement01Icon, Tick02Icon } from "@hugeicons/core-free-icons";

// Local preview only: three options for the "What makes us different" section. Never push.
export const metadata = { robots: { index: false, follow: false }, title: "Options" };

const domine = Domine({ subsets: ["latin"], weight: ["400", "500"] });
const hd = { fontFamily: domine.style.fontFamily };
const SOFT = "#6b5a5d";
const MAROON = "radial-gradient(45% 90% at 85% 40%,rgba(224,107,98,.45) 0%,rgba(224,107,98,0) 70%),radial-gradient(50% 90% at 10% 10%,rgba(185,55,67,.55) 0%,rgba(185,55,67,0) 70%),linear-gradient(135deg,#3b1020 0%,#5a1a2c 55%,#7a2434 100%)";

const A = [
  { icon: Globe02Icon, t: "Collaborative sourcing", d: "A nationwide network widens every search beyond conventional channels." },
  { icon: UserStar01Icon, t: "Domain-led recruiters", d: "Industry-focused people who understand your market and your roles." },
  { icon: Target02Icon, t: "Precision over volume", d: "Relevant candidates, not a flood of résumés." },
  { icon: Resize01Icon, t: "Flexible as you grow", d: "Solutions that adapt to your hiring volume and business stage." },
  { icon: AiBrain01Icon, t: "Technology with judgement", d: "Tools for speed, with human understanding at the centre." },
  { icon: Agreement01Icon, t: "Shared success", d: "Accountability, clear communication and lasting relationships." },
];

const Title = ({ light }: { light?: boolean }) => (
  <h2 style={{ ...hd, color: light ? "#fff" : "#3b252a" }} className="text-[34px] font-medium leading-[1.15] tracking-[-0.02em]">
    Greater reach. Deeper expertise. <span className="italic" style={{ color: light ? "#ffc9a8" : "#b93743", fontWeight: 400 }}>Better hiring conversations.</span>
  </h2>
);
const Label = ({ n, t }: { n: string; t: string }) => (
  <p className="mx-auto max-w-[1200px] px-6 pb-3 pt-14 text-[13px] font-bold uppercase tracking-[0.2em] text-[#b93743]">Option {n}: {t}</p>
);

export default function Options() {
  return (
    <div className="bg-[#f3f0ef] pb-20" style={{ fontFamily: "Satoshi, sans-serif", color: "#3b252a" }}>
      <style>{`
        .num{font-family:${domine.style.fontFamily};background:linear-gradient(180deg,#e3c27f,#b08a45);-webkit-background-clip:text;background-clip:text;color:transparent}
        .run{width:0;animation:run 9s linear infinite}@keyframes run{0%{width:0;opacity:1}80%{width:100%;opacity:1}92%{width:100%;opacity:1}100%{width:100%;opacity:0}}
        ${A.map((_, i) => `.col${i}{animation:col${i} 9s linear infinite}@keyframes col${i}{0%${i ? `,${(i * 80) / 6 - 0.5}%` : ""}{color:rgba(185,55,67,.35)}${(i * 80) / 6 + 0.01}%,92%{color:#b93743}100%{color:rgba(185,55,67,.35)}}`).join("")}
      `}</style>

      {/* A: maroon glass cards, same look as the steps band */}
      <Label n="A" t="Maroon with glass cards (matches the steps band)" />
      <section className="mx-auto max-w-[1200px] rounded-[28px] px-10 py-12 text-white" style={{ background: MAROON }}>
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_1.4fr]">
          <Title light />
          <p className="max-w-[460px] text-[15px] leading-[1.7] text-[#f6d9de]/85 lg:justify-self-end">Six reasons teams across India trust us with the roles that matter most.</p>
        </div>
        <div className="mt-9 grid grid-cols-3 gap-3">
          {A.map((a, i) => (
            <div key={a.t} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm transition hover:bg-white/[0.1]">
              <div className="flex items-center justify-between">
                <HugeiconsIcon icon={a.icon} size={22} strokeWidth={1.5} className="text-[#ffd99a]" />
                <span style={hd} className="text-[13px] text-[#ffd99a]/70">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 style={{ ...hd, color: "#fff" }} className="mt-4 text-[18px] font-medium">{a.t}</h3>
              <p className="mt-1 text-[14px] leading-[1.55] text-[#f6d9de]/80">{a.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* B: six editorial columns, a gold line runs across the top and lights each number */}
      <Label n="B" t="Six columns with a running gold line" />
      <section className="mx-auto max-w-[1200px] rounded-[28px] bg-white px-10 py-12">
        <div className="mx-auto max-w-[720px] text-center"><Title /></div>
        <div className="relative mt-10">
          <span className="absolute inset-x-0 top-0 h-px bg-[#3b252a]/10" />
          <span className="run absolute left-0 top-[-0.5px] h-[2px] bg-gradient-to-r from-[#c9a15a] to-[#ffd99a] shadow-[0_0_10px_rgba(255,217,154,.7)]" />
          <div className="grid grid-cols-6">
            {A.map((a, i) => (
              <div key={a.t} className={`px-4 pt-6 ${i ? "border-l border-[#3b252a]/[0.07]" : ""}`}>
                <span style={hd} className={`col${i} text-[34px] leading-none`}>{String(i + 1).padStart(2, "0")}</span>
                <h3 style={hd} className="mt-4 text-[16px] font-medium leading-snug">{a.t}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.55]" style={{ color: SOFT }}>{a.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C: statement left, clean two-column checklist right */}
      <Label n="C" t="Statement and a clean gold checklist" />
      <section className="mx-auto grid max-w-[1200px] items-center gap-12 rounded-[28px] bg-white px-10 py-12 lg:grid-cols-[0.9fr_1.4fr]">
        <div>
          <Title />
          <p className="mt-4 max-w-[380px] text-[15px] leading-[1.7]" style={{ color: SOFT }}>Six reasons teams across India trust us with the roles that matter most.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-10 gap-y-7">
          {A.map((a) => (
            <div key={a.t} className="flex items-start gap-3.5">
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-white" style={{ background: "linear-gradient(135deg,#d9b56f,#b08a45)" }}><HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.2} /></span>
              <div>
                <h3 style={hd} className="text-[17px] font-medium">{a.t}</h3>
                <p className="mt-1 text-[14px] leading-[1.55]" style={{ color: SOFT }}>{a.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
