import Link from "next/link";
import { footer, site } from "@/content/site";
import { rich } from "@/components/ui";
import Logo from "@/components/Logo";
import { whatsappUrl } from "@/content/links";

export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-6xl px-6 pt-20 pb-10 sm:px-10 sm:pt-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <Link href="/" className="text-ink" aria-label={`${site.name}, home`}>
              <Logo />
            </Link>
            <p className="mt-6 max-w-xs font-serif text-[1.65rem] font-light leading-snug text-ink">{rich(footer.line)}</p>
          </div>
          <div className="md:col-span-3">
            <p className="label-caps text-muted">Get in touch</p>
            <div className="mt-5 flex flex-col gap-2 text-sm font-light">
              <a href={`mailto:${site.email}`} className="transition-colors duration-500 hover:text-accent-deep">
                {site.email}
              </a>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition-colors duration-500 hover:text-accent-deep">
                {site.phone}
              </a>
              <span className="text-muted">{site.location}</span>
            </div>
          </div>
          <div className="md:col-span-3">
            {/* Says "& follow" only when a social account is switched on (site.showInstagram). */}
            <p className="label-caps text-muted">{site.showInstagram ? "Message & follow" : "Message"}</p>
            <div className="mt-5 flex flex-col gap-2 text-sm font-light">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-500 hover:text-accent-deep"
              >
                WhatsApp
              </a>
              {site.showInstagram && (
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-500 hover:text-accent-deep"
                >
                  Instagram {site.instagramHandle}
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="mt-20 flex flex-col gap-4 border-t border-line pt-8 text-[0.7rem] font-light tracking-wide text-muted sm:flex-row sm:justify-between">
          <span>
            © {new Date().getFullYear()} {site.name} · {site.domain}
          </span>
          <nav aria-label="Footer" className="flex gap-6">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} className="transition-colors duration-500 hover:text-ink">
                {item.label}
              </Link>
            ))}
            <Link href="/privacy" className="transition-colors duration-500 hover:text-ink">
              Privacy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
