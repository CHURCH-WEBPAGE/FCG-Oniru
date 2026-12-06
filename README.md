# Foursquare Gospel Church, Oniru: website (demo)

Next.js 16 · Tailwind CSS 4 · Framer Motion

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Editing content

Almost all copy lives in **`src/lib/site.ts`**: service times, address, socials, pastors, ministries, events and messages.
Items flagged `placeholder: true` (shown with a small "TBC" or "Sample" badge) are waiting for the church's official content.

| What | Where |
| --- | --- |
| Logo (placeholder wordmark) | `src/components/Logo.tsx` |
| Photos (Unsplash, demo) | `public/images/` |
| Colours and fonts | `src/app/globals.css`, `src/app/layout.tsx` |
| Pages | `src/app/{about,visit,ministries,events,watch,give}/page.tsx` |

## Logo, icons and link previews
- Logo: `public/images/logo-light.png` (white text, for dark backgrounds)
- Browser tab icon and home-screen icon: `src/app/icon.png` and `src/app/apple-icon.png`, cropped from the logo
- Link-preview card (image, title and description in WhatsApp, IG DMs, iMessage, X and Facebook): `src/app/opengraph-image.tsx`
- **Set `NEXT_PUBLIC_SITE_URL`** to the live domain (see `.env.example`) so preview links resolve. Vercel fills this in automatically. Previews only work once the site is online, not from localhost.

## Live stream indicator
When a service is streaming, the site shows a red **"We're live now · Join the stream"** bar on every page, a pulsing **LIVE** YouTube button in the header, a **Join Live Now** button in the homepage hero, and a live player on `/watch`. Between services it shows a countdown to the next service.

- **Works now (schedule-based):** uses the service times in `src/lib/site.ts` (`weekday`, `start`, `durationMins`, Lagos time).
- **Real detection (recommended):** set `YOUTUBE_API_KEY` (a free YouTube Data API v3 key from Google Cloud) and `youtube.channelId`. The site then checks YouTube every minute, so it catches streams outside the usual times, embeds the exact live video, and shows "Starting soon" when the service time arrives before the stream has started.

## Still to connect before launch
- Official logo, photos, pastor names and bios, church history
- Online giving link (Paystack or Flutterwave) and bank details on `/give`
- Newsletter form endpoint (`src/components/Newsletter.tsx` is demo-only)
- Phone and email on `/visit`
- **YouTube auto-sync:** paste the channel ID (`UC…`) into `youtube.channelId` in `src/lib/site.ts`. The latest sermon is then embedded on `/watch` and the homepage, and the list refreshes every hour.

Images: Unsplash (free under the Unsplash License).
