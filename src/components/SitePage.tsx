import { Domine } from "next/font/google";
import Reveal from "@/components/Reveal";
import { titleSans } from "@/lib/titleFonts";

const domine = Domine({ variable: "--font-domine", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

// Shared look for the inner pages, matching Home and About: Domine headings, Satoshi body,
// the crimson breadcrumb bar and a large left-aligned intro. Styles live under .site-page in globals.css.
export const wrap = "pw";
export const TITLE = "text-center text-[30px] font-semibold leading-[1.15] tracking-[-0.03em] lg:text-[40px]";
export const SUB = "mx-auto mt-4 max-w-[720px] text-center text-[17px] text-[#333] lg:text-[20px] lg:leading-[30px]";
export const CARD = "rounded-2xl border border-[#efe6e8] bg-white transition-all duration-300 hover:border-[#e8c7cc] hover:shadow-[0_24px_50px_-30px_rgba(120,30,50,0.35)]";
export const ICON = "grid h-12 w-12 place-items-center rounded-xl bg-[#fff1f3] text-accent [&_svg]:h-6 [&_svg]:w-6";

export default function SitePage({
  title,
  intro,
  children,
}: {
  crumb?: string; // no longer shown, kept so existing pages still compile
  title?: React.ReactNode;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`site-page ${domine.variable} bg-white text-dark`}>
      {/* page header: same soft glow and centred title as the home page */}
      {title && (
        <div className="relative overflow-hidden">
          <section className={`${wrap} relative pb-4 pt-6 text-center lg:pt-8`}>
            <Reveal>
              <h1 className={`${titleSans.className} mx-auto max-w-[1000px] !text-[#555] text-[36px] font-normal leading-[1.1] tracking-[-0.02em] lg:text-[56px]`}>{title}</h1>
              {intro && <p className="mx-auto mt-3 max-w-[700px] text-[19px] leading-[1.55] text-[#6b5a5d] lg:text-[22px]">{intro}</p>}
            </Reveal>
          </section>
        </div>
      )}
      {children}
    </div>
  );
}
