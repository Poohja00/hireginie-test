"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUp02Icon, Home01Icon, Briefcase01Icon, UserGroup02Icon, UserSearch01Icon, Building03Icon } from "@hugeicons/core-free-icons";

const TABS = [
  { href: "/", l: "Home", i: Home01Icon },
  { href: "/services", l: "Solutions", i: Briefcase01Icon },
  { href: "/programs", l: "Programs", i: UserGroup02Icon },
  { href: "/about", l: "Company", i: Building03Icon },
  { href: "/contact?for=hire", l: "Hire", i: UserSearch01Icon, cta: true },
];

// Reading progress line, back to top button, and a bottom action bar on phones.
export default function StayBar() {
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const [down, setDown] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setDown(y > 600));

  if (["/admin", "/unauthorized", "/login"].some((p) => pathname?.startsWith(p))) return null;
  const bar = !pathname?.startsWith("/contact");

  return (
    <>
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[#b93743]" style={{ scaleX: scrollYProgress }} />

      <button
        type="button"
        aria-label="Back to top"
        tabIndex={down ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed right-4 z-50 grid h-11 w-11 place-items-center rounded-full border border-[#b93743]/30 bg-white text-[#b93743] shadow-[0_8px_24px_rgba(120,30,50,0.18)] transition-all duration-300 hover:bg-[#b93743] hover:text-white md:bottom-6 md:right-6 ${bar ? "bottom-[84px]" : "bottom-5"} ${down ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      >
        <HugeiconsIcon icon={ArrowUp02Icon} size={20} />
      </button>

      {bar && (
        <>
          {/* keeps the bar from covering the last lines of the footer on phones */}
          <div className="h-[72px] md:hidden" />
          <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 items-center gap-1 border-t border-[#efe6e8] bg-white/95 px-2 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 backdrop-blur md:hidden">
            {TABS.map((t) => {
              const on = t.href === "/" ? pathname === "/" : pathname?.startsWith(t.href);
              return (
                <Link key={t.href} href={t.href} className={`flex h-12 flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold ${t.cta ? "bg-[#b93743] text-white" : on ? "bg-[#fff1f3] text-[#b93743]" : "text-[#6b5a5d]"}`}>
                  <HugeiconsIcon icon={t.i} size={20} strokeWidth={1.7} />{t.l}
                </Link>
              );
            })}
          </nav>
        </>
      )}
    </>
  );
}
