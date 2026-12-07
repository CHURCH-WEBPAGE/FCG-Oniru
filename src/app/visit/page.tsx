import Image from "next/image";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Car, Clock, Coffee, Baby, MapPin, Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/motion";
import { PageHero, Placeholder, SectionHeading } from "@/components/ui";
import { hasYouTube, site } from "@/lib/site";
import { InstagramButton, YouTubeButton } from "@/components/YouTubeButton";

export const metadata: Metadata = pageMeta("Plan a Visit", "Service times, directions and what to expect at Foursquare Lekki-Oniru Church, 2nd Floor, Feebees Supermarket, Chief Yesufu Abiodun Way, Oniru, Victoria Island, Lagos.", "/visit");

const expect = [
  { icon: Clock, title: "About 2 hours", body: "Passionate worship, a practical Bible message and prayer." },
  { icon: Baby, title: "Kids are welcome", body: "Safe, age-appropriate children's church during the Sunday service." },
  { icon: Coffee, title: "Come as you are", body: "No dress code. Our welcome team will help you find a seat." },
  { icon: Car, title: "Easy to find", body: "We meet on the 2nd floor of Feebees Supermarket, Chief Yesufu Abiodun Way, Oniru. Parking is available nearby." },
];

export default function Visit() {
  return (
    <>
      <PageHero
        eyebrow="Plan a Visit"
        title="We saved you a seat"
        intro="Whether it's your first time in church or you're looking for a new church home, we'd love to meet you."
        image="/images/friends-sunset.jpg"
      />

      <section id="times" className="container-x scroll-mt-24 py-24 md:py-32">
        <SectionHeading eyebrow="Service Times" title="Join us this week" />
        <div className="grid gap-5 md:grid-cols-2">
          {site.services.map((s, i) => (
            <Reveal key={s.day} delay={i * 0.1} className="border border-white/15 p-8 transition hover:border-gold md:p-12">
              <p className="eyebrow text-gold">{s.day}</p>
              <p className="display mt-4 text-7xl md:text-8xl">{s.time}</p>
              <p className="mt-4 text-xl">{s.name}</p>
              <p className="mt-1 text-cream/60">{s.note}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream py-24 text-ink md:py-32">
        <div className="container-x">
          <SectionHeading light={false} eyebrow="Your First Visit" title="What to expect" />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {expect.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <Icon className="size-9 text-ember" strokeWidth={1.5} />
                <h3 className="display mt-6 text-3xl">{title}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="location" className="container-x grid scroll-mt-24 gap-12 py-24 md:py-32 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Location & Contact" title="Find us in Oniru" />
          <Reveal className="space-y-6 text-lg">
            <p className="flex gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-gold" />
              <span>
                {site.address.line1}
                <br />
                {site.address.line2}
              </span>
            </p>
            <p className="flex gap-4">
              <Phone className="mt-1 size-5 shrink-0 text-gold" /> {site.phone} <Placeholder>TBC</Placeholder>
            </p>
            <p className="flex gap-4">
              <Mail className="mt-1 size-5 shrink-0 text-gold" /> {site.email} <Placeholder>TBC</Placeholder>
            </p>
            <a href={site.address.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-gold mt-4">
              Get Directions
            </a>
          </Reveal>
        </div>
        <Reveal className="relative min-h-[420px] overflow-hidden bg-coal">
          <iframe
            title="Map"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.address.embedQuery)}&output=embed`}
            className="absolute inset-0 size-full grayscale invert-[0.9] hue-rotate-180"
            loading="lazy"
          />
        </Reveal>
      </section>

      <section className="relative overflow-hidden">
        <Image src="/images/love-neighbour.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="container-x relative py-32 text-center">
          <h2 className="display mx-auto max-w-4xl text-5xl md:text-7xl">
            {hasYouTube ? <>Can&apos;t make it in person? Join us online.</> : <>Stay connected through the week.</>}
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {hasYouTube ? (
              <>
                <YouTubeButton to="live" />
                <YouTubeButton to="subscribe" label="Subscribe" className="!bg-transparent !border-white" />
              </>
            ) : (
              <InstagramButton />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
