import Link from "next/link";
import { Domine } from "next/font/google";
import Reveal from "@/components/Reveal";

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

// Closing banner on every page except Contact and Legal: a slim, colourful call to action with two doors, hire or join.
export default function CtaBanner() {
  return (
    <section id="cta-banner" className="bg-white px-5 pb-14 pt-2 lg:px-8">
      <Reveal>
        <div className="mx-auto flex max-w-[1136px] flex-col gap-4 rounded-[22px] bg-[#b93743] bg-[radial-gradient(50%_160%_at_92%_0%,rgba(255,170,150,0.30)_0%,transparent_60%),linear-gradient(120deg,#b93743,#c4414d)] px-6 py-4 text-center lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-5 lg:text-left">
          <div>
            <h2 style={{ fontFamily: domine.style.fontFamily, color: "#fff" }} className="text-[26px] font-medium leading-snug text-white lg:text-[36px]">
              Great teams aren&apos;t found. <span className="text-[#ffffff]">They&apos;re built.</span>
            </h2>
            <p className="mt-1 text-[16px] text-[#fde3e7] lg:text-[19px]">Your next great hire is one message away.</p>
          </div>
          <div className="flex w-full flex-col items-stretch gap-2 lg:w-fit">
            <Link href="/contact?for=hire" className="inline-flex h-[52px] w-full items-center justify-center rounded-xl px-6 lg:px-10 bg-white text-[18px] font-semibold text-[#b93743] shadow-[0_8px_18px_-8px_rgba(0,0,0,0.35)] transition-colors hover:bg-[#ffe9ed]">Start hiring</Link>
            <p className="text-center text-[14px] leading-7 max-sm:[&>a]:whitespace-nowrap max-sm:[&>span]:whitespace-nowrap text-[#fde3e7] sm:whitespace-nowrap">
              Want to work with us?<br className="sm:hidden" /> <Link href="/contact?for=join" className="inline-block py-1 font-medium text-white underline underline-offset-4">Join Hireginie</Link>
              <span className="mx-2 text-[#e8a0aa]">or</span>
              <Link href="/contact?for=job" className="inline-block py-1 font-medium text-white underline underline-offset-4">Partner with us</Link>
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
