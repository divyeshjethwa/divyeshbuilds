import { About } from "@/components/about";
import { Bento } from "@/components/bento";
import { Container } from "@/components/container";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Showcase } from "@/components/showcase";
import { ContactCta } from "@/components/site-footer";
import { TechStrip } from "@/components/tech-strip";

export default function Home() {
  return (
    <main id="main" className="flex-1">
      <Container>
        <Hero />
        <Showcase />
        <TechStrip />
        <Bento />
        <About />
        <Experience />
        <ContactCta />
      </Container>
    </main>
  );
}
