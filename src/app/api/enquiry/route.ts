// Sends two emails per enquiry through Resend: an alert to the team and an auto-reply to the sender.
// Needs RESEND_API_KEY (and a verified hireginie.com domain in Resend). Without the key it does nothing.
const TO = process.env.ENQUIRY_TO || "contactus@hireginie.com";
const FROM = process.env.ENQUIRY_FROM || "Hireginie <contactus@hireginie.com>";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);

async function send(body: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, ...body }),
  });
  return res.ok;
}

export async function POST(req: Request) {
  if (!process.env.RESEND_API_KEY) return Response.json({ ok: true, skipped: true });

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
    to: [TO],
    reply_to: email,
    subject: `New enquiry: ${type || "Contact"}${name ? ` from ${name}` : ""}`,
    html: `<table style="font:15px Arial,sans-serif">${rows}</table><p style="font:15px Arial,sans-serif;white-space:pre-wrap">${esc(message)}</p>`,
  });

  const reply = send({
    to: [email],
    reply_to: TO,
    subject: "We got your message | Hireginie",
    html: `<div style="font:15px/1.6 Arial,sans-serif;color:#2f3236"><p>Hi${name ? ` ${esc(name.split(" ")[0])}` : ""},</p><p>Thanks for reaching out to Hireginie. We have received your enquiry and a member of our team will get back to you within one working day.</p><p>If it is urgent, just reply to this email.</p><p>Team Hireginie<br>contactus@hireginie.com</p></div>`,
  });

  const [a, r] = await Promise.all([alert, reply]);
  return Response.json({ ok: a || r });
}
