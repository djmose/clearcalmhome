"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/Icons";
import { whatsappUrl } from "@/content/links";
import { contact } from "@/content/site";

// A small, quiet WhatsApp button in the corner. Hidden on the contact page, which has its own.
export default function WhatsAppButton() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/contact" || pathname === "/brand") return null;

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${contact.channels.whatsapp.label}: ${contact.channels.whatsapp.text}`}
      className={`fixed right-5 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-ink/10 bg-white/95 text-ink shadow-[0_6px_24px_rgba(43,43,43,0.08)] backdrop-blur-sm transition-all duration-700 hover:bg-ink hover:text-white sm:right-8 sm:bottom-8 ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-[22px] w-[22px]" />
    </a>
  );
}
