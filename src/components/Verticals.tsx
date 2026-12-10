import { Domine } from "next/font/google";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { FlashIcon, GraduationScrollIcon, UserSearch01Icon } from "@hugeicons/core-free-icons";
import Reveal from "@/components/Reveal";

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600"] });

const VERTICALS = [
  { i: UserSearch01Icon, t: "Talent Search & Advisory", href: "#solutions", cta: "Explore solutions", d: "Strategic talent search and high-impact recruitment solutions that help organizations hire talent for lasting growth." },
  { i: FlashIcon, t: "AI First Talent Marketplace", href: "/contact", cta: "Talk to us", d: "An AI-powered platform that brings businesses, talent and partners together for faster hiring and seamless collaboration." },
  { i: GraduationScrollIcon, t: "Recruiter Academy", href: "/programs", cta: "Explore programs", d: "Empowering underrepresented talent, including women and the specially abled, to build recruitment careers." },
];

// The three Hireginie Talent Cloud verticals, as in the pitch deck (page 4). Used on Home, Solutions and Company.
export default function Verticals({ className = "py-8 lg:py-[40px]", hero = false }: { className?: string; hero?: boolean }) {
  const H = hero ? "h1" : "h2";
  return (
    <section className={className}>
      <style>{`.vt-kw{font-family:${domine.style.fontFamily} !important;font-style:italic;color:#b93743;font-weight:400}`}</style>
      <div className="pw">
        <Reveal>
          <H className={`mx-auto max-w-[1300px] text-center font-medium tracking-[-0.025em] text-[#3b252a] ${hero ? "text-[42px] leading-[1.08] lg:text-[68px]" : "text-[34px] leading-[1.15] lg:text-[50px]"}`}>
            Three businesses. <span className="vt-kw">One talent cloud.</span>
          </H>
        </Reveal>
        <div className={`mx-auto ${hero ? "mt-16 max-md:mt-8" : "mt-14"} grid max-w-[1300px] md:grid-cols-3 ${hero ? "gap-4" : "gap-12 md:gap-14"}`}>
          {VERTICALS.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.06} className="h-full">
              {hero ? (
                <div className="pm-tile flex h-full gap-4 rounded-2xl p-5">
                  <span className="pm-ico pm-ico-soft grid h-11 w-11 shrink-0 place-items-center rounded-xl"><HugeiconsIcon icon={v.i} size={21} strokeWidth={1.6} /></span>
                  <div className="flex flex-col">
                    <h3 className="text-[19px] font-semibold leading-snug text-[#3b252a]">{v.t}</h3>
                    <p className="mt-1.5 text-[16px] leading-[1.6] text-[#4a3a3d]">{v.d}</p>
                    <Link href={v.href} className="mt-auto pt-4 text-[15px] font-medium text-[#b93743] hover:underline">{v.cta} &rarr;</Link>
                  </div>
                </div>
              ) : (
                <div className="flex h-full flex-col border-t border-[#3b252a]/15 pt-6">
                  <div className="flex items-center gap-4">
                    <span className="vt-kw text-[44px] leading-none">0{i + 1}</span>
                    <h3 className="text-[24px] font-medium leading-[1.2] tracking-[-0.015em] text-[#3b252a]">{v.t}</h3>
                  </div>
                  <p className="mt-4 text-[17px] leading-[1.7] text-[#6b5a5d]">{v.d}</p>
                  <Link href={v.href} className="mt-auto pt-5 text-[16px] font-medium text-[#b93743] hover:underline">{v.cta} &rarr;</Link>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
