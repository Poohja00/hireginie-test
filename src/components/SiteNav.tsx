"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// One nav for every page: solid white bar at the top, floating frosted pill after scrolling.
// Old labels -> new: About Us = Company, Service = Solutions, Blogs = Insights, Home = logo.
const LINKS = [
  { href: "/about", label: "Company" },
  { href: "/services", label: "Solutions" },
  { href: "/programs", label: "Programs" },
  { href: "/blogs", label: "Insights" },
];

export default function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap" precedence="default" />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "px-4" : "bg-white"}`}
        style={{ fontFamily: "Satoshi, sans-serif" }}
      >
        <div
          className={`mx-auto flex items-center justify-between border border-transparent transition-all duration-500 ${
            scrolled
              ? "mt-3 h-[58px] max-w-[1100px] rounded-full border-white/60 bg-white/55 px-6 backdrop-blur-xl backdrop-saturate-150 shadow-[0_8px_32px_rgba(40,10,20,0.14),inset_0_1px_0_rgba(255,255,255,0.8)] transform-gpu"
              : "hm-nav-top mt-0 h-[70px] max-w-[88rem] px-6 lg:px-10"
          }`}
        >
          <Link href="/">
            <Image src="/logo/hireginiemasterlogos/logo-b.png" alt="Hireginie" width={240} height={58} priority className="h-[42px] w-auto" />
          </Link>

          <div className="hm-nav-gap flex items-center gap-20">
            <nav className="hm-nav-links hidden gap-20 text-[16px] font-medium text-[#3b252a] md:flex">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={pathname?.startsWith(l.href) ? "page" : undefined}
                  className={`transition-colors hover:text-[#b3203f] ${pathname?.startsWith(l.href) ? "text-[#b3203f] underline decoration-2 underline-offset-8" : ""}`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/contact"
              className="hm-nav-cta hidden rounded-xl border-[1.5px] border-transparent bg-[#b93743] px-5 py-3 text-[15px] font-medium text-white transition-colors duration-200 hover:border-[#b93743] hover:bg-none hover:bg-white hover:text-[#b93743] hover:shadow-none md:block"
            >
              Book a Consultation
            </Link>
            <button className="grid h-11 w-11 place-items-center text-2xl leading-none text-[#3b252a] md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {open && (
          <div className="mx-auto mt-2 flex max-w-[88rem] flex-col gap-4 rounded-2xl bg-white px-6 py-5 text-[16px] font-bold text-[#3b252a] shadow-lg md:hidden">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
            <Link href="/contact" className="rounded-md bg-[#b93743] px-5 py-3 text-center text-white">Book a Consultation</Link>
          </div>
        )}
      </header>
      {/* The fixed bar sits over page content: reserve its height everywhere except home (home hero already pads for it). */}
      {!isHome && <div className="hm-nav-spacer h-[70px]" aria-hidden />}
    </>
  );
}
