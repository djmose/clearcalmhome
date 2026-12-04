import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import ContactForm from "@/components/ContactForm";
import { InstagramIcon, MailIcon, WhatsAppIcon } from "@/components/Icons";
import { Container, Eyebrow, Heading } from "@/components/ui";
import { whatsappUrl } from "@/content/links";
import { contact, images, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Send an enquiry, message on WhatsApp, or arrange a free call with ${site.name}.`,
};

function Channel({ href, icon, label, detail, external = false }: { href: string; icon: ReactNode; label: string; detail: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-5 border-b border-line py-5 transition-colors duration-500 hover:border-ink/40"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="label-caps block text-muted">{label}</span>
        <span className="mt-1 block truncate font-serif text-[1.3rem] font-light text-ink">{detail}</span>
      </span>
      <span className="h-px w-5 bg-ink/40 transition-all duration-700 group-hover:w-9 group-hover:bg-ink" aria-hidden />
    </a>
  );
}

export default function ContactPage() {
  const ch = contact.channels;

  return (
    <section className="pt-36 pb-28 sm:pt-44 sm:pb-40">
      <Container>
        <div className="grid gap-16 md:grid-cols-12 md:gap-x-10 md:gap-y-14">
          <div className="animate-fade-up md:col-span-5">
            <Eyebrow>{contact.eyebrow}</Eyebrow>
            <Heading as="h1" className="sm:text-6xl">
              {contact.heading}
            </Heading>
            <p className="mt-8 copy">{contact.intro}</p>
            {contact.noCall && (
              <p className="mt-6 border-l border-accent pl-5 font-serif text-[1.3rem] font-light italic leading-snug text-ink">
                {contact.noCall}
              </p>
            )}
          </div>

          {/* On phones the form comes straight after the intro; on desktop it sits on the right. */}
          <div className="animate-fade-up md:col-span-6 md:col-start-7 md:row-span-2 md:row-start-1" style={{ animationDelay: "200ms" }}>
            <div className="md:sticky md:top-28">
              <ContactForm />
            </div>
          </div>

          <div className="animate-fade-up md:col-span-5 md:row-start-2" style={{ animationDelay: "300ms" }}>
            <div>
              <p className="label-caps text-muted">{ch.heading}</p>
              <div className="mt-3 border-t border-ink/15">
                <Channel href={whatsappUrl()} external icon={<WhatsAppIcon className="h-5 w-5" />} label={ch.whatsapp.label} detail={ch.whatsapp.text} />
                <Channel href={`mailto:${site.email}`} icon={<MailIcon className="h-5 w-5" />} label={ch.email.label} detail={site.email} />
                {site.showInstagram && (
                  <Channel href={site.instagram} external icon={<InstagramIcon className="h-5 w-5" />} label={ch.instagram.label} detail={site.instagramHandle} />
                )}
              </div>
              <p className="mt-6 text-sm font-light text-muted">{contact.replyTime}</p>
            </div>

            <div className="relative mt-14 hidden aspect-[4/5] w-full md:block">
              {/* TODO: replace with owner's photo */}
              <Image src={images.contact.src} alt={images.contact.alt} fill sizes="40vw" className="object-cover" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
