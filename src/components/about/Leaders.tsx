import type { CSSProperties, ReactNode } from "react";

// TODO-CLEANUP: dummy story text and quotes. Replace with the founders' real words and add their photos.
const initials = (n: string) => n.split(" ").map((w) => w[0]).join("");
const LEADERS = [
  {
    n: "Raziya Akhter", r: "Co-founder", g: ["#fbe3e6", "#f2b8c0"],
    q: "My skills did not go anywhere during the break. Nobody was hiring for them, so I built the place that would.",
    s: "Having returned to professional life after a career break, Raziya helped establish Hireginie with a belief that capability should never be defined by circumstance.",
  },
  {
    n: "Saima Khan", r: "Co-founder", g: ["#f1f1f2", "#d6d6da"],
    q: "Running a household is project management. We hire for that experience and we pay for it.",
    s: "Saima's journey from homemaker to co-founder reflects the ambition behind Hireginie: building a business where professional opportunities are accessible beyond conventional career paths.",
  },
  {
    n: "Susan", r: "Chief Executive Officer", g: ["#fdeef0", "#f6c9cf"],
    q: "I returned after years away and now run the company. A gap on the résumé says nothing about the next ten years.",
    s: "Susan's return to professional life led her to the leadership of Hireginie, where she guides the company's growth, operations and shared vision.",
  },
  {
    n: "Silky", r: "Director, CXO Hiring", g: ["#ececee", "#cfcfd4"],
    q: "Some of the strongest executives I have placed had a career pause. The résumé never shows how they led through it.",
    s: "Having resumed her own professional journey, Silky now leads Hireginie's executive hiring function, connecting organisations with talent for their most critical leadership roles.",
  },
];

export default function Leaders({ hd, eyebrow, className = "pb-24 pt-14 lg:pb-[120px] lg:pt-[64px]", title = "Meet the leadership", footer, sub = "Four women who were homemakers, paused their careers, and came back to build a company." }: { hd: CSSProperties; footer?: ReactNode; className?: string; title?: ReactNode; sub?: string; eyebrow?: string }) {
  return (
    <section id="team" className={className}>
      <div className="pw">
        {eyebrow && <p className="mb-3 text-center text-[15px] font-semibold uppercase tracking-[0.18em] text-[#b93743]">{eyebrow}</p>}
        <h2 style={hd} className={`mx-auto max-w-[1300px] text-center font-medium text-[34px] leading-[1.15] lg:text-[50px]`}>{title}</h2>
        <p className="mx-auto mt-[22px] max-w-[680px] text-center text-[17px] text-[#333] lg:text-[19px] lg:leading-[30px]">
          {sub}
        </p>

        <div className="mt-9 flex flex-col gap-3 lg:mt-[40px] lg:h-[440px] lg:flex-row lg:gap-3">
          {LEADERS.map((l) => (
            <article
              key={l.n}
              tabIndex={0}
              className="group/l relative flex overflow-hidden lg:min-h-[260px] rounded-[20px] border border-[#efe6e8] bg-white outline-none transition-[flex] duration-500 ease-[cubic-bezier(0.2,0.7,0.3,1)] hover:border-[#b93743] focus:border-[#b93743] lg:flex-1 lg:hover:flex-[3.4] lg:focus:flex-[3.4]"
            >
              <div
                className="relative hidden shrink-0 lg:block lg:basis-full lg:transition-[flex-basis] lg:duration-500 lg:group-hover/l:basis-[250px] lg:group-focus/l:basis-[250px]"
                style={{ background: `linear-gradient(160deg, ${l.g[0]}, ${l.g[1]})` }}
              >
                <span style={hd} className="absolute left-1/2 top-[42%] grid h-[96px] w-[96px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-[34px] font-semibold text-[#b93743]">
                  {initials(l.n)}
                </span>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white/95 to-transparent px-4 pb-4 pt-10 text-center">
                  <b className="block text-[17px] font-bold leading-[22px] text-[#3b252a]">{l.n}</b>
                  <span className="block text-[13.5px] leading-[18px] text-[#6b5b5f]">{l.r}</span>
                </div>
              </div>

              <div className="flex-1 p-5 lg:absolute lg:inset-y-0 lg:left-[250px] lg:right-0 lg:flex-none lg:p-10 lg:text-center lg:opacity-0 lg:transition-opacity lg:duration-300 lg:group-hover/l:opacity-100 lg:group-hover/l:delay-200 lg:group-focus/l:opacity-100 lg:group-focus/l:delay-200">
                <div className="flex items-center gap-3 lg:hidden">
                  <span style={{ ...hd, background: `linear-gradient(160deg, ${l.g[0]}, ${l.g[1]})` }} className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-[17px] font-semibold text-[#b93743]">{initials(l.n)}</span>
                  <div>
                    <b className="block text-[16px] font-bold leading-[20px] text-[#3b252a]">{l.n}</b>
                    <span className="block text-[13px] leading-[18px] text-[#6b5b5f]">{l.r}</span>
                  </div>
                </div>
                <span className="hidden text-[12px] uppercase tracking-[0.08em] text-[#b93743] lg:inline">{l.r}</span>
                <p style={hd} className="mt-4 text-[17px] font-medium leading-[26px] lg:mt-3 text-[#3b252a] lg:text-[28px] lg:leading-[40px]">
                  &ldquo;{l.q}&rdquo;
                </p>
                <span className="mx-auto mt-4 hidden h-[3px] w-[56px] bg-[#b93743] lg:block" />
                <p className="mt-4 hidden text-[14px] leading-[22px] text-[#5a4a4d] lg:block lg:text-[18px] lg:leading-[28px]">{l.s}</p>
              </div>
            </article>
          ))}
        </div>
        {footer}
      </div>
    </section>
  );
}
