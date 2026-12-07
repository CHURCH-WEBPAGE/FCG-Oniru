import Image from "next/image";
import Link from "next/link";

/**
 * Foursquare Lekki-Oniru Church logo (white text, for dark backgrounds).
 * Cut from a screenshot for now: replace public/images/logo-light.png (and
 * logo-dark.png) with the original artwork when the church sends it.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Foursquare Lekki-Oniru Church home" className={`block shrink-0 ${className}`}>
      <Image
        src="/images/logo-light.png"
        alt="Foursquare Lekki-Oniru Church"
        width={641}
        height={115}
        priority
        className="h-9 w-auto xl:h-11"
      />
    </Link>
  );
}
