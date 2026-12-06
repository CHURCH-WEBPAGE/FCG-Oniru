import Image from "next/image";
import Link from "next/link";

/** Official Foursquare Gospel Church logo (white text, for dark backgrounds). */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Foursquare Gospel Church Oniru home" className={`block shrink-0 ${className}`}>
      <Image
        src="/images/logo-light.png"
        alt="Foursquare Gospel Church"
        width={753}
        height={220}
        priority
        className="h-11 w-auto md:h-12"
      />
    </Link>
  );
}
