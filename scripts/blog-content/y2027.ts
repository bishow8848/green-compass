import type { BlogContent } from "./build";
import { y2027P01 } from "./y2027-01";
import { y2027P02 } from "./y2027-02";
import { y2027P03 } from "./y2027-03";
import { y2027P04 } from "./y2027-04";
import { y2027P05 } from "./y2027-05";
import { y2027P06 } from "./y2027-06";
import { y2027P07 } from "./y2027-07";
import { y2027P08 } from "./y2027-08";
import { y2027P09 } from "./y2027-09";
import { y2027P10 } from "./y2027-10";
import { y2027P11 } from "./y2027-11";
import { y2027P12 } from "./y2027-12";
import { y2027P13 } from "./y2027-13";

/** The 2027 weekly series in publication order: one article every Tuesday. */
export const SERIES_2027: BlogContent[] = [
  ...y2027P01,
  ...y2027P02,
  ...y2027P03,
  ...y2027P04,
  ...y2027P05,
  ...y2027P06,
  ...y2027P07,
  ...y2027P08,
  ...y2027P09,
  ...y2027P10,
  ...y2027P11,
  ...y2027P12,
  ...y2027P13,
];
