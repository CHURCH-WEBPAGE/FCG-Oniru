"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { hasYouTube, links, site } from "@/lib/site";
import { countdown, scheduleStatus } from "@/lib/schedule";
import type { LiveApiResponse } from "@/app/api/live/route";

export type LiveState = {
  /** false until the browser has worked out the status (avoids a flash of the wrong state). */
  ready: boolean;
  /** live = streaming now · soon = service time but stream not started yet · offline = between services */
  state: "live" | "soon" | "offline";
  /** Where the "Join" buttons go: the exact live video when known, otherwise the channel's /live page. */
  joinUrl: string;
  videoId?: string;
  title: string;
  /** e.g. "Sunday 10:00 AM" */
  nextLabel: string;
  /** e.g. "2d 4h" */
  countdown: string;
  /** true when YouTube itself confirmed the status (API configured). */
  confirmed: boolean;
};

const fallback: LiveState = {
  ready: false,
  state: "offline",
  joinUrl: links.youtubeLive || links.watch,
  title: site.services[0].name,
  nextLabel: `${site.services[0].day} ${site.services[0].time}`,
  countdown: "",
  confirmed: false,
};

const LiveContext = createContext<LiveState>(fallback);
export const useLive = () => useContext(LiveContext);

export function LiveProvider({ children }: { children: React.ReactNode }) {
  const [api, setApi] = useState<LiveApiResponse>({ status: "unknown" });
  const [now, setNow] = useState<number | null>(null);

  // clock tick for the schedule & countdown
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const t = setInterval(tick, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(t);
    };
  }, []);

  // poll real YouTube status (if configured on the server)
  useEffect(() => {
    if (!hasYouTube) return;
    let alive = true;
    const load = () =>
      fetch("/api/live")
        .then((r) => (r.ok ? r.json() : { status: "unknown" }))
        .then((d: LiveApiResponse) => alive && setApi(d))
        .catch(() => {});
    load();
    const t = setInterval(load, 60_000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, []);

  let value = fallback;
  if (now !== null) {
    const sched = scheduleStatus(now);
    const confirmed = api.status !== "unknown";
    // No channel yet: never claim a service is streaming.
    const state: LiveState["state"] = !hasYouTube
      ? "offline"
      : api.status === "live" ? "live" : confirmed ? (sched.live ? "soon" : "offline") : sched.live ? "live" : "offline";

    value = {
      ready: true,
      state,
      confirmed,
      videoId: api.status === "live" || api.status === "upcoming" ? api.videoId : undefined,
      joinUrl: api.status === "live" && api.videoId ? `https://www.youtube.com/watch?v=${api.videoId}` : links.youtubeLive || links.watch,
      title: api.status === "live" && api.title ? api.title : sched.service.name,
      nextLabel: `${sched.service.day} ${sched.service.time}`,
      countdown: countdown(sched.startsAt - now),
    };
  }

  return <LiveContext.Provider value={value}>{children}</LiveContext.Provider>;
}
