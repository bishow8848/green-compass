/**
 * The SEO audit of 8 December 2026, applied to the content in the database.
 *
 * The code changes made with it (the price in trip titles, the trip box on
 * blog guides, the region comparison table, the authority links) need no data.
 * This is the content:
 *
 *   - Everest Base Camp: what the retired cost and day-by-day articles had and
 *     the trip page lacked — prices on the trail and how much cash to carry,
 *     and the ways to lengthen or change the trip — and plain wording on which
 *     transfers are included (the domestic terminal, for Lukla) and which are
 *     not (the international airport). The hotel-nights sentence that repeated
 *     the overview note goes.
 *   - Annapurna Base Camp: a description that says what the trip is, and real
 *     answers on acclimatisation and on changing the itinerary.
 *   - "What is not included in …?": the same words as the note that opens each
 *     overview and as the exclusions list. Removed from every trip that carried
 *     it; on the two trips above the question is replaced instead.
 *   - "International airport pickup" wherever the overview note or exclusions
 *     said "airport pickup", since the transfers for a domestic flight are
 *     included on the trips that fly.
 *   - Poon Hill, the spelling people search, in visible text. Never in a URL,
 *     slug or image ID.
 *   - Island Peak: each of the three itineraries links the other two.
 *   - Pokhara paragliding and zip lines: each links its counterpart.
 *   - The 2-night Bardia tour gets a hero photo of its own (it shared one with
 *     the 5-day tour).
 *   - Region pages: Makalu (test text) and Eastern Nepal (empty) are written;
 *     Annapurna and Everest gain choose-a-trek guidance, seasons and a reading
 *     list. A region page edited in the admin since it was seeded is left alone.
 *   - The About page's founder name and role, in full.
 *
 * Everything it changes is saved to scripts/.backups/ first. Running it twice
 * changes nothing the second time.
 *
 *   npx tsx scripts/apply-seo-audit-2026-12-08.mts --dry-run
 *   npx tsx scripts/apply-seo-audit-2026-12-08.mts
 *   npx tsx scripts/apply-seo-audit-2026-12-08.mts --restore scripts/.backups/seo-audit-2026-12-08-<stamp>.json
 *
 * Afterwards: npm run cache:refresh -- --revalidate-url https://greencompasstreks.com
 */
import "dotenv/config";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { prisma } from "@/lib/prisma";
import { TITLE_MAX } from "@/lib/seo";
import { REGION_HUBS } from "./region-pages/trek-region-content";

const args = process.argv.slice(2);
const DRY_RUN = args.includes("--dry-run");
const RESTORE = args.includes("--restore") ? args[args.indexOf("--restore") + 1] : undefined;
const BACKUP_DIR = fileURLToPath(new URL("./.backups/", import.meta.url));

const TREK_FIELDS = ["title", "metaTitle", "metaDescription", "overview", "exclusions", "customSections", "sectionOrder", "heroImage"] as const;
type TrekField = (typeof TREK_FIELDS)[number];
const REGION_FIELDS = ["heading", "intro", "content", "faqs", "metaTitle", "metaDescription"] as const;
type RegionField = (typeof REGION_FIELDS)[number];
type Values<K extends string> = Partial<Record<K, string | null>>;

type Faq = { id: string; trekId: string; question: string; answer: string };
type Caption = { id: string; alt: string | null; caption: string | null };
type Section = { id: string; type?: string; visible?: boolean; label?: string; data?: { heading?: string; content?: string } };

type Backup = {
  treks: Array<{ id: string; slug: string; before: Values<TrekField> }>;
  faqsUpdated: Faq[];
  faqsDeleted: Faq[];
  gallery: Caption[];
  regions: Array<{ id: string; path: string; before: Values<RegionField> }>;
  /** The whole page-content JSON, when the founder fields changed. */
  pageContent?: string | null;
};

// ─── Helpers ─────────────────────────────────────────────────────────

/** Applies `fn` to the text between tags only, never to an href, src or image ID. */
const inText = (html: string, fn: (text: string) => string) =>
  html.split(/(<[^>]+>)/).map((part) => (part.startsWith("<") ? part : fn(part))).join("");

/**
 * `text` with its one occurrence of `from` replaced by `to`. Text that already
 * reads `to` is returned as it is, so a second run is harmless; anything else
 * that does not match stops the run, because the page has changed since this
 * script was written and needs a look first.
 */
function replaceOnce(text: string, from: string, to: string, where: string): string {
  if (to && text.includes(to)) return text;
  const at = text.indexOf(from);
  if (at === -1) {
    if (!to) return text;
    throw new Error(`${where}: expected text not found: "${from.slice(0, 70)}…"`);
  }
  if (text.indexOf(from, at + from.length) !== -1) throw new Error(`${where}: "${from.slice(0, 50)}…" occurs more than once`);
  return text.slice(0, at) + to + text.slice(at + from.length);
}

const words = (html: string | null | undefined) => (html ?? "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
const POON_HILL = (text: string) => text.replace(/\bPoonhill\b/g, "Poon Hill");

// ─── Content ─────────────────────────────────────────────────────────

const EBC_CHANGE_Q = "Can I add days or change the Everest Base Camp itinerary?";
const EBC_CHANGE_A =
  "Yes. The most common change is a third acclimatisation night, at Namche Bazaar or Dingboche, for anyone who wants more margin " +
  "on the way up; we quote it when you book. To see more of the Khumbu, the Everest Base Camp Trek with Gokyo Lakes and Cho La Pass " +
  "and the Everest Three Pass Trek both take 15 days. The Everest Base Camp Trek with Helicopter Return follows this ascent and flies " +
  "out from Gorak Shep, 9 days in all, and Island Peak Climbing turns off at Dingboche for a 6,189 m summit over 18 days.";

const EBC_MORE_MARGIN =
  `<p>If you want more margin, we can add a third acclimatisation night at Namche Bazaar or Dingboche. For a longer trip, the ` +
  `<a href="/treks/everest-base-camp-trek-with-gokyo-lakes-and-cho-la-pass">Everest Base Camp Trek with Gokyo Lakes and Cho La Pass</a> and the ` +
  `<a href="/treks/everest-three-pass-trek">Everest Three Pass Trek</a> take 15 days and add the Gokyo lakes and the high passes; the ` +
  `<a href="/treks/everest-base-camp-trek-with-helicopter-return">Everest Base Camp Trek with Helicopter Return</a> follows this ascent and ` +
  `flies out from Gorak Shep, saving the walk down; and <a href="/climbing/island-peak-climbing">Island Peak Climbing</a> turns off at ` +
  `Dingboche for a 6,189 m summit.</p>`;

const EBC_TRAIL_COSTS_ID = "custom-1796688000001-ebcc";
const EBC_TRAIL_COSTS_HEADING = "Spending Money on the Everest Base Camp Trail";
const EBC_TRAIL_COSTS =
  `<p>The trek price covers your flights, guide, permits, teahouse room and three meals a day. What you buy for yourself in the lodges ` +
  `is extra, and it costs more the higher you go, because everything above Lukla is carried up by porter or yak. These were typical ` +
  `prices in the 2026 seasons, in Nepalese rupees (NPR):</p>` +
  `<div class="tableWrapper"><table><thead><tr><th>Item</th><th>Namche Bazaar (3,440 m)</th><th>Dingboche (4,380 m)</th><th>Gorak Shep (5,160 m)</th></tr></thead><tbody>` +
  `<tr><td>Hot shower</td><td>400–600</td><td>600–800</td><td>Usually unavailable</td></tr>` +
  `<tr><td>Charging a phone or camera</td><td>200–300</td><td>300–500</td><td>500–700</td></tr>` +
  `<tr><td>Wi-Fi, per day</td><td>500–700</td><td>600–800</td><td>800–1,000</td></tr>` +
  `<tr><td>Boiled water, 1 litre</td><td>100–150</td><td>200–250</td><td>300</td></tr>` +
  `<tr><td>Chocolate bar</td><td>200–300</td><td>350–450</td><td>500</td></tr>` +
  `<tr><td>Can of beer</td><td>600–800</td><td>900–1,100</td><td>Best avoided at this height</td></tr>` +
  `</tbody></table></div>` +
  `<p>Bring NPR 25,000–40,000 in cash from Kathmandu for the whole trek, more if you want a shower and Wi-Fi every day, plus tips for ` +
  `your guide and porter. The ATMs in Namche run out of cash and go offline, and there are none higher up. Treating your own water ` +
  `instead of buying it boiled is the easiest saving.</p>`;

const ABC_DESCRIPTION =
  "A 5-day Annapurna Base Camp trek from Pokhara: a drive to Jhinu Danda, then up the Modi Khola gorge to a night at base camp (4,130 m).";

const ABC_ACCLIMATISE_Q = "Is five days enough to acclimatise for Annapurna Base Camp?";
const ABC_ACCLIMATISE_A =
  "For most fit trekkers, yes, but it is a fast ascent. Day two and day three each raise your sleeping height by about 900 m, the second " +
  "of them above 3,000 m, which is more than the usual guideline of no more than 500 m a day at that height. It works because you spend " +
  "only one night above 4,000 m, at base camp, and are back down at Bamboo (2,310 m) the next night. If you have had altitude sickness " +
  "before, or want the margin, add a night at Deurali or sleep at Machhapuchhre Base Camp (3,700 m) before going up to base camp; we can " +
  "add either when you book. A headache that does not ease with rest and water, vomiting, or breathlessness at rest are reasons to " +
  "descend at once.";

const ABC_CUSTOMISE_Q = "Can I customise the Annapurna Base Camp Trek itinerary?";
const ABC_CUSTOMISE_A =
  "Yes. The changes people ask for most are an extra night on the way up, at Deurali or at Machhapuchhre Base Camp (3,700 m), for a " +
  "gentler climb, or a longer route. The Annapurna Base Camp with Ghorepani Poon Hill Trek (8 days) adds the sunrise viewpoint at Poon " +
  "Hill above Ghorepani; the Mardi Himal Trek with Annapurna Base Camp (10 days) adds the Mardi Himal ridge, up to 4,500 m; and the " +
  "Khopra Danda Trek (9 days) is a quieter ridge route in the same region if you would rather avoid the busiest trail. Tell us your " +
  "dates and we will quote the change.";

const ABC_MORE_MARGIN =
  `<p>If you want more margin, add a night at Deurali or at Machhapuchhre Base Camp (3,700 m) on the way up. For a longer trip in the ` +
  `same region, the <a href="/treks/annapurna-base-camp-trek-with-ghorepani-poonhill-trek">Annapurna Base Camp with Ghorepani Poon Hill Trek</a> ` +
  `(8 days) and the <a href="/treks/mardi-himal-trek-with-annapurna-base-camp">Mardi Himal Trek with Annapurna Base Camp</a> (10 days) take ` +
  `longer routes to the sanctuary, and the <a href="/treks/khopra-danda-trek">Khopra Danda Trek</a> (9 days) is a quieter ridge route nearby.</p>`;

const ISLAND_PEAK_HEADING = "Other Island Peak Itineraries";
const ISLAND_PEAK_COMBOS =
  `<p>To climb more than one peak on the same trip, see <a href="/climbing/lobuche-peak-and-island-peak-climbing">Lobuche Peak and Island ` +
  `Peak Climbing</a> (23 days), <a href="/climbing/mera-and-island-peak-climbing">Mera and Island Peak Climbing</a> (25 days) or the ` +
  `<a href="/climbing/ama-dablam-expedition-and-island-peak-climbing">Ama Dablam Expedition and Island Peak Climbing</a> (35 days).</p>`;
const IP_MAIN = `<a href="/climbing/island-peak-climbing">Island Peak Climbing</a>`;
const IP_CHHUKUNG = `<a href="/climbing/island-peak-climbing-from-chhukung">Island Peak Climbing from Chhukung</a>`;
const IP_HELI = `<a href="/climbing/island-peak-climbing-with-helicopter-return">Island Peak Climbing with Helicopter Return</a>`;
const ISLAND_PEAK: Record<string, { id: string; content: string }> = {
  "island-peak-climbing": {
    id: "custom-1796688000002-ipk1",
    content:
      `<p>This is the classic Island Peak itinerary: 18 days from arrival in Kathmandu to departure, three nights at base camp and a spare ` +
      `day for the summit. Two shorter itineraries climb the same route to the same summit:</p><ul>` +
      `<li><p>${IP_CHHUKUNG} (14 days) sleeps in the lodges at Chhukung instead of at base camp, spends a single night at high camp and ` +
      `has no spare day, for a lower price.</p></li>` +
      `<li><p>${IP_HELI} (15 days) follows this itinerary to the summit and the reserve day, then flies from Chhukung to Kathmandu instead ` +
      `of walking out to Lukla.</p></li></ul>${ISLAND_PEAK_COMBOS}`,
  },
  "island-peak-climbing-from-chhukung": {
    id: "custom-1796688000003-ipk2",
    content:
      `<p>This is the shortest way we run Island Peak: lodge nights at Chhukung, a single night at high camp and no spare day. Two other ` +
      `itineraries climb the same route with more margin:</p><ul>` +
      `<li><p>${IP_MAIN} (18 days), the classic itinerary, with three nights at base camp and a spare day in case the summit morning is ` +
      `windy.</p></li>` +
      `<li><p>${IP_HELI} (15 days), the classic approach and reserve day, with a helicopter from Chhukung to Kathmandu instead of the walk ` +
      `out.</p></li></ul>${ISLAND_PEAK_COMBOS}`,
  },
  "island-peak-climbing-with-helicopter-return": {
    id: "custom-1796688000004-ipk3",
    content:
      `<p>This itinerary is the classic Island Peak climb with the walk out replaced by a helicopter. Two others climb the same route:</p><ul>` +
      `<li><p>${IP_MAIN} (18 days), the classic itinerary on foot both ways, ending with the flight from Lukla.</p></li>` +
      `<li><p>${IP_CHHUKUNG} (14 days), based in the Chhukung lodges with a single night at high camp and no spare day, for a lower ` +
      `price.</p></li></ul>${ISLAND_PEAK_COMBOS}`,
  },
};

/** A closing paragraph linking each Pokhara flight or zip line to its counterpart. */
const COUNTERPARTS: Array<{ slug: string; href: string; html: string }> = [
  {
    slug: "paragliding-in-pokhara",
    href: "/activities/cross-country-paragliding-in-pokhara",
    html:
      `<p>For longer in the air, <a href="/activities/cross-country-paragliding-in-pokhara">cross-country paragliding in Pokhara</a> launches ` +
      `from the same hill and follows the thermals along the ridge for one to three hours.</p>`,
  },
  {
    slug: "cross-country-paragliding-in-pokhara",
    href: "/tours/paragliding-in-pokhara",
    html:
      `<p>New to flying, or short of time? The standard <a href="/tours/paragliding-in-pokhara">tandem paragliding flight in Pokhara</a> ` +
      `launches from the same hill at Sarangkot and lands beside Phewa Lake after 25 to 35 minutes.</p>`,
  },
  {
    slug: "zipline-in-pokhara-zip-flyer",
    href: "/activities/zip-flyer-in-kushma",
    html:
      `<p>The other long zip line near Pokhara is the <a href="/activities/zip-flyer-in-kushma">Kushma zip flyer</a>, which crosses the ` +
      `Kali Gandaki gorge two hours west of the city, at the site of Nepal's highest bungee jump.</p>`,
  },
  {
    slug: "zip-flyer-in-kushma",
    href: "/tours/zipline-in-pokhara-zip-flyer",
    html:
      `<p>Staying in Pokhara? The <a href="/tours/zipline-in-pokhara-zip-flyer">Zip Flyer at Sarangkot</a> starts on the ridge above the ` +
      `city and drops 600 m to the valley floor, with no drive to Kushma.</p>`,
  },
];

const BARDIA_SHARED_HERO = "mardi-treks/2-night-3-days-bardia-tour/2-night-3-days-bardia-tour-00-bardia-national-park-near-karnali-river";
const BARDIA_OWN_HERO = "mardi-treks/2-night-3-days-bardia-tour/2-night-3-days-bardia-tour-01-grassland-of-bardia-national-park";

/** New region pages, for regions whose page has no real text yet. */
const NEW_REGIONS: Record<string, Record<RegionField, string>> = {
  "treks/makalu-region": {
    heading: "Makalu Region Treks",
    intro: "The Barun valley below Makalu, the fifth-highest mountain in the world, on some of the least-walked trails in Nepal.",
    metaTitle: "Makalu Region Treks: Makalu Base Camp & Sherpani Col",
    metaDescription:
      "Makalu region treks from Kathmandu: the 15-day Makalu Base Camp trek up the Barun valley, and the 21-day Sherpani Col crossing to Everest.",
    content:
      `<h2>Trekking in the Makalu region</h2>` +
      `<p>The Makalu region is the wild country east of Everest, protected as the Makalu Barun National Park. Makalu (8,485 m), the ` +
      `fifth-highest mountain in the world, stands at the head of the Barun valley, and the trek to its base camp climbs from rice terraces ` +
      `barely 500 m above sea level to glacier and moraine at nearly 4,900 m. It sees a small fraction of the trekkers who walk to Everest ` +
      `Base Camp, and the lodges are simpler and further apart.</p>` +
      `<p>The <a href="/treks/makalu-base-camp-trek">Makalu Base Camp trek</a> takes 15 days from Kathmandu. A flight to Tumlingtar and a ` +
      `drive to Num start the walk; the trail drops to the Arun river and climbs through Seduwa and Tashi Gaun, crosses the ridge between ` +
      `Khongma and Dobato, and follows the upper Barun valley through Yangle Kharka and Langmale Kharka to base camp at 4,870 m, with a ` +
      `full day there to walk out onto the moraine below Makalu's south face. The ` +
      `<a href="/treks/sherpani-col-passes-trek">Sherpani Col Passes trek</a> continues beyond base camp over three glaciated passes, the ` +
      `Sherpani Col (6,180 m), the West Col (6,135 m) and the Amphu Labtsa (5,845 m), into the Khumbu, and finishes at Lukla after 21 days. ` +
      `It is the hardest walking route in Nepal, camping between the passes with roped glacier travel, and suits trekkers who have ` +
      `climbed before.</p>` +
      `<p>The permits for the Makalu Barun National Park are included on both treks, and the Sherpani Col route also crosses the ` +
      `Sagarmatha National Park on its way out. The seasons are October and November, which are clearer and colder, and April and May, ` +
      `when the rhododendron forests below Khongma are in flower. In the monsoon, June to September, the lower trail is wet and leech-ridden ` +
      `and the mountains are usually hidden.</p>` +
      `<p>For Makalu on the skyline without the long walk in, the <a href="/treks/mundum-trek">Mundum Trek</a> in the eastern hills climbs ` +
      `Silchung Hill (4,200 m) for Everest, Makalu and Kanchenjunga together, and the ` +
      `<a href="/treks/everest-region">Everest region</a> lies over the passes to the west.</p>`,
    faqs: JSON.stringify([
      {
        question: "How long is the Makalu Base Camp trek?",
        answer:
          "Our Makalu Base Camp trek takes 15 days from Kathmandu to Kathmandu, including the flights to and from Tumlingtar and a full day at base camp (4,870 m).",
      },
      {
        question: "Is the Makalu Base Camp trek harder than Everest Base Camp?",
        answer:
          "It is longer and more remote rather than higher: Makalu Base Camp is at 4,870 m, against 5,364 m at Everest, but the lodges are basic, the days are long, and the climb from Tashi Gaun to Khongma gains almost 1,700 m in a day. It suits trekkers who have walked at altitude before.",
      },
      {
        question: "When is the best time for the Makalu Base Camp trek?",
        answer:
          "October and November, and April and May. Autumn is clearer and colder at base camp; in spring it is warmer, and the rhododendron forests in the lower Barun valley are in flower.",
      },
    ]),
  },
  "treks/eastern-nepal": {
    heading: "Eastern Nepal Treks",
    intro: "Tea gardens, Kirat Rai villages and red panda forest in the hills between Everest and Kanchenjunga.",
    metaTitle: "Eastern Nepal Treks: Red Panda Trail & Mundum Trek",
    metaDescription:
      "Eastern Nepal treks: the Red Panda Trail through the forests of Ilam and Panchthar, and the Mundum Trek through Kirat Rai villages in Khotang.",
    content:
      `<h2>Trekking in eastern Nepal</h2>` +
      `<p>The hills of eastern Nepal lie between the Everest and Kanchenjunga massifs, and they are lower, greener and far less visited ` +
      `than either. The treks here are about culture and wildlife as much as mountains: homestays in villages that rarely see trekkers, ` +
      `community forests where the guides double as conservation monitors, and ridge-top viewpoints where Everest, Makalu and ` +
      `Kanchenjunga line up on one horizon.</p>` +
      `<p>The <a href="/treks/red-panda-trail-trek">Red Panda Trail</a> is a 10-day community conservation trek in Ilam and Panchthar, the ` +
      `most reliable red panda habitat in Nepal. It starts with a flight to Bhadrapur and a drive through the Ilam tea gardens, then climbs ` +
      `through forest villages to the Singalila ridge on the Indian border (3,636 m), with a full day there for the sunrise over ` +
      `Kanchenjunga and for walks with the forest monitors. The <a href="/treks/mundum-trek">Mundum Trek</a>, one of Nepal's newest routes, ` +
      `takes 11 days through the Kirat Rai villages of Khotang and Bhojpur. It is named for the Mundum, the oral scripture of the Kirat, ` +
      `and passes the villages and sacred sites at the heart of that tradition before climbing Silchung Hill (4,200 m) for the eastern ` +
      `Himalaya from Everest to Kanchenjunga.</p>` +
      `<p>The permits and the journeys to and from the trailheads are included on both treks. The seasons are October to early December ` +
      `and March to May; in April the rhododendron forests on the Singalila ridge are in flower, and in the monsoon the trails are wet and ` +
      `the views hidden. For longer, higher treks in the far east, see the <a href="/treks/kanchenjunga-region">Kanchenjunga region</a>, ` +
      `and for Makalu itself the <a href="/treks/makalu-region">Makalu region</a>.</p>`,
    faqs: JSON.stringify([
      {
        question: "Where can I see red pandas in Nepal?",
        answer:
          "The forests of Ilam and Panchthar in the far east are the most reliable red panda habitat in Nepal, and our Red Panda Trail is walked with the local forest monitors who track them. Sightings are never guaranteed: red pandas are shy and spend much of the day high in the trees, and the best chances are early in the morning.",
      },
      {
        question: "What is the Mundum Trek?",
        answer:
          "A newer trek through the Kirat Rai villages of Khotang and Bhojpur in eastern Nepal, named for the Mundum, the oral scripture of the Kirat people. It takes 11 days from Kathmandu, staying mostly in village homestays, and climbs Silchung Hill (4,200 m) for views of Everest, Makalu and Kanchenjunga.",
      },
      {
        question: "How do I get to eastern Nepal for a trek?",
        answer:
          "The Red Panda Trail starts with a flight from Kathmandu to Bhadrapur and a drive to Ilam; the Mundum Trek starts with a drive from Kathmandu to Diktel and finishes with the drive back from Bhojpur. Both journeys are included in the trek price.",
      },
    ]),
  },
};

/** The sections that replace the last paragraph of a seeded region page. */
const REGION_ADDITIONS: Record<string, string> = {
  "annapurna-region":
    `<h2>Which Annapurna trek suits you</h2>` +
    `<p><strong>A first trek, or a family trek:</strong> Poon Hill tops out at 3,210 m, with a road at both ends and no need for an ` +
    `acclimatisation day. <strong>Short, but high:</strong> Mardi Himal and Annapurna Base Camp both pass 4,000 m in five days, which is ` +
    `fast; if you have not been at altitude before, add a night on the way up. <strong>Away from the main trails:</strong> Khopra Danda and ` +
    `Mohare Danda stay in community-run lodges on quiet ridges, with the same mountains in view. <strong>A big crossing:</strong> the ` +
    `Thorong La (5,416 m) on the Annapurna Circuit is the highest point of any trek on this page, and both Circuit itineraries spend an ` +
    `acclimatisation day in Manang before it.</p>` +
    `<h2>Permits and seasons</h2>` +
    `<p>Every Annapurna trek needs the Annapurna Conservation Area permit, and Nar Phu a restricted-area permit as well; all are ` +
    `included, and our <a href="/blog/annapurna-region-permits-acap-guide">guide to the ACAP</a> explains what it covers and where it is ` +
    `checked.</p>` +
    `<p>October and November bring the clearest views and the busiest lodges. December to February is cold, quiet and very clear, with ` +
    `snow above Deurali on the ABC trail, and the Thorong La can be closed by snow for days at a time. March to May is warmer and hazier, ` +
    `and the rhododendron forests around Ghorepani and on the Mardi Himal ridge are in flower. In winter and spring, the stretch of the ABC ` +
    `trail between Deurali and Machhapuchhre Base Camp carries avalanche risk, and our guides time it accordingly. June to September is ` +
    `the monsoon, when the southern trails are wet and cloudy; the rain-shadow valleys of the <a href="/treks/mustang-region">Mustang ` +
    `region</a> are the better choice then.</p>` +
    `<h2>Planning guides</h2><ul>` +
    `<li><p><a href="/blog/mardi-himal-vs-poon-hill-vs-annapurna-base-camp">Mardi Himal vs Poon Hill vs Annapurna Base Camp</a>: the three ` +
    `short treks from Pokhara side by side.</p></li>` +
    `<li><p><a href="/blog/short-treks-from-pokhara">Short treks from Pokhara</a>, from three days to ten.</p></li>` +
    `<li><p><a href="/blog/thorong-la-pass-crossing-guide">Crossing the Thorong La</a>, the biggest day on the Annapurna Circuit.</p></li>` +
    `<li><p><a href="/blog/annapurna-circuit-road-and-jeep-changes">Has the road ruined the Annapurna Circuit?</a> An honest answer.</p></li>` +
    `<li><p>Month by month: <a href="/blog/annapurna-base-camp-trek-in-november">ABC in November</a>, ` +
    `<a href="/blog/annapurna-base-camp-trek-in-december">ABC in December</a>, <a href="/blog/annapurna-circuit-in-november">the Circuit ` +
    `in November</a> and <a href="/blog/rhododendron-season-in-the-annapurna-region">rhododendron season</a> in spring.</p></li></ul>`,
  "everest-region":
    `<h2>Which Everest trek suits you</h2>` +
    `<p><strong>Short of time, or wary of altitude:</strong> the <a href="/treks/everest-view-trek">Everest View trek</a> stays below ` +
    `3,900 m, and the <a href="/treks/pikey-peak-trek">Pikey Peak trek</a> in the Solu hills sees Everest from 4,065 m without the Lukla ` +
    `flight. <strong>Base camp without the walk back:</strong> the helicopter-return itinerary flies out from Gorak Shep after Kala ` +
    `Patthar. <strong>Fewer people:</strong> the Gokyo valley is quieter than the base camp trail, and Gokyo Ri (5,357 m) is a viewpoint ` +
    `to rival Kala Patthar. <strong>Experience at altitude:</strong> the Cho La and Three Passes routes cross passes above 5,300 m, the ` +
    `Cho La over a short stretch of glacier, and suit trekkers who have been high before.</p>` +
    `<h2>Seasons and the Lukla flight</h2>` +
    `<p>October and November are the clearest months and the busiest. March to May is warmer, with the climbing expeditions gathering at ` +
    `base camp. December to February is cold, quiet and very clear, and the monsoon, June to September, brings cloud and the most flight ` +
    `delays. Lukla flights depend on visibility in every season, so we recommend keeping a spare day or two at the end of your trip; our ` +
    `<a href="/blog/lukla-flight-guide">Lukla flight guide</a> explains why, and our note on ` +
    `<a href="/blog/lukla-flight-delays-peak-season-backup-plans">peak-season delays</a> covers the backup plans.</p>` +
    `<h2>Planning guides</h2><ul>` +
    `<li><p><a href="/blog/how-hard-is-the-everest-base-camp-trek">How hard is the Everest Base Camp trek?</a> An honest assessment.</p></li>` +
    `<li><p><a href="/blog/best-time-for-everest-base-camp-trek">Best time for the Everest Base Camp trek</a>, with month notes for ` +
    `<a href="/blog/everest-base-camp-trek-in-november">November</a> and <a href="/blog/everest-base-camp-trek-in-december">December</a>.</p></li>` +
    `<li><p><a href="/blog/everest-base-camp-packing-list">Everest Base Camp packing list</a>, tested against 5,160 m.</p></li>` +
    `<li><p><a href="/blog/namche-bazaar-acclimatisation-guide">Namche Bazaar</a>, the Khumbu's capital and your first rest day.</p></li>` +
    `<li><p><a href="/blog/kala-patthar-vs-everest-base-camp">Kala Patthar vs Everest Base Camp</a>: which is the better view?</p></li>` +
    `<li><p><a href="/blog/short-everest-treks-without-base-camp">Short Everest treks</a> that skip base camp.</p></li></ul>`,
};

/** "Everest Region" → "Trekking in the Everest region", as scripts/region-pages/seed-trek-regions.mts wrote it. */
const seededHeading = (label: string) =>
  / Region$/.test(label) ? `Trekking in the ${label.replace(/ Region$/, " region")}` : `Trekking in ${label}`;

// ─── Restore ─────────────────────────────────────────────────────────

async function restore(file: string) {
  const b = JSON.parse(readFileSync(file, "utf8")) as Backup;
  for (const t of b.treks) await prisma.trek.update({ where: { id: t.id }, data: t.before as Record<string, string | null> });
  for (const f of b.faqsUpdated) await prisma.trekFaq.update({ where: { id: f.id }, data: { question: f.question, answer: f.answer } });
  for (const f of b.faqsDeleted) {
    await prisma.trekFaq.upsert({ where: { id: f.id }, update: { question: f.question, answer: f.answer }, create: f });
  }
  for (const g of b.gallery) await prisma.trekGalleryImage.update({ where: { id: g.id }, data: { alt: g.alt, caption: g.caption } });
  for (const r of b.regions) await prisma.categoryRegion.update({ where: { id: r.id }, data: r.before as Record<string, string | null> });
  if (b.pageContent !== undefined) await prisma.siteSetting.update({ where: { id: "site-settings" }, data: { pageContent: b.pageContent } });
  console.log(
    `Restored ${b.treks.length} trip(s), ${b.faqsUpdated.length + b.faqsDeleted.length} FAQ(s), ${b.gallery.length} caption(s), ` +
      `${b.regions.length} region page(s)${b.pageContent !== undefined ? " and the About page" : ""}.\n` +
      "Next: npm run cache:refresh -- --revalidate-url https://greencompasstreks.com"
  );
}

// ─── Plan and apply ──────────────────────────────────────────────────

async function main() {
  if (RESTORE) return restore(RESTORE);

  const rows = await prisma.trek.findMany({
    where: { status: "published" },
    select: {
      id: true, slug: true, title: true, metaTitle: true, metaDescription: true, overview: true, exclusions: true,
      customSections: true, sectionOrder: true, heroImage: true,
      faqs: { select: { id: true, trekId: true, question: true, answer: true } },
      galleryImages: { select: { id: true, alt: true, caption: true } },
    },
  });
  type Row = (typeof rows)[number];
  const bySlug = new Map(rows.map((t) => [t.slug, t]));
  const trip = (slug: string): Row => {
    const t = bySlug.get(slug);
    if (!t) throw new Error(`trip ${slug} is not published`);
    return t;
  };

  // ── Change tracking: each record's first value is kept for the backup ──
  const trekChanges = new Map<string, { id: string; slug: string; before: Values<TrekField>; data: Values<TrekField>; notes: Set<string> }>();
  const set = (t: Row, field: TrekField, value: string | null, note: string) => {
    if ((t[field] ?? null) === value) return;
    const change = trekChanges.get(t.id) ?? { id: t.id, slug: t.slug, before: {}, data: {}, notes: new Set<string>() };
    if (!(field in change.before)) change.before[field] = t[field] ?? null;
    change.data[field] = value;
    change.notes.add(note);
    (t as unknown as Record<TrekField, string | null>)[field] = value;
    trekChanges.set(t.id, change);
  };
  const faqUpdates = new Map<string, { before: Faq; after: Faq; slug: string }>();
  const updateFaq = (t: Row, f: Faq, question: string, answer: string) => {
    if (f.question === question && f.answer === answer) return;
    const before = faqUpdates.get(f.id)?.before ?? { ...f };
    f.question = question;
    f.answer = answer;
    faqUpdates.set(f.id, { before, after: { ...f }, slug: t.slug });
  };
  const faqDeletes: Array<Faq & { slug: string }> = [];
  const galleryUpdates = new Map<string, { before: Caption; after: Caption }>();

  const sections = (t: Row): Section[] => JSON.parse(t.customSections || "[]");
  const sectionByHeading = (t: Row, heading: string) => {
    const s = sections(t).find((x) => x.data?.heading === heading);
    if (!s) throw new Error(`${t.slug}: no "${heading}" section`);
    return s;
  };
  const editSection = (t: Row, heading: string, edit: (html: string) => string, note: string) => {
    const list = sections(t);
    const s = list.find((x) => x.data?.heading === heading);
    if (!s?.data?.content) throw new Error(`${t.slug}: no "${heading}" section`);
    const next = edit(s.data.content);
    if (next === s.data.content) return;
    s.data.content = next;
    set(t, "customSections", JSON.stringify(list), note);
  };
  /** Adds (or rewrites) a section with a fixed id, placed after `after` or before `before` in the page order. */
  const putSection = (t: Row, id: string, heading: string, content: string, place: { after?: string; before?: string }, note: string) => {
    const list = sections(t);
    const existing = list.find((x) => x.id === id);
    if (!existing) list.push({ id, type: "custom", visible: false, label: "Custom Section", data: { heading, content } });
    else if (existing.data?.heading !== heading || existing.data?.content !== content) existing.data = { heading, content };
    else return placeSection();
    set(t, "customSections", JSON.stringify(list), note);
    placeSection();

    function placeSection() {
      const order: string[] = JSON.parse(t.sectionOrder || "[]");
      if (order.length === 0 || order.includes(id)) return; // no saved order: the page appends unlisted sections itself
      const anchor = place.after ? order.indexOf(place.after) : order.indexOf(place.before!);
      const at = anchor === -1 ? order.length : place.after ? anchor + 1 : anchor;
      order.splice(at, 0, id);
      set(t, "sectionOrder", JSON.stringify(order), note);
    }
  };

  // ── 1. Every trip: airport wording, Poon Hill, the repeated FAQ ──
  const NOT_INCLUDED = /^What is not included in (?:the )?.+\?$/;
  const REWORDED_HERE = new Set(["everest-base-camp-trek", "annapurna-base-camp-trek"]);
  const pickup = (text: string) =>
    text
      .replace(/\bAirport pickup and drop-off/g, "International airport pickup and drop-off")
      .replace(/(?<![Ii]nternational )\bairport pickup and drop-off/g, "international airport pickup and drop-off");
  for (const t of rows) {
    if (t.overview) set(t, "overview", inText(t.overview, (s) => POON_HILL(pickup(s))), "airport wording / spelling");
    if (t.exclusions) {
      set(t, "exclusions", inText(t.exclusions, (s) => s.replace(/\bAirport arrival and departure transfers\b/g, "International airport arrival and departure transfers")), "airport wording");
    }
    set(t, "title", POON_HILL(t.title), "Poon Hill");
    if (t.metaTitle) set(t, "metaTitle", POON_HILL(t.metaTitle), "Poon Hill");
    if (t.metaDescription) set(t, "metaDescription", POON_HILL(t.metaDescription), "Poon Hill");
    if (t.customSections && /\bPoonhill\b/.test(t.customSections)) {
      const list = sections(t);
      let changed = false;
      for (const s of list) {
        if (!s.data) continue;
        const heading = s.data.heading ? POON_HILL(s.data.heading) : s.data.heading;
        const content = s.data.content ? inText(s.data.content, POON_HILL) : s.data.content;
        if (heading !== s.data.heading || content !== s.data.content) {
          s.data = { ...s.data, heading, content };
          changed = true;
        }
      }
      if (changed) set(t, "customSections", JSON.stringify(list), "Poon Hill");
    }
    for (const f of t.faqs) {
      if (NOT_INCLUDED.test(f.question) && /included as listed above\.$/.test(f.answer.trim()) && !REWORDED_HERE.has(t.slug)) {
        faqDeletes.push({ ...f, slug: t.slug });
        continue;
      }
      updateFaq(t, f, POON_HILL(f.question), POON_HILL(f.answer));
    }
    for (const g of t.galleryImages) {
      const after = { id: g.id, alt: g.alt ? POON_HILL(g.alt) : g.alt, caption: g.caption ? POON_HILL(g.caption) : g.caption };
      if (after.alt !== g.alt || after.caption !== g.caption) galleryUpdates.set(g.id, { before: { ...g }, after });
    }
  }

  // ── 2. Everest Base Camp ──
  const ebc = trip("everest-base-camp-trek");
  set(
    ebc,
    "overview",
    replaceOnce(
      ebc.overview,
      "The return flights between Kathmandu and Lukla, your licensed guide,",
      "The return flights between Kathmandu and Lukla with the transfers to the domestic terminal, your licensed guide,",
      "EBC overview"
    ),
    "domestic transfers named"
  );
  const ebcNotIncluded = ebc.faqs.find((f) => f.question === "What is not included in the Everest Base Camp Trek?" || f.question === EBC_CHANGE_Q);
  if (!ebcNotIncluded) throw new Error("EBC: the not-included FAQ is missing");
  updateFaq(ebc, ebcNotIncluded, EBC_CHANGE_Q, EBC_CHANGE_A);
  const ebcCharging = ebc.faqs.find((f) => f.question === "Can I charge my phone and camera during the trek?");
  if (!ebcCharging) throw new Error("EBC: the charging FAQ is missing");
  updateFaq(
    ebc,
    ebcCharging,
    ebcCharging.question,
    replaceOnce(
      ebcCharging.answer,
      "typically a few hundred rupees per device per hour at higher villages",
      "from about NPR 200–300 a device in Namche to NPR 500–700 at Gorak Shep",
      "EBC charging FAQ"
    )
  );
  editSection(
    ebc,
    "Accommodation, Food & Drinking Water",
    (html) => replaceOnce(html, "Hotel nights in Kathmandu before and after the trek are not part of the price; add them as an extra when you book. ", "", "EBC accommodation"),
    "repeated hotel-nights sentence removed"
  );
  editSection(
    ebc,
    "Altitude & Acclimatization",
    (html) => replaceOnce(html, `<p class="guide-link">`, `${EBC_MORE_MARGIN}<p class="guide-link">`, "EBC altitude"),
    "longer and changed itineraries linked"
  );
  putSection(
    ebc,
    EBC_TRAIL_COSTS_ID,
    EBC_TRAIL_COSTS_HEADING,
    EBC_TRAIL_COSTS,
    { after: sectionByHeading(ebc, "Accommodation, Food & Drinking Water").id },
    "trail prices and cash"
  );

  // ── 3. Annapurna Base Camp ──
  const abc = trip("annapurna-base-camp-trek");
  set(abc, "metaDescription", ABC_DESCRIPTION, "description");
  const abcNotIncluded = abc.faqs.find((f) => f.question === "What is not included in the Annapurna Base Camp Trek?" || f.question === ABC_ACCLIMATISE_Q);
  if (!abcNotIncluded) throw new Error("ABC: the not-included FAQ is missing");
  updateFaq(abc, abcNotIncluded, ABC_ACCLIMATISE_Q, ABC_ACCLIMATISE_A);
  const abcCustomise = abc.faqs.find((f) => f.question === "Can I customize the Annapurna Base Camp Trek itinerary?" || f.question === ABC_CUSTOMISE_Q);
  if (!abcCustomise) throw new Error("ABC: the customise FAQ is missing");
  updateFaq(abc, abcCustomise, ABC_CUSTOMISE_Q, ABC_CUSTOMISE_A);
  editSection(
    abc,
    "Altitude & Acclimatization",
    (html) => (html.includes(ABC_MORE_MARGIN) ? html : html.includes(`<p class="guide-link">`) ? replaceOnce(html, `<p class="guide-link">`, `${ABC_MORE_MARGIN}<p class="guide-link">`, "ABC altitude") : `${html}${ABC_MORE_MARGIN}`),
    "longer itineraries linked"
  );

  // ── 4. Island Peak, paragliding and zip lines, Bardia ──
  for (const [slug, { id, content }] of Object.entries(ISLAND_PEAK)) {
    putSection(trip(slug), id, ISLAND_PEAK_HEADING, content, { before: "faqs" }, "other Island Peak itineraries");
  }
  for (const { slug, href, html } of COUNTERPARTS) {
    const t = trip(slug);
    if (!t.overview.includes(`href="${href}"`)) set(t, "overview", `${t.overview.trim()}${html}`, "counterpart linked");
  }
  const bardia = trip("2-night-3-days-bardia-tour");
  if (bardia.heroImage === BARDIA_SHARED_HERO) set(bardia, "heroImage", BARDIA_OWN_HERO, "own hero photo");

  // Meta titles must still fit after the spelling change.
  for (const c of trekChanges.values()) {
    const title = c.data.metaTitle;
    if (title && title.length > TITLE_MAX) throw new Error(`${c.slug}: meta title would be ${title.length} characters: "${title}"`);
  }

  // ── 5. Region pages ──
  const regionChanges: Array<{ id: string; path: string; before: Values<RegionField>; data: Values<RegionField> }> = [];
  const regionSkipped: string[] = [];
  const regionRow = (path: string) => {
    const [categorySlug, slug] = path.split("/");
    return prisma.categoryRegion.findFirst({
      where: { slug, category: { slug: categorySlug } },
      select: { id: true, heading: true, intro: true, content: true, faqs: true, metaTitle: true, metaDescription: true },
    });
  };
  for (const [path, page] of Object.entries(NEW_REGIONS)) {
    const row = await regionRow(path);
    if (!row) throw new Error(`region ${path} not found`);
    // Only a page with no real text yet: anything written in the admin stays.
    if (words(row.content) >= 120 && row.content !== page.content) {
      regionSkipped.push(`${path} (already written in the admin)`);
      continue;
    }
    const data: Values<RegionField> = {};
    const before: Values<RegionField> = {};
    for (const field of REGION_FIELDS) {
      if ((row[field] ?? null) !== page[field]) {
        data[field] = page[field];
        before[field] = row[field] ?? null;
      }
    }
    if (Object.keys(data).length > 0) regionChanges.push({ id: row.id, path, before, data });
  }
  for (const [slug, addition] of Object.entries(REGION_ADDITIONS)) {
    const hub = REGION_HUBS.find((h) => h.slug === slug);
    const row = await regionRow(`treks/${slug}`);
    if (!hub || !row?.content) throw new Error(`region treks/${slug} not found`);
    const seeded = `<h2>${seededHeading(hub.label)}</h2>${hub.body.trim()}`;
    const lastParagraph = seeded.lastIndexOf("<p>");
    const next = `${seeded.slice(0, lastParagraph).trimEnd()}${addition}`;
    if (row.content === next) continue;
    if (row.content !== seeded) {
      regionSkipped.push(`treks/${slug} (edited in the admin since it was seeded)`);
      continue;
    }
    regionChanges.push({ id: row.id, path: `treks/${slug}`, before: { content: row.content }, data: { content: next } });
  }

  // ── 6. About page founder ──
  const settings = await prisma.siteSetting.findUnique({ where: { id: "site-settings" }, select: { pageContent: true } });
  let pageContent: string | undefined;
  if (settings?.pageContent) {
    const pc = JSON.parse(settings.pageContent);
    const founder = pc.about?.founder;
    if (founder && (!founder.founderName?.trim() || founder.founderName.trim().toLowerCase() === "bishow")) founder.founderName = "Bishow Devkota";
    if (founder && (!founder.founderRole?.trim() || founder.founderRole.trim().toLowerCase() === "founder")) founder.founderRole = "Founder & Guide";
    const next = JSON.stringify(pc);
    if (founder && JSON.stringify(JSON.parse(settings.pageContent)) !== next) pageContent = next;
  }

  // ── Report ──
  const changedTreks = [...trekChanges.values()];
  const byNote = new Map<string, string[]>();
  for (const c of changedTreks) for (const n of c.notes) byNote.set(n, [...(byNote.get(n) ?? []), c.slug]);
  console.log(`Trips changed: ${changedTreks.length}`);
  for (const [note, slugs] of byNote) console.log(`  ${note}: ${slugs.length}${slugs.length <= 6 ? ` (${slugs.join(", ")})` : ""}`);
  console.log(`FAQs reworded: ${faqUpdates.size}${faqUpdates.size <= 8 ? ` (${[...faqUpdates.values()].map((u) => `${u.slug}: ${u.after.question}`).join(" | ")})` : ""}`);
  console.log(`Repeated "What is not included" FAQs removed: ${faqDeletes.length}`);
  console.log(`Gallery captions respelled: ${galleryUpdates.size}`);
  console.log(`Region pages: ${regionChanges.map((r) => `${r.path} (${Object.keys(r.data).join(", ")}; ${words(r.data.content ?? null) || "same"} words)`).join("; ") || "none"}`);
  if (regionSkipped.length > 0) console.log(`Region pages left alone: ${regionSkipped.join("; ")}`);
  console.log(`About page founder: ${pageContent ? "Bishow Devkota, Founder & Guide" : "no change"}`);

  if (DRY_RUN) {
    const sample = changedTreks.find((c) => c.slug === "everest-base-camp-trek");
    if (sample?.data.overview) console.log(`\nEBC overview now opens: ${sample.data.overview.slice(0, 330)}…`);
    const titles = changedTreks.filter((c) => c.data.title).map((c) => `${c.before.title} -> ${c.data.title}`);
    if (titles.length > 0) console.log(`Titles: ${titles.join("; ")}`);
    console.log("\nDry run — nothing written.");
    return;
  }

  const nothing = changedTreks.length + faqUpdates.size + faqDeletes.length + galleryUpdates.size + regionChanges.length === 0 && !pageContent;
  if (nothing) return console.log("Nothing to change.");

  const backup: Backup = {
    treks: changedTreks.map((c) => ({ id: c.id, slug: c.slug, before: c.before })),
    faqsUpdated: [...faqUpdates.values()].map((u) => u.before),
    faqsDeleted: faqDeletes.map(({ slug: _slug, ...f }) => f),
    gallery: [...galleryUpdates.values()].map((u) => u.before),
    regions: regionChanges.map((r) => ({ id: r.id, path: r.path, before: r.before })),
    ...(pageContent ? { pageContent: settings!.pageContent } : {}),
  };
  mkdirSync(BACKUP_DIR, { recursive: true });
  const backupFile = join(BACKUP_DIR, `seo-audit-2026-12-08-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  writeFileSync(backupFile, JSON.stringify(backup));
  console.log(`\nBackup: ${backupFile}`);

  for (const c of changedTreks) await prisma.trek.update({ where: { id: c.id }, data: c.data as Record<string, string | null> });
  for (const [id, u] of faqUpdates) await prisma.trekFaq.update({ where: { id }, data: { question: u.after.question, answer: u.after.answer } });
  if (faqDeletes.length > 0) await prisma.trekFaq.deleteMany({ where: { id: { in: faqDeletes.map((f) => f.id) } } });
  for (const [id, u] of galleryUpdates) await prisma.trekGalleryImage.update({ where: { id }, data: { alt: u.after.alt, caption: u.after.caption } });
  for (const r of regionChanges) await prisma.categoryRegion.update({ where: { id: r.id }, data: r.data as Record<string, string | null> });
  if (pageContent) await prisma.siteSetting.update({ where: { id: "site-settings" }, data: { pageContent } });

  console.log(
    `Done.\nNext: npm run cache:refresh -- --revalidate-url https://greencompasstreks.com\n` +
      `Undo: npx tsx scripts/apply-seo-audit-2026-12-08.mts --restore ${backupFile}`
  );
}

main()
  .catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
