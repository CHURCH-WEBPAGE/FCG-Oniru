"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Bell, Play } from "lucide-react";
import { useLive } from "./LiveProvider";
import { InstagramButton, YouTubeIcon } from "../YouTubeButton";
import { InstagramIcon } from "../Social";
import { hasYouTube, links, serviceSentence, serviceSummary, site } from "@/lib/site";

export function LiveDot({ className = "size-2.5" }: { className?: string }) {
  return (
    <span className={`relative flex ${className}`}>
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-current opacity-75" />
      <span className="relative inline-flex size-full rounded-full bg-current" />
    </span>
  );
}

/** Full-width red strip at the very top of every page while a service is streaming. */
export function LiveBar() {
  const live = useLive();
  const show = live.ready && live.state !== "offline";
  return (
    <AnimatePresence initial={false}>
      {show && (
        <motion.a
          href={live.joinUrl}
          target="_blank"
          rel="noreferrer"
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          exit={{ height: 0 }}
          className="group block overflow-hidden bg-[#ff0033] text-white"
        >
          <div className="container-x flex items-center justify-center gap-3 py-2.5 text-center text-[0.7rem] font-bold uppercase tracking-[0.2em] md:text-xs">
            <LiveDot className="size-2.5 text-white" />
            <span>{live.state === "live" ? "We're live now" : "Starting soon"}</span>
            <span className="hidden opacity-80 sm:inline">· {live.title}</span>
            <span className="ml-1 inline-flex items-center gap-1 underline-offset-4 group-hover:underline">
              Join the stream <ArrowRight className="size-3.5 transition group-hover:translate-x-1" />
            </span>
          </div>
        </motion.a>
      )}
    </AnimatePresence>
  );
}

/** Utility-row text: "Next live stream: Sunday 10:00 AM · in 2d 4h" */
export function NextLiveText() {
  const live = useLive();
  if (!hasYouTube || !live.ready || live.state !== "offline") return <span>{serviceSummary}</span>;
  return (
    <span>
      Next live stream: <span className="text-cream">{live.nextLabel}</span> · in {live.countdown}
    </span>
  );
}

/** Round YouTube button in the header, with a pulsing LIVE badge while streaming. */
export function HeaderLiveButton() {
  const live = useLive();
  const on = live.ready && live.state === "live";
  if (!hasYouTube)
    return (
      <a
        href={site.socials.instagram}
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className="ml-3 grid size-11 place-items-center rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white transition hover:scale-105"
      >
        <InstagramIcon className="size-5" />
      </a>
    );
  return (
    <a
      href={on ? live.joinUrl : links.youtube}
      target="_blank"
      rel="noreferrer"
      aria-label={on ? "Watch live on YouTube" : "YouTube"}
      className={`relative ml-3 flex h-11 items-center gap-2 rounded-full bg-[#ff0033] text-white transition hover:scale-105 ${on ? "px-4" : "w-11 justify-center"}`}
    >
      {on && <span className="absolute inset-0 animate-ping rounded-full bg-[#ff0033]/40" />}
      <YouTubeIcon className="relative size-5" />
      {on && <span className="relative text-[0.7rem] font-bold tracking-[0.2em]">LIVE</span>}
    </a>
  );
}

/** Hero/CTA button: "● Join Live Now" while streaming, otherwise "Watch Online". */
export function WatchLiveButton({ className = "" }: { className?: string }) {
  const live = useLive();
  if (live.ready && live.state !== "offline")
    return (
      <a
        href={live.joinUrl}
        target="_blank"
        rel="noreferrer"
        className={`btn border-[#ff0033] bg-[#ff0033] text-white hover:border-white hover:bg-white hover:text-[#ff0033] ${className}`}
      >
        <LiveDot className="size-2.5" /> {live.state === "live" ? "Join Live Now" : "Join the Stream"}
      </a>
    );
  return (
    <a href={links.watch} target="_blank" rel="noreferrer" className={`btn btn-light ${className}`}>
      {hasYouTube ? <Play className="size-4 fill-current" /> : <InstagramIcon className="size-4" />}
      {hasYouTube ? "Watch Online" : "Follow Us"}
    </a>
  );
}

/** Big status panel for the Watch page: live player, or countdown to the next service. */
export function LivePanel() {
  const live = useLive();
  const on = live.ready && live.state !== "offline";

  return (
    <section className="border-b border-white/10 bg-coal">
      <div className="container-x py-14 md:py-20">
        {on ? (
          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-center">
            <div className="relative aspect-video overflow-hidden bg-ink ring-2 ring-[#ff0033]">
              {live.videoId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${live.videoId}?autoplay=1&mute=1`}
                  title={live.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 size-full"
                />
              ) : (
                <a href={live.joinUrl} target="_blank" rel="noreferrer" className="group absolute inset-0 grid place-items-center bg-[url('/images/hero-worship.jpg')] bg-cover bg-center">
                  <span className="absolute inset-0 bg-ink/60" />
                  <span className="relative grid size-24 place-items-center rounded-full bg-[#ff0033] text-white transition group-hover:scale-110">
                    <span className="absolute inset-0 animate-ping rounded-full bg-[#ff0033]/40" />
                    <Play className="relative ml-1 size-9 fill-current" />
                  </span>
                </a>
              )}
              <span className="absolute left-4 top-4 flex items-center gap-2 bg-[#ff0033] px-3 py-1.5 text-xs font-bold tracking-[0.2em] text-white">
                <LiveDot className="size-2" /> {live.state === "live" ? "LIVE" : "STARTING SOON"}
              </span>
            </div>
            <div>
              <p className="eyebrow flex items-center gap-2 text-[#ff4d6d]">
                <LiveDot className="size-2" /> {live.state === "live" ? "Streaming now" : "Service starting"}
              </p>
              <h2 className="display mt-4 text-5xl md:text-6xl">{live.title}</h2>
              <p className="mt-4 text-lg text-cream/70">
                {live.state === "live"
                  ? "We're live right now. Click to join the service, worship with us and share prayer requests in the chat."
                  : "The service is about to begin. Join the stream on YouTube and we'll be with you shortly."}
              </p>
              <a href={live.joinUrl} target="_blank" rel="noreferrer" className="btn mt-8 border-[#ff0033] bg-[#ff0033] text-white hover:bg-white hover:text-[#ff0033]">
                <YouTubeIcon className="size-5" /> Join on YouTube
              </a>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow text-gold">{hasYouTube ? "Next live stream" : "Next service"}</p>
              <p className="display mt-3 text-5xl md:text-6xl">{live.nextLabel}</p>
              <p className="mt-2 text-cream/60">
                {live.ready ? <>Starts in <span className="font-semibold text-cream">{live.countdown}</span> · </> : null}
                {hasYouTube ? "Live every " : ""}{serviceSentence} (WAT)
              </p>
            </div>
            {!hasYouTube ? (
              <InstagramButton />
            ) : (
            <div className="flex flex-wrap gap-3">
              <a href={links.youtubeSubscribe} target="_blank" rel="noreferrer" className="btn border-[#ff0033] bg-[#ff0033] text-white hover:bg-white hover:text-[#ff0033]">
                <Bell className="size-4" /> Subscribe for Alerts
              </a>
              <a href={links.youtubeLive} target="_blank" rel="noreferrer" className="btn btn-light">
                <YouTubeIcon className="size-4" /> Live Page
              </a>
            </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
