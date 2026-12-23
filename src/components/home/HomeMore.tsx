"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Domine } from "next/font/google";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { supabase, type Post } from "@/lib/supabase";
import { SAMPLE_POSTS } from "@/data/posts";
import { LEGAL } from "@/data/legal";
import { readTime } from "@/lib/reading";

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const hd = { fontFamily: domine.style.fontFamily };
const TITLE = "hm-h2 text-center text-[clamp(26px,3vw,36px)] font-semibold text-[#3b252a]";
const SUB = "hm-sub mt-3 text-center text-[16px] text-[#5a4a4d]";
const WRAP = "hm-wrap mx-auto max-w-[88rem] px-6 lg:px-0";

export function HomeInsights() {
  const [posts, setPosts] = useState<Post[]>(SAMPLE_POSTS.slice(0, 3));

  useEffect(() => {
    if (!supabase) return; // keep the sample articles
    supabase.from("posts").select("*").eq("published", true).order("created_at", { ascending: false }).limit(3)
      .then(({ data }) => { if (data?.length) setPosts(data as Post[]); });
  }, []);

  return (
    <section className="hm-sec hm-gap hm-end bg-white pb-12 pt-12">
      <div className={WRAP}>
        <h2 style={{ ...hd, color: "#2f3236" }} className={TITLE}>Latest Hiring Insights</h2>
        <p className={SUB}>Short, practical reads for hiring teams and job seekers.</p>
        <div className="hm-pad mt-10 grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blogs/${p.slug}`} className="group relative isolate flex flex-col overflow-hidden rounded-2xl bg-gradient-to-b from-[#fdecee] to-[#fffafa] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_44px_rgba(179,32,63,0.16)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image_url ?? `/blog/${p.slug}.webp`} alt="" aria-hidden className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-3/5 object-cover opacity-[0.16] [mask-image:linear-gradient(to_right,transparent,#000)]" />
              <span className="text-[12px] font-bold uppercase tracking-wide text-[#4D6D8A]">{p.tag ?? "Insights"} · {readTime(p.content)}</span>
              <h3 style={hd} className="mt-3 text-[20px] font-semibold leading-snug text-[#3b252a]">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4a3a3d]">{p.excerpt}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-bold text-[#b93743] transition-all group-hover:gap-3">Read article <HugeiconsIcon icon={ArrowRight02Icon} size={18} aria-hidden /></span>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-center"><Link href="/blogs" className="text-[15px] font-bold text-[#b93743] underline underline-offset-4">See all insights</Link></p>
      </div>
    </section>
  );
}

// Home's FAQ list; About and Solutions pass their own questions.
export function HomeFaqs({ items }: { items?: { q: string; a: string }[] }) {
  const faqs = items?.map((f) => ({ h: f.q, p: f.a })) ?? LEGAL.find((s) => s.id === "faqs")?.blocks.slice(0, 6) ?? [];
  return (
    <section className="hm-sec hm-end bg-white pb-12 pt-12">
      <div className={WRAP}>
        <h2 style={{ ...hd, color: "#2f3236" }} className={TITLE}>Common Questions</h2>
        <div className="mx-auto mt-10 max-w-[860px] space-y-3">
          {faqs.map((f) => (
            // native open and close, works without any script
            <details key={f.h} name="faq" className="group rounded-xl border border-[#b93743]/15 bg-[#fffafa] px-6 open:bg-white open:shadow-[0_12px_34px_rgba(120,30,50,0.10)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[16px] font-bold text-[#3b252a] [&::-webkit-details-marker]:hidden">
                {f.h}
                <span className="shrink-0 text-[#b93743] transition-transform duration-300 group-open:rotate-45" aria-hidden><HugeiconsIcon icon={Add01Icon} size={20} /></span>
              </summary>
              <p className="pb-5 text-[15px] leading-relaxed text-[#4a3a3d]">{f.p}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
