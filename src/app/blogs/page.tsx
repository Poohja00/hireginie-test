"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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
    <SitePage crumb="Insights" title="Hiring Insights and Recruitment Guides" intro="Practical reading on IT and non-IT hiring, leadership search, inclusive hiring and careers after a break.">
      <section className="relative overflow-hidden pb-24 pt-14 lg:pt-[48px]">
        <span aria-hidden className="pm-blob right-[-140px] top-[-60px] h-[320px] w-[460px] bg-[#f6e3bd] opacity-50" />
        <div className={`${wrap} relative`}>
          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter articles by topic">
            {topics.map((t) => (
              <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className={`rounded-full border-[1.5px] border-accent px-4 py-2 text-[14px] font-bold transition-colors ${topic === t ? "border-transparent text-white shadow-[0_10px_22px_-10px_rgba(185,55,67,.6)] [background:#b93743]" : "text-accent hover:bg-soft"}`}>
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
                  <div className="p-6">
                    <span className="text-xs font-semibold text-accent uppercase tracking-wide">{p.tag ?? "Insights"}</span>
                    <h3 className="text-[20px] font-medium leading-[30px] mt-2 mb-2">{p.title}</h3>
                    <p className="text-muted text-sm">{p.excerpt}</p>
                    <p className="text-muted text-[12.5px] mt-3.5">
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
