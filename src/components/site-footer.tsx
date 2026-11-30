import { Wordmark } from "@/components/logo";
import { ThemeSelect } from "@/components/theme-select";
import { ButtonLink } from "@/components/ui/button";
import { contactHref, site } from "@/content/site";

export function ContactCta() {
  const external = contactHref.startsWith("http");
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 border-t border-border py-12 sm:py-14">
      <h2 id="contact-title" className="text-[2rem] leading-[1.1] font-bold tracking-[-0.03em] sm:text-[2.6rem]">
        Have something in mind?
        <br />
        <span className="text-subtle">Let&rsquo;s build it well.</span>
      </h2>
      <ButtonLink
        href={contactHref}
        className="mt-8"
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        Get in touch
      </ButtonLink>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Wordmark className="text-[17px]" />
        <div className="flex items-center gap-5 text-[13px] text-muted">
          <span>
            {site.city}, {site.year}
          </span>
          <ThemeSelect />
        </div>
      </div>
    </footer>
  );
}
