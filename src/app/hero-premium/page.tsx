import { Domine } from "next/font/google";

// Local preview only: premium treatments for the Home hero. Never push.
export const metadata = { robots: { index: false, follow: false }, title: "Hero premium samples" };

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600"] });
const hd = { fontFamily: domine.style.fontFamily };
const SOFT = "#6b5a5d";
const BG = { background: "radial-gradient(40% 55% at 80% 35%,rgba(255,226,170,.35) 0%,rgba(255,226,170,0) 70%),radial-gradient(45% 60% at 8% 20%,rgba(252,217,223,.9) 0%,rgba(252,217,223,0) 70%),#feedf0" };
const FADE = { maskImage: "linear-gradient(90deg,transparent,#000 10%,#000 94%,transparent),linear-gradient(transparent,#000 10%,#000 88%,transparent)", maskComposite: "intersect" as const, WebkitMaskComposite: "source-in" };
// platform positions inside the picture, in percent
const STAGES = [["Brief", 21, 80], ["Search", 43, 64], ["Shortlist", 63, 50], ["Offer", 82, 37]] as const;

const Label = ({ n, t }: { n: string; t: string }) => (
  <p className="mx-auto max-w-[1240px] px-6 pb-3 pt-12 text-[13px] font-bold uppercase tracking-[0.2em] text-[#b93743]">Sample {n}: {t}</p>
);
const Frame = ({ children }: { children: React.ReactNode }) => (
  <section className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px]" style={BG}>{children}</section>
);
const Pic = ({ chips, here }: { chips?: boolean; here?: boolean }) => (
  <div className="relative aspect-video w-full">
    <div className="absolute inset-0" style={FADE}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/hero-journey.webp" alt="" className="h-full w-full object-cover" /></div>
    {chips && STAGES.map(([t, x, y], i) => (
      <span key={t} className="hp-in absolute flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/80 bg-white/85 px-2.5 py-1 text-[11.5px] font-semibold shadow-[0_10px_24px_-14px_rgba(120,30,50,.5)] backdrop-blur" style={{ left: `${x}%`, top: `${y + 9}%`, animationDelay: `${0.3 + i * 0.25}s` }}>
        <span className="hp-gold text-[10.5px]">0{i + 1}</span>{t}
      </span>
    ))}
    {here && (
      <span className="absolute -translate-x-1/2" style={{ left: "17%", top: "44%" }}>
        <span className="hp-pulse block rounded-full bg-[#b93743] px-3 py-1.5 text-[11.5px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(185,55,67,.7)]">You are here</span>
        <span className="mx-auto block h-0 w-0 border-x-[6px] border-t-[7px] border-x-transparent border-t-[#b93743]" />
      </span>
    )}
  </div>
);
const Proof = () => (
  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px]" style={{ color: SOFT }}>
    <span><b className="text-[#3b252a]">4.8</b> AmbitionBox</span>
    <span className="h-3.5 w-px bg-[#3b252a]/15" />
    <span><b className="text-[#3b252a]">4.9</b> Glassdoor</span>
    <span className="h-3.5 w-px bg-[#3b252a]/15" />
    <span><b className="text-[#3b252a]">281k</b> LinkedIn followers</span>
  </div>
);
const Btns = ({ link }: { link?: boolean }) => (
  <div className="mt-7 flex flex-wrap items-center gap-3">
    <span className="rounded-full px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(185,55,67,.7)]" style={{ background: "#b93743" }}>Start Hiring</span>
    {link
      ? <span className="px-3 py-3.5 text-[14.5px] font-semibold text-[#b93743]">Join our team &rarr;</span>
      : <span className="rounded-full border border-[#b93743]/40 bg-white/60 px-7 py-3.5 text-[14.5px] font-semibold text-[#b93743] backdrop-blur">Join Us</span>}
  </div>
);
const Eyebrow = () => (
  <span className="inline-flex items-center gap-2 rounded-full border border-[#c9a15a]/40 bg-white/70 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#3b252a] backdrop-blur">
    <span className="h-1.5 w-1.5 rounded-full bg-[#c9a15a] shadow-[0_0_8px_#ffd99a]" />IT and Non-IT Recruitment for Growing Teams
  </span>
);

export default function HeroPremium() {
  return (
    <div className="bg-[#f3f0ef] pb-20" style={{ fontFamily: "Satoshi, sans-serif", color: "#3b252a" }}>
      <style>{`
        .hp-gold{background:linear-gradient(180deg,#e3c27f,#b08a45);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:700}
        .hp-in{opacity:0;animation:hp-in .6s cubic-bezier(.2,.7,.2,1) forwards}@keyframes hp-in{from{opacity:0;margin-top:8px}to{opacity:1;margin-top:0}}
        .hp-pulse{animation:hp-p 2.4s ease-in-out infinite}@keyframes hp-p{50%{transform:translateY(-4px)}}
      `}</style>

      {/* Now: what is on Home today, for comparison */}
      <Label n="0" t="Today" />
      <Frame>
        <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-6 px-12 py-12">
          <div>
            <p className="text-[14px] font-semibold">IT and Non-IT Recruitment for Growing Teams</p>
            <p className="mt-2 text-[46px] font-semibold leading-[1.2]">Your Next Great Hire<br /><span className="text-[#b93743]">Starts Here.</span></p>
            <p className="mt-5 max-w-[460px] text-[16px] leading-relaxed">We help startups and enterprises across India hire for IT, non-IT, leadership and volume roles, with recruiters who know your industry.</p>
            <div className="mt-6 flex gap-3"><span className="rounded-lg bg-gradient-to-r from-[#c0344f] to-[#ee6a76] px-8 py-3.5 text-[14px] font-semibold text-white">Start Hiring</span><span className="rounded-lg border-[1.5px] border-[#b93743] px-8 py-3.5 text-[14px] font-semibold text-[#b93743]">Join Us</span></div>
          </div>
          <Pic />
        </div>
      </Frame>

      {/* A: editorial serif type, gold eyebrow pill, proof line, stage chips on the picture */}
      <Label n="A" t="Editorial serif, stage labels, real proof line" />
      <Frame>
        <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-6 px-12 py-12">
          <div>
            <Eyebrow />
            <h1 style={hd} className="mt-5 text-[54px] font-medium leading-[1.08] tracking-[-0.02em]">Your next great hire <span className="italic text-[#b93743]" style={{ fontWeight: 400 }}>starts here.</span></h1>
            <p className="mt-5 max-w-[460px] text-[17px] leading-[1.65]" style={{ color: SOFT }}>We help startups and enterprises across India hire for IT, non-IT, leadership and volume roles, with recruiters who know your industry.</p>
            <Btns link />
            <Proof />
          </div>
          <Pic chips />
        </div>
      </Frame>

      {/* B: same as A plus a You are here marker that ties the picture to the headline */}
      <Label n="B" t="A plus a You are here marker on the first step" />
      <Frame>
        <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-6 px-12 py-12">
          <div>
            <Eyebrow />
            <h1 style={hd} className="mt-5 text-[54px] font-medium leading-[1.08] tracking-[-0.02em]">Your next great hire <span className="italic text-[#b93743]" style={{ fontWeight: 400 }}>starts here.</span></h1>
            <p className="mt-5 max-w-[460px] text-[17px] leading-[1.65]" style={{ color: SOFT }}>We help startups and enterprises across India hire for IT, non-IT, leadership and volume roles, with recruiters who know your industry.</p>
            <Btns link />
            <Proof />
          </div>
          <Pic chips here />
        </div>
      </Frame>

      {/* C: cinematic, centred headline with the picture wide underneath */}
      <Label n="C" t="Cinematic: centred headline, wide picture below" />
      <Frame>
        <div className="px-12 pt-12 text-center">
          <div className="flex justify-center"><Eyebrow /></div>
          <h1 style={hd} className="mx-auto mt-5 max-w-[820px] text-[60px] font-medium leading-[1.05] tracking-[-0.02em]">Your next great hire <span className="italic text-[#b93743]" style={{ fontWeight: 400 }}>starts here.</span></h1>
          <p className="mx-auto mt-5 max-w-[560px] text-[17px] leading-[1.65]" style={{ color: SOFT }}>We help startups and enterprises across India hire for IT, non-IT, leadership and volume roles, with recruiters who know your industry.</p>
          <div className="flex justify-center"><Btns /></div>
        </div>
        <div className="mx-auto -mt-6 max-w-[900px]"><Pic chips /></div>
      </Frame>

      {/* D: picture inside a framed glass panel with a gold edge, stats built into the hero */}
      <Label n="D" t="Framed glass panel, stats inside the hero" />
      <Frame>
        <div className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-center gap-10 px-12 pb-8 pt-12">
          <div>
            <Eyebrow />
            <h1 style={hd} className="mt-5 text-[50px] font-medium leading-[1.1] tracking-[-0.02em]">Your next great hire <span className="italic text-[#b93743]" style={{ fontWeight: 400 }}>starts here.</span></h1>
            <p className="mt-5 max-w-[440px] text-[17px] leading-[1.65]" style={{ color: SOFT }}>We help startups and enterprises across India hire for IT, non-IT, leadership and volume roles, with recruiters who know your industry.</p>
            <Btns link />
          </div>
          <div className="relative rounded-[28px] p-[1.5px]" style={{ background: "linear-gradient(135deg,rgba(232,194,122,.8),rgba(255,255,255,.4),rgba(201,161,90,.6))" }}>
            <div className="overflow-hidden rounded-[27px] bg-[#feedf0] shadow-[0_40px_80px_-40px_rgba(120,30,50,.45)]"><Pic chips /></div>
          </div>
        </div>
        <div className="mx-12 mb-10 grid grid-cols-4 rounded-2xl border border-white/80 bg-white/70 py-5 backdrop-blur">
          {[["750+", "Successful hires"], ["25+", "Industries served"], ["Pan India", "Talent network"], ["50+", "Specialised recruiters"]].map(([n, l], i) => (
            <div key={l} className={`px-6 ${i ? "border-l border-[#3b252a]/10" : ""}`}>
              <p style={hd} className="hp-gold text-[28px] leading-none">{n}</p>
              <p className="mt-1.5 text-[13.5px]" style={{ color: SOFT }}>{l}</p>
            </div>
          ))}
        </div>
      </Frame>
    </div>
  );
}
