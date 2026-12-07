"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { supabase, SUPABASE_READY, slugify, type Post } from "@/lib/supabase";
import { PREVIEW_STORAGE_KEY } from "@/app/blogs/preview/page";

const field = "w-full px-4 py-3 border border-black/10 rounded-[10px] text-[15px] outline-none transition-all focus:border-accent focus:ring-4 focus:ring-accent-soft";
const IMAGE_BUCKET = "post-images";
const INACTIVITY_LIMIT_MS = 5 * 60 * 1000;

export default function Admin() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [ready, setReady] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [editing, setEditing] = useState<Post | null>(null);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [uploadErr, setUploadErr] = useState("");
  const [saveErr, setSaveErr] = useState("");
  const [tab, setTab] = useState<"list" | "write">("list");
  // SEO fields are controlled so the counters and Google preview update while typing
  const [seo, setSeo] = useState({ title: "", seoTitle: "", excerpt: "", slug: "", imageAlt: "" });
  const setField = (k: keyof typeof seo) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setSeo((s) => ({ ...s, [k]: e.target.value }));
  // empty page link means "make it from the title"
  const finalSlug = slugify(seo.slug || seo.title);
  const googleTitle = seo.seoTitle || `${seo.title || "Article title"} | Hireginie`;

  const load = useCallback(async () => {
    if (!supabase) return;
    const { data } = await supabase.from("posts").select("*").order("created_at", { ascending: false });
    setPosts((data as Post[]) ?? []);
  }, []);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) { router.push("/login"); return; }
      setReady(true);
      load();
    });
  }, [router, load]);

  // open an article in the form (or clear the form with null)
  function edit(p: Post | null) {
    setEditing(p);
    setImageUrl(p?.image_url ?? "");
    setUploadErr("");
    setSaveErr("");
    setSeo({ title: p?.title ?? "", seoTitle: p?.seo_title ?? "", excerpt: p?.excerpt ?? "", slug: p?.slug ?? "", imageAlt: p?.image_alt ?? "" });
    setTab(p ? "write" : "list");
  }

  const signOut = useCallback(() => {
    supabase?.auth.signOut().then(() => router.push("/login"));
  }, [router]);

  // Auto sign-out after 5 minutes with no mouse/keyboard/scroll/touch activity.
  useEffect(() => {
    if (!ready) return;
    let timer: ReturnType<typeof setTimeout>;
    const reset = () => {
      clearTimeout(timer);
      timer = setTimeout(signOut, INACTIVITY_LIMIT_MS);
    };
    const events = ["mousemove", "mousedown", "keydown", "scroll", "touchstart"];
    events.forEach((ev) => window.addEventListener(ev, reset));
    reset();
    return () => {
      clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, reset));
    };
  }, [ready, signOut]);

  async function uploadImage(file: File) {
    if (!supabase) return;
    setUploadErr("");
    if (!file.type.startsWith("image/")) {
      setUploadErr("Please choose an image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadErr("Image is too large (5MB max).");
      return;
    }
    setUploading(true);
    const path = `${Date.now()}-${slugify(file.name.replace(/\.[^.]+$/, ""))}${file.name.match(/\.[^.]+$/)?.[0] ?? ""}`;
    const { error } = await supabase.storage.from(IMAGE_BUCKET).upload(path, file, { upsert: false });
    setUploading(false);
    if (error) {
      setUploadErr(error.message);
      return;
    }
    const { data } = supabase.storage.from(IMAGE_BUCKET).getPublicUrl(path);
    setImageUrl(data.publicUrl);
  }

  function readFormPost(): Post {
    const f = formRef.current!;
    return {
      title: seo.title.trim(),
      slug: finalSlug,
      seo_title: seo.seoTitle.trim() || undefined,
      image_alt: seo.imageAlt.trim() || undefined,
      tag: (f.elements.namedItem("tag") as HTMLInputElement).value.trim(),
      excerpt: seo.excerpt.trim(),
      content: (f.elements.namedItem("content") as HTMLTextAreaElement).value.trim(),
      image_url: imageUrl || undefined,
      author: "Hireginie Team",
      published: (f.elements.namedItem("published") as HTMLInputElement).checked,
      created_at: editing?.created_at ?? new Date().toISOString(),
    };
  }

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!supabase) return;
    const row = readFormPost();
    if (!row.slug) return setSaveErr("Add a title or a page link.");
    const { error } = editing?.id
      ? await supabase.from("posts").update(row).eq("id", editing.id)
      : await supabase.from("posts").insert(row);
    // nothing is cleared on failure, so the text stays on screen
    if (error) return setSaveErr(error.code === "23505" ? "This page link is already used by another article. Change the page link." : `Could not save: ${error.message}`);
    edit(null);
    formRef.current?.reset();
    load();
  }

  function preview() {
    if (!formRef.current) return;
    const row = readFormPost();
    if (!row.title) {
      alert("Add a title before previewing.");
      return;
    }
    sessionStorage.setItem(PREVIEW_STORAGE_KEY, JSON.stringify(row));
    window.open("/blogs/preview", "_blank");
  }

  async function remove(id?: string) {
    if (!supabase || !id || !confirm("Delete this post?")) return;
    await supabase.from("posts").delete().eq("id", id);
    load();
  }

  if (!SUPABASE_READY) {
    return (
      <div className="max-w-[680px] mx-auto px-6 py-24">
        <div className="bg-[#fdf6f7] border border-[#efd5d8] text-[#8a3a44] rounded-[10px] px-4 py-3 text-sm">
          Supabase isn&apos;t configured. Add keys to <b>.env.local</b> and run the SQL setup, then create an admin user.
        </div>
      </div>
    );
  }
  if (!ready) return <div className="px-6 py-24 text-muted max-w-[680px] mx-auto">Checking access…</div>;

  return (
    <div className="max-w-[88rem] mx-auto px-6 lg:px-10 py-10">
      <div className="flex items-center justify-between mb-7 flex-wrap gap-4">
        <h1 className="text-2xl font-bold">Insights Dashboard</h1>
        <button onClick={signOut} className="bg-black text-white border border-black rounded-full px-5 py-2 text-sm font-semibold transition-colors hover:bg-white hover:text-black">Sign out</button>
      </div>
      <div className="flex gap-2 mb-6" role="tablist">
        {([["list", "All Articles"], ["write", editing?.id ? "Edit Article" : "Post an Article"]] as const).map(([k, label]) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${tab === k ? "bg-accent text-white" : "border border-black/10 hover:bg-soft"}`}>
            {label}
          </button>
        ))}
      </div>
      {/* both stay mounted, so switching tabs never loses typed text */}
      <div>
        <div hidden={tab !== "list"} className="bg-white border border-black/10 rounded-[18px] p-6">
          <h2 className="font-semibold mb-4">All Articles</h2>
          {posts.length === 0 ? <p className="text-muted text-sm">No articles yet.</p> : posts.map((p) => {
            const missing = [!p.excerpt && "Google description", p.image_url && !p.image_alt && "picture description"].filter(Boolean);
            return (
            <div key={p.id} className="flex items-center justify-between gap-3 py-3.5 border-b border-black/10 last:border-0">
              <div className="flex items-center gap-3 min-w-0">
                {p.image_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image_url} alt="" className="w-11 h-11 rounded-lg object-cover shrink-0" />
                )}
                <div className="min-w-0">
                  <b className="text-[15px] block truncate">{p.title}</b>
                  <small className="block text-muted text-[12.5px]">{p.tag || "-"} · {p.created_at ? new Date(p.created_at).toLocaleDateString() : ""}</small>
                  <small className={`block text-[12px] ${missing.length ? "text-accent" : "text-[#1d9e75]"}`}>{missing.length ? `Missing: ${missing.join(", ")}` : "SEO ready"}</small>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${p.published ? "bg-[#e1f5ee] text-[#1d9e75]" : "bg-soft text-muted"}`}>{p.published ? "Live" : "Draft"}</span>
                <button onClick={() => edit(p)} className="border border-black/10 rounded-lg px-2.5 py-1.5 text-[13px] hover:bg-soft">Edit</button>
                <button onClick={() => remove(p.id)} className="border border-black/10 rounded-lg px-2.5 py-1.5 text-[13px] hover:bg-[#fdecec] hover:text-[#c0392b]">Delete</button>
              </div>
            </div>
            );
          })}
        </div>
        <div hidden={tab !== "write"} className="max-w-[760px] bg-white border border-black/10 rounded-[18px] p-6">
          <h2 className="font-semibold mb-4">{editing?.id ? "Edit Article" : "New Article"}</h2>
          <form ref={formRef} onSubmit={save} className="space-y-4" key={editing?.id ?? "new"}>
            <div><label className="block text-sm font-medium mb-1.5">Title (main heading on the page)</label><input name="title" required value={seo.title} onChange={setField("title")} className={field} /></div>
            <div><label className="block text-sm font-medium mb-1.5">Tag</label><input name="tag" defaultValue={editing?.tag} className={field} /></div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Cover Image</label>
              {imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={imageUrl} alt="" className="w-full aspect-video object-cover rounded-lg mb-2 border border-black/10" />
              )}
              <input
                type="file"
                accept="image/*"
                disabled={uploading}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) uploadImage(file);
                }}
                className="w-full text-sm file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-accent-soft file:text-accent file:font-semibold file:cursor-pointer file:text-[13px] cursor-pointer"
              />
              {uploading && <p className="text-muted text-[12.5px] mt-1">Uploading…</p>}
              {uploadErr && <p className="text-[#c0392b] text-[12.5px] mt-1">{uploadErr}</p>}
              {imageUrl && !uploading && (
                <button type="button" onClick={() => setImageUrl("")} className="text-[12.5px] text-muted hover:text-[#c0392b] mt-1">Remove image</button>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Picture description (alt text)</label>
              <input name="image_alt" maxLength={200} value={seo.imageAlt} onChange={setField("imageAlt")} placeholder="Recruiter reviewing candidate profiles" className={field} />
              <Hint left="Describe the picture in plain words" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Google title</label>
              <input name="seo_title" maxLength={120} value={seo.seoTitle} onChange={setField("seoTitle")} placeholder={`${seo.title || "Article title"} | Hireginie`} className={field} />
              <Hint left="Search phrase first, brand last. Empty uses the title" count={googleTitle.length} max={60} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Short summary, also the Google description</label>
              <textarea name="excerpt" rows={2} value={seo.excerpt} onChange={setField("excerpt")} className={field} />
              <Hint left="Shown on Insights and under the title in Google" count={seo.excerpt.length} max={155} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Page link</label>
              <input name="slug" value={seo.slug} onChange={setField("slug")} placeholder={slugify(seo.title) || "short-words-with-hyphens"} className={field} />
              <Hint left={editing?.id ? "Changing this breaks links already shared" : "Empty makes it from the title"} />
            </div>
            <div>
              <span className="block text-sm font-medium mb-1.5">Google preview</span>
              <div className="border border-black/10 rounded-[10px] px-4 py-3">
                <p className="text-[12px] text-[#4d5156] truncate">https://hireginie.com › blogs › {finalSlug || "page-link"}</p>
                <p className="text-[18px] text-[#1a0dab] leading-snug truncate">{googleTitle}</p>
                <p className="text-[13px] text-[#4d5156] line-clamp-2">{seo.excerpt || "Add a short summary to control what Google shows here."}</p>
              </div>
            </div>
            <div><label className="block text-sm font-medium mb-1.5">Content <span className="font-normal text-muted">(leave a blank line between blocks. ## heading, - bullet)</span></label><textarea name="content" rows={8} defaultValue={editing?.content} className={field} /></div>
            <label className="flex items-center gap-2 text-sm"><input name="published" type="checkbox" defaultChecked={editing?.published} /> Published</label>
            <div className="flex gap-2.5 flex-wrap">
              <button type="submit" className="bg-accent text-white font-semibold text-[14px] px-6 py-3 rounded-xl shadow-[0_10px_25px_rgba(254,98,42,0.3)] hover:-translate-y-0.5 hover:shadow-lg transition-all">Save Article</button>
              <button type="button" onClick={preview} className="border border-black/10 rounded-full px-6 py-3 font-semibold hover:bg-soft">Preview →</button>
              {editing && <button type="button" onClick={() => edit(null)} className="border border-black/10 rounded-full px-6 py-3">Cancel</button>}
            </div>
            {saveErr && <p role="alert" className="text-[#c0392b] text-[13px]">{saveErr}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}

// small grey line under a field, with an optional "used / limit" counter that turns red when over
function Hint({ left, count, max }: { left: string; count?: number; max?: number }) {
  return (
    <p className="flex justify-between gap-3 text-muted text-[12px] mt-1">
      <span>{left}</span>
      {max !== undefined && <span className={count! > max ? "text-[#c0392b]" : "text-[#1d9e75]"}>{count} / {max}</span>}
    </p>
  );
}
