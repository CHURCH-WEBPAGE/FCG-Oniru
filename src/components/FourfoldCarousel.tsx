"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { fourfold } from "@/lib/site";

export function FourfoldCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = fourfold[i];
  const go = (d: number) => setI((p) => (p + d + fourfold.length) % fourfold.length);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(1), 6500);
    return () => clearTimeout(t);
  }, [i, paused]);

  return (
    <section
      className="relative bg-cream text-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container-x py-20 md:py-28">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4 text-ember">The Foursquare Gospel</p>
            <h2 className="display text-5xl md:text-7xl">Jesus Christ, the same yesterday, today &amp; forever</h2>
          </div>
          <div className="hidden gap-2 md:flex">
            <button aria-label="Previous" onClick={() => go(-1)} className="grid size-14 place-items-center border border-ink/30 transition hover:bg-ink hover:text-cream">
              <ArrowLeft className="size-5" />
            </button>
            <button aria-label="Next" onClick={() => go(1)} className="grid size-14 place-items-center border border-ink/30 transition hover:bg-ink hover:text-cream">
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden bg-ink lg:aspect-[16/11]">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={slide.n}
                className="absolute inset-0"
                initial={{ clipPath: "inset(0 0 0 100%)" }}
                animate={{ clipPath: "inset(0 0 0 0%)" }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 1, ease: [0.77, 0, 0.18, 1] }}
              >
                <Image src={slide.image} alt="" fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-ink/20" />
              </motion.div>
            </AnimatePresence>
            <span className="display absolute bottom-4 left-6 text-[9rem] leading-none text-cream/90 md:text-[12rem]">
              {slide.n}
            </span>
          </div>

          <div className="min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.n}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <p className="eyebrow mb-3 text-ink/50">
                  {String(slide.n).padStart(2, "0")} / 04 · {slide.verse}
                </p>
                <h3 className="display text-5xl md:text-6xl">{slide.title}</h3>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/75">{slide.body}</p>
                <Link href="/visit" className="btn btn-dark mt-8">
                  Visit Us
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-12 flex gap-3">
          {fourfold.map((f, idx) => (
            <button
              key={f.n}
              aria-label={`Slide ${f.n}`}
              onClick={() => setI(idx)}
              className="relative h-1 flex-1 overflow-hidden bg-ink/15"
            >
              {idx === i && (
                <motion.span
                  key={`${i}-${paused}`}
                  className="absolute inset-y-0 left-0 bg-ember"
                  initial={{ width: paused ? "100%" : "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: paused ? 0 : 6.5, ease: "linear" }}
                />
              )}
              {idx < i && <span className="absolute inset-0 bg-ink/50" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
