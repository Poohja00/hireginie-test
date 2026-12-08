// Local preview only: bigger, livelier hero headline options. Never push.
export const metadata = { robots: { index: false, follow: false }, title: "Headline options" };

const ROLES = ["Sales Head", "CTO", "CFO", "Engineer", "HR Leader"];
const P = "We help startups and enterprises across India hire for IT, non-IT, leadership and volume roles, with recruiters who know your industry.";

const Pill = ({ shine }: { shine?: boolean }) => (
  <span className={`relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#c9a15a]/50 bg-white/75 px-4 py-2 text-[14px] font-semibold text-[#3b252a] ${shine ? "ho-shine" : ""}`}>
    <span className="h-2 w-2 rounded-full bg-[#c9a15a] shadow-[0_0_10px_#ffd99a]" />IT and Non-IT Recruitment for Growing Teams
  </span>
);
const Para = () => <p className="mt-6 max-w-[540px] text-[19px] leading-[1.6] text-[#4a3a3d]">{P}</p>;
const Btns = () => (
  <div className="mt-8 flex gap-3">
    <span className="rounded-full px-8 py-4 text-[16px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(185,55,67,.7)]" style={{ background: "#b93743" }}>Start Hiring</span>
    <span className="rounded-full border border-[#b93743]/40 bg-white/60 px-8 py-4 text-[16px] font-semibold text-[#b93743]">Join Us</span>
  </div>
);
const Box = ({ n, t, children }: { n: string; t: string; children: React.ReactNode }) => (
  <>
    <p className="mx-auto max-w-[1240px] px-6 pb-3 pt-10 text-[13px] font-bold uppercase tracking-[0.2em] text-[#b93743]">Option {n}: {t}</p>
    <section className="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] items-center gap-8 overflow-hidden rounded-[28px] px-12 py-14" style={{ background: "radial-gradient(40% 55% at 80% 35%,rgba(255,226,170,.35) 0%,rgba(255,226,170,0) 70%),radial-gradient(45% 60% at 8% 20%,rgba(252,217,223,.9) 0%,rgba(252,217,223,0) 70%),#feedf0" }}>
      <div>{children}</div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/hero-journey.webp" alt="" className="w-full rounded-[24px] opacity-90" />
    </section>
  </>
);

export default function HeadlineOptions() {
  return (
    <div className="bg-[#f3f0ef] pb-16 text-[#3b252a]">
      <style>{`
        .ho-grad{background:linear-gradient(90deg,#b93743,#e06b62 55%,#c9a15a);-webkit-background-clip:text;background-clip:text;color:transparent}
        .ho-swoosh{position:relative;white-space:nowrap}.ho-swoosh::after{content:"";position:absolute;left:0;right:0;bottom:-.08em;height:.14em;border-radius:99px;background:linear-gradient(90deg,#e3c27f,#ffd99a,#c9a15a);transform-origin:left;animation:ho-sw 1.1s .5s cubic-bezier(.2,.7,.2,1) both}@keyframes ho-sw{from{transform:scaleX(0)}to{transform:scaleX(1)}}
        .ho-mark{position:relative;white-space:nowrap;z-index:0}.ho-mark::before{content:"";position:absolute;z-index:-1;left:-.08em;right:-.08em;bottom:.06em;height:.42em;border-radius:.12em;background:linear-gradient(90deg,rgba(255,217,154,.85),rgba(232,194,122,.7));transform-origin:left;animation:ho-sw 1s .6s cubic-bezier(.2,.7,.2,1) both}
        .ho-roll{display:inline-block;height:1.08em;overflow:hidden;vertical-align:bottom}.ho-roll>span{display:block;animation:ho-roll 10s infinite}
        @keyframes ho-roll{${ROLES.map((_, i) => `${i * 20}%,${i * 20 + 16}%{transform:translateY(-${i * 1.08}em)}`).join("")}100%{transform:translateY(0)}}
        .ho-shine::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.9) 50%,transparent 70%);transform:translateX(-100%);animation:ho-shine 4s ease-in-out infinite}@keyframes ho-shine{60%,100%{transform:translateX(100%)}}
      `}</style>

      <Box n="1" t="Bigger, gradient words with a gold underline that draws in">
        <Pill shine />
        <h1 className="mt-6 text-[68px] font-bold leading-[1.02] tracking-[-0.04em]">Your next great hire <span className="ho-swoosh ho-grad">starts here.</span></h1>
        <Para /><Btns />
      </Box>

      <Box n="2" t="Rotating role, so it speaks to every visitor">
        <Pill shine />
        <h1 className="mt-6 text-[66px] font-bold leading-[1.06] tracking-[-0.04em]">Your next great<br />
          <span className="ho-roll"><span>{ROLES.concat(ROLES[0]).map((r, i) => <span key={i} className="ho-grad block h-[1.08em]">{r}</span>)}</span></span><br />
          <span>starts here.</span>
        </h1>
        <Para /><Btns />
      </Box>

      <Box n="3" t="Gold highlighter sweep behind the key words">
        <Pill shine />
        <h1 className="mt-6 text-[68px] font-bold leading-[1.04] tracking-[-0.04em]">Your next great hire <span className="ho-mark text-[#b93743]">starts here.</span></h1>
        <Para /><Btns />
      </Box>
    </div>
  );
}
