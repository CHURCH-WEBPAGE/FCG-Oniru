import Link from "next/link";
import { Logo } from "./Logo";
import { Socials } from "./Social";
import { Newsletter } from "./Newsletter";
import { hasYouTube, links, site } from "@/lib/site";

const groups = [
  {
    title: "About",
    links: [
      ["Our Story", "/about"],
      ["What We Believe", "/about#beliefs"],
      ["Our Pastors", "/about#pastors"],
    ],
  },
  {
    title: "Connect",
    links: [
      ["Plan a Visit", "/visit"],
      ["Ministries", "/ministries"],
      ["Events", "/events"],
      ["Prayer Request", "/prayer"],
      ["Counselling", "/prayer#counselling"],
    ],
  },
  {
    title: "Media",
    links: [
      ...(hasYouTube ? [["Latest Messages", "/watch"], ["YouTube", links.youtube]] : []),
      ["Instagram", site.socials.instagram],
      ...(site.socials.facebook ? [["Facebook", site.socials.facebook]] : []),
    ],
  },
  {
    title: "Generosity",
    links: [
      ["Give Online", "/give"],
      ["Ways to Give", "/give#ways"],
      ["Giving FAQs", "/give#faq"],
    ],
  },
];

export function Footer() {
  return (
    <footer>
      <Newsletter />
      <div className="bg-coal">
        <div className="container-x grid gap-14 py-20 lg:grid-cols-[1.2fr_2fr]">
          <div className="space-y-6">
            <Logo />
            <p className="max-w-sm text-cream/60">
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
            <ul className="space-y-1 text-sm text-cream/60">
              {site.services.map((s) => (
                <li key={s.day}>
                  <span className="font-semibold text-cream">{s.day}</span> · {s.time} · {s.note}
                </li>
              ))}
            </ul>
            <Socials />
          </div>
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            {groups.map((g) => (
              <div key={g.title}>
                <h4 className="eyebrow mb-5 text-gold">{g.title}</h4>
                <ul className="space-y-3">
                  {g.links.map(([label, href]) => (
                    <li key={label}>
                      <Link
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        className="text-cream/70 transition hover:text-cream"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="container-x overflow-hidden pb-6">
          <p className="display select-none whitespace-nowrap text-[17vw] leading-none text-white/[0.04]">
            Lekki-Oniru
          </p>
        </div>
        <div className="border-t border-white/10">
          <div className="container-x flex flex-col gap-3 py-6 text-xs text-cream/50 md:flex-row md:justify-between">
            <p>© 2026 {site.name}. Part of the {site.denomination} family.</p>
            <div className="flex gap-6">
              <Link href="/visit#location">Contact Us</Link>
              <span>Privacy Policy</span>
              <span>Terms</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
