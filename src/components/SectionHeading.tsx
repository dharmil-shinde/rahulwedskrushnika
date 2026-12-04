import Image from "next/image";

export default function SectionHeading({
  title,
  subtitle,
  tone = "light",
}: {
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className="flex flex-col items-center text-center">
      <Image
        src="/assets/decorations/lotus-divider.webp"
        alt=""
        width={239}
        height={67}
        className="w-40 opacity-90"
      />
      <h2
        className={`mt-1 font-serif text-[2rem] font-semibold leading-tight ${dark ? "text-ivory" : "text-maroon"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-1 text-lg italic ${dark ? "text-ivory/75" : "text-temple/70"}`}>{subtitle}</p>
      )}
    </div>
  );
}
