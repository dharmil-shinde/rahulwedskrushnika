import { dateParts, formatDate } from "@/lib/dates";
import { CalendarIcon } from "@/components/icons";

export default function DatePill({ date }: { date: string }) {
  const { day, suffix, month, year } = dateParts(date);
  return (
    <p
      className="inline-flex items-center gap-3 rounded-full border border-gold/70 bg-gradient-to-b from-ivory-light to-[#f3dfbd] px-6 py-2 font-serif text-xl text-temple shadow-[0_4px_14px_-6px_rgba(167,122,53,0.6)]"
      aria-label={formatDate(date)}
    >
      <CalendarIcon className="h-5 w-5 text-maroon" />
      <span aria-hidden="true">
        {day}
        <sup className="text-[0.6em]">{suffix}</sup> {month} {year}
      </span>
    </p>
  );
}
