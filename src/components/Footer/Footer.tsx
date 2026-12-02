import Link from "next/link";
import Image from "next/image";
import { blessing, couple, weddingDate } from "@/data/wedding";
import { formatDate } from "@/lib/dates";
import { menuNav, sectionHref } from "@/lib/nav";
import { TrishulIcon } from "@/components/icons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden rounded-t-[32px] bg-gradient-to-b from-maroon to-maroon-dark px-6 pb-28 pt-10 text-center text-ivory">
      <Image
        src="/assets/decorations/garland-top.png"
        alt=""
        width={375}
        height={250}
        className="pointer-events-none absolute -top-6 left-1/2 w-72 -translate-x-1/2 opacity-30"
      />
      <div className="relative">
        <TrishulIcon className="mx-auto h-9 w-9 text-gold" />
        <p className="mt-2 font-script text-5xl leading-tight text-ivory">
          {couple.groom} <span className="text-gold-light">&amp;</span> {couple.bride}
        </p>
        <p className="mt-1 font-serif text-xl text-gold-light">{formatDate(weddingDate)}</p>
        <Image
          src="/assets/decorations/ornamental-divider-2.png"
          alt=""
          width={283}
          height={63}
          className="mx-auto mt-4 w-52"
        />
        <p className="mx-auto mt-4 max-w-sm font-serif text-lg italic leading-relaxed text-ivory/85">{blessing}</p>
        <nav aria-label="Footer" className="mt-7">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {menuNav.map((item) => (
              <li key={item.id}>
                <Link
                  href={sectionHref(item.id)}
                  className="inline-block py-1 text-base text-ivory/80 underline-offset-4 hover:text-gold-light hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p lang="mr" className="mt-8 font-deva text-xl text-gold-light">
          || शुभ मंगल सावधान ||
        </p>
      </div>
    </footer>
  );
}
