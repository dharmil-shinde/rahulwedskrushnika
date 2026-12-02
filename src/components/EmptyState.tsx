import { LotusIcon } from "@/components/icons";

export default function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="gold-frame flex flex-col items-center rounded-3xl bg-ivory-light/70 px-6 py-9 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-gold/15 text-gold-dark">
        <LotusIcon className="h-8 w-8" />
      </span>
      <p className="mt-3 font-serif text-xl font-semibold text-maroon">{title}</p>
      <p className="mt-1 text-base text-temple/70">{text}</p>
    </div>
  );
}
