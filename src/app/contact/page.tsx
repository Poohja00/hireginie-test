"use client";

import { useState } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SitePage from "@/components/SitePage";
import EnquiryForm from "@/components/EnquiryForm";
import LogoMarquee from "@/components/LogoMarquee";
import { HugeiconsIcon } from "@hugeicons/react";
import { Call02Icon, Mail02Icon } from "@hugeicons/core-free-icons";

const wrap = "pw";



const COPY = {
  hire: { eyebrow: "Talk to our experts today", a: "Make a hiring wish.", b: "Hireginie does the rest.", sub: "One step away from your perfect hire." },
  job: { eyebrow: "Freelancers and sourcing partners", a: "Recruit on your terms.", b: "Partner with us.", sub: "Work with Hireginie as a freelance recruiter. Choose your mandates, set your pace and grow with our network." },
  join: { eyebrow: "Build a career with us", a: "Life has changed?", b: "Your career can too.", sub: "Work should fit your life, not the other way around. Join our remote team." },
};

export default function Contact() {
  const [path, setPath] = useState<"hire" | "job" | "join">("hire");
  const c = COPY[path];
  return (
    <SitePage crumb="Contact">
      <section className="relative overflow-x-clip bg-white pb-2 pt-6 lg:pt-8">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(55%_60%_at_20%_30%,#fde8eb_0%,rgba(255,255,255,0)_70%)]" />
        <div className={`${wrap} relative z-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14`}>
          {/* Left: a clear promise, then proof */}
          <Reveal className="max-sm:text-center">
            <p className="lg:pt-10 text-[15.5px] font-semibold uppercase tracking-[0.16em] text-[#4D6D8A]">{c.eyebrow}</p>
            <h1 className="mt-3 text-[42px] font-semibold leading-[1.08] tracking-[-0.03em] !text-[#555] lg:text-[68px]">
              {c.a}<br />
              <span className="text-accent">{c.b}</span>
            </h1>
            <p className="mt-4 text-[18px] text-[#5a4a4d] lg:text-[20px]">{c.sub}</p>
            {path === "hire" && (
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 max-sm:justify-center text-[16px] font-semibold text-accent">
                <a href="/services" className="underline underline-offset-4">Explore our services</a>
                <Link href="/#industries" className="underline underline-offset-4">Industries we serve</Link>
              </div>
            )}
            {path === "join" && (
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 max-sm:justify-center text-[16px] font-semibold text-accent">
                <a href="/programs#beyond-bias" className="underline underline-offset-4">Explore Beyond Bias</a>
                <a href="/programs#accelerator" className="underline underline-offset-4">Explore Accelerator</a>
              </div>
            )}

            {/* Public numbers copied by hand on 2 Dec 2026. Update when they change. */}
            <div className="mt-8 flex flex-wrap gap-2 max-sm:mt-5 max-sm:grid max-sm:grid-cols-3 max-sm:gap-0 max-sm:divide-x max-sm:divide-[#efe6e8] max-sm:py-1 xl:flex-nowrap">
              {[
                { n: "LinkedIn", v: "281k", l: "Followers", href: "https://www.linkedin.com/company/hireginie-pvt-ltd/", star: "" },
                { n: "AmbitionBox", v: "4.8 / 5", l: "", href: "https://www.ambitionbox.com/overview/hireginie-talent-cloud-overview", star: "text-[#f5b301]" },
                { n: "Glassdoor", v: "4.9 / 5", l: "", href: "https://www.glassdoor.co.in/Overview/Working-at-Hireginie-Talent-Cloud-EI_IE8635305.11,33.htm", star: "text-[#f5b301]" },
              ].map((r) => (
                <a key={r.n} href={r.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-x-2 whitespace-nowrap rounded-full bg-[#f7f3f4] px-3.5 py-2.5 max-sm:flex-col-reverse max-sm:gap-y-1 max-sm:rounded-none max-sm:bg-transparent max-sm:px-1 max-sm:py-0 max-sm:text-[10px] text-center text-[14.5px] font-medium leading-tight text-[#5a4a4d] transition-colors hover:bg-[#f2e9eb]">
                  <b className="flex items-center gap-1.5 text-[15.5px] font-bold text-dark max-sm:gap-1 max-sm:text-[11px] max-sm:font-medium max-sm:text-[#8a7a7e]">
                    
                    {/* eslint-disable-next-line @next/next/no-img-element */ <img src={`/logo/brands/${r.n.toLowerCase()}.png`} alt="" width={18} height={18} className="h-[18px] w-[18px] max-sm:h-[11px] max-sm:w-[11px]" />}
                    <span>{r.n}</span>
                  </b>
                  <span><b className="text-[16px] font-bold text-dark max-sm:text-[17px]">{r.v.replace(" / 5", "")}</b><b className="text-[16px] font-bold text-dark max-sm:hidden">{r.star && " / 5"}</b>{r.star && <span aria-hidden className="ml-1 text-[15px] text-[#f5b301] sm:hidden">★</span>} <span className="max-sm:hidden">{r.l}</span></span>
                </a>
              ))}
            </div>

            <div className="mt-7 max-sm:mt-4">
              <p className="text-[15.5px] font-semibold uppercase tracking-[0.16em] text-[#8a7a7e] max-sm:text-[11.5px]">Or reach us directly</p>
              <div className="mt-3 flex flex-wrap gap-2.5 max-sm:mt-2 max-sm:flex-nowrap max-sm:justify-center max-sm:gap-0 max-sm:whitespace-nowrap max-sm:text-[clamp(10px,3.1vw,12.5px)] text-[16px] font-semibold text-dark">
                <a href="tel:+919415088702" className="flex items-center gap-2 rounded-full border border-[#efe6e8] pl-1.5 pr-4 py-1.5 max-sm:gap-1.5 max-sm:pl-1 max-sm:rounded-none max-sm:border-0 max-sm:px-2.5 max-sm:py-0 hover:border-[#b93743]/60"><span className="grid h-7 w-7 max-sm:h-[22px] max-sm:w-[22px] place-items-center rounded-full bg-[#fff1f3] text-[#b93743]"><HugeiconsIcon icon={Call02Icon} size={15} /></span>+91 9415088702</a>
                <a href="mailto:contactus@hireginie.com" className="max-sm:!border-l flex items-center gap-2 rounded-full border border-[#efe6e8] pl-1.5 pr-4 py-1.5 max-sm:gap-1.5 max-sm:pl-1 max-sm:rounded-none max-sm:border-0 max-sm:px-2.5 max-sm:py-0 hover:border-[#b93743]/60"><span className="grid h-7 w-7 max-sm:h-[22px] max-sm:w-[22px] place-items-center rounded-full bg-[#fff1f3] text-[#b93743]"><HugeiconsIcon icon={Mail02Icon} size={15} /></span>contactus@hireginie.com</a>
              </div>
            </div>
          </Reveal>

          {/* Right: the form */}
          <Reveal delay={0.1}>
            <EnquiryForm onPath={setPath} />
          </Reveal>
        </div>
      </section>

      {/* Trusted by */}
      <section className="bg-white pb-6 pt-8">
        <p className="text-center text-[16px] font-medium text-[#8a7a7e]">Trusted by growing businesses across India</p>
        <div className="mt-4"><LogoMarquee /></div>
      </section>

    </SitePage>
  );
}
