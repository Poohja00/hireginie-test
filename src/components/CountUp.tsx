"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

// Counts a number up when it scrolls into view. The real value is in the page from the start, for Google.
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const still = useReducedMotion();

  useEffect(() => {
    const m = value.match(/^([\d,]+)(.*)$/);
    if (!seen || !m || still) return;
    const run = animate(0, Number(m[1].replace(/,/g, "")), {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v).toLocaleString("en-IN") + m[2]; },
    });
    return () => run.stop();
  }, [seen, still, value]);

  return <span ref={ref}>{value}</span>;
}
