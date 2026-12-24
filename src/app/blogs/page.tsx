"use client";

import { useEffect, useState } from "react";
import { titleAccent } from "@/lib/titleFonts";
import Link from "next/link";
import Image from "next/image";
import SitePage, { wrap } from "@/components/SitePage";
import Reveal from "@/components/Reveal";
import { supabase, type Post } from "@/lib/supabase";
import { SAMPLE_POSTS, complete } from "@/data/posts";
import { readTime } from "@/lib/reading";


export default function Blogs() {
  const [posts, setPosts] = useState<Post[]>(SAMPLE_POSTS);
  const [topic, setTopic] = useState("All");
  const topics = ["All", ...new Set(posts.map((p) => p.tag).filter(Boolean) as string[])];
  const shown = topic === "All" ? posts : posts.filter((p) => p.tag === topic);

  useEffect(() => {
    if (!supabase) return; // keep static fallback
    supabase
      .from("posts")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (data && data.length) setPosts((data as Post[]).map(complete));
      });
  }, []);

  return (
    <SitePage crumb="Insights" title={<>Hiring Insights &amp; <span className={titleAccent.className} style={{ color: "#2f3236", fontWeight: 700, fontStyle: "italic" }}>Recruitment Guides</span></>} intro="Practical reading on IT and non-IT hiring, leadership search, inclusive hiring and careers after a break.">
      <section className="relative overflow-hidden pb-24 pt-14 lg:pt-[48px]">
        <div className={`${wrap} relative`}>
          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter articles by topic">
            {topics.map((t) => (
              <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className={`rounded-full border-[1.5px] border-[#4D6D8A] px-4 py-1.5 text-[13px] font-semibold transition-colors ${topic === t ? "text-white shadow-[0_10px_22px_-10px_rgba(77,109,138,.6)] [background:#4D6D8A]" : "text-[#4D6D8A] hover:bg-[#4D6D8A]/10"}`}>
                {t}
              </button>
            ))}
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {shown.map((p, idx) => (
              <Reveal key={p.slug} delay={(idx % 3) * 0.08}>
                <Link
                  href={`/blogs/${p.slug}`}
                  className="pm-tile group block h-full overflow-hidden rounded-2xl"
                >
                  {p.image_url ? (
                    <div className="relative aspect-[1.64]">
                      <Image src={p.image_url ?? `/blog/${p.slug}.webp`} alt={p.image_alt || p.title} fill className="object-cover" unoptimized />
                    </div>
                  ) : (
                    <div className="aspect-video" style={{ background: "radial-gradient(60% 70% at 85% 15%,rgba(185,55,67,.55) 0%,rgba(185,55,67,0) 60%),linear-gradient(135deg,#fcd9df,#fdf1f0)" }} />
                  )}
                  <div className="p-6 max-sm:p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[#4D6D8A]">{p.tag ?? "Insights"}</span>
                    <h3 className="mb-2 mt-3 text-[17px] font-normal leading-[1.45]">{p.title}</h3>
                    <p className="text-muted text-[13px] leading-[1.6]">{p.excerpt}</p>
                    <p className="text-muted mt-4 text-[12px]">
                      {p.author ?? "Hireginie Team"}
                      {p.created_at ? ` · ${new Date(p.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}` : ""}
                      {` · ${readTime(p.content)}`}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </SitePage>
  );
}
