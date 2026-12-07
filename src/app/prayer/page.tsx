import type { Metadata } from "next";
import { HandHeart, HeartHandshake, ShieldCheck } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { Reveal } from "@/components/motion";
import { PageHero, SectionHeading } from "@/components/ui";
import { RequestForm } from "@/components/RequestForm";
import { counsellingTopics, serviceSentence } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Prayer & Counselling",
  "Send a prayer request or book a confidential counselling session with the pastors of Foursquare Lekki-Oniru Church.",
  "/prayer",
);

export default function Prayer() {
  return (
    <>
      <PageHero
        eyebrow="Prayer & Counselling"
        title="You don't have to carry it alone"
        intro="Whatever you are facing, our pastors and prayer team would be honoured to pray with you and walk with you."
        image="/images/prayer-embrace.jpg"
      />

      {/* Prayer request */}
      <section id="request" className="container-x grid scroll-mt-24 gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading eyebrow="Prayer Request" title="How can we pray for you?" />
          <Reveal className="space-y-5 text-lg leading-relaxed text-cream/75">
            <p>
              Healing, family, work, direction, thanksgiving: no request is too big or too small. Share it and our prayer
              team will bring it before God this week.
            </p>
            <p className="flex items-start gap-3 text-base text-cream/60">
              <HandHeart className="mt-1 size-5 shrink-0 text-gold" />
              You can also ask for prayer in person after any of our services: {serviceSentence}.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <RequestForm kind="prayer" />
        </Reveal>
      </section>

      {/* Counselling */}
      <section id="counselling" className="scroll-mt-24 bg-cream py-24 text-ink md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading light={false} eyebrow="Pastoral Counselling" title="Talk to a pastor" />
            <Reveal className="space-y-6 text-lg leading-relaxed text-ink/75">
              <p>
                Sometimes you need more than a quick prayer. Our pastors offer one-to-one, Bible-based counselling to help
                you find peace, clarity and a way forward.
              </p>
              <ul className="flex flex-wrap gap-2 text-sm">
                {counsellingTopics.slice(0, -1).map((t) => (
                  <li key={t} className="border border-ink/20 px-3 py-1.5">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="flex items-start gap-3 text-base text-ink/60">
                <ShieldCheck className="mt-1 size-5 shrink-0 text-ember" />
                Sessions are free and confidential. Send your details and we&apos;ll contact you to arrange a time.
              </p>
              <p className="flex items-start gap-3 text-base text-ink/60">
                <HeartHandshake className="mt-1 size-5 shrink-0 text-ember" />
                If you or someone else is in immediate danger, please call emergency services on 112.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <RequestForm kind="counselling" light />
          </Reveal>
        </div>
      </section>
    </>
  );
}
