"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { site } from "@/lib/site";
import { WatchLiveButton } from "./live/LiveUI";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="grain relative flex h-svh min-h-[640px] items-end overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
        >
          <Image src="/images/hero-worship.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-black/30" />

      <motion.div style={{ opacity: fade }} className="container-x relative pb-16 md:pb-24">
        <motion.p
          className="eyebrow mb-6 text-gold"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          {site.name} · {site.location}
        </motion.p>
        <h1 className="display text-[12.5vw] leading-[1.08] md:text-[9vw] lg:text-[7.5rem]">
          {["Welcome to the", "Lekki-Oniru", "Church"].map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.3 + i * 0.15, duration: 1, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="flex flex-wrap gap-3">
            <Link href="/visit" className="btn btn-gold">
              Plan Your Visit
            </Link>
            <WatchLiveButton />
          </div>
          <div className="flex gap-10 text-sm">
            {site.services.map((s) => (
              <div key={s.day}>
                <p className="eyebrow text-cream/60">{s.day}s</p>
                <p className="display mt-1 text-3xl">{s.time}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown className="size-5 text-cream/60" />
      </motion.div>
    </section>
  );
}
