import type { Photo, StoryMilestone } from "@/types/wedding";

/** Watercolour R K emblem shown above the Our Story heading. */
export const storyEmblem: Photo = {
  src: "/assets/story/rk-emblem.webp",
  alt: "R K monogram in watercolour with Mahadev's trishul, damru, rudraksha and a Shivling",
  width: 900,
  height: 1043,
};

/** Sketch portrait of the couple, with a Marathi love quote. */
export const storyPortrait: Photo = {
  src: "/assets/story/couple-sketch.jpg",
  alt: "Sketch portrait of Rahul and Krushnika smiling together, with the Marathi words: “I love her the same every day, just as this heart beats only for her.”",
  width: 920,
  height: 1140,
};

/** Our Story content. Replace with the couple's own words. */
export const storyIntro = [
  "Two hearts, two families, and one beautiful journey guided by the blessings of Mahadev and Mata Parvati.",
  "What began with the coming together of our families is now blossoming into a lifetime of love, respect and togetherness.",
];

export const milestones: StoryMilestone[] = [
  {
    title: "Two families meet",
    eventSlug: "pasandi",
    text: "With smiles and sweets, our families said yes, and our story began.",
  },
  {
    title: "A promise made",
    eventSlug: "sakarpuda",
    text: "Rings exchanged and blessings showered, we promised ourselves to each other.",
  },
  {
    title: "Forever begins",
    eventSlug: "wedding",
    text: "Seven steps around the sacred fire, and a lifetime together.",
  },
];
