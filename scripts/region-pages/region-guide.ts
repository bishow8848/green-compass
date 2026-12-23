import type { GuideFaq } from "./trek-region-content";

/** The written part of one region page, keyed by the page's URL: /<category>/<slug>. */
export type RegionGuide = {
  category: "climbing" | "tours" | "activities";
  slug: string;
  h1: string;
  /** <title>, 60 characters at most. */
  title: string;
  /** Meta description, 155 characters at most. */
  description: string;
  /** One sentence under the heading. */
  lead: string;
  /** HTML, starting with an <h2>. */
  body: string;
  faqs: GuideFaq[];
};
