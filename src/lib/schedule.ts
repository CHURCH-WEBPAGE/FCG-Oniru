import { site } from "./site";

/** Lagos is UTC+1 all year (no daylight saving). */
const LAGOS_OFFSET_MS = 60 * 60 * 1000;
/** Show "live" a few minutes before the service starts, while the stream warms up. */
const EARLY_MINS = 5;

export type ScheduleStatus = {
  live: boolean;
  /** The service on now (if live), otherwise the next one. */
  service: (typeof site.services)[number];
  /** Absolute start time of `service` (UTC ms). */
  startsAt: number;
};

/** Works out from the weekly schedule whether a service is streaming now, or when the next one starts. */
export function scheduleStatus(now = Date.now()): ScheduleStatus {
  const lagos = new Date(now + LAGOS_OFFSET_MS); // read with getUTC* = Lagos wall-clock
  const dayStart = Date.UTC(lagos.getUTCFullYear(), lagos.getUTCMonth(), lagos.getUTCDate()) - LAGOS_OFFSET_MS;

  let next: ScheduleStatus | null = null;
  for (let d = -1; d <= 7; d++) {
    const weekday = (lagos.getUTCDay() + d + 7) % 7;
    for (const s of site.services) {
      if (s.weekday !== weekday) continue;
      const [h, m] = s.start.split(":").map(Number);
      const start = dayStart + d * 86_400_000 + (h * 60 + m) * 60_000;
      const end = start + s.durationMins * 60_000;
      if (now >= start - EARLY_MINS * 60_000 && now < end) return { live: true, service: s, startsAt: start };
      if (start > now && (!next || start < next.startsAt)) next = { live: false, service: s, startsAt: start };
    }
  }
  return next!;
}

export function countdown(ms: number) {
  const mins = Math.max(0, Math.ceil(ms / 60_000));
  const d = Math.floor(mins / 1440);
  const h = Math.floor((mins % 1440) / 60);
  const m = mins % 60;
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}
