"use client";

import Reveal from "@/components/Reveal";
import SitePage from "@/components/SitePage";
import EnquiryForm from "@/components/EnquiryForm";

const FEATURES = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 0 1-3.06-.48L3 21l1.6-4.2A7.93 7.93 0 0 1 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8Z" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    bg: "bg-accent",
    t: "Quick Responses",
    d: "We reply within one working day",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M7 22V11M2 13v7a2 2 0 0 0 2 2h12.5a2 2 0 0 0 2-1.6l1.4-7A2 2 0 0 0 18 11h-5l1-5a2 2 0 0 0-2-2.4L11 4l-4 7H2Z" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    bg: "bg-slate",
    t: "Expert Guidance",
    d: "Get advice from our talent experts",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m9 12 2 2 4-4" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    bg: "bg-dark",
    t: "Confidential",
    d: "Your information is always protected",
  },
];

const wrap = "pw";

export default function Contact() {
  return (
    <SitePage crumb="Contact">
      {/* Hero + form */}
      <section className="relative overflow-hidden bg-white pb-0 pt-10 lg:pt-14">
        <div className={`${wrap} relative grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] gap-10 items-start`}>
          {/* Left */}
          <Reveal>
            <h1 className="text-[13px] font-bold uppercase tracking-wide text-accent" style={{ fontFamily: "Satoshi, sans-serif" }}>
              Hire With Us, Find a Job or Join Our Team
            </h1>
            <p className="mt-4 text-[34px] font-semibold leading-[1.45] text-dark lg:text-[48px]" style={{ fontFamily: "var(--font-domine), Georgia, serif" }}>
              Let&apos;s Build
              <br />
              What&apos;s Next, <span className="text-accent">Together.</span>
            </p>
            <p className="text-[#333] text-[18px] lg:text-[20px] leading-relaxed mt-6 max-w-[460px]">
              Hiring, looking for a job, or want to work with us? Pick an option and
              our team will get back to you.
            </p>

            <div className="flex flex-wrap gap-6 mt-14">
              {FEATURES.map((f) => (
                <div key={f.t} className="flex items-start gap-3 min-w-0">
                  <div className={`w-[52px] h-[52px] rounded-full grid place-items-center shrink-0 ${f.bg}`}>
                    {f.icon}
                  </div>
                  <div className="min-w-0">
                    <b className="block text-dark text-[16px] mb-1 whitespace-nowrap">{f.t}</b>
                    <p className="text-warm-grey text-[14px] leading-snug">{f.d}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://www.google.com/maps/place/WeWork/@12.8872455,77.5968355,19.56z/data=!3m1!5s0x3bae152f1be5855d:0x7ff72c10d66be50!4m6!3m5!1s0x3bae15480ec31b5b:0x2ee906dd2ca3768!8m2!3d12.8872251!4d77.5971658!16s%2Fg%2F11g4g131c7!5m1!1e2?entry=ttu&g_ep=EgoyMDI2MDcxNS4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block rounded-3xl overflow-hidden h-[260px] border border-black/8 mt-8"
            >
              <iframe
                title="Hireginie location"
                src="https://www.google.com/maps?q=12.8872251,77.5971658&z=19&output=embed"
                className="w-full h-full border-0 grayscale-[45%] contrast-[1.05] brightness-[1.1] saturate-[0.6] pointer-events-none"
                loading="lazy"
              />
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="flex flex-col items-center -translate-y-6">
                  <span className="w-9 h-9 rounded-full bg-accent grid place-items-center shadow-[0_4px_14px_rgba(185,55,67,0.5)] ring-4 ring-white">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" fill="white" />
                      <circle cx="12" cy="10" r="2.5" fill="var(--color-accent)" />
                    </svg>
                  </span>
                  <div className="mt-2 bg-white rounded-xl px-4 py-2.5 shadow-[0_10px_30px_rgba(20,19,26,0.14)] max-w-[220px] text-center">
                    <b className="block text-dark text-[13px]">Hireginie Talent Cloud Pvt Ltd</b>
                    <span className="text-warm-grey text-[11px] leading-snug">Wework, Opp: BPL Technologies, Arekere, Bangalore</span>
                  </div>
                </div>
              </div>
            </a>
          </Reveal>

          {/* Right - form card */}
          <Reveal delay={0.1}>
            <EnquiryForm />

            <div className="mt-8">
              <h3 className="text-[26px] font-medium text-dark mb-6">Other Ways to Reach Us</h3>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <div className="flex items-center gap-3">
                <span className="w-[46px] h-[46px] rounded-full bg-slate grid place-items-center shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.68 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.32 1.85.55 2.81.68A2 2 0 0 1 22 16.92Z" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <b className="block text-dark text-[16px]">Call Us</b>
                  <a href="tel:+919415088702" className="text-warm-grey text-sm hover:text-accent transition-colors">+91 9415088702</a>
                </div>
              </div>

              <div className="hidden w-px self-stretch bg-black/10 sm:block" />

              <div className="flex items-center gap-3">
                <span className="w-[46px] h-[46px] rounded-full bg-slate grid place-items-center shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="4" width="20" height="16" rx="2" stroke="white" strokeWidth="1.8" />
                    <path d="m2 7 10 6 10-6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <b className="block text-dark text-[16px]">Email Us</b>
                  <a href="mailto:contactus@hireginie.com" className="text-warm-grey text-sm hover:text-accent transition-colors">contactus@hireginie.com</a>
                </div>
              </div>
            </div>
            </div>
          </Reveal>
        </div>
      </section>
    </SitePage>
  );
}
