import { HugeiconsIcon } from "@hugeicons/react";
import { Certificate01Icon, Home01Icon, Rocket01Icon, UserGroup02Icon, UserMultiple02Icon, Video01Icon } from "@hugeicons/core-free-icons";
import SitePage, { wrap } from "@/components/SitePage";
import Reveal from "@/components/Reveal";
import ProgramTabs from "./ProgramTabs";
import { titleSans, titleAccent } from "@/lib/titleFonts";

export const metadata = {
  title: "Women Returnship and Recruiter Training Programs | Hireginie",
  description: "Remote recruitment training for women returning to work, homemakers, freshers and specially abled people, with work from home roles after.",
};

const DETAILS = [
  { i: Video01Icon, t: "Learn live from experts", d: "Interactive virtual classes and practice sessions with people who do this work every day." },
  { i: Rocket01Icon, t: "Work on real hiring projects", d: "Learn by doing on live mandates, with payouts on closures while you learn." },
  { i: UserGroup02Icon, t: "A mentor in your corner", d: "Guidance from industry leaders who walk with you through the whole program." },
  { i: Home01Icon, t: "Work from home, your way", d: "The training and the work are fully remote, so your career fits around your life." },
  { i: Certificate01Icon, t: "A certificate you can show", d: "Get certified in recruitment on completing the program, and carry it with you." },
  { i: UserMultiple02Icon, t: "A community that gets it", d: "Learn alongside women and new talent starting fresh, sharing wins, questions and encouragement." },
];

export default function Programs() {
  return (
    <SitePage crumb="Programs">
      {/* hero: headline on the left, the quick quiz beside it so the programs stay in view */}
      <div className="relative overflow-hidden">
        <section className={`${wrap} relative grid items-center gap-8 pb-4 pt-6 lg:grid-cols-1 lg:gap-14 text-center lg:pb-4 lg:pt-8`}>
          <Reveal>
            <h1 className={`${titleSans.className} !text-[#555] text-[36px] font-normal leading-[1.1] tracking-[-0.02em] lg:text-[56px]`}>A <span className={titleAccent.className} style={{ color: "#2f3236", fontWeight: 700, fontStyle: "italic" }}>career in recruitment</span>, built around <span className={titleAccent.className} style={{ color: "#2f3236", fontWeight: 700, fontStyle: "italic" }}>your life</span></h1>
            <p className="mx-auto mt-3 max-w-[700px] text-[19px] leading-[1.55] text-[#6b5a5d] lg:text-[22px]">Hireginie Recruiter Academy trains people left out of the job market to build careers in recruitment, fully from home.</p>
            <p className="mx-auto mt-3 max-w-[700px] text-[19px] leading-[1.55] text-[#6b5a5d] lg:text-[22px]"><span className="italic text-[#b93743]">Value what you value more.</span> We value your priorities.</p>
          </Reveal>
        </section>
      </div>

      <ProgramTabs />

      <section className="relative overflow-hidden bg-white py-6 lg:py-8">
        <div className={`${wrap} relative`}>
          <p className="text-center text-[13px] font-semibold uppercase tracking-[0.18em] text-[#4D6D8A]">What you get</p>
          <h2 className="mt-2 text-center text-[26px] font-medium leading-tight !text-[#555] lg:text-[34px]">What you get with us</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DETAILS.map((d, idx) => (
              <Reveal key={d.t} delay={idx * 0.05}>
                <div className="flex h-full gap-4 rounded-xl border border-[#3b252a]/10 bg-white p-5 transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(59,37,42,.3)]">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#fdecee] text-[#b93743]"><HugeiconsIcon icon={d.i} size={21} strokeWidth={1.6} /></span>
                  <div>
                    <h3 className="text-[17px] font-semibold leading-snug">{d.t}</h3>
                    <p className="mt-1 text-[14px] leading-[21px] text-[#4a3a3d]">{d.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </SitePage>
  );
}
