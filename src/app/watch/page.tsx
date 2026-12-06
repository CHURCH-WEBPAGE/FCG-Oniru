import Image from "next/image";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Play } from "lucide-react";
import { Reveal } from "@/components/motion";
import { PageHero, Placeholder, SectionHeading } from "@/components/ui";
import { YouTubeButton } from "@/components/YouTubeButton";
import { LivePanel } from "@/components/live/LiveUI";
import { messages, site } from "@/lib/site";
import { formatDate, getLatestVideos } from "@/lib/youtube";

export const metadata: Metadata = pageMeta("Watch Online", "Watch live every Sunday 10AM and Tuesday 6PM (WAT) and catch up on the latest messages on YouTube.", "/watch");

export default async function Watch() {
  const videos = await getLatestVideos();
  const [featured, ...rest] = videos;

  return (
    <>
      <PageHero
        eyebrow="Watch Online"
        title="Church wherever you are"
        intro="Join us live on YouTube every Sunday at 10AM and Tuesday at 6PM, or catch up on recent messages."
        image="/images/worship-stage.jpg"
      />

      <LivePanel />

      {featured && (
        <section className="container-x pt-24 md:pt-32">
          <SectionHeading eyebrow={`Latest · ${formatDate(featured.published)}`} title={featured.title} />
          <Reveal className="relative aspect-video w-full overflow-hidden bg-coal">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${featured.id}`}
              title={featured.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 size-full"
            />
          </Reveal>
        </section>
      )}

      <section className="container-x py-24 md:py-32">
        <SectionHeading eyebrow="Recent" title="Latest Messages" />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {videos.length > 0
            ? rest.slice(0, 9).map((v, i) => (
                <Reveal key={v.id} delay={(i % 3) * 0.1}>
                  <a href={v.url} target="_blank" rel="noreferrer" className="group block">
                    <div className="relative aspect-video overflow-hidden bg-coal">
                      <Image src={v.thumbnail} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 grid place-items-center bg-ink/30 opacity-0 transition group-hover:opacity-100">
                        <span className="grid size-16 place-items-center rounded-full bg-[#ff0033] text-white">
                          <Play className="ml-1 size-6 fill-current" />
                        </span>
                      </div>
                    </div>
                    <p className="eyebrow mt-5 text-gold">{formatDate(v.published)}</p>
                    <h3 className="display mt-2 text-3xl">{v.title}</h3>
                  </a>
                </Reveal>
              ))
            : messages.map((m, i) => (
                <Reveal key={m.title} delay={i * 0.1}>
                  <a href={site.youtube.url} target="_blank" rel="noreferrer" className="group block">
                    <div className="relative aspect-video overflow-hidden">
                      <Image src={m.image} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 grid place-items-center bg-ink/30 opacity-0 transition group-hover:opacity-100">
                        <span className="grid size-16 place-items-center rounded-full bg-[#ff0033] text-white">
                          <Play className="ml-1 size-6 fill-current" />
                        </span>
                      </div>
                    </div>
                    <p className="eyebrow mt-5 text-gold">
                      {m.series}
                      <Placeholder>Sample</Placeholder>
                    </p>
                    <h3 className="display mt-2 text-4xl">{m.title}</h3>
                    <p className="mt-1 text-cream/60">{m.speaker}</p>
                  </a>
                </Reveal>
              ))}
        </div>
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          <YouTubeButton label="See All Messages on YouTube" />
        </div>
      </section>
    </>
  );
}
