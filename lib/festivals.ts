/**
 * The festivals the site dresses up for. app/festival.css dresses the page by
 * these names, scripts/festival-art.mjs draws their pictures, and
 * lib/festival-calendar.ts works out their dates.
 *
 * Where two overlap, the page follows the one whose main day is nearer; if
 * neither is, the one listed first.
 */
export const FESTIVALS = ["dashain", "tihar", "eid", "christmas", "holi", "newyear", "nepalinewyear", "buddha"] as const;

export type Festival = (typeof FESTIVALS)[number];

/** Said on the loading screen, under the company name. */
export const FESTIVAL_GREETINGS: Record<Festival, string> = {
  dashain: "Happy Dashain from Nepal",
  tihar: "Happy Tihar, the festival of lights",
  eid: "Eid Mubarak",
  christmas: "Merry Christmas from the Himalaya",
  holi: "Happy Holi, the festival of colours",
  newyear: "Happy New Year from the Himalaya",
  nepalinewyear: "Happy Nepali New Year",
  buddha: "Peace to all this Buddha Jayanti",
};

declare global {
  interface Window {
    /** The festival the page is dressed for (undefined for none), set by festivalScript. */
    __festival?: string;
  }
}
