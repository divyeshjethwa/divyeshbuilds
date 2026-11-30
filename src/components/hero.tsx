import { ButtonLink } from "@/components/ui/button";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-12 sm:pt-16">
      <p className="inline-flex rounded-full border border-border bg-surface-2 px-3 py-1.5 text-xs text-foreground/85">
        {site.availability}
      </p>

      <h1
        id="hero-title"
        className="mt-6 text-[2.5rem] leading-[1.02] font-bold tracking-[-0.035em] sm:text-[3.25rem] lg:text-[3.5rem]"
      >
        Thoughtful interfaces.
        <br />
        Reliable engineering.
      </h1>

      <p className="mt-5 max-w-[31rem] text-lg leading-snug text-foreground/75 sm:text-xl">
        I&rsquo;m <strong className="font-semibold text-foreground">{site.name}</strong>, a software
        engineer with {site.yearsExperience}+ years of experience building web and mobile products.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="#work">Explore my work</ButtonLink>
        {site.links.resume && (
          <ButtonLink href={site.links.resume} variant="secondary" target="_blank" rel="noreferrer">
            View résumé
          </ButtonLink>
        )}
      </div>

      <p className="mt-8 text-[15px] text-muted">
        {site.location} · {site.remote}
      </p>
    </section>
  );
}
