"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Minus, Plus, X } from "lucide-react";
import { Logo } from "./Logo";
import { hasYouTube, links, nav } from "@/lib/site";
import { HeaderLiveButton, LiveBar, NextLiveText, WatchLiveButton } from "./live/LiveUI";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const close = () => {
    setOpen(false);
    setExpanded(null);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-ink/90 backdrop-blur-md" : "bg-gradient-to-b from-black/60 to-transparent"
        }`}
      >
        <LiveBar />
        {/* utility row */}
        <div
          className={`hidden overflow-hidden border-b border-white/10 transition-all duration-500 lg:block ${
            scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
          }`}
        >
          <div className="container-x flex h-10 items-center justify-between text-[0.68rem] font-semibold uppercase tracking-[0.25em] text-cream/70">
            <NextLiveText />
            <div className="flex gap-6">
              <a href={links.watch} target="_blank" rel="noreferrer" className="hover:text-gold">
                {hasYouTube ? "Watch Online" : "Instagram"}
              </a>
              <Link href="/prayer" className="hover:text-gold">
                Prayer Request
              </Link>
              <Link href="/visit" className="hover:text-gold">
                Plan a Visit
              </Link>
              <Link href="/give" className="hover:text-gold">
                Give
              </Link>
            </div>
          </div>
        </div>

        <div className="container-x flex h-20 items-center justify-between">
          <Logo />

          <nav className="hidden items-center gap-1 xl:flex">
            {nav.map((item) => (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 px-4 py-3 text-[0.75rem] font-bold uppercase tracking-[0.2em] transition-colors hover:text-gold"
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />
                  )}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-0 top-full min-w-60 translate-y-2 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="border-t-2 border-gold bg-ink/95 py-3 shadow-2xl backdrop-blur">
                      {item.children.filter((c) => c.href).map((c) => (
                        <Link
                          key={c.label}
                          href={c.href}
                          target={c.external ? "_blank" : undefined}
                          className="block px-5 py-2.5 text-sm text-cream/80 transition hover:bg-white/5 hover:pl-6 hover:text-gold"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <HeaderLiveButton />
            <Link href="/visit" className="btn btn-gold ml-3 !px-5 !py-3">
              I&apos;m New
            </Link>
          </nav>

          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] xl:hidden"
            aria-label="Open menu"
          >
            Menu <Menu className="size-6" />
          </button>
        </div>
      </header>

      {/* full-screen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-ink"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-x flex h-20 items-center justify-between">
              <Logo />
              <button
                onClick={close}
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em]"
                aria-label="Close menu"
              >
                Close <X className="size-6" />
              </button>
            </div>
            <nav className="container-x flex-1 overflow-y-auto pb-10 pt-6">
              {nav.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.06 }}
                  className="border-b border-white/10"
                >
                  <div className="flex items-center justify-between">
                    <Link href={item.href} onClick={close} className="display py-4 text-5xl">
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        aria-label={`Toggle ${item.label}`}
                        onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                        className="p-2"
                      >
                        {expanded === item.label ? <Minus /> : <Plus />}
                      </button>
                    )}
                  </div>
                  <AnimatePresence>
                    {item.children && expanded === item.label && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-3 pb-5">
                          {item.children.filter((c) => c.href).map((c) => (
                            <Link
                              key={c.label}
                              href={c.href}
                              target={c.external ? "_blank" : undefined}
                              onClick={close}
                              className="text-lg text-cream/70 hover:text-gold"
                            >
                              {c.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/visit" onClick={close} className="btn btn-gold">
                  Plan a Visit
                </Link>
                <WatchLiveButton />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
