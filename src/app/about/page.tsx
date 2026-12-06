import Image from "next/image";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Reveal } from "@/components/motion";
import { PageHero, Placeholder, SectionHeading } from "@/components/ui";
import { fourfold, pastors, site } from "@/lib/site";

export const metadata: Metadata = pageMeta("About", "Our story, what we believe (the Foursquare Gospel: Jesus our Saviour, Baptiser, Healer and Coming King) and our pastors.", "/about");

const values = [
  ["Presence", "We prioritise God's presence in worship, prayer and the Word."],
  ["Family", "We are a church where everyone belongs, from children to grandparents."],
  ["Discipleship", "We help every believer grow into the likeness of Jesus."],
  ["Mission", "We reach Oniru, Lagos and the nations with the good news."],
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Christ-centred. Spirit-filled. Family."
        intro={`${site.name}, ${site.location} is a local expression of the worldwide Foursquare Church: a family of believers in Lagos, and home of ${site.sister}.`}
        image="/images/congregation.jpg"
      />

      <section className="container-x grid gap-12 py-24 md:py-32 lg:grid-cols-2">
        <SectionHeading eyebrow="Our Story" title="Planted to be a wellspring" />
        <Reveal className="space-y-6 text-lg leading-relaxed text-cream/75">
          <p>
            Like a spring in a busy city, our desire is to be a place where people find the life that only Jesus gives:
            refreshment for the weary, hope for the searching, and purpose for every generation.
          </p>
          <p>
            Gathering at Oniru Road, Victoria Island, we worship every Sunday and Tuesday, onsite and online, with people
            from across Lekki, VI, Ikoyi and beyond.
          </p>
          <p className="text-sm text-cream/50">
            <Placeholder>Church history to be provided</Placeholder>
          </p>
        </Reveal>
      </section>

      <section id="beliefs" className="scroll-mt-24 bg-cream py-24 text-ink md:py-32">
        <div className="container-x">
          <SectionHeading light={false} eyebrow="What We Believe" title="The Foursquare Gospel" />
          <div className="grid gap-px bg-ink/15 md:grid-cols-2 lg:grid-cols-4">
            {fourfold.map((f, i) => (
              <Reveal key={f.n} delay={i * 0.1} className="bg-cream p-8">
                <p className="display text-7xl text-ember">{f.n}</p>
                <h3 className="display mt-6 text-3xl">{f.title}</h3>
                <p className="eyebrow mt-2 text-ink/50">{f.verse}</p>
                <p className="mt-4 leading-relaxed text-ink/75">{f.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-24 md:py-32">
        <SectionHeading eyebrow="Our Values" title="What shapes us" />
        <div className="divide-y divide-white/10 border-y border-white/10">
          {values.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.05} className="group grid gap-4 py-8 md:grid-cols-[120px_1fr_1.2fr] md:items-center">
              <span className="eyebrow text-gold">0{i + 1}</span>
              <h3 className="display text-5xl transition group-hover:translate-x-3 group-hover:text-gold md:text-6xl">{t}</h3>
              <p className="text-lg text-cream/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="pastors" className="scroll-mt-24 bg-coal py-24 md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Leadership" title="Our Pastors" />
          <div className="grid gap-8 md:grid-cols-3">
            {pastors.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1} className="group">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src={p.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                </div>
                <h3 className="display mt-6 text-4xl">
                  {p.name}
                  {p.placeholder && <Placeholder>TBC</Placeholder>}
                </h3>
                <p className="eyebrow mt-2 text-gold">{p.role}</p>
                <p className="mt-3 text-cream/60">{p.bio}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
