/**
 * The written pages of the ten trek regions, as they first shipped in code
 * (December 2026). scripts/region-pages/seed-trek-regions.mts copies them into
 * the region rows once; from then on they are edited in Admin → Regions, and
 * this file is only the record of what was seeded.
 */

export type GuideFaq = { question: string; answer: string };

export type RegionHub = {
  /** The CMS region name the hub collects (Trek.region / CategoryRegion.name). */
  region: string;
  /** URL segment under the category: /treks/<slug>. Matches CategoryRegion.slug. */
  slug: string;
  /** Short label for menus and link lists. */
  label: string;
  h1: string;
  /** <title>, 60 characters at most. */
  title: string;
  /** Meta description, 155 characters at most. */
  description: string;
  /** One sentence under the heading. */
  lead: string;
  /** HTML paragraphs. */
  body: string;
  faqs: GuideFaq[];
};

export const REGION_HUBS: RegionHub[] = [
  {
    region: "Everest Region",
    slug: "everest-region",
    label: "Everest Region",
    h1: "Everest Region Treks",
    title: "Everest Region Treks: Base Camp, Gokyo & Three Passes",
    description: "Everest region treks from Kathmandu: Everest Base Camp, Gokyo Lakes, the Three Passes and shorter Everest View routes, with itineraries and prices.",
    lead: "The Khumbu, home of the Sherpa people and the highest mountains on Earth.",
    body: `
<p>The Everest region, the Khumbu, is reached by a 35-minute flight from Kathmandu to Lukla (in the busiest months the flights leave from Manthali in Ramechhap instead, a few hours' drive from the city). From Lukla the trail follows the Dudh Koshi to <strong>Namche Bazaar</strong> (3,440 m), the Sherpa trading town where every itinerary spends an acclimatisation day, and then climbs past the monastery at <strong>Tengboche</strong> into the high, open valleys below Everest, Lhotse and Ama Dablam.</p>
<p>The <a href="/treks/everest-base-camp-trek">Everest Base Camp trek</a> is the route most people come for: twelve days from Kathmandu, with sunrise on <strong>Kala Patthar</strong> (5,545 m) and the walk up the Khumbu Glacier to base camp (5,364 m). The <a href="/treks/gokyo-lake-trek">Gokyo Lake trek</a> takes the quieter valley to the west, with its turquoise lakes and the view from Gokyo Ri; the <a href="/treks/everest-base-camp-trek-with-gokyo-lakes-and-cho-la-pass">Gokyo and Cho La route</a> links the two, and the <a href="/treks/everest-three-pass-trek">Three Passes trek</a> crosses all three high passes for experienced trekkers. With less time, the <a href="/treks/everest-view-trek">Everest View trek</a> reaches Namche and the Everest View Hotel in five days, and the <a href="/treks/everest-base-camp-trek-with-helicopter-return">helicopter-return itinerary</a> saves the long walk back.</p>
<p>Every Everest trek needs the Sagarmatha National Park permit and the Khumbu Pasang Lhamu Rural Municipality permit, both included. The lodges are the best on any Nepal trek, with hot showers and Wi-Fi as far as Gorak Shep for a fee. The challenge is the altitude: the upper days are spent above 4,000 m, and the acclimatisation days at Namche and Dingboche are what make the trek safe.</p>
<p>October to November and March to May are the seasons. Lukla flights depend on visibility, so we recommend keeping a spare day or two at the end of your trip; our <a href="/blog/lukla-flight-guide">Lukla flight guide</a> explains why.</p>`,
    faqs: [
      {
        question: "How long does the Everest Base Camp trek take?",
        answer:
          "Our Everest Base Camp trek takes 12 days from Kathmandu to Kathmandu, including the flights to and from Lukla and two acclimatisation days. Routes that add Gokyo or the high passes take 15 days, and the helicopter-return itinerary 9.",
      },
      {
        question: "Which Everest trek is best without going to base camp?",
        answer:
          "The Gokyo Lake trek reaches a higher viewpoint than base camp, Gokyo Ri, with fewer people on the trail. For a short trip, the five-day Everest View trek shows Everest from above Namche Bazaar without sleeping at high altitude.",
      },
      {
        question: "Do I need to fly to Lukla?",
        answer:
          "The flight to Lukla saves about five days of walking and is how almost every itinerary starts. In peak season the flights operate from Manthali in Ramechhap; the road transfer there is included in our Everest treks.",
      },
    ],
  },
  {
    region: "Annapurna Region",
    slug: "annapurna-region",
    label: "Annapurna Region",
    h1: "Annapurna Region Treks",
    title: "Annapurna Region Treks from Pokhara: ABC, Mardi & Poon Hill",
    description: "Annapurna treks from Pokhara: Annapurna Base Camp, Mardi Himal, Poon Hill, Khopra and the Annapurna Circuit, with day-by-day itineraries and prices.",
    lead: "Nepal's most varied trekking, an hour from our office in Pokhara.",
    body: `
<p>The Annapurna region is the trekking country closest to home for us: most of its trailheads are an hour or two by road from Lakeside, Pokhara, which makes it the easiest region to fit into a short trip. It is also the most varied, from terraced Gurung villages and rhododendron forest on the southern slopes to the high desert of Manang on the far side of the range.</p>
<p>The short treks start and end in Pokhara. The <a href="/treks/poonhill-trek">Poon Hill trek</a> is three days, with a sunrise over Dhaulagiri and Annapurna South from 3,210 m. The <a href="/treks/mardi-himal-trek">Mardi Himal trek</a> follows a forest ridge straight up to the base of Machhapuchhre, and the <a href="/treks/annapurna-base-camp-trek">Annapurna Base Camp trek</a> climbs the Modi Khola gorge into the Annapurna Sanctuary at 4,130 m, ringed by peaks. They combine well: see the <a href="/treks/annapurna-base-camp-trek-with-ghorepani-poonhill-trek">ABC with Poon Hill</a> and <a href="/treks/mardi-himal-trek-with-annapurna-base-camp">Mardi Himal with ABC</a> itineraries. Quieter ridges such as <a href="/treks/khopra-danda-trek">Khopra Danda</a>, <a href="/treks/mohare-danda-trek">Mohare Danda</a> and <a href="/treks/khori-himal-trek">Khori Himal</a> stay in community lodges away from the main trails.</p>
<p>The long routes start from Kathmandu. The <a href="/treks/annapurna-circuit-trek">Annapurna Circuit</a> crosses the Thorong La (5,416 m) to Muktinath, and the <a href="/treks/tilicho-lake-trek">Tilicho Lake trek</a> visits one of the highest lakes in the world; the <a href="/treks/nar-phu-valley-trek">Nar Phu Valley</a> is a restricted side valley of stone villages above Manang.</p>
<p>Every Annapurna trek needs the Annapurna Conservation Area permit, and Nar Phu a restricted-area permit as well; all are included. The seasons are October to November and March to May, when the rhododendrons are in flower. In winter and spring, the stretch of the ABC trail between Deurali and Machhapuchhre Base Camp carries avalanche risk, and our guides time it accordingly.</p>`,
    faqs: [
      {
        question: "What is the easiest trek in the Annapurna region?",
        answer:
          "The three-day Poon Hill trek is the easiest, staying below 3,210 m with good lodges and road access at both ends. Mardi Himal and Annapurna Base Camp are moderate and climb above 4,000 m.",
      },
      {
        question: "Can I trek in the Annapurna region from Pokhara?",
        answer:
          "Yes. Poon Hill, Mardi Himal, Annapurna Base Camp, Khopra Danda, Mohare Danda and Khori Himal all start and finish in Pokhara, with the drive to the trailhead included. The Annapurna Circuit and Tilicho Lake start from Kathmandu and finish in Pokhara.",
      },
      {
        question: "Which Annapurna trek is best: ABC, Mardi Himal or Poon Hill?",
        answer:
          "Poon Hill suits a first or family trek, Mardi Himal gives the closest views of Machhapuchhre on a quieter trail, and Annapurna Base Camp takes you into a ring of high peaks. Our comparison of the three sets them side by side on days, altitude and crowds.",
      },
    ],
  },
  {
    region: "Langtang Region",
    slug: "langtang-region",
    label: "Langtang Region",
    h1: "Langtang Region Treks",
    title: "Langtang Treks: Langtang Valley, Gosaikunda & Helambu",
    description: "Langtang region treks from Kathmandu: Langtang Valley, Gosaikunda Lake, Helambu, the Tamang Heritage Trail, Ganja La and Ruby Valley, with prices.",
    lead: "Glaciers, Tamang villages and sacred lakes, a day's drive from Kathmandu.",
    body: `
<p>Langtang is the Himalayan region closest to Kathmandu. There is no flight to catch: the trailheads at Syabrubesi and Dhunche are a day's drive north of the city, which makes Langtang the natural choice for a trek that starts the day after you land, or for a winter trek on clear, cold trails.</p>
<p>The <a href="/treks/langtang-valley-trek">Langtang Valley trek</a> follows the river up through forest to the rebuilt village of Langtang and on to <strong>Kyanjin Gompa</strong> (3,870 m), with glaciers on three sides and an optional climb of Tserko Ri (5,033 m). The <a href="/treks/gosaikunda-lake-trek">Gosaikunda Lake trek</a> climbs to the sacred lakes at 4,380 m, the goal of the Janai Purnima pilgrimage each August, and the <a href="/treks/langtang-gosaikunda-lake-trek">Langtang and Gosaikunda trek</a> joins the two. The <a href="/treks/helambu-trek">Helambu trek</a> and the <a href="/treks/ama-yangri-trek">Ama Yangri trek</a> stay lower among Hyolmo villages, and the <a href="/treks/tamang-heritage-trek">Tamang Heritage Trail</a> spends its nights in village homestays near the Tibetan border.</p>
<p>For experienced trekkers, the <a href="/treks/langtang-ganja-la-pass-trek">Ganja La</a> (5,130 m) and <a href="/treks/tilman-pass-trek">Tilman Pass</a> crossings are serious high passes with camping. West of Langtang, the <a href="/treks/ruby-valley-circuit-trek">Ruby Valley</a> and <a href="/treks/ganesh-himal-trek">Ganesh Himal</a> treks explore the Ganesh range, and the <a href="/treks/panch-pokhari-trek">Panch Pokhari trek</a> reaches five lakes below the Jugal Himal.</p>
<p>The valley treks need the Langtang National Park permit, which we include. The main seasons are October to November and March to May, and the Langtang Valley is one of the few higher treks that works well in December.</p>`,
    faqs: [
      {
        question: "How many days is the Langtang Valley trek?",
        answer:
          "Our Langtang Valley trek takes 8 days from Kathmandu, including the drive to Syabrubesi and back. Adding Gosaikunda makes it 13 days.",
      },
      {
        question: "Is Langtang good for a first trek?",
        answer:
          "Yes. The Langtang Valley climbs gradually, has comfortable teahouses and is reached by road, so there is no flight to be delayed. It reaches 3,870 m at Kyanjin Gompa, with higher viewpoints as optional day hikes.",
      },
      {
        question: "Can I trek in Langtang in winter?",
        answer:
          "Yes. The Langtang Valley stays open through winter, with cold nights and clear days. The high crossings, such as the Ganja La and the Laurebina La beyond Gosaikunda, can be closed by snow.",
      },
    ],
  },
  {
    region: "Manaslu Region",
    slug: "manaslu-region",
    label: "Manaslu Region",
    h1: "Manaslu Region Treks",
    title: "Manaslu Region Treks: Manaslu Circuit & Tsum Valley",
    description: "Manaslu region treks: the Manaslu Circuit over the Larkya La, the Tsum Valley, Rupina La, Serang Gompa and Lower Manaslu, with itineraries and prices.",
    lead: "A restricted region around the world's eighth-highest mountain.",
    body: `
<p>The Manaslu region wraps around Manaslu (8,163 m), the eighth-highest mountain in the world, east of the Annapurnas. It is a restricted area: every trek here needs a restricted-area permit, at least two trekkers and a licensed guide, which keeps the numbers far below those on the Annapurna Circuit.</p>
<p>The <a href="/treks/manaslu-circuit-trek">Manaslu Circuit</a> starts from Machha Khola, a day's drive from Kathmandu, and follows the Budhi Gandaki gorge up into Tibetan Buddhist villages at Samagaun and Samdo before crossing the <strong>Larkya La</strong> (5,106 m) and descending to Dharapani on the Annapurna side. The <a href="/treks/larke-pass-trek">Larke Pass trek</a> is a version of the same crossing. The <a href="/treks/tsum-valley-trek">Tsum Valley</a>, a side valley that opened to trekkers only in 2008, is a quieter Buddhist valley of monasteries and nunneries, and the <a href="/treks/tsum-valley-and-manaslu-circuit-trek">Tsum Valley and Manaslu Circuit</a> combines both.</p>
<p>Away from the circuit, the <a href="/treks/rupina-la-pass-trek">Rupina La</a> crosses from Barpak into the upper Budhi Gandaki on a camping route, <a href="/treks/serang-gompa-trek">Serang Gompa</a> visits a remote monastery, and the <a href="/treks/lower-manaslu-trek">Lower Manaslu trek</a> stays in the Gurung hill country of Gorkha below 3,000 m.</p>
<p>Besides the restricted-area permit, the circuit needs the Manaslu Conservation Area permit and, for the descent, the Annapurna Conservation Area permit; all are included. The seasons are October to November and March to May. The road up the Budhi Gandaki is subject to landslides in and after the monsoon, so we check its condition before every departure.</p>`,
    faqs: [
      {
        question: "Is the Manaslu Circuit harder than the Annapurna Circuit?",
        answer:
          "Slightly. The Larkya La (5,106 m) is lower than the Thorong La (5,416 m), but the Manaslu Circuit has fewer roads, simpler lodges and longer stages. Our comparison of the two goes through the differences.",
      },
      {
        question: "Can I trek the Manaslu Circuit alone?",
        answer:
          "No. Manaslu is a restricted area, so the permit is issued only to groups of at least two trekkers with a licensed guide, arranged by a registered trekking company. If you are travelling alone, ask us and we will try to pair you with another departure.",
      },
      {
        question: "How long is the Manaslu Circuit trek?",
        answer:
          "Our Manaslu Circuit takes 13 days from Kathmandu, and the Tsum Valley and Manaslu Circuit combined takes 18.",
      },
    ],
  },
  {
    region: "Mustang Region",
    slug: "mustang-region",
    label: "Mustang Region",
    h1: "Mustang Treks",
    title: "Mustang Treks: Upper Mustang, Lower Mustang & Muktinath",
    description: "Mustang treks from Pokhara: Upper Mustang to Lo Manthang, Lower Mustang, Jomsom and Muktinath, plus the Saribung and Teri La crossings, with prices.",
    lead: "The rain-shadow kingdom of Lo, beyond the Himalaya.",
    body: `
<p>Mustang lies north of the main Himalayan range, in its rain shadow: a high desert of eroded cliffs, cave dwellings and walled villages that looks more like Tibet than Nepal. Because the monsoon rains barely reach it, Mustang is one of the few regions that can be trekked in June, July and August.</p>
<p>Most treks start with a short flight from Pokhara to <strong>Jomsom</strong>, or the drive up the Kali Gandaki. The <a href="/treks/jomsom-muktinath-trek">Jomsom Muktinath trek</a> and the <a href="/treks/lower-mustang-trek">Lower Mustang trek</a> visit Kagbeni and the temple at <strong>Muktinath</strong> (3,800 m), sacred to both Hindus and Buddhists, and need only the Annapurna Conservation Area permit.</p>
<p>Beyond Kagbeni lies <strong>Upper Mustang</strong>, the former Kingdom of Lo, which needs a restricted-area permit. The <a href="/treks/upper-mustang-trek">Upper Mustang trek</a> takes twelve days from Pokhara to reach the walled capital, <strong>Lo Manthang</strong>, with its fifteenth-century monasteries; it is timed by many trekkers for the Tiji festival in May. For experienced trekkers, the <a href="/treks/saribung-pass-trek">Saribung Pass</a> (6,042 m) and <a href="/treks/teri-la-pass-trek">Teri La</a> routes cross from Upper Mustang into the Nar Phu valley on glacier and camping trips.</p>
<p>Spring and autumn are the main seasons, and the monsoon months are good too. Mustang is cold and windy from December to February, when many lodges in Upper Mustang close. The Jomsom flights run in the morning, before the valley's strong afternoon wind.</p>`,
    faqs: [
      {
        question: "Can I trek in Mustang during the monsoon?",
        answer:
          "Yes. Mustang lies in the rain shadow of the Annapurna and Dhaulagiri ranges and gets little rain from June to September, which makes Upper Mustang one of the best monsoon treks in Nepal. Flights to Jomsom can still be delayed by cloud lower down.",
      },
      {
        question: "What is the difference between Upper and Lower Mustang?",
        answer:
          "Lower Mustang, around Jomsom, Kagbeni and Muktinath, needs only the Annapurna Conservation Area permit and can be visited in five to seven days. Upper Mustang, north of Kagbeni, is a restricted area with a separate permit, and reaching Lo Manthang takes about twelve days from Pokhara.",
      },
      {
        question: "How high does the Upper Mustang trek go?",
        answer:
          "Lo Manthang stands at about 3,840 m, and the trail crosses several passes of around 4,000 m. The altitude is moderate compared with Everest or the Annapurna Circuit.",
      },
    ],
  },
  {
    region: "Dolpo Region",
    slug: "dolpo-region",
    label: "Dolpo Region",
    h1: "Dolpo Treks",
    title: "Dolpo Treks: Phoksundo Lake, Lower & Upper Dolpo",
    description: "Dolpo treks in Nepal's remote west: Shey Phoksundo Lake, Lower Dolpo, Upper Dolpo and the Jomsom to Dolpo crossing, with itineraries and prices.",
    lead: "Nepal's most remote trekking region, behind the Dhaulagiri range.",
    body: `
<p>Dolpo is a high, dry region in the far north-west of Nepal, cut off from the rest of the country by passes over 5,000 m. Its villages follow the Bön and Buddhist traditions of western Tibet, and parts of it opened to foreigners only in 1989; Peter Matthiessen's <em>The Snow Leopard</em> and the film <em>Himalaya</em> made it famous.</p>
<p>Treks begin with flights from Kathmandu to Nepalgunj and on to the airstrip at Juphal. The <a href="/treks/shey-phoksundo-lake-trek">Shey Phoksundo Lake trek</a> follows the Suli Gad gorge to <strong>Phoksundo Lake</strong> (3,611 m), a deep turquoise lake in Shey Phoksundo National Park, with Ringmo village on its shore. The <a href="/treks/lower-dolpo-trek">Lower Dolpo trek</a> makes a circuit over the Numa La and Baga La passes; the <a href="/treks/upper-dolpo-trek">Upper Dolpo trek</a> continues north to Shey Gompa and the villages around Saldang, a journey of more than three weeks with a full camping crew. The <a href="/treks/jomsom-dolpo-trek">Jomsom to Dolpo trek</a> crosses into the region from Mustang.</p>
<p>Lower and Upper Dolpo each need a restricted-area permit (Upper Dolpo's is one of the most expensive in Nepal), plus the national park permit; all are included. Like Mustang, Dolpo lies in the rain shadow, so the summer months are a good time to go, while snow closes the high passes in winter. Lodges are few, and most nights beyond Phoksundo are spent in tents.</p>`,
    faqs: [
      {
        question: "How do you get to Dolpo?",
        answer:
          "By two flights: Kathmandu to Nepalgunj, then Nepalgunj to Juphal, a small airstrip in Dolpa district. Both are included in our Dolpo treks, along with a night in Nepalgunj.",
      },
      {
        question: "Do Dolpo treks need special permits?",
        answer:
          "Yes. Lower Dolpo and Upper Dolpo are restricted areas with their own permits, which require at least two trekkers and a licensed guide, and the Shey Phoksundo National Park permit is needed as well. All of them are included in the price.",
      },
      {
        question: "Is Dolpo a camping trek?",
        answer:
          "Partly. There are simple lodges as far as Phoksundo Lake, but Lower and Upper Dolpo beyond it are camping treks with a cook and support crew, which is included in the price.",
      },
    ],
  },
  {
    region: "Kanchenjunga Region",
    slug: "kanchenjunga-region",
    label: "Kanchenjunga Region",
    h1: "Kanchenjunga Treks",
    title: "Kanchenjunga Treks: North & South Base Camp, Circuit",
    description: "Kanchenjunga treks in far-east Nepal: North Base Camp at Pangpema, South Base Camp at Oktang and the full Kanchenjunga Circuit, with prices.",
    lead: "The third-highest mountain on Earth, on Nepal's eastern border.",
    body: `
<p>Kanchenjunga (8,586 m), the third-highest mountain in the world, stands on the border between Nepal and Sikkim in the far east of the country. The treks to its base camps are long, remote and beautiful, through Limbu and Rai villages, cardamom fields and rhododendron forest below and glacier valleys above, and they see a fraction of the trekkers on the Everest trails.</p>
<p>The journey starts with a flight from Kathmandu to Bhadrapur and a long drive to Taplejung. The <a href="/treks/kanchenjunga-north-base-camp-trek">North Base Camp trek</a> follows the Tamur and Ghunsa rivers to <strong>Pangpema</strong> (5,143 m), facing the north face of Kanchenjunga. The <a href="/treks/kanchenjunga-south-base-camp-trek">South Base Camp trek</a> climbs to <strong>Oktang</strong> below the Yalung Glacier, and the <a href="/treks/kanchenjunga-circuit-trek">Kanchenjunga Circuit</a> links both base camps over the Sele La and Mirgin La passes in nineteen days.</p>
<p>The region is restricted: the permit requires at least two trekkers and a licensed guide, and the Kanchenjunga Conservation Area permit is needed too, both included. Teahouses now stand along the main routes, though they are simpler than those on the popular trails. October to November and April to May are the seasons; the region is wetter than the west, so the monsoon is best avoided.</p>`,
    faqs: [
      {
        question: "How long is the Kanchenjunga trek?",
        answer:
          "Our South Base Camp trek takes 9 days, the North Base Camp trek 12 and the full Kanchenjunga Circuit 19, each from Kathmandu to Kathmandu.",
      },
      {
        question: "Are there teahouses on the Kanchenjunga trek?",
        answer:
          "Yes, along the main routes to both base camps, though they are basic and far apart in places. Our itineraries are planned around them.",
      },
      {
        question: "Is Kanchenjunga a restricted area?",
        answer:
          "Yes. The Kanchenjunga restricted-area permit is issued only to groups of at least two trekkers with a licensed guide, alongside the conservation area permit. Both are included in our price.",
      },
    ],
  },
  {
    region: "Rolwaling Region",
    slug: "rolwaling-region",
    label: "Rolwaling Region",
    h1: "Rolwaling Treks",
    title: "Rolwaling Treks: Rolwaling Valley, Tsho Rolpa & Tashi Lapcha",
    description: "Rolwaling treks between Langtang and Everest: the Rolwaling Valley, the glacial lake of Tsho Rolpa and the Tashi Lapcha pass, with itineraries and prices.",
    lead: "A hidden Sherpa valley below Gauri Shankar, west of the Khumbu.",
    body: `
<p>Rolwaling is a narrow valley between Langtang and Everest, below the twin summits of <strong>Gauri Shankar</strong> (7,134 m). Its Sherpa villages of Beding and Na sit in a deep trench of rock and ice, seen by only a few hundred trekkers a year.</p>
<p>The <a href="/treks/rolwaling-valley-trek">Rolwaling Valley trek</a> starts from the road at the edge of the Gaurishankar Conservation Area and follows the Tamakoshi and Rolwaling rivers up to Na, with the glacial lake of <strong>Tsho Rolpa</strong> (4,580 m) above it. The <a href="/treks/tsho-rolpa-trek">Tsho Rolpa trek</a> goes to the lake and back, one of the largest glacial lakes in Nepal and the site of an engineering project to lower its water level.</p>
<p>The <a href="/treks/tashi-lapcha-pass-trek">Tashi Lapcha pass trek</a> continues from Na over the Tashi Lapcha (5,755 m) into the Khumbu and down to Lukla. It is a serious crossing on glacier and rock, with fixed rope and rockfall risk, for trekkers with experience of crampons and an ice axe.</p>
<p>The valley needs the Gaurishankar Conservation Area permit and a restricted-area permit for the upper valley, and the Tashi Lapcha crossing the Everest region permits as well; all are included. October to November and April to May are the seasons. Lodges are few above the roadhead, so the higher days are camped.</p>`,
    faqs: [
      {
        question: "How hard is the Tashi Lapcha pass?",
        answer:
          "It is one of the hardest trekking passes in Nepal, at 5,755 m, with glacier travel, fixed rope and rockfall risk on the approach. It needs previous high-altitude trekking and confidence with crampons; our guides carry the rope and glacier equipment.",
      },
      {
        question: "Can I visit Tsho Rolpa without crossing the pass?",
        answer:
          "Yes. The Tsho Rolpa trek goes up the Rolwaling Valley to the lake and returns the same way, without any technical ground.",
      },
      {
        question: "Where does the Rolwaling Valley trek start?",
        answer:
          "From the road on the Tamakoshi river, about a day's drive east of Kathmandu; the transport is included in the price.",
      },
    ],
  },
  {
    region: "Dhaulagiri Region",
    slug: "dhaulagiri-region",
    label: "Dhaulagiri Region",
    h1: "Dhaulagiri Treks",
    title: "Dhaulagiri Treks: Dhaulagiri Circuit, Churen Himal & More",
    description: "Dhaulagiri region treks west of Pokhara: the Dhaulagiri Circuit over French Pass, Churen Himal Base Camp and the Guerrilla Trek, with prices.",
    lead: "Wild camping routes around the world's seventh-highest mountain.",
    body: `
<p>Dhaulagiri (8,167 m), the seventh-highest mountain in the world, rises just west of the Kali Gandaki, across the gorge from the Annapurnas. The treks around it start a short drive from Pokhara and are among the most demanding and least visited in Nepal.</p>
<p>The <a href="/treks/dhaulagiri-circuit-trek">Dhaulagiri Circuit</a> follows the Myagdi Khola to Dhaulagiri Base Camp, crosses the <strong>French Pass</strong> (5,360 m) into the Hidden Valley and descends over the Dhampus Pass to Marpha in the Kali Gandaki. It is a camping trek with several days on glacier and moraine, for fit trekkers with experience of altitude.</p>
<p>Further west, the <a href="/treks/churen-himal-base-camp-trek">Churen Himal Base Camp trek</a> climbs to the base of the westernmost peaks of the Dhaulagiri range through Magar villages, and the <a href="/treks/guerrilla-trek">Guerrilla Trek</a> follows the trails of Rukum and Rolpa, the heartland of Nepal's civil war, through the Dhorpatan Hunting Reserve. Both stay in homestays and camps rather than lodges.</p>
<p>October to November and April to May are the seasons; the high passes of the circuit close with snow in winter. The circuit needs the Annapurna Conservation Area permit for its eastern end, and the price includes every permit, the camping crew and the transport from Pokhara.</p>`,
    faqs: [
      {
        question: "Is the Dhaulagiri Circuit difficult?",
        answer:
          "Yes. It is graded difficult: it crosses two passes above 5,000 m, includes days on glacier and moraine, and camps above the tree line for most of a week. Previous experience of high-altitude trekking is strongly recommended.",
      },
      {
        question: "Are there teahouses on the Dhaulagiri Circuit?",
        answer:
          "Only on the lower days. From the Italian Base Camp to the Hidden Valley the trek is camped, with a cook and support crew included in the price.",
      },
      {
        question: "What is the Guerrilla Trek?",
        answer:
          "A community trail through Rukum and Rolpa in mid-western Nepal that follows routes used during the civil war of 1996 to 2006, with homestays in Kham Magar villages and views of the Dhaulagiri and Sisne ranges.",
      },
    ],
  },
  {
    region: "Far West Nepal",
    slug: "far-west-nepal",
    label: "Far West Nepal",
    h1: "Far West Nepal Treks",
    title: "Far West Nepal Treks: Rara Lake, Humla & Api Himal",
    description: "Treks in Nepal's far west: Rara Lake, the Humla Limi Valley, Api Himal Base Camp, Badimalika and Ramaroshan, with flights, permits and prices included.",
    lead: "The least-visited corner of the Nepal Himalaya.",
    body: `
<p>Nepal's far west, beyond Dolpo, is the part of the country fewest trekkers ever see. There are no famous peaks to draw crowds, few lodges and long journeys to the trailheads, and in return the trails pass through Thakuri and Khas villages, juniper and pine forest and high pastures where you may walk for days without meeting another group.</p>
<p>The <a href="/treks/rara-lake-trek">Rara Lake trek</a> reaches <strong>Rara</strong>, the largest lake in Nepal, at 2,990 m in Rara National Park, a deep blue lake ringed by forest. The <a href="/treks/humla-limi-valley-trek">Humla Limi Valley trek</a> starts from Simikot and follows an old salt-trade route along the Tibetan border into the restricted Limi Valley, on the road to Mount Kailash. The <a href="/treks/api-himal-base-camp-trek">Api Himal Base Camp trek</a> climbs to the foot of Api (7,132 m) in Darchula, in the corner where Nepal meets India and Tibet.</p>
<p>Shorter routes make good introductions to the region: the <a href="/treks/badimalika-trek">Badimalika trek</a> climbs to a hilltop temple and the grasslands around it, the goal of a pilgrimage each August, and the <a href="/treks/ramaroshan-lakes-trek">Ramaroshan Lakes trek</a> visits a plateau of lakes and meadows in Achham.</p>
<p>Access is by flights from Kathmandu to Nepalgunj or Dhangadhi, then on by smaller plane or jeep; all of it is included. Humla's Limi Valley needs a restricted-area permit, and most nights are camped or spent in simple homestays. October to November and April to May are the seasons.</p>`,
    faqs: [
      {
        question: "How do you reach the treks in far-west Nepal?",
        answer:
          "By a domestic flight from Kathmandu to Nepalgunj or Dhangadhi, then a mountain flight to Simikot or Talcha, or a jeep to the roadhead. The flights and transfers are included in each trek's price.",
      },
      {
        question: "Is Rara Lake worth the journey?",
        answer:
          "Yes, if you want a quiet trek with a remarkable destination. Rara is the largest lake in Nepal, surrounded by forest and national park, and sees only a few thousand visitors a year.",
      },
      {
        question: "Do far-west treks need special permits?",
        answer:
          "Most need only the national park or conservation area permit. Humla's Limi Valley is a restricted area, with a permit that requires at least two trekkers and a licensed guide. Every permit is included in the price.",
      },
    ],
  },
];
