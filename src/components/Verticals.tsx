import { Domine } from "next/font/google";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600"] });

const VERTICALS = [
  { t: "Talent Search & Advisory", href: "#solutions", cta: "Explore solutions", d: "Strategic talent search and high-impact recruitment solutions that help organizations hire talent for lasting growth." },
  { t: "AI First Talent Marketplace", href: "/contact", cta: "Talk to us", d: "An AI-powered platform that brings businesses, talent and partners together for faster hiring and seamless collaboration." },
  { t: "Recruiter Academy", href: "/programs", cta: "Explore programs", d: "Empowering underrepresented talent, including women and the specially abled, to build recruitment careers." },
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
        <div className={`mx-auto ${hero ? "mt-16" : "mt-14"} grid max-w-[1300px] gap-12 md:grid-cols-3 md:gap-14`}>
          {VERTICALS.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.06} className="h-full">
              <div className="flex h-full flex-col border-t border-[#3b252a]/15 pt-6">
                <div className="flex items-center gap-4">
                  <span className={`vt-kw leading-none ${hero ? "text-[56px]" : "text-[44px]"}`}>0{i + 1}</span>
                  <h3 className={`${hero ? "text-[26px]" : "text-[24px]"} font-medium leading-[1.2] tracking-[-0.015em] text-[#3b252a]`}>{v.t}</h3>
                </div>
                <p className={`mt-4 leading-[1.7] text-[#6b5a5d] ${hero ? "text-[18px]" : "text-[17px]"}`}>{v.d}</p>
                <Link href={v.href} className="mt-auto pt-5 text-[16px] font-medium text-[#b93743] hover:underline">{v.cta} &rarr;</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
