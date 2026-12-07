import SitePage, { wrap } from "@/components/SitePage";
import { LEGAL } from "@/data/legal";
import JumpToSection from "@/components/JumpToSection";

// DRAFT wording: have it checked by a legal adviser before launch.
export const metadata = {
  title: "Policies and FAQs | Hireginie",
  description: "Hireginie privacy policy, terms of use, frequently asked questions, security advice and equal opportunity statement.",
};

const MAIL = "contactus@hireginie.com";
// Shows the contact email in brand red wherever it appears in the text.
const red = (t: string) => t.split(MAIL).flatMap((x, i) => (i ? [<a key={i} href={`mailto:${MAIL}`} className="font-medium text-[#b93743]">{MAIL}</a>, x] : [x]));

export default function Legal() {
  return (
    <SitePage crumb="Policies and FAQs">
      <JumpToSection />
      <div className={`${wrap} relative overflow-hidden pb-20 pt-12`}>
        {/* one centred reading column */}
        <div className="relative mx-auto max-w-[820px]">
        <header className="text-center">
          <h1 className="text-[42px] font-semibold leading-[1.08] lg:text-[68px]">Policies and FAQs</h1>
          <p className="mt-4 text-[17px] leading-[1.6]">How we handle your information, how this website may be used, and answers to common questions.</p>
        </header>
        <nav aria-label="Sections on this page" className="mt-8 flex flex-wrap justify-center gap-2">
          {LEGAL.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="pm-chip rounded-full border border-[#efe6e8] bg-white px-4 py-2 text-[14px] font-medium text-[#3a2c30]">
              {s.title}
            </a>
          ))}
        </nav>

        <div>
          {LEGAL.map((s) => (
            // scroll-mt keeps the heading clear of the fixed menu when jumping here
            <section key={s.id} id={s.id} className="scroll-mt-[110px] border-b border-black/10 py-12 last:border-0">
              <h2 className="text-[26px] font-semibold lg:text-[32px]">{s.title}</h2>
              {s.intro && <p className="mt-4 text-[16px] leading-[1.7] text-[#333]">{red(s.intro)}</p>}
              {s.blocks.map((b) => (
                <div key={b.h} className="mt-6">
                  <h3 className="text-[18px] font-semibold">{b.h}</h3>
                  {b.p && <p className="mt-2 text-[16px] leading-[1.7] text-[#333]">{red(b.p)}</p>}
                  {b.list && (
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[16px] leading-[1.7] text-[#333]">
                      {b.list.map((t) => <li key={t}>{red(t)}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </section>
          ))}
        </div>
        </div>
      </div>
    </SitePage>
  );
}
