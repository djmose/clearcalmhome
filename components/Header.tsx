"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import Logo from "@/components/Logo";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled || open ? "bg-white/95 backdrop-blur-sm shadow-[0_1px_0_var(--color-line)]" : "bg-white/0"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6 sm:px-10">
        <Link href="/" className="text-ink" aria-label={`${site.name}, home`}>
          <Logo descriptor={site.descriptor} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative text-[0.66rem] uppercase tracking-[0.26em] transition-colors duration-500 hover:text-ink ${
                pathname === item.href ? "text-ink" : "text-muted"
              }`}
            >
              {item.label}
              <span
                className={`absolute -bottom-1.5 left-0 h-px bg-accent transition-all duration-700 ${
                  pathname === item.href ? "w-full" : "w-0"
                }`}
                aria-hidden
              />
            </Link>
          ))}
          <Link
            href="/contact"
            className="ml-2 border border-ink/60 px-4 py-2 text-[0.64rem] uppercase tracking-[0.26em] transition-colors duration-700 hover:bg-ink hover:text-white"
          >
            {site.bookCta}
          </Link>
        </nav>

        <button
          type="button"
          className="relative -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span
            className={`absolute h-px w-6 bg-ink transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1"}`}
          />
          <span
            className={`absolute h-px w-6 bg-ink transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1"}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-x-0 top-[72px] bottom-0 bg-white transition-opacity duration-500 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex h-full flex-col px-6 pt-10 pb-12">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b border-line py-5 font-serif text-[2.1rem] font-light tracking-[-0.01em] text-ink"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-auto bg-ink px-8 py-4 text-center text-[0.68rem] uppercase tracking-[0.26em] text-white"
          >
            {site.bookCta}
          </Link>
        </nav>
      </div>
    </header>
  );
}
