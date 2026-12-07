import Image from "next/image";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Building2, CreditCard, Landmark } from "lucide-react";
import { Reveal } from "@/components/motion";
import { Faq } from "@/components/Faq";
import { Placeholder, SectionHeading } from "@/components/ui";
import { serviceSentence } from "@/lib/site";

export const metadata: Metadata = pageMeta("Give", "Give online, by bank transfer or in person, and support worship, discipleship and outreach in Lagos.", "/give");

const ways = [
  {
    icon: CreditCard,
    title: "Give Online",
    body: "Give securely by card or bank transfer through our online giving partner (e.g. Paystack or Flutterwave).",
    cta: "Give Now",
  },
  {
    icon: Landmark,
    title: "Bank Transfer",
    body: "Account name, bank and account number to be provided by the church office.",
    cta: "Copy Details",
  },
  {
    icon: Building2,
    title: "In Person",
    body: `Give during any of our services: ${serviceSentence}.`,
    cta: "Service Times",
  },
];

const faqs: [string, string][] = [
  ["What is a tithe?", "A tithe is the first tenth of our income, given back to God as an act of worship and trust (Malachi 3:10)."],
  ["What is an offering?", "An offering is any gift above the tithe, given freely as the Spirit leads, to support ministry, missions and those in need."],
  ["Is online giving secure?", "Yes. Payments are processed by a licensed payment provider. The church never sees or stores your card details."],
  ["Can I set up recurring giving?", "Yes. Our online giving platform will let you schedule weekly or monthly gifts."],
  ["Who do I contact about my giving?", "Please reach the church finance office through our contact details on the Visit page."],
];

export default function Give() {
  return (
    <>
      <section className="grain relative flex min-h-[85svh] items-center overflow-hidden">
        <Image src="/images/outreach-hands.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="container-x relative pt-32 text-center">
          <Reveal>
            <p className="eyebrow mb-6 text-gold">Give</p>
            <h1 className="display mx-auto max-w-5xl text-6xl md:text-8xl">
              We are generous because we serve a generous God
            </h1>
            <p className="mx-auto mt-8 max-w-xl text-lg text-cream/80">
              Your giving fuels worship, discipleship and outreach in Oniru, across Lagos and to the nations.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href="#ways" className="btn btn-gold">Give Now</a>
              <a href="#faq" className="btn btn-light">Learn About Giving</a>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="ways" className="container-x scroll-mt-24 py-24 md:py-32">
        <SectionHeading eyebrow="Ways to Give" title="Choose how you give" />
        <div className="grid gap-5 md:grid-cols-3">
          {ways.map(({ icon: Icon, title, body, cta }, i) => (
            <Reveal key={title} delay={i * 0.1} className="flex flex-col border border-white/15 p-8 transition hover:-translate-y-1 hover:border-gold md:p-10">
              <Icon className="size-10 text-gold" strokeWidth={1.4} />
              <h3 className="display mt-8 text-4xl">{title}</h3>
              <p className="mt-4 flex-1 text-cream/70">{body}</p>
              <span className="btn btn-light mt-8 self-start">{cta}</span>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-cream/50">
          <Placeholder>Payment links & bank details TBC</Placeholder>
        </p>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="relative min-h-[420px]">
          <Image src="/images/bible-open.jpg" alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center bg-ember p-10 md:p-20">
          <p className="eyebrow text-cream/80">2 Corinthians 9:7</p>
          <blockquote className="display mt-6 text-4xl leading-tight md:text-5xl">
            “Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion,
            for God loves a cheerful giver.”
          </blockquote>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-cream py-24 text-ink md:py-32">
        <div className="container-x">
          <SectionHeading light={false} eyebrow="FAQ" title="Questions about giving" />
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}
