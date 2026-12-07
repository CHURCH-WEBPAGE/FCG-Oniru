/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit this file to update the whole website.
 *  Items marked `placeholder: true` (or "TBC") are demo content
 *  awaiting the church's official copy, names and photos.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Foursquare Lekki-Oniru Church",
  shortName: "FGC Lekki-Oniru",
  denomination: "Foursquare Gospel Church",
  location: "Oniru, Victoria Island",
  tagline: "Come as you are", // placeholder: swap for the church's official tagline
  address: {
    line1: "2nd Floor, Feebees Supermarket",
    line2: "Chief Yesufu Abiodun Way, Oniru, Victoria Island, Lagos",
    mapsUrl: "https://maps.app.goo.gl/t5dDJVBNFDHSUMdR9",
    embedQuery: "Feebees Supermarket, Chief Yesufu Abiodun Way, Oniru, Victoria Island, Lagos",
  },
  email: "hello@foursquareoniru.org", // placeholder
  phone: "+234 000 000 0000", // placeholder
  /**
   * Church office WhatsApp number: digits only, with country code (e.g. "2348012345678").
   * Prayer and counselling requests from the website are sent here.
   */
  whatsapp: "2340000000000", // placeholder
  youtube: {
    /**
     * Leave `handle` empty until the church has its own YouTube channel.
     * While it is empty, every YouTube / live-stream button is hidden and
     * "watch" links point to Instagram instead. Set it (e.g. "@fgclekkioniru")
     * to switch all of that back on.
     */
    handle: "",
    /**
     * Paste the channel ID (starts with "UC…") to auto-load the latest
     * sermons from YouTube. Find it at: YouTube → channel → About →
     * Share channel → Copy channel ID.
     */
    channelId: "",
  },
  socials: {
    instagram: "https://www.instagram.com/fgclekkioniru/",
    youtube: "",
    facebook: "",
  },
  services: [
    {
      day: "Sunday",
      time: "8:00 AM",
      name: "Sunday Service",
      note: "Onsite",
      // Used for the "LIVE NOW" indicator (Lagos time). weekday: 0 = Sunday … 6 = Saturday
      weekday: 0,
      start: "08:00",
      durationMins: 150,
    },
    {
      day: "Wednesday",
      time: "6:00 PM",
      name: "Midweek Service",
      note: "Onsite",
      weekday: 3,
      start: "18:00",
      durationMins: 120,
    },
    {
      day: "Friday",
      time: "6:00 PM",
      name: "Friday Service",
      note: "Onsite",
      weekday: 5,
      start: "18:00",
      durationMins: 120,
    },
  ],
};

const yt = site.youtube.handle ? `https://www.youtube.com/${site.youtube.handle}` : "";

/** True once the church has a YouTube channel (site.youtube.handle is set). */
export const hasYouTube = yt !== "";

export const links = {
  youtube: yt,
  youtubeSubscribe: yt && `${yt}?sub_confirmation=1`,
  youtubeLive: yt && `${yt}/live`,
  /** Where "Watch / Follow" buttons go: YouTube when there is a channel, otherwise Instagram. */
  watch: yt || site.socials.instagram,
};

/** Short form of the times, for buttons and chips. "8:00 AM" -> "8AM". */
const short = (t: string) => t.replace(":00", "").replace(" ", "");

/** e.g. "Sundays 8:00 AM · Wednesdays 6:00 PM · Fridays 6:00 PM" */
export const serviceSummary = site.services.map((s) => `${s.day}s ${s.time}`).join(" · ");

/** e.g. "Sundays 8AM, Wednesdays 6PM & Fridays 6PM" */
export const serviceSentence = site.services
  .map((s) => `${s.day}s ${short(s.time)}`)
  .join(", ")
  .replace(/, ([^,]*)$/, " & $1");

/** Areas offered on the counselling request form (/prayer#counselling). */
export const counsellingTopics = [
  "Marriage & relationships",
  "Family & parenting",
  "Grief & loss",
  "Faith & spiritual growth",
  "Personal & emotional",
  "Career & finances",
  "Other",
];

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; external?: boolean }[];
};

const allNav: NavItem[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about" },
      { label: "What We Believe", href: "/about#beliefs" },
      { label: "Our Pastors", href: "/about#pastors" },
    ],
  },
  {
    label: "Visit",
    href: "/visit",
    children: [
      { label: "Plan a Visit", href: "/visit" },
      { label: "Service Times", href: "/visit#times" },
      { label: "Location", href: "/visit#location" },
    ],
  },
  {
    label: "Ministries",
    href: "/ministries",
    children: [
      { label: "Children", href: "/ministries#children" },
      { label: "Youth & Young Adults", href: "/ministries#youth" },
      { label: "Worship & Creative", href: "/ministries#worship" },
      { label: "Outreach", href: "/ministries#outreach" },
    ],
  },
  { label: "Events", href: "/events" },
  {
    label: "Prayer",
    href: "/prayer",
    children: [
      { label: "Prayer Request", href: "/prayer" },
      { label: "Counselling", href: "/prayer#counselling" },
    ],
  },
  {
    label: "Watch",
    href: "/watch",
    children: [
      { label: "Latest Messages", href: "/watch" },
      { label: "Watch Live", href: links.youtubeLive, external: true },
      { label: "Subscribe on YouTube", href: links.youtubeSubscribe, external: true },
    ],
  },
  { label: "Give", href: "/give" },
];

/** The Watch menu only appears once there is a YouTube channel to watch. */
export const nav = allNav.filter((item) => hasYouTube || item.href !== "/watch");

/** The Foursquare Gospel — replaces the "four mandates" carousel. */
export const fourfold = [
  {
    n: 1,
    title: "Jesus the Saviour",
    verse: "John 3:16",
    body: "We believe Jesus Christ came to seek and save the lost. Salvation is a gift of grace, received by faith, and offered to everyone.",
    image: "/images/surrender.jpg",
  },
  {
    n: 2,
    title: "Jesus the Baptiser",
    verse: "Acts 1:8",
    body: "Jesus baptises believers with the Holy Spirit, giving power to live boldly, worship freely, and witness to the ends of the earth.",
    image: "/images/hands-raised.jpg",
  },
  {
    n: 3,
    title: "Jesus the Healer",
    verse: "Hebrews 13:8",
    body: "Jesus is the same yesterday, today and forever. We pray with faith for healing of body, soul and spirit.",
    image: "/images/prayer-embrace.jpg",
  },
  {
    n: 4,
    title: "Jesus the Coming King",
    verse: "Revelation 22:20",
    body: "Jesus is coming again. We live with hope and urgency, reaching our city and the nations with the good news.",
    image: "/images/worship-lights.jpg",
  },
];

export const pastors = [
  {
    name: "Senior Pastor",
    role: "Lead Pastor",
    bio: "Name, photo and bio to be provided by the church office.",
    image: "/images/microphone.jpg",
    placeholder: true,
  },
  {
    name: "Associate Pastor",
    role: "Pastor",
    bio: "Name, photo and bio to be provided by the church office.",
    image: "/images/small-group.jpg",
    placeholder: true,
  },
  {
    name: "Ministry Leader",
    role: "Worship & Creative",
    bio: "Name, photo and bio to be provided by the church office.",
    image: "/images/worship-stage.jpg",
    placeholder: true,
  },
];

export const ministries = [
  {
    id: "children",
    title: "Foursquare Kids",
    blurb: "A safe, fun place where children meet Jesus, learn the Bible, and grow in faith every Sunday.",
    image: "/images/kids-smile.jpg",
  },
  {
    id: "youth",
    title: "Youth & Young Adults",
    blurb: "Real conversations, honest community and bold faith for the next generation in Lagos.",
    image: "/images/young-adults.jpg",
  },
  {
    id: "worship",
    title: "Worship & Creative",
    blurb: "Singers, musicians, media and tech teams who serve to create an atmosphere for God's presence.",
    image: "/images/worship-stage.jpg",
  },
  {
    id: "outreach",
    title: "Outreach & Missions",
    blurb: "Showing the love of Jesus to our neighbours in Oniru, across Lagos and beyond.",
    image: "/images/children.jpg",
  },
];

export const events = [
  {
    title: "Carols by Candlelight",
    date: "Sunday, December 20, 2026",
    time: "5:00 PM",
    place: "Church Auditorium, Oniru",
    blurb: "An evening of carols, scripture and celebration for the whole family. Invite a friend.",
    image: "/images/worship-lights.jpg",
    placeholder: true,
  },
  {
    title: "Crossover Night 2027",
    date: "Thursday, December 31, 2026",
    time: "10:00 PM",
    place: "Church Auditorium, Oniru",
    blurb: "Worship, prayer and thanksgiving as we cross into the new year together.",
    image: "/images/crowd-joy.jpg",
    placeholder: true,
  },
  {
    title: "21 Days of Prayer & Fasting",
    date: "January 4 – 24, 2027",
    time: "Daily · 6:00 AM",
    place: "Onsite, Oniru",
    blurb: "Start the year seeking God together, with daily devotionals and prayer gatherings.",
    image: "/images/bible-open.jpg",
    placeholder: true,
  },
];

export const messages = [
  {
    title: "Rivers of Living Water",
    speaker: "Senior Pastor",
    series: "Sunday Service",
    image: "/images/hero-worship.jpg",
  },
  {
    title: "The God Who Heals",
    speaker: "Guest Minister",
    series: "The Fourfold Gospel",
    image: "/images/prayer-embrace.jpg",
  },
  {
    title: "Built Together",
    speaker: "Associate Pastor",
    series: "Community",
    image: "/images/fellowship-table.jpg",
  },
];
