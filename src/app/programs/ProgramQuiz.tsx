"use client";

import { useState } from "react";

type Id = "beyond-bias" | "accelerator";
const TAB: Record<Id, string> = { "beyond-bias": "Beyond Bias", accelerator: "Accelerator" };
const QUIZ: { q: string; o: { t: string; id: Id }[] }[] = [
  { q: "How much time can you give?", o: [{ t: "Flexible hours around my life", id: "beyond-bias" }, { t: "Full time, six days a week", id: "accelerator" }] },
  { q: "What are you looking for?", o: [{ t: "Learn first, then work as a partner", id: "beyond-bias" }, { t: "A full time remote career", id: "accelerator" }] },
];

// Two quick questions in the hero. "Show me" tells ProgramTabs which program to open through the page hash.
export default function ProgramQuiz() {
  const [ans, setAns] = useState<(Id | null)[]>([null, null]);

  const show = (id: Id) => {
    if (window.location.hash.slice(1) === id) window.dispatchEvent(new HashChangeEvent("hashchange"));
    else window.location.hash = id;
    document.getElementById("programs-tabs")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="max-md:hidden rounded-2xl bg-white p-4 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)]">
      <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">Not sure which one?</p>
      {QUIZ.map((q, qi) => (
        <div key={q.q} className="mt-3">
          <p className="text-[14px] font-semibold text-dark">{q.q}</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {q.o.map((o) => (
              <button key={o.t} onClick={() => setAns((a) => a.map((v, i) => (i === qi ? o.id : v)))} className={`rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${ans[qi] === o.id ? "border-accent bg-accent text-white" : "border-[#e8c7cc] bg-white text-[#5a4a4d] hover:border-accent"}`}>{o.t}</button>
            ))}
          </div>
        </div>
      ))}
      {ans.every(Boolean) && (
        <div className="mt-3 flex flex-wrap items-center gap-2.5 rounded-lg bg-[#fffafa] px-3 py-2 ring-1 ring-[#efe6e8]">
          {ans[0] === ans[1] ? (
            <>
              <p className="text-[13.5px] text-dark"><b>{TAB[ans[0]!]}</b> looks like your fit.</p>
              <button onClick={() => show(ans[0]!)} className="rounded-md bg-accent px-3 py-1.5 text-[12.5px] font-bold text-white">Show me</button>
            </>
          ) : (
            <p className="text-[13.5px] text-dark">Either could work for you. Compare both below, or talk to us and we will help you choose.</p>
          )}
        </div>
      )}
    </div>
  );
}
