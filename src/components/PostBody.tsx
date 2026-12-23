import Link from "next/link";
import type { Post } from "@/lib/supabase";
import SitePage from "@/components/SitePage";
import { readTime } from "@/lib/reading";

export default function PostBody({ post, backHref = "/blogs", more = [] }: { post: Post; backHref?: string; more?: Post[] }) {
  return (
    <SitePage crumb="Insights">
    <article className="max-w-[760px] mx-auto px-6 pt-14">
      <Link href={backHref} className="inline-flex items-center gap-1.5 text-accent font-semibold text-sm">← Back to Blogs</Link>
      <span className="block mt-5 text-xs font-semibold text-[#4D6D8A] uppercase tracking-wide">{post.tag ?? "Insights"}</span>
      <h1 className="text-[clamp(30px,3.6vw,44px)] font-semibold leading-tight mt-3 mb-4">{post.title || "Untitled Post"}</h1>
      <p className="text-muted text-sm mb-7">
        By {post.author ?? "Hireginie Team"}
        {post.created_at ? ` · ${new Date(post.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}` : ""}
        {` · ${readTime(post.content)}`}
      </p>
      <Body text={post.content ?? ""} />
      {more.length > 0 && (
        <aside className="mt-14 border-t border-black/10 pt-10">
          <h2 className="text-[24px] font-semibold">Read next</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {more.map((m) => (
              <Link key={m.slug} href={`/blogs/${m.slug}`} className="pm-tile block rounded-2xl p-6">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#4D6D8A]">{m.tag ?? "Insights"} · {readTime(m.content)}</span>
                <h3 className="mt-2 text-[18px] font-semibold leading-snug">{m.title}</h3>
                <p className="mt-2 text-sm text-muted">{m.excerpt}</p>
              </Link>
            ))}
          </div>
        </aside>
      )}
      <div className="h-16" />
    </article>
    </SitePage>
  );
}

// Article text: blank line between blocks, "## " heading, "- " bullets, "![description](/path)" picture. Anything else is a paragraph.
function Body({ text }: { text: string }) {
  return (
    <div className="space-y-5 text-[17px] leading-[1.75] text-[#43363a]">
      {text.replace(/\r/g, "").split(/\n\s*\n/).map((block, i) => {
        const b = block.trim();
        const pic = b.match(/^!\[(.*)\]\(((?:\/|https:\/\/)[^)\s]+)\)$/);
        // eslint-disable-next-line @next/next/no-img-element
        if (pic) return <img key={i} src={pic[2]} alt={pic[1]} loading="lazy" className="!my-8 h-auto w-full" />;
        if (b.startsWith("## ")) return <h2 key={i} className="!mt-10 text-[24px] font-semibold leading-snug">{b.slice(3)}</h2>;
        const lines = b.split("\n");
        if (lines.every((l) => l.startsWith("- "))) return <ul key={i} className="list-disc space-y-2 pl-6 marker:text-accent">{lines.map((l) => <li key={l}>{l.slice(2)}</li>)}</ul>;
        return <p key={i} className="whitespace-pre-wrap">{b}</p>;
      })}
    </div>
  );
}
