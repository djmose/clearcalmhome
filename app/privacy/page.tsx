import type { Metadata } from "next";
import { Container, Eyebrow, Heading } from "@/components/ui";
import { privacy, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${site.name} collects, uses and looks after your personal information.`,
};

export default function PrivacyPage() {
  return (
    <section className="pt-36 pb-28 sm:pt-44 sm:pb-40">
      <Container>
        <div className="animate-fade-up max-w-2xl">
          <Eyebrow>{privacy.eyebrow}</Eyebrow>
          <Heading as="h1" className="sm:text-6xl">
            {privacy.heading}
          </Heading>
          <p className="mt-6 text-xs font-light tracking-wide text-muted">{privacy.updated}</p>
          <p className="mt-8 copy">{privacy.intro}</p>
        </div>

        <div className="mt-16 max-w-2xl border-t border-line">
          {privacy.sections.map((s) => (
            <div key={s.title} className="border-b border-line py-10">
              <h2 className="font-serif text-3xl font-light">{s.title}</h2>
              <div className="mt-5 space-y-4 copy">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
