const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function ordinalSuffix(day: number) {
  if (day % 100 >= 11 && day % 100 <= 13) return "th";
  switch (day % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

/** Splits a YYYY-MM-DD date into display parts without timezone conversion. */
export function dateParts(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return { day: d, suffix: ordinalSuffix(d), month: MONTHS[m - 1], year: y };
}

/** "25 February 2027" — plain text, for metadata and aria labels. */
export function formatDate(date: string) {
  const { day, month, year } = dateParts(date);
  return `${day} ${month} ${year}`;
}

/** Start of the event in India (IST, UTC+05:30) as epoch ms. */
export function eventStartMs(date: string, startsAt?: string) {
  return Date.parse(startsAt ?? `${date}T00:00:00+05:30`);
}

/** End of the event's calendar day in India, as epoch ms. */
export function eventDayEndMs(date: string) {
  return Date.parse(`${date}T23:59:59+05:30`);
}
