import { cacheLife } from "next/cache";
import { site } from "./site";

export type Video = {
  id: string;
  title: string;
  published: string;
  description: string;
  thumbnail: string;
  url: string;
};

const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

const pick = (xml: string, tag: string) =>
  decode(xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`))?.[1]?.trim() ?? "");

/**
 * Latest uploads from the church's public YouTube RSS feed.
 * Refreshed every few hours; returns [] if no channel ID is set or YouTube is unreachable.
 */
export async function getLatestVideos(): Promise<Video[]> {
  "use cache";
  cacheLife("hours");

  const { channelId } = site.youtube;
  if (!channelId) return [];

  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`);
    if (!res.ok) return [];
    const xml = await res.text();
    return xml
      .split("<entry>")
      .slice(1)
      .map((entry) => {
        const id = pick(entry, "yt:videoId");
        return {
          id,
          title: pick(entry, "title"),
          published: pick(entry, "published"),
          description: pick(entry, "media:description"),
          thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
          url: `https://www.youtube.com/watch?v=${id}`,
        };
      })
      .filter((v) => v.id);
  } catch {
    return [];
  }
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" });
