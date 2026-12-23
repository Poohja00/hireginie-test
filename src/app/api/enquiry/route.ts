// Sends two emails per enquiry through the contactus mailbox (GoDaddy SMTP): a team alert and an auto-reply.
// Needs SMTP_PASS in the environment (SMTP_USER, SMTP_HOST, SMTP_PORT are optional). Without it this does nothing.
import nodemailer from "nodemailer";

const USER = process.env.SMTP_USER || "contactus@hireginie.com";
const TO = process.env.ENQUIRY_TO || USER;
const FROM = `Hireginie <${USER}>`;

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

  const rows = [["Type", type], ["Name", name], ["Email", email], ["Phone", phone], ["Company", company]]
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#6b5a5e">${k}</td><td>${esc(v)}</td></tr>`)
    .join("");

  const alert = send({
    to: TO,
    replyTo: email,
    subject: `New enquiry: ${type || "Contact"}${name ? ` from ${name}` : ""}`,
    html: `<table style="font:15px Arial,sans-serif">${rows}</table><p style="font:15px Arial,sans-serif;white-space:pre-wrap">${esc(message)}</p>`,
  });

  const reply = send({
    to: email,
    replyTo: TO,
    subject: "We got your message | Hireginie",
    html: `<div style="font:15px/1.6 Arial,sans-serif;color:#2f3236"><p>Hi${name ? ` ${esc(name.split(" ")[0])}` : ""},</p><p>Thanks for reaching out to Hireginie. We have received your enquiry and a member of our team will get back to you within one working day.</p><p>If it is urgent, just reply to this email.</p><p>Team Hireginie<br>contactus@hireginie.com</p></div>`,
  });

  const [a, r] = await Promise.all([alert, reply]);
  return Response.json({ ok: a || r });
}
