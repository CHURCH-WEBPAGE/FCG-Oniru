import { connection } from "next/server";
import { cacheLife } from "next/cache";
import { site } from "@/lib/site";

export type LiveApiResponse = {
  /** "unknown" = YouTube detection not configured or unavailable; the client falls back to the schedule. */
  status: "live" | "upcoming" | "offline" | "unknown";
  videoId?: string;
  title?: string;
  scheduledStart?: string;
};

/**
 * Real live detection through the YouTube Data API (about 2 quota units per check).
 * Needs YOUTUBE_API_KEY in the environment and `youtube.channelId` in site.ts.
 */
async function getYouTubeLive(): Promise<LiveApiResponse> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 60, expire: 300 });

  const key = process.env.YOUTUBE_API_KEY;
  const { channelId } = site.youtube;
  if (!key || !channelId?.startsWith("UC")) return { status: "unknown" };

  try {
    const uploads = "UU" + channelId.slice(2);
    const list = await fetch(
      `https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=5&playlistId=${uploads}&key=${key}`,
    ).then((r) => r.json());
    const ids: string[] = (list.items ?? []).map((i: { contentDetails: { videoId: string } }) => i.contentDetails.videoId);
    if (!ids.length) return { status: "offline" };

    const vids = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=snippet,liveStreamingDetails&id=${ids.join(",")}&key=${key}`,
    ).then((r) => r.json());

    type V = { id: string; snippet: { title: string; liveBroadcastContent: string }; liveStreamingDetails?: { scheduledStartTime?: string } };
    const items: V[] = vids.items ?? [];
    const live = items.find((v) => v.snippet.liveBroadcastContent === "live");
    if (live) return { status: "live", videoId: live.id, title: live.snippet.title };
    const upcoming = items.find((v) => v.snippet.liveBroadcastContent === "upcoming");
    if (upcoming)
      return {
        status: "upcoming",
        videoId: upcoming.id,
        title: upcoming.snippet.title,
        scheduledStart: upcoming.liveStreamingDetails?.scheduledStartTime,
      };
    return { status: "offline" };
  } catch {
    return { status: "unknown" };
  }
}

export async function GET() {
  await connection();
  return Response.json(await getYouTubeLive());
}
