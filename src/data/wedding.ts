export const couple = {
  groom: "Rahul",
  bride: "Krushnika",
} as const;

export const coupleNames = `${couple.groom} & ${couple.bride}`;

/** Main wedding date (YYYY-MM-DD). The countdown uses the Wedding event in events.ts. */
export const weddingDate = "2027-02-25";

export const tagline = "A Divine Union – Rooted in Love, Tradition & Blessings.";

export const blessing =
  "With the divine blessings of Lord Mahadev and Mata Parvati, and the love of our families, we begin our journey together.";

/** Family invocations (Marathi), shown one after another at the top of the hero. */
export const invocations = [
  "|| श्री गजानन प्रसन्न ||",
  "|| श्री क्षेत्रपाळ प्रसन्न ||",
  "|| श्री भैरी भवानी प्रसन्न ||",
  "|| श्री कुलस्वामी प्रसन्न ||",
] as const;
