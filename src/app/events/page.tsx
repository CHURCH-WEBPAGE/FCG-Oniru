import Image from "next/image";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { Reveal } from "@/components/motion";
import { PageHero, Placeholder, SectionHeading } from "@/components/ui";
import { events, site } from "@/lib/site";

export const metadata: Metadata = pageMeta("Events", "Upcoming services, special gatherings and events at Foursquare Gospel Church Oniru, Lagos.", "/events");

export default function Events() {
  return (
    <>
      <PageHero
        eyebrow="Events"
        title="When we gather, heaven moves"
        intro="Special services, conferences and family moments at Foursquare Oniru. Mark your calendar and bring a friend."
        image="/images/worship-lights.jpg"
      />

      <section className="container-x py-24 md:py-32">
        <SectionHeading eyebrow="Upcoming" title="All Events" />
        <div className="space-y-6">
          {events.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.05}>
              <article className="group grid overflow-hidden border border-white/10 transition hover:border-gold md:grid-cols-[minmax(0,420px)_1fr]">
                <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[280px]">
                  <Image src={e.image} alt="" fill sizes="(min-width:768px) 420px, 100vw" className="object-cover transition duration-1000 group-hover:scale-105" />
                </div>
                <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
                  <h3 className="display text-5xl">
                    {e.title}
                    {e.placeholder && <Placeholder>Sample</Placeholder>}
                  </h3>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/70">
                    <span className="flex items-center gap-2"><CalendarDays className="size-4 text-gold" /> {e.date}</span>
                    <span className="flex items-center gap-2"><Clock className="size-4 text-gold" /> {e.time}</span>
                    <span className="flex items-center gap-2"><MapPin className="size-4 text-gold" /> {e.place}</span>
                  </div>
                  <p className="max-w-xl text-cream/75">{e.blurb}</p>
                  <a href={site.socials.instagram} target="_blank" rel="noreferrer" className="btn btn-light mt-2 self-start">
                    More Info
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream py-24 text-ink">
        <div className="container-x">
          <SectionHeading light={false} eyebrow="Every Week" title="Regular Gatherings" />
          <div className="grid gap-5 md:grid-cols-2">
            {site.services.map((s) => (
              <div key={s.day} className="flex items-center justify-between border-b-2 border-ink py-6">
                <div>
                  <p className="display text-4xl">{s.name}</p>
                  <p className="text-ink/60">{s.note}</p>
                </div>
                <p className="display text-right text-3xl text-ember">
                  {s.day}
                  <br />
                  {s.time}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
