"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUp02Icon } from "@hugeicons/core-free-icons";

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
        className={`fixed right-4 z-50 grid h-11 w-11 place-items-center rounded-full border border-[#b93743]/30 bg-white text-[#b93743] shadow-[0_8px_24px_rgba(120,30,50,0.18)] transition-all duration-300 hover:bg-[#b93743] hover:text-white md:bottom-6 md:right-6 ${bar ? "bottom-[88px]" : "bottom-5"} ${down ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      >
        <HugeiconsIcon icon={ArrowUp02Icon} size={20} />
      </button>

      {bar && (
        <>
          {/* keeps the bar from covering the last lines of the footer on phones */}
          <div className="h-[76px] md:hidden" />
          <div className={`fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-black/5 bg-white/95 px-4 py-3 backdrop-blur transition-transform duration-300 md:hidden ${down ? "translate-y-0" : "translate-y-full"}`}>
            <Link href="/contact?for=hire" tabIndex={down ? 0 : -1} className="flex-1 rounded-lg bg-[#b93743] py-3 text-center text-[15px] font-bold text-white">Start Hiring</Link>
            <Link href="/contact?for=join" tabIndex={down ? 0 : -1} className="flex-1 rounded-lg border-[1.5px] border-[#b93743] py-3 text-center text-[15px] font-bold text-[#b93743]">Join Us</Link>
          </div>
        </>
      )}
    </>
  );
}
