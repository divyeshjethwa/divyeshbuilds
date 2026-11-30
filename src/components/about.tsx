import Image from "next/image";
import { Mail } from "lucide-react";
import { siGithub, type SimpleIcon } from "simple-icons";
import { about } from "@/content/about";
import { site } from "@/content/site";

// LinkedIn's logo is no longer in simple-icons, so its path lives here.
const linkedinPath =
  "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z";

function BrandIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden>
      <path d={path} />
    </svg>
  );
}

const pill =
  "inline-flex h-10 items-center gap-2 rounded-full border border-border bg-surface-2 px-4 text-sm transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function About() {
  const github: SimpleIcon = siGithub;

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 border-t border-border py-12 sm:py-14">
      <div className="grid gap-8 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:gap-12 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-14">
        <div className="relative w-full max-w-[340px] overflow-hidden rounded-2xl border border-border" style={{ aspectRatio: `${about.portrait.width} / ${about.portrait.height}` }}>
          <Image
            src={about.portrait.src}
            alt={about.portrait.alt}
            fill
            sizes="340px"
            className="object-cover"
          />
        </div>

        <div className="min-w-0">
          <h2 id="about-title" className="text-[2rem] leading-[1.1] font-bold tracking-[-0.03em] sm:text-[2.6rem]">
            {about.heading}
            <br />
            <span className="text-subtle">{about.subheading}</span>
          </h2>

          <div className="mt-6 max-w-[36rem] space-y-4 text-[17px] leading-relaxed text-foreground/80">
            {about.bio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span className="font-medium text-foreground">Currently</span>
            {about.currently.map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <span aria-hidden className="text-subtle">
                  ✦
                </span>
                {item}
              </span>
            ))}
          </div>

          <ul className="mt-7 flex flex-wrap gap-2.5" aria-label="Elsewhere">
            <li>
              <a href={site.links.github} target="_blank" rel="noreferrer" className={pill}>
                <BrandIcon path={github.path} />
                GitHub
              </a>
            </li>
            <li>
              <a href={site.links.linkedin} target="_blank" rel="noreferrer" className={pill}>
                <BrandIcon path={linkedinPath} />
                LinkedIn
              </a>
            </li>
            {site.links.email && (
              <li>
                <a href={`mailto:${site.links.email}`} className={pill}>
                  <Mail className="size-4" strokeWidth={1.75} aria-hidden />
                  {site.links.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {about.photos.map((photo) => (
          <li key={photo.src} className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover"
              style={{ objectPosition: photo.position }}
            />
            <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-xs text-white backdrop-blur-md">
              {photo.caption}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
