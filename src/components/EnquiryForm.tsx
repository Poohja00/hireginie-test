"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

// One form, three paths. name, email, company, phone and looking_for have their own columns in
// contact_messages; every other answer is written into "message" so it reads easily in Supabase.
// CVs go to the private "cvs" storage bucket. Database setup: supabase-setup.sql.

type Field = { name: string; label: string; type?: "email" | "tel" | "area" | "select"; need?: boolean; options?: string[] };

const NAME: Field = { name: "name", label: "Your name", need: true };
const PHONE: Field = { name: "phone", label: "Phone", type: "tel", need: true };
const EMAIL: Field = { name: "email", label: "Email", type: "email", need: true };

const PATHS = {
  hire: {
    tab: "Hire talent",
    primary: 5,
    hint: "Tell us about the role. It takes about a minute.",
    button: "Send my requirement",
    done: "Thank you. We have your requirement, and our team will contact you.",
    cv: false,
    fields: [
      NAME,
      { ...EMAIL, label: "Work email" },
      { name: "company", label: "Company", need: true },
      PHONE,
      { name: "looking_for", label: "Roles you need", need: true },
      { name: "people", label: "How many people", type: "select", options: ["1", "2 to 9", "10 or more"] },
      { name: "city", label: "City or remote" },
      { name: "when", label: "How soon", type: "select", options: ["Immediately", "Within a month", "In 1 to 3 months", "Just exploring"] },
      { name: "note", label: "Anything else?", type: "area" },
    ] as Field[],
  },
  job: {
    tab: "Partner with us",
    primary: 4,
    hint: "Freelance recruiter or sourcing partner? Tell us how you would like to work with us.",
    button: "Share my details",
    done: "Thank you. We have your details, and someone from our team will contact you about partnering.",
    cv: true,
    fields: [
      NAME,
      EMAIL,
      PHONE,
      { name: "looking_for", label: "Your focus (roles or domains you recruit for)", need: true },
      { name: "current", label: "Current work or agency" },
      { name: "experience", label: "Years of recruitment experience" },
      { name: "city", label: "City or remote" },
      { name: "linkedin", label: "LinkedIn link" },
    ] as Field[],
  },
  join: {
    tab: "Join Hireginie",
    primary: 4,
    hint: "Want to work with us? Tell us a little about you.",
    button: "Apply to Hireginie",
    done: "We have received your application. If there is a fit, someone from our team will contact you personally.",
    cv: true,
    fields: [
      NAME,
      EMAIL,
      PHONE,
      { name: "looking_for", label: "Choose a mode", type: "select", need: true, options: ["Beyond Bias Program", "Accelerator Program", "Freelance recruiter"] },
      { name: "current", label: "Current role" },
      { name: "experience", label: "Years of experience" },
      { name: "city", label: "Preferred city" },
      { name: "linkedin", label: "LinkedIn link" },
      { name: "why", label: "Why Hireginie?", type: "area" },
    ] as Field[],
  },
};

type Path = keyof typeof PATHS;
const COLUMNS = ["name", "email", "company", "phone", "looking_for"];
const MAX_CV = 5 * 1024 * 1024;
const field =
  "w-full rounded-xl border border-[#e7dfe1] bg-white px-5 py-3.5 text-[16px] text-dark outline-none transition-all placeholder:text-[#8a7a7e] focus:border-accent focus:ring-4 focus:ring-accent/15";

export default function EnquiryForm({ onPath }: { onPath?: (p: "hire" | "job" | "join") => void }) {
  const [path, setPath] = useState<Path>("hire");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const p = PATHS[path];
  const [role, setRole] = useState("");
  const [more, setMore] = useState(false);
  useEffect(() => { onPath?.(path); }, [path, onPath]);

  // /contact?for=job (or hire, join) opens that form, &role= fills in the role
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const want = query.get("for");
    const timer = setTimeout(() => {
      if (want && want in PATHS) setPath(want as Path);
      setRole((query.get("role") ?? "").slice(0, 200));
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const text = (k: string) => String(data.get(k) ?? "").trim();
    const fail = (msg: string) => { setError(msg); setStatus("idle"); };
    const generic = "Your details could not be sent. Please email contactus@hireginie.com.";
    setError("");

    // "website" is a hidden trap field: only bots fill it, so their message is dropped
    if (text("website")) { form.reset(); return setStatus("sent"); }

    const cv = data.get("cv") as File | null;
    if (p.cv) {
      if (!cv?.size) return fail("Please attach your CV.");
      if (!/\.(pdf|docx?)$/i.test(cv.name)) return fail("Please attach a PDF or Word file.");
      if (cv.size > MAX_CV) return fail("Your CV must be 5 MB or smaller.");
    }
    if (!supabase) return fail(generic);
    setStatus("sending");

    let cv_path: string | null = null;
    if (p.cv && cv) {
      cv_path = `${path}/${crypto.randomUUID()}${cv.name.slice(cv.name.lastIndexOf(".")).toLowerCase()}`;
      const up = await supabase.storage.from("cvs").upload(cv_path, cv);
      if (up.error) return fail(generic);
    }

    const extra = p.fields.filter((f) => !COLUMNS.includes(f.name) && text(f.name)).map((f) => `${f.label}: ${text(f.name)}`);
    const row = {
      enquiry_type: path,
      cv_path,
      ...Object.fromEntries(COLUMNS.map((c) => [c, text(c) || null])),
      message: [`Type: ${p.tab}`, ...extra].join("\n"),
    };
    const { error: saveError } = await supabase.from("contact_messages").insert(row);
    if (saveError) return fail(generic); // what they typed stays on screen
    // team alert + auto-reply; the enquiry is already saved, so a mail failure is ignored
    fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: p.tab, ...Object.fromEntries(["name", "email", "phone", "company"].map((k) => [k, text(k)])), message: row.message }),
    }).catch(() => {});
    form.reset();
    setStatus("sent");
  }

  const shown = more ? p.fields : p.fields.slice(0, p.primary);
  return (
    <form onSubmit={submit} className="rounded-2xl border border-[#efe6e8] bg-white p-7 max-sm:p-4 shadow-[0_28px_70px_-28px_rgba(120,30,50,0.30)] lg:p-9">
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#f7f1f2] p-1.5 max-sm:p-1" role="group" aria-label="Choose what you need">
        {(["hire", "join", "job"] as Path[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={path === k}
            onClick={() => { setPath(k); setStatus("idle"); setError(""); setMore(false); }}
            className={`rounded-lg px-2 py-3 text-[15px] font-semibold transition-all max-sm:whitespace-nowrap max-sm:px-0.5 max-sm:py-2 max-sm:text-[clamp(11px,3.3vw,12.5px)] ${path === k ? "bg-white text-accent shadow-sm" : "text-[#6b5b5f] hover:text-dark"}`}
          >
            {PATHS[k].tab}
          </button>
        ))}
      </div>

      {status === "sent" ? (
        <p role="status" className="mt-6 rounded-xl bg-[#fff5f6] p-5 text-[16px] leading-relaxed text-dark">{p.done}</p>
      ) : (
        // keyed by path so each one starts with empty fields
        <div key={path + role}>
          <p className="mb-5 mt-5 text-[16px] text-[#6b5b5f]">{p.hint}</p>
          <div className="grid gap-3.5 sm:grid-cols-2">
            {shown.map((f, i) =>
              f.type === "area" ? (
                <textarea key={f.name} name={f.name} rows={4} maxLength={2000} placeholder={f.label} aria-label={f.label} className={`${field} resize-none sm:col-span-2`} />
              ) : f.type === "select" ? (
                <select key={f.name} name={f.name} aria-label={f.label} required={f.need} defaultValue={f.name === "looking_for" ? role : ""} className={`${field} [&:has(option[value='']:checked)]:text-[#8a7a7e] [&>option]:text-dark ${f.name === "looking_for" ? "sm:col-span-2" : ""}`}>
                  <option value="">{f.label}</option>
                  {f.options!.map((o) => <option key={o}>{o}</option>)}
                  {f.name === "looking_for" && role && !f.options!.includes(role) && <option>{role}</option>}
                </select>
              ) : (
                <input key={f.name} name={f.name} defaultValue={f.name === "looking_for" ? role : undefined} type={f.type ?? "text"} required={f.need} maxLength={f.type === "tel" ? 40 : 200} placeholder={f.label} aria-label={f.label} className={`${field} ${f.name === "looking_for" || (p.primary === 5 && i === 4) ? "sm:col-span-2" : ""}`} />
              ),
            )}
          </div>

          {!more && p.fields.length > p.primary && (
            <button type="button" onClick={() => setMore(true)} className="mt-3 text-[14px] font-semibold text-accent underline underline-offset-4">
              Add more details (optional)
            </button>
          )}

          {p.cv && (
            <label className="mt-4 block rounded-xl border border-dashed border-[#e3c4ca] bg-[#fffafa] px-4 py-3 text-[14px] text-[#6b5b5f]">
              Upload your CV (PDF or Word, up to 5 MB)
              <input name="cv" type="file" required accept=".pdf,.doc,.docx" className="mt-2 block w-full text-[13px] text-dark file:mr-3 file:rounded-full file:border-0 file:bg-accent file:px-4 file:py-1.5 file:font-semibold file:text-white" />
            </label>
          )}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

          <label className="mt-5 flex cursor-pointer items-start gap-3 text-[14px] text-[#6b5b5f]">
            <input type="checkbox" required className="mt-0.5 h-4 w-4 rounded accent-accent" />
            I agree that Hireginie may store these details to respond to me.
          </label>

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-6 w-full rounded-xl bg-accent px-7 py-4 text-[17px] font-semibold text-white transition-colors hover:bg-[#a52f3a] disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : p.button}
          </button>
        </div>
      )}
      {error && <p role="alert" className="mt-3 text-[13px] text-accent">{error}</p>}
    </form>
  );
}
