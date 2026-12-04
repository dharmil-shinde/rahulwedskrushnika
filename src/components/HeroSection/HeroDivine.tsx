import Image from "next/image";

/** Mahadev & Mata Parvati in the hero, with a soft golden halo and rays behind them. */
export default function HeroDivine() {
  return (
    <div className="absolute bottom-[7%] left-[-3%] w-[82%] md:left-[8%] md:h-[80%] md:w-auto lg:bottom-[9%] lg:left-[4%] lg:h-[60%] xl:h-[66%]">
      {/* Divine halo behind the figures */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-[-6%] aspect-square w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(255,226,160,0.85),rgba(255,196,110,0.35)_55%,transparent)] opacity-75 blur-md"
      />

      {/* Soft rays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-10%] top-[-20%] h-[90%] w-[110%] bg-[conic-gradient(from_180deg_at_40%_45%,transparent_0deg,rgba(255,230,170,0.22)_12deg,transparent_24deg,rgba(255,230,170,0.16)_40deg,transparent_55deg,rgba(255,230,170,0.2)_75deg,transparent_90deg,transparent_270deg,rgba(255,230,170,0.18)_290deg,transparent_305deg,rgba(255,230,170,0.22)_325deg,transparent_345deg)] [mask-image:radial-gradient(closest-side,#000,transparent)]"
      />

      <div className="relative h-full">
        <Image
          src="/assets/divine/mahadev-parvati.png"
          alt="Lord Mahadev and Mata Parvati seated together in the Himalayas"
          width={624}
          height={539}
          preload
          sizes="(max-width: 768px) 82vw, (max-width: 1024px) 70vw, 50vw"
          className="h-auto w-full drop-shadow-[0_10px_18px_rgba(48,37,31,0.35)] md:h-full md:w-auto"
          // Soften the hard edge on the right of the saree, where the artwork was cropped.
          style={{
            maskImage: "linear-gradient(to left, transparent 0%, #000 7%)",
            WebkitMaskImage: "linear-gradient(to left, transparent 0%, #000 7%)",
          }}
        />
      </div>
    </div>
  );
}
