import { Bento } from "@/components/bento";
import { Container } from "@/components/container";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Showcase } from "@/components/showcase";
import { ContactCta, SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TechStrip } from "@/components/tech-strip";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-md bg-foreground px-4 py-2 text-background focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Container>
          <span id="top" className="sr-only" />
          <Hero />
          <Showcase />
          <TechStrip />
          <Bento />
          <Experience />
          <ContactCta />
        </Container>
      </main>
      <Container>
        <SiteFooter />
      </Container>
    </>
  );
}
