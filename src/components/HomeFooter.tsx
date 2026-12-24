import Image from "next/image";
import Link from "next/link";
import { LEGAL } from "@/data/legal";

const SOCIAL = "block h-[24px] w-[24px] overflow-hidden rounded-[10px] transition-transform hover:-translate-y-0.5";
const RATE = "flex w-fit shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl border border-[#eadfe1] bg-white px-4 py-2 text-[14px] text-[#222] transition-colors hover:border-[#e8c7cc]";
function Cap({ r }: { r: (typeof RATINGS)[number] }) {
  return (
    <a href={r.href} target="_blank" rel="noopener noreferrer" className={`hm-cap ${RATE}`}>
      <span className="flex items-center gap-1.5">
        <Image src={`/logo/brands/${r.n}.png`} alt="" width={18} height={18} className="h-[18px] w-[18px]" />
        <b className="font-bold">{r.t}</b>
        <b className="font-bold">{r.v}</b>
        {r.star && <span className="text-[#f5b301]" aria-hidden>★</span>}
      </span>
      {r.l && <span className="text-[#8a7a7e]">{r.l}</span>}
    </a>
  );
}
// public numbers copied by hand on 2 Dec 2026, same as the Contact page
const RATINGS = [
  { n: "linkedin", t: "LinkedIn", v: "281k", l: "Followers", star: false, href: "https://www.linkedin.com/company/hireginie-pvt-ltd/" },
  { n: "ambitionbox", t: "AmbitionBox", v: "4.8", l: "", star: true, href: "https://www.ambitionbox.com/overview/hireginie-talent-cloud-overview" },
  { n: "glassdoor", t: "Glassdoor", v: "4.9", l: "", star: true, href: "https://www.glassdoor.co.in/Overview/Working-at-Hireginie-Talent-Cloud-EI_IE8635305.11,33.htm" },
];
const LINK = "transition-colors hover:text-[#b93743]";

const COLS: { h: string; items: { t: string; href: string }[] }[] = [
  { h: "Company", items: [{ t: "About us", href: "/about" }, { t: "Insights", href: "/blogs" }] },
  {
    h: "Solutions",
    items: [
      { t: "Executive Search", href: "/services#executive-search" },
      { t: "Talent Search & Advisory", href: "/services#talent-search-advisory" },
      { t: "Employer of Record", href: "/services#employer-of-record" },
      { t: "POSH Compliance", href: "/services#posh" },
      { t: "Recruiter on Demand (RPO)", href: "/services#recruiter-on-demand" },
      { t: "Reference Checks", href: "/services#reference-checks" },
    ],
  },
  { h: "Programs", items: [{ t: "Beyond Bias", href: "/programs#beyond-bias" }, { t: "Accelerator", href: "/programs#accelerator" }, { t: "Industries we serve", href: "/#industries" }] },
];


// Footer for the home and about pages (pink gradient, Domine headings, Satoshi body). The default Footer stays for every other page.
// Desktop sizes come from the .hm-foot rules in globals.css (measured from the 1086px design).
export default function HomeFooter() {
  return (
    <footer id="site-footer" className="hm-foot bg-[#f8f4f4] text-[#3b252a]" style={{ fontFamily: "Satoshi, sans-serif" }}>
      <div className="mx-auto grid w-full max-w-[1100px] gap-10 px-6 pb-8 pt-14 lg:contents">
        <div className="lg:contents">
          <Image src="/logo/hireginiemasterlogos/logo-b.png" alt="Hireginie Talent Cloud" width={216} height={70} className="hm-foot-logo mb-5 h-[52px] w-auto" />
          <p className="hm-foot-about max-w-[360px] text-[16px] leading-relaxed text-[#555]">
            Pan India IT and non-IT recruitment, run by a fully remote team.
          </p>
          <div className="hm-foot-soc mt-6 flex items-center gap-4">
            <a href="https://www.facebook.com/Hireginietalentcloud/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={SOCIAL}>
              <Image src="/logo/brands/facebook.png" alt="" width={42} height={42} className="h-full w-full" />
            </a>
            <a href="https://www.instagram.com/hireginie_india/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={SOCIAL}>
              <Image src="/logo/brands/instagram.png" alt="" width={42} height={42} className="h-full w-full" />
            </a>
            <Cap r={RATINGS[0]} />
          </div>
          <div className="hm-foot-rate mt-4 flex flex-wrap items-start gap-2">
            {RATINGS.filter((r) => r.n !== "linkedin").map((r) => <Cap key={r.n} r={r} />)}
          </div>
        </div>

        <div className="hm-foot-cols grid grid-cols-2 gap-8 sm:grid-cols-4">
          {COLS.map((c) => (
            <div key={c.h}>
              <h4 className="text-[17px] font-medium !text-[#4D6D8A]">{c.h}</h4>
              <ul className="mt-4 space-y-2 text-[14px] text-[#222]">
                {c.items.map((i) => (
                  <li key={i.t}>{i.href.includes("#") ? <a href={i.href} className={LINK}>{i.t}</a> : <Link href={i.href} className={LINK}>{i.t}</Link>}</li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="text-[17px] font-medium">Contact</h4>
            <ul className="mt-4 space-y-2 text-[14px] text-[#222]">
              <li><a href="tel:+919415088702" className={LINK}>+91 9415088702</a></li>
              <li><a href="mailto:contactus@hireginie.com" className={LINK}>contactus@hireginie.com</a></li>
              <li className="hm-foot-addr leading-snug"><a href="https://www.google.com/maps/place/WeWork/@12.8872455,77.5968355,19.56z/data=!4m6!3m5!1s0x3bae15480ec31b5b:0x2ee906dd2ca3768!8m2!3d12.8872251!4d77.5971658!16s%2Fg%2F11g4g131c7" target="_blank" rel="noopener noreferrer" className={LINK}>Wework, Opp: BPL Technologies,<br />Arekere, Bangalore</a></li>
              <li className="hm-foot-addr leading-snug lg:whitespace-nowrap">Fully remote team, serving all of India</li>
            </ul>
          </div>
        </div>

        <div className="hm-foot-rule border-t border-[#e2c9cb] lg:border-0" />
        <div className="hm-foot-bot flex flex-col items-start justify-between gap-3 text-[12px] text-[#222] sm:flex-row sm:items-center">
          <span>© 2026 Hireginie Talent Cloud. All rights reserved.</span>
          <nav className="flex flex-wrap gap-x-5 gap-y-1">
            {LEGAL.map((l) => (
              // plain link on purpose: Next's Link garbles the address when jumping between sections on the same page
              <a key={l.id} href={`/legal#${l.id}`} className={LINK}>{l.title}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
