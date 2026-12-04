import Link from "next/link";
import Image from "next/image";
import { couple } from "@/data/wedding";

/**
 * R&K monogram on a maroon medallion with a gold ring, floating at the top
 * centre. The medallion keeps the gold logo readable over the bright sky.
 * Navigation lives in the bottom bar.
 * On the home page (phones and tablets) it sits a little lower, leaving the very top
 * for the family invocations (HeroSection/InvocationCycle).
 */
export default function Header() {
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex justify-center pt-3 lg:justify-start lg:pl-8 lg:pt-5 [body:has(#home)_&]:pt-10 lg:[body:has(#home)_&]:pt-5">
      <Link
        href="/#home"
        className="pointer-events-auto grid h-[78px] w-[78px] place-items-center rounded-full bg-[radial-gradient(circle_at_50%_35%,#7d2d32_0%,#6b2529_55%,#4a161a_100%)] shadow-[0_6px_18px_-4px_rgba(48,37,31,0.6),inset_0_0_0_2px_#d6a85f,inset_0_0_0_4px_#4a161a,inset_0_0_0_5px_rgba(240,212,154,0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        aria-label={`${couple.groom} & ${couple.bride} — home`}
      >
        <Image
          src="/assets/icons/monogram-rk.webp"
          alt=""
          width={360}
          height={336}
          sizes="60px"
          className="ml-0.5 h-auto w-[54px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
        />
      </Link>
    </header>
  );
}
