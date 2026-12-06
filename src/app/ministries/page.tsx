import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/ui";
import { ministries } from "@/lib/site";

export const metadata: Metadata = pageMeta("Ministries", "Children, youth & young adults, worship & creative, and outreach: find your place at Foursquare Oniru.", "/ministries");

export default function Ministries() {
  return (
    <>
      <PageHero
        eyebrow="Ministries"
        title="There's a place for you"
        intro="Church is more than a Sunday. Find a team, a group or a ministry where you can grow, belong and serve."
        image="/images/small-group.jpg"
      />
      <section className="container-x space-y-24 py-24 md:space-y-32 md:py-32">
        {ministries.map((m, i) => (
          <div
            key={m.id}
            id={m.id}
            className="grid scroll-mt-28 gap-10 lg:grid-cols-2 lg:items-center"
          >
            <Reveal className={`relative aspect-[4/3] overflow-hidden ${i % 2 ? "lg:order-2" : ""}`}>
              <Image src={m.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </Reveal>
            <Reveal delay={0.15}>
              <p className="eyebrow text-gold">0{i + 1}</p>
              <h2 className="display mt-4 text-6xl md:text-7xl">{m.title}</h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/75">{m.blurb}</p>
              <Link href="/visit#location" className="btn btn-light mt-8">
                Get Involved
              </Link>
            </Reveal>
          </div>
        ))}
      </section>
    </>
  );
}
