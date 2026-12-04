import type { Metadata } from "next";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import { Button, Container, Eyebrow, Heading } from "@/components/ui";
import { about, images, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `Meet ${site.owner}, and the simple belief behind ${site.name}: clear your space, clear your mind.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-36 pb-24 sm:pt-44 sm:pb-32">
        <Container>
          <div className="grid gap-16 md:grid-cols-12 md:gap-10">
            <div className={`animate-fade-up ${about.showPhoto ? "md:col-span-6" : "md:col-span-8"}`}>
              <Eyebrow>{about.eyebrow}</Eyebrow>
              <Heading as="h1" className="sm:text-6xl lg:text-[4.6rem]">
                {about.heading}
              </Heading>
              <p className="mt-8 font-serif text-2xl font-light leading-snug sm:text-3xl">{about.intro}</p>
              <div className="mt-10 space-y-6 copy">
                {about.story.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
            {about.showPhoto && (
              <div className="animate-fade-up md:col-span-5 md:col-start-8" style={{ animationDelay: "250ms" }}>
                <div className="relative aspect-[3/4] w-full md:sticky md:top-28">
                  {/* Hannah's portrait goes here (see about.showPhoto in content/site.ts) */}
                  <Image src={images.about.src} alt={images.about.alt} fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      <section className="bg-cream py-28 sm:py-44">
        <Container>
          <FadeIn className="mx-auto max-w-3xl text-center">
            <Heading>{about.belief.heading}</Heading>
            <p className="mx-auto mt-10 max-w-2xl font-serif text-2xl font-light italic leading-snug text-ink/85 sm:text-3xl">
              {about.belief.text}
            </p>
          </FadeIn>
          <div className="mt-20 grid gap-12 md:grid-cols-3 md:gap-10">
            {about.values.map((v, i) => (
              <FadeIn key={v.title} delay={i * 180} className="border-t border-line pt-8 text-center">
                <h3 className="font-serif text-3xl font-light">{v.title}</h3>
                <p className="mt-4 copy">{v.text}</p>
              </FadeIn>
            ))}
          </div>
          <FadeIn className="mt-20 text-center">
            <Button href="/contact">{about.cta}</Button>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
