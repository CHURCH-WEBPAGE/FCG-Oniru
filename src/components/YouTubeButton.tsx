import { hasYouTube, links, site } from "@/lib/site";
import { InstagramIcon } from "./Social";

export function YouTubeIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`fill-current ${className}`} aria-hidden>
      <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
    </svg>
  );
}

const targets = {
  subscribe: { href: links.youtubeSubscribe, label: "Subscribe on YouTube" },
  channel: { href: links.youtube, label: "Watch on YouTube" },
  live: { href: links.youtubeLive, label: "Watch Live" },
};

/** Instagram call-to-action, used in place of YouTube while the church has no channel. */
export function InstagramButton({ label = "Follow on Instagram", className = "" }: { label?: string; className?: string }) {
  return (
    <a href={site.socials.instagram} target="_blank" rel="noreferrer" className={`btn btn-light ${className}`}>
      <InstagramIcon className="size-4" />
      {label}
    </a>
  );
}

/** Red YouTube call-to-action button (falls back to Instagram when there is no channel). */
export function YouTubeButton({
  to = "channel",
  label,
  className = "",
}: {
  to?: keyof typeof targets;
  label?: string;
  className?: string;
}) {
  if (!hasYouTube) return <InstagramButton className={className} />;
  const t = targets[to];
  return (
    <a
      href={t.href}
      target="_blank"
      rel="noreferrer"
      className={`btn border-[#ff0033] bg-[#ff0033] text-white hover:border-white hover:bg-white hover:text-[#ff0033] ${className}`}
    >
      <YouTubeIcon className="size-5" />
      {label ?? t.label}
    </a>
  );
}
