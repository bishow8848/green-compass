/**
 * Guides for the climbing region pages that list two or more climbs.
 *
 * Written in December 2026 from the trips' own pages: every height, grade and
 * length here is the one the trip prints. Prices are left out on purpose, since
 * the comparison table under the cards prints the live ones.
 *
 * scripts/region-pages/seed-region-guides.mts copies them into empty region
 * rows; from then on they are edited in Admin → Regions.
 */
import type { RegionGuide } from "./region-guide";

export const CLIMB_REGION_GUIDES: RegionGuide[] = [
  {
    category: "climbing",
    slug: "everest-region",
    h1: "Peak Climbing in the Everest Region",
    title: "Everest Region Peak Climbing: Island, Mera & Ama Dablam",
    description: "Climb Island Peak, Mera, Lobuche East, Ama Dablam or Everest itself. Compare every Khumbu climb by days, height, grade and price.",
    lead: "From a first 6,000 m summit to Everest itself, the Khumbu is where we run most of our climbs.",
    body: `
<h2>Which Everest region peak should you climb?</h2>
<p>For a first Himalayan summit, look at three. <a href="/climbing/island-peak-climbing">Island Peak</a> (6,189 m) is the most climbed 6,000 m peak in Nepal and finishes on a fixed-rope headwall. <a href="/climbing/mera-peak-climbing">Mera Peak</a> (6,476 m) is higher but gentler underfoot, a broad glacier at about 30 degrees, so altitude is the real test. <a href="/climbing/pokalde-peak-climbing">Pokalde</a> (5,806 m) needs no night on a glacier. Our <a href="/blog/mera-peak-vs-island-peak">Mera or Island Peak comparison</a> goes through the choice in detail.</p>
<h3>The next step up</h3>
<p><a href="/climbing/lobuche-east-peak-climbing">Lobuche East</a> (6,119 m) has a long exposed ridge, and its true summit lies beyond a notch where many parties stop. <a href="/climbing/kyajo-ri-peak-climbing">Kyajo Ri</a> (6,186 m) is steeper, quieter and has no lodges near it. Several itineraries join two or three of these summits in one trip, easiest first, so that each climb prepares you for the next.</p>
<h3>Expeditions</h3>
<p><a href="/climbing/ama-dablam-expedition">Ama Dablam</a> (6,812 m) is for climbers already at home on steep rock and ice. <a href="/climbing/lhotse-expedition">Lhotse</a> (8,516 m) and <a href="/climbing/everest-expedition">Everest</a> (8,849 m) share a base camp, the Icefall and the Western Cwm, and both take about seven weeks.</p>
<h2>Seasons and getting there</h2>
<p>April to May and October to November suit most of these climbs; Everest and Lhotse are climbed in spring only. The approach follows the trekking trails described on our <a href="/treks/everest-region">Everest region treks</a> page, which gives your body the slow climb it needs.</p>`,
    faqs: [
      { question: "Which is the easiest peak to climb in the Everest region?", answer: "Pokalde (5,806 m) is the most approachable, with a short fixed rope and no glacier camp. Among the 6,000 m peaks, Mera Peak has the easiest climbing, although it is also the highest of the trekking peaks." },
      { question: "How many days does an Island Peak climb take?", answer: "Our standard Island Peak itinerary takes 18 days. Climbing from the lodges at Chhukung shortens it to 14, and flying out by helicopter afterwards makes it 15." },
      { question: "Do I need climbing experience?", answer: "Not for Island Peak, Mera Peak or Pokalde if you are fit and willing to learn: rope and crampon skills are practised before the summit day. Lobuche East and Kyajo Ri are better as a second peak, and Ama Dablam needs solid experience on steep ground." },
    ],
  },
  {
    category: "climbing",
    slug: "annapurna-region",
    h1: "Peak Climbing in the Annapurna Region",
    title: "Annapurna Region Peak Climbing: Chulu, Pisang & More",
    description: "Climb Chulu Far East, Chulu West, Pisang Peak or Singu Chuli, or join an Annapurna expedition. Compare days, height, grade and price.",
    lead: "Snow peaks above the Annapurna Circuit, and the fluted summits of the Sanctuary.",
    body: `
<h2>Peaks above the Manang valley</h2>
<p>Most Annapurna climbs start from the <a href="/treks/annapurna-circuit-trek">Annapurna Circuit</a> trail, which gains height slowly and passes right beneath the mountains. <a href="/climbing/chulu-far-east-climbing">Chulu Far East</a> (6,059 m) is the best first summit here: a straightforward glacier, a snow slope of 35 to 40 degrees and a short fixed section near the top. <a href="/climbing/chulu-west-peak-climbing">Chulu West</a> (6,419 m) is a longer undertaking with one of the widest views of the range. <a href="/climbing/chulu-east-peak-climbing">Chulu East</a> (6,584 m) is the highest and hardest of the three.</p>
<p><a href="/climbing/pisang-peak-climbing">Pisang Peak</a> (6,091 m) looks simple from the trail and is not. Its upper slope steepens to between 45 and 50 degrees and narrows to a short, exposed ridge.</p>
<h2>Peaks inside the Annapurna Sanctuary</h2>
<p><a href="/climbing/singu-chuli-peak-climbing">Singu Chuli</a> (6,501 m) is one of the hardest peaks on the Nepal Mountaineering Association's list. The <a href="/climbing/tharpu-chuli-and-singu-chuli-two-peaks-climbing">two-peak itinerary</a> climbs Tharpu Chuli (5,663 m), known as Tent Peak, first as a warm-up from the same base camp.</p>
<h2>Expeditions</h2>
<p>Gangapurna, Annapurna South and Tilicho Peak are all above 7,000 m and climbed rarely. <a href="/climbing/annapurna-expedition">Annapurna I</a> (8,091 m) was the first 8,000 m peak ever climbed and is the most dangerous of the fourteen, so we take only very experienced climbers. If you are new to climbing, start with our <a href="/blog/peak-climbing-in-nepal-beginners-guide">beginner's guide to peak climbing</a>.</p>`,
    faqs: [
      { question: "Which Annapurna peak is best for beginners?", answer: "Chulu Far East (6,059 m). It is graded PD, takes 16 days, and follows the Annapurna Circuit trail for most of the approach, which helps you acclimatise." },
      { question: "What is the difference between Chulu West, Chulu East and Chulu Far East?", answer: "They are three separate summits. Chulu Far East (6,059 m) is the easiest, Chulu West (6,419 m) is longer and graded difficult, and Chulu East (6,584 m) is the highest and most serious, with sustained snow and ice at 45 to 50 degrees." },
    ],
  },
  {
    category: "climbing",
    slug: "langtang-region",
    h1: "Peak Climbing in the Langtang Region",
    title: "Langtang Peak Climbing: Yala Peak, Naya Kanga & More",
    description: "Climb Yala Peak, Naya Kanga or Paldor by road from Kathmandu, with no Lukla flight. Compare every Langtang climb by days, height and price.",
    lead: "The climbing region closest to Kathmandu, reached by road with no mountain flight.",
    body: `
<h2>First summits near Kathmandu</h2>
<p>Langtang is the simplest climbing region to reach. You drive from Kathmandu to Syabrubesi and walk up the valley to Kyanjin Gompa, so no weather-dependent flight can cost you days. <a href="/climbing/yala-peak-climbing">Yala Peak</a> (5,520 m) is the gentlest real summit in Nepal: a snow dome climbed in one long day, roped, on easy glacier. It suits people who have never worn crampons.</p>
<p><a href="/climbing/naya-kanga-peak-climbing">Naya Kanga</a> (5,844 m), directly opposite Kyanjin Gompa, is the natural next step, with a slope of up to 45 degrees and a fixed line on the final headwall. <a href="/climbing/paldor-peak-climbing">Paldor Peak</a> (5,896 m), in the neighbouring Ganesh Himal, is a classic snow and ice ridge that sees only a handful of parties a year.</p>
<h2>Remote and technical climbs</h2>
<p><a href="/climbing/jugal-himal-gyalzen-peak-climbing">Gyalzen Peak</a> (6,151 m) in the Jugal Himal and <a href="/climbing/langshisha-ri-expedition">Langshisha Ri</a> (6,427 m) at the head of the valley are quiet, self-sufficient trips with camping and route-finding. Dorje Lakpa (6,966 m) and Langtang Lirung (7,227 m) are hard, serious mountains that suit only experienced alpinists.</p>
<h2>When to climb</h2>
<p>April to May and October to November are the main seasons, and Yala Peak also works in March. If you would rather walk than climb, see our <a href="/treks/langtang-region">Langtang region treks</a>.</p>`,
    faqs: [
      { question: "Is Yala Peak suitable for beginners?", answer: "Yes. Yala Peak (5,520 m) involves walking roped on easy glacier with no technical climbing, so it suits fit trekkers who have never used crampons. The trip takes 15 days from Kathmandu." },
      { question: "Do I need to fly to climb in Langtang?", answer: "No. Yala Peak, Naya Kanga and the other Langtang valley climbs start with a drive from Kathmandu, which avoids the delays that affect flights to Lukla." },
    ],
  },
  {
    category: "climbing",
    slug: "manaslu-region",
    h1: "Peak Climbing in the Manaslu Region",
    title: "Manaslu Region Climbing: Larkya, Samdo & Himlung",
    description: "Add a 6,000 m summit to the Manaslu Circuit, or join a Himlung or Manaslu expedition. Compare days, height, grade and price.",
    lead: "Quiet summits beside the Manaslu Circuit, and Nepal's most popular first 7,000 m and 8,000 m peaks.",
    body: `
<h2>6,000 m summits on the Manaslu Circuit</h2>
<p>Two peaks fit into the <a href="/treks/manaslu-circuit-trek">Manaslu Circuit</a> without leaving its valley. <a href="/climbing/samdo-peak-climbing">Samdo Peak</a> (6,335 m) rises above the highest permanent village in the Nubri valley and is a straightforward snow climb, graded PD. <a href="/climbing/larkya-peak-climbing">Larkya Peak</a> (6,249 m) stands directly above the Larkya La (5,106 m), the pass every circuit trekker crosses, and is graded PD+. Both take 21 days, and the week of walking up the Budhi Gandaki does most of the acclimatising for you.</p>
<h2>The step to 7,000 m and 8,000 m</h2>
<p><a href="/climbing/himlung-himal-expedition">Himlung Himal</a> (7,126 m) is the peak many climbers use to prepare for an 8,000 m mountain. The route is a glacier, a long snow slope and a broad ridge, with fixed rope on the steeper ground. <a href="/climbing/manaslu-expedition">Manaslu</a> (8,163 m), the eighth-highest mountain on Earth, is the one most climbers choose as their first 8,000 m summit, because its normal route is long rather than technical. It is climbed in September and October.</p>
<p><a href="/climbing/kang-guru-expedition">Kang Guru</a> (6,981 m) is seldom attempted and has a history of avalanches; its page explains the risk plainly.</p>
<h2>Permits</h2>
<p>Manaslu and the Nar Phu valleys are restricted areas, so you must travel with a registered agency and a licensed guide. The permits are included in our climbs.</p>`,
    faqs: [
      { question: "Can I climb a peak on the Manaslu Circuit?", answer: "Yes. Samdo Peak (6,335 m) and Larkya Peak (6,249 m) are both climbed as part of the circuit. Each trip takes 21 days, several days longer than the trek alone." },
      { question: "Which is the best first 7,000 m peak in Nepal?", answer: "Himlung Himal (7,126 m) is the usual choice. It is graded AD, with fixed rope on the steeper sections and nothing highly technical, and our expedition takes 29 days." },
    ],
  },
  {
    category: "climbing",
    slug: "makalu-region",
    h1: "Peak Climbing in the Makalu Region",
    title: "Makalu Region Climbing: Baruntse, Chamlang & Makalu",
    description: "Expeditions to Baruntse, Chamlang and Makalu, and the Sherpani Col traverse with Mera Peak. Compare days, height, grade and price.",
    lead: "Serious expeditions in the empty valleys between Everest and Makalu.",
    body: `
<h2>Climbing between Everest and Makalu</h2>
<p>The Barun and Hongu valleys have no trekking lodges at their upper ends and very little traffic. Everything here is a long, self-contained expedition of 29 days or more, for people who already have a 6,000 m peak behind them.</p>
<p><a href="/climbing/baruntse-expedition">Baruntse</a> (7,129 m) is the mountain most often recommended between a 6,000 m peak and an 8,000 m one. The climbing is graded AD+: a steep but manageable ice slope, then a long snow ridge with a corniced section. Because the approach crosses the Mera La, the <a href="/climbing/baruntse-expedition-with-mera-peak-climbing">Baruntse with Mera Peak itinerary</a> adds Mera's 6,476 m summit on the way for only a little more time, and that summit is excellent acclimatisation.</p>
<h2>The harder objectives</h2>
<p><a href="/climbing/chamlang-expedition">Chamlang</a> (7,321 m) is a long, corniced ridge graded D with very few ascents. <a href="/climbing/makalu-expedition">Makalu</a> (8,485 m) is the fifth-highest mountain in the world and the hardest of Nepal's 8,000 m peaks by its normal route.</p>
<h2>A traverse with a summit</h2>
<p>The <a href="/climbing/makalu-base-camp-with-sherpani-col-and-mera-peak-climbing">Sherpani Col traverse</a> links Makalu Base Camp to the Hongu over two glaciated passes above 6,100 m, with fixed ropes and abseils, and finishes over Mera Peak. If you want the valley without the ropes, see our <a href="/treks/makalu-region">Makalu region treks</a>.</p>`,
    faqs: [
      { question: "How hard is Baruntse?", answer: "Baruntse (7,129 m) is graded AD+. The slopes are steep but manageable with fixed rope, and the main challenges are the altitude and the remoteness. You should have climbed a 6,000 m peak first." },
      { question: "When is the season for climbing in the Makalu region?", answer: "April to May and October to November for Baruntse, Chamlang and the Sherpani Col traverse. Makalu itself is climbed in April and May." },
    ],
  },
  {
    category: "climbing",
    slug: "rolwaling-region",
    h1: "Peak Climbing in the Rolwaling Region",
    title: "Rolwaling Peak Climbing: Pachermo & Yalung Ri",
    description: "Climb Pachermo (6,187 m) on the Tashi Lapcha crossing from Rolwaling to the Khumbu, alone or with Yalung Ri or Kyajo Ri.",
    lead: "Climb a 6,000 m peak on the glacier crossing from Rolwaling to the Khumbu.",
    body: `
<h2>A peak in the middle of a crossing</h2>
<p>Rolwaling is a deep, quiet valley west of Everest. Climbing here is a journey rather than a there-and-back trip: you walk in from the road at Charikot through Beding and Na, move onto the glacier, climb, and then cross the <strong>Tashi Lapcha</strong> (5,755 m) down to Thame, Namche and the flight from Lukla.</p>
<p><a href="/climbing/pachermo-peak-climbing">Pachermo</a> (6,187 m) rises straight above the pass. The route is graded AD-, with a crevassed glacier and a snow and ice slope of 45 to 50 degrees on fixed rope. It is a harder day than Island Peak, on a mountain with far fewer people on it.</p>
<h2>Adding a second summit</h2>
<p>The <a href="/climbing/yalung-ri-and-pachermo-peak-climbing">Yalung Ri and Pachermo</a> trip climbs Yalung Ri (5,630 m) first. It is a simple snow climb from Na, and a day at that height makes the rest of the crossing safer. The <a href="/climbing/pachermo-and-kyajo-ri-peak-climbing">Pachermo and Kyajo Ri</a> trip adds a technical mixed climb on the Khumbu side, and suits climbers who want to progress within one expedition.</p>
<h2>Who it is for</h2>
<p>All three are graded difficult and take 20 to 26 days. You should be comfortable in crampons and able to climb a fixed rope; our article on <a href="/blog/fixed-rope-and-jumar-skills-for-nepal-peaks">fixed rope and jumar skills</a> shows what that means. The valley can also be walked without climbing: see <a href="/treks/rolwaling-region">Rolwaling region treks</a>.</p>`,
    faqs: [
      { question: "How difficult is Pachermo Peak?", answer: "Pachermo (6,187 m) is graded AD-. It has a crevassed glacier and a snow and ice slope of 45 to 50 degrees on fixed rope, so some previous experience with crampons and ropes is needed." },
      { question: "How high is the Tashi Lapcha pass?", answer: "The Tashi Lapcha is 5,755 m high. It is a glaciated pass linking the Rolwaling valley with Thame in the Khumbu." },
    ],
  },
  {
    category: "climbing",
    slug: "dhaulagiri-region",
    h1: "Peak Climbing in the Dhaulagiri Region",
    title: "Dhaulagiri Region Climbing: Dhampus, Tukuche & Putha",
    description: "Climb Dhampus Peak above Hidden Valley, Tukuche Peak or Putha Hiunchuli (7,246 m). Compare days, height, grade and price.",
    lead: "Summits around Hidden Valley, facing the seventh-highest mountain in the world.",
    body: `
<h2>Climbing around Hidden Valley</h2>
<p>Hidden Valley is a high, empty basin behind Dhaulagiri, reached from the Kali Gandaki side. <a href="/climbing/dhampus-peak-climbing">Dhampus Peak</a> (6,012 m) stands on its eastern rim and is the most accessible climb in the region: a snow slope of 35 to 40 degrees, a short fixed section and a broad summit, graded PD. From the top, Dhaulagiri I stands close across the valley, the Annapurnas fill the east, and the brown plateau of Mustang runs north. The trip takes 16 days.</p>
<p><a href="/climbing/tukuche-peak-expedition">Tukuche Peak</a> (6,920 m) stands over the same basin but is a different kind of mountain. It is graded AD+, with sustained snow and ice on fixed rope behind a 5,240 m pass, and most seasons go by without an ascent.</p>
<h2>A 7,000 m peak with modest climbing</h2>
<p><a href="/climbing/putha-hiunchuli-expedition">Putha Hiunchuli</a> (7,246 m), also called Dhaulagiri VII, is the westernmost summit of the chain, where the range meets Dolpo. Graded PD+, it is among the most straightforward 7,000 m peaks in Nepal. What it asks for is time, stamina and tolerance of altitude over a 29-day expedition.</p>
<h2>Walking instead</h2>
<p>The <a href="/treks/dhaulagiri-circuit-trek">Dhaulagiri Circuit</a> crosses Hidden Valley without a summit and is one of the hardest treks in Nepal. Other routes are on our <a href="/treks/dhaulagiri-region">Dhaulagiri region treks</a> page.</p>`,
    faqs: [
      { question: "Is Dhampus Peak a good first 6,000 m peak?", answer: "Yes, for fit trekkers who acclimatise well. It is graded PD, with slopes of 35 to 40 degrees and one short fixed section. The nights spent at high altitude are harder than the climbing." },
      { question: "What is the easiest 7,000 m peak in this region?", answer: "Putha Hiunchuli (7,246 m), graded PD+. Its route is a long glacier and a snow slope with a short steeper section, and our expedition takes 29 days." },
    ],
  },
  {
    category: "climbing",
    slug: "mustang-region",
    h1: "Peak Climbing in the Mustang Region",
    title: "Mustang Peak Climbing: Saribung & Abi Peak (6,000 m)",
    description: "Climb Abi Peak (6,097 m) or Saribung (6,346 m) after a week through Upper Mustang, Lo Manthang and Damodar Kunda.",
    lead: "Two 6,000 m snow peaks beyond Lo Manthang, on the edge of the Tibetan plateau.",
    body: `
<h2>6,000 m peaks beyond Lo Manthang</h2>
<p>Climbing in Mustang is as much about the journey as the summit. Both trips spend a week walking through the restricted area of Upper Mustang, past the canyon country above Kagbeni, the red cliffs of Dhakmar and the walled city of Lo Manthang. They then turn east over bare plateau to the sacred lakes of Damodar Kunda, below the peaks of the Damodar Himal.</p>
<p><a href="/climbing/abi-peak-climbing">Abi Peak</a> (6,097 m) is the more approachable of the two. It is graded PD, with a short glacier, a snow slope of 35 to 40 degrees and a broad summit, which makes it realistic as a first 6,000 m peak. <a href="/climbing/saribung-peak-climbing">Saribung Peak</a> (6,346 m) is higher and a little harder at PD+, with a longer glacier approach.</p>
<h2>A different climbing season</h2>
<p>Mustang lies in the rain shadow of the Himalaya, so the seasons are not the usual ones. These climbs run in May and June, and again in September and October. Camps are remote and there is no lodge beyond Lo Manthang, so expect 24 or 25 days including the walk in and out.</p>
<h2>Permits</h2>
<p>Upper Mustang needs a restricted-area permit, which is issued only through a registered agency. It is included with the climbing permit. To see the region without climbing, look at our <a href="/treks/mustang-region">Mustang region treks</a>.</p>`,
    faqs: [
      { question: "Which is easier, Abi Peak or Saribung Peak?", answer: "Abi Peak (6,097 m). It is graded PD against Saribung's PD+, and it is about 250 m lower. Both have the same week-long approach through Upper Mustang." },
      { question: "Can you climb in Mustang during the monsoon?", answer: "Our Mustang climbs run in May and June and in September and October. The region is in the rain shadow, so it stays drier than the rest of Nepal, but the flights and roads that lead to it are still affected by the monsoon in July and August." },
    ],
  },
];
