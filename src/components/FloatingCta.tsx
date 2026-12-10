"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// A slim crimson bar (on phones, a single button above the StayBar) floats at the bottom while
// the visitor scrolls, then slides away as the real banner (id="cta-banner") comes into view, so it feels like it settles there.
export default function FloatingCta() {
  const [past, setPast] = useState(false);
  const [atBanner, setAtBanner] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const el = document.getElementById("cta-banner");
    const io = el ? new IntersectionObserver(([e]) => setAtBanner(e.isIntersecting), { threshold: 0.1 }) : null;
    if (el) io?.observe(el);
    return () => { window.removeEventListener("scroll", onScroll); io?.disconnect(); };
  }, []);

  const show = past && !atBanner;
  return (
    <>
      {/* phones: just one small floating button */}
      <Link href="/contact?for=hire" aria-hidden={!show} tabIndex={show ? 0 : -1} className={`fixed bottom-[84px] left-1/2 z-40 flex h-11 -translate-x-1/2 items-center whitespace-nowrap rounded-full border border-[#b93743]/30 bg-white px-6 text-[14px] font-semibold text-[#b93743] shadow-[0_8px_24px_rgba(120,30,50,0.16)] transition-all duration-500 md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"}`}>Book a consultation</Link>
      <div
        aria-hidden={!show}
        className={`fixed bottom-6 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-5 rounded-2xl bg-[#b93743] py-2.5 pl-6 pr-2.5 text-white shadow-[0_18px_40px_-12px_rgba(120,20,35,0.55)] transition-all duration-500 md:flex ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"}`}
      >
        <span className="text-[16px] font-medium">Great teams aren&apos;t found. <b className="font-semibold text-[#ffffff]">They&apos;re built.</b></span>
        <Link href="/contact?for=hire" tabIndex={show ? 0 : -1} className="rounded-xl bg-white px-6 py-2.5 text-[15px] font-semibold text-[#b93743] transition-colors hover:bg-[#ffe9ed]">Start hiring</Link>
      </div>
    </>
  );
}
