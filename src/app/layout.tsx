import type { Metadata, Viewport } from "next";
import { siteTitle, siteUrl } from "@/lib/seo";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LiveProvider } from "@/components/live/LiveProvider";
import { serviceSentence, site } from "@/lib/site";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

const description = `${site.name}: a Spirit-filled ${site.denomination} family in Oniru, Victoria Island, Lagos. Join us ${serviceSentence} at ${site.address.line1}, ${site.address.line2}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteTitle} | ${site.tagline}`,
    template: `%s | ${siteTitle}`,
  },
  description,
  applicationName: siteTitle,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: siteTitle,
    title: `${siteTitle} | ${site.tagline}`,
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: `${siteTitle} | ${site.tagline}`, description },
};

export const viewport: Viewport = { themeColor: "#0b0b0c" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable} antialiased`}>
      <body className="min-h-screen font-sans">
        <LiveProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LiveProvider>
      </body>
    </html>
  );
}
