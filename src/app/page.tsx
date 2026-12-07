import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Play } from "lucide-react";
import { Hero } from "@/components/Hero";
import { FourfoldCarousel } from "@/components/FourfoldCarousel";
import { Reveal, WordsReveal } from "@/components/motion";
import { ImageCard, SectionHeading } from "@/components/ui";
import { events, hasYouTube, links, messages, ministries, site } from "@/lib/site";
import { formatDate, getLatestVideos } from "@/lib/youtube";
import { YouTubeButton } from "@/components/YouTubeButton";

export default async function Home() {
  const [video] = await getLatestVideos();
  const latest = video
    ? { title: video.title, image: video.thumbnail, href: video.url, meta: formatDate(video.published), sub: `${site.shortName} · YouTube` }
    : { title: messages[0].title, image: messages[0].image, href: links.youtube, meta: `Series · ${messages[0].series}`, sub: messages[0].speaker };
  const [featured, ...more] = events;

  return (
    <>
      <Hero />

      {/* Vision statement */}
      <section className="container-x py-28 text-center md:py-40">
        <Reveal>
          <p className="eyebrow mb-8 text-gold">Our Vision</p>
        </Reveal>
        <p className="display mx-auto max-w-6xl text-4xl leading-[1.05] md:text-6xl lg:text-7xl">
          <WordsReveal text="We believe God is raising a family in Oniru that will carry His presence to Lagos and the nations." />
        </p>
        <Reveal delay={0.3}>
          <Link href="/about" className="btn btn-light mt-12">
            About Us
          </Link>
        </Reveal>
      </section>

      <FourfoldCarousel />

      {/* About split */}
      <section className="container-x grid gap-12 py-24 md:py-32 lg:grid-cols-2 lg:items-center">
        <Reveal className="relative aspect-[4/5] overflow-hidden">
          <Image src="/images/congregation.jpg" alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          <div className="absolute bottom-0 left-0 bg-gold px-6 py-5 text-ink">
            <p className="display text-4xl">Lekki-Oniru</p>
            <p className="eyebrow">{site.denomination}</p>
          </div>
        </Reveal>
        <div>
          <SectionHeading eyebrow="About Us" title="A Spirit-filled family in the heart of Lagos" />
          <Reveal delay={0.1}>
            <p className="max-w-xl text-lg leading-relaxed text-cream/75">
              {site.name} is part of the global Foursquare family: a Christ-centred, Bible-believing
              and Spirit-empowered church. Whether you have walked with Jesus for decades or are just curious, there is a
              place for you here. Come as you are, encounter God, find community and discover your purpose.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {site.services.map((s) => (
              <div key={s.day}>
                <p className="eyebrow text-gold">{s.day}</p>
                <p className="display mt-2 text-3xl md:text-4xl">{s.time}</p>
                <p className="mt-1 text-sm text-cream/60">{s.name}</p>
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.3}>
            <Link href="/about" className="btn btn-light mt-10">
              Our Story
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Latest message (only once the church has a YouTube channel) */}
      {hasYouTube && (
      <section className="bg-coal py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Watch" title="Latest Message" />
            <Reveal className="mb-12 flex flex-wrap gap-3">
              <Link href="/watch" className="btn btn-light">See All</Link>
              <YouTubeButton to="subscribe" label="Subscribe" />
            </Reveal>
          </div>
          <Reveal>
            <a
              href={latest.href}
              target="_blank"
              rel="noreferrer"
              className="group grid overflow-hidden bg-ink lg:grid-cols-[1.4fr_1fr]"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={latest.image}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 60vw, 100vw"
                  className="object-cover transition duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 grid place-items-center bg-ink/30">
                  <span className="relative grid size-24 place-items-center rounded-full bg-[#ff0033] text-white transition group-hover:scale-110">
                    <span className="absolute inset-0 animate-ping rounded-full bg-[#ff0033]/40" />
                    <Play className="relative ml-1 size-8 fill-current" />
                  </span>
                </div>
              </div>
              <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
                <p className="eyebrow text-gold">{latest.meta}</p>
                <h3 className="display text-5xl md:text-6xl">{latest.title}</h3>
                <p className="text-cream/60">{latest.sub}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs font-bold uppercase tracking-[0.2em] text-cream/70">
                  <span>YouTube</span>
                  <span>·</span>
                  <span>{site.services[0].day}s Live at {site.services[0].time}</span>
                </div>
              </div>
            </a>
          </Reveal>
        </div>
      </section>
      )}

      {/* Ministries */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading eyebrow="Get Connected" title="Our Ministries" action={{ label: "All Ministries", href: "/ministries" }} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {ministries.map((m, i) => (
            <Reveal key={m.id} delay={i * 0.1}>
              <ImageCard title={m.title} subtitle={m.blurb} image={m.image} href={`/ministries#${m.id}`} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Events */}
      <section className="bg-cream py-24 text-ink md:py-32">
        <div className="container-x">
          <SectionHeading light={false} eyebrow="What's On" title="Upcoming Events" action={{ label: "All Events", href: "/events" }} />
          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            <Reveal className="group relative min-h-[460px] overflow-hidden text-cream">
              <Image src={featured.image} alt="" fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover transition duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
                <p className="eyebrow mb-3 text-gold">Featured</p>
                <h3 className="display text-5xl md:text-7xl">{featured.title}</h3>
                <p className="mt-4 flex flex-wrap items-center gap-4 text-sm text-cream/80">
                  <span className="flex items-center gap-2"><CalendarDays className="size-4" /> {featured.date} · {featured.time}</span>
                  <span className="flex items-center gap-2"><MapPin className="size-4" /> {featured.place}</span>
                </p>
                <Link href="/events" className="btn btn-light mt-6">More Info</Link>
              </div>
            </Reveal>
            <div className="flex flex-col gap-6">
              {more.map((e, i) => (
                <Reveal key={e.title} delay={0.1 * (i + 1)} className="flex-1">
                  <Link href="/events" className="group flex h-full gap-5 border border-ink/15 p-5 transition hover:border-ink hover:bg-ink hover:text-cream">
                    <div className="relative aspect-square w-28 shrink-0 overflow-hidden">
                      <Image src={e.image} alt="" fill sizes="112px" className="object-cover" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="eyebrow text-ember group-hover:text-gold">{e.date}</p>
                      <h4 className="display mt-2 text-3xl">{e.title}</h4>
                      <p className="mt-1 text-sm opacity-70">{e.time}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grow */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading eyebrow="Grow" title="Take your next step" />
        <div className="grid gap-5 md:grid-cols-3">
          <Reveal>
            <ImageCard
              aspect="aspect-[4/5]"
              title="Foundations Class"
              subtitle="New to Foursquare Lekki-Oniru? Discover what we believe, our story and how to become a member."
              image="/images/bible-table.jpg"
              href="/visit"
            />
          </Reveal>
          <Reveal delay={0.15}>
            <ImageCard
              aspect="aspect-[4/5]"
              title="Midweek Service"
              subtitle="Go deeper in the Word every Wednesday at 6PM, and join us again on Fridays at 6PM."
              image="/images/bible-study.jpg"
              href="/visit#times"
            />
          </Reveal>
          <Reveal delay={0.3}>
            <ImageCard
              aspect="aspect-[4/5]"
              title="Need Prayer?"
              subtitle="Send us a prayer request or book a confidential session with one of our pastors."
              image="/images/prayer-embrace.jpg"
              href="/prayer"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
