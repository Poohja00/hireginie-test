import { Domine } from "next/font/google";

// Local preview only: colour options for the hero stats bar. Never push.
export const metadata = { robots: { index: false, follow: false }, title: "Stats options" };
const domine = Domine({ subsets: ["latin"], weight: ["500"] });
const S = [["750+", "Successful hires"], ["25+", "Industries served"], ["Pan India", "Talent network"], ["50+", "Specialised recruiters"]];
const ROWS = [
  { t: "1. Gold numbers (now)", n: "pm-num", l: "#6b5a5d" },
  { t: "2. Dark numbers, crimson labels (before)", n: "text-[#3b252a]", l: "#b93743" },
  { t: "3. Crimson numbers, grey labels", n: "text-[#b93743]", l: "#6b5a5d" },
  { t: "4. Dark numbers, gold labels", n: "text-[#3b252a]", l: "#b08a45" },
];

export default function StatsOptions() {
  return (
    <div className="min-h-screen bg-[#feedf0] px-10 py-10" style={{ fontFamily: "Satoshi, sans-serif" }}>
      {ROWS.map((r) => (
        <div key={r.t} className="mx-auto mb-8 max-w-[1100px]">
          <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.18em] text-[#b93743]">{r.t}</p>
          <div className="grid grid-cols-4 rounded-2xl border border-white/80 bg-white/70 py-5">
            {S.map(([n, l], i) => (
              <div key={l} className={`px-6 ${i ? "border-l border-[#3b252a]/10" : ""}`}>
                <p style={{ fontFamily: domine.style.fontFamily }} className={`${r.n} text-[28px] font-medium leading-none`}>{n}</p>
                <p className="mt-1.5 text-[13.5px]" style={{ color: r.l }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
