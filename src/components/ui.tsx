import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, WordsReveal } from "./motion";

export function SectionHeading({
  eyebrow,
  title,
  action,
  light = true,
}: {
  eyebrow: string;
  title: string;
  action?: { label: string; href: string };
  light?: boolean;
}) {
  return (
    <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <Reveal>
          <p className={`eyebrow mb-4 ${light ? "text-gold" : "text-ember"}`}>{eyebrow}</p>
        </Reveal>
        <h2 className="display text-5xl md:text-7xl">
          <WordsReveal text={title} />
        </h2>
      </div>
      {action && (
        <Reveal delay={0.2}>
          <Link href={action.href} className={`btn ${light ? "btn-light" : "btn-dark"}`}>
            {action.label}
          </Link>
        </Reveal>
      )}
    </div>
  );
}

export function ImageCard({
  title,
  subtitle,
  image,
  href,
  aspect = "aspect-[3/4]",
}: {
  title: string;
  subtitle?: string;
  image: string;
  href: string;
  aspect?: string;
}) {
  return (
    <Link href={href} className={`group relative block overflow-hidden ${aspect}`}>
      <Image
        src={image}
        alt=""
        fill
        sizes="(min-width:1024px) 33vw, 100vw"
        className="object-cover transition duration-[1.2s] ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent transition group-hover:from-ink" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-8">
        <div>
          <h3 className="display text-4xl">{title}</h3>
          {subtitle && (
            <p className="mt-2 max-h-0 overflow-hidden text-sm text-cream/75 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">
              {subtitle}
            </p>
          )}
        </div>
        <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/40 transition group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
          <ArrowUpRight className="size-5" />
        </span>
      </div>
    </Link>
  );
}

export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro?: string; image: string }) {
  return (
    <section className="grain relative flex min-h-[70svh] items-end overflow-hidden">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-black/40" />
      <div className="container-x relative pb-16 pt-40">
        <Reveal>
          <p className="eyebrow mb-5 text-gold">{eyebrow}</p>
        </Reveal>
        <h1 className="display max-w-5xl text-6xl md:text-8xl lg:text-9xl">
          <WordsReveal text={title} />
        </h1>
        {intro && (
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-cream/80">{intro}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function Placeholder({ children = "Demo content" }: { children?: React.ReactNode }) {
  return (
    <span className="ml-2 inline-block rounded-full border border-current px-2 py-0.5 align-middle text-[0.6rem] font-semibold uppercase tracking-widest opacity-60">
      {children}
    </span>
  );
}
