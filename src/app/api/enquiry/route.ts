// Sends two emails per enquiry through the contactus mailbox (GoDaddy SMTP): a team alert and an auto-reply.
// Needs SMTP_PASS in the environment (SMTP_USER, SMTP_HOST, SMTP_PORT are optional). Without it this does nothing.
import nodemailer from "nodemailer";

const USER = process.env.SMTP_USER || "contactus@hireginie.com";
const TO = process.env.ENQUIRY_TO || USER;
const FROM = `Hireginie Talent Cloud <${USER}>`;

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);

const transport = () =>
  nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtpout.secureserver.net",
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
    auth: { user: USER, pass: process.env.SMTP_PASS },
  });

async function send(mail: { to: string; replyTo: string; subject: string; html: string }) {
  try { await transport().sendMail({ from: FROM, ...mail }); return true; } catch (e) { console.error("enquiry mail failed:", (e as Error).message); return false; }
}

export async function POST(req: Request) {
  if (!process.env.SMTP_PASS) return Response.json({ ok: true, skipped: true });

  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return Response.json({ ok: false }, { status: 400 });

  const name = clip(b.name, 120);
  const email = clip(b.email, 200);
  const type = clip(b.type, 60);
  const phone = clip(b.phone, 40);
  const company = clip(b.company, 160);
  const message = clip(b.message, 4000);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ ok: false }, { status: 400 });

  const SITE = "https://hireginie.com";
  const first = name.split(" ")[0] || "there";
  const kind = type === "Hire talent" ? "hire" : type === "Join Hireginie" ? "join" : "partner";
  const copy = {
    hire: { subject: "Your hiring requirement has been received | Hireginie Talent Cloud", body: "Thank you for reaching out to Hireginie. We have received your requirement, and a member of our team will contact you within one working day.", extra: "Meanwhile, here is a short look at how we work.", btn: ["Explore our services", `${SITE}/services`] },
    partner: { subject: "Your profile has been received | Hireginie Talent Cloud", body: "Thank you for sharing your profile with Hireginie. Our team reviews every profile against the work we have, and someone will contact you personally if there is a fit.", extra: "", btn: null },
    join: { subject: "Your application has been received | Hireginie Talent Cloud", body: "Thank you for your interest in joining Hireginie. Our team will review your application and contact you personally if there is a fit.", extra: "", btn: ["See our programs", `${SITE}/programs`] },
  }[kind];

  const red = "#b8333f";
  const frame = (inner: string) => `<div style="background:#f4f4f5;padding:24px 12px;font:15px/1.6 Arial,sans-serif;color:#2f3236"><div style="max-width:560px;margin:auto;background:#fff;border:1px solid #e6e6e8;border-radius:12px;padding:28px">
<img src="https://hireginie-test.vercel.app/logo/hireginiemasterlogos/logo-b.png" alt="Hireginie" height="36" style="display:block;height:36px;border:0"><div style="border-top:2px solid ${red};margin:14px 0 22px"></div>${inner}
<div style="border-top:1px solid #eee;margin-top:26px;padding-top:12px;font-size:12px;color:#8a8a90">Hireginie Talent Cloud &nbsp;|&nbsp; hireginie.com &nbsp;|&nbsp; contactus@hireginie.com</div></div></div>`;
  const button = (label: string, href: string) => `<p style="margin:20px 0 0"><a href="${href}" style="background:${red};color:#fff;text-decoration:none;font-weight:bold;padding:11px 22px;border-radius:999px;display:inline-block">${label}</a></p>`;

  const rows = [["Name", name], ["Email", email], ["Phone", phone], ["Company", company], ["Looking for", type], ["Received", new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST"]]
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${esc(v)}<br>`)
    .join("");

  const alert = send({
    to: TO,
    replyTo: email,
    subject: `${{ hire: "New hiring enquiry", partner: "New partner enquiry", join: "New application" }[kind]}: ${name || email}${company ? `, ${company}` : ""}`,
    html: frame(`<p style="margin:0 0 14px">${rows}</p><p style="white-space:pre-wrap;margin:0 0 14px">${esc(message)}</p><p style="margin:0">CVs, when sent, are saved in the admin area for admins only. Please reply within one working day.</p>${button("Open in admin area", `${SITE}/admin`)}`),
  });

  const reply = send({
    to: email,
    replyTo: TO,
    subject: copy.subject,
    html: frame(`<p style="margin:0 0 12px">Hello ${esc(first)},</p><p style="margin:0 0 12px">${copy.body}</p>${copy.extra ? `<p style="margin:0 0 12px">${copy.extra}</p>` : ""}<p style="margin:0">Warm regards,<br>Team Hireginie</p>${copy.btn ? button(copy.btn[0], copy.btn[1]) : ""}`),
  });

  const [a, r] = await Promise.all([alert, reply]);
  return Response.json({ ok: a || r });
}
