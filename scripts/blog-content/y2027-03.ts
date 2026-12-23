import type { BlogContent } from "./build";
import { trekImage } from "./images";
import { source } from "./news-a";
import { DOT_FEES, GUIDES, SEASONAL, faq, fig, table } from "./y2027-kit";

/** 2027 series, March: Bisket Jatra, trekking in May, the Everest season, flying in Pokhara. */
export const y2027P03: BlogContent[] = [
  // ──────────────────────────────────────────────────────────────────
  {
    slug: "nepali-new-year-and-bisket-jatra-guide",
    title: "Nepali New Year and Bisket Jatra: Celebrating 2084 in Bhaktapur",
    cluster: SEASONAL,
    date: "2027-03-02",
    hero: {
      image: trekImage("bhaktapur-day-tour", "00-nyatapola-temple-in-the-taumadhi-square-49740557988"),
      alt: "The five-storey Nyatapola temple rising above Taumadhi Square in Bhaktapur.",
    },
    excerpt:
      "Nepal's year 2084 begins on Wednesday 14 April 2027. In Bhaktapur it arrives with chariots, a towering wooden pole and nine days of processions. What happens on each day of Bisket Jatra, where to stand safely and where to stay.",
    intro: [
      { p: "Nepal has its own calendar, and it runs about 57 years ahead of the one on your phone. The year 2084 begins on <strong>Wednesday 14 April 2027</strong>. In Kathmandu that means a public holiday and a long lunch. In Bhaktapur, half an hour to the east, it means Bisket Jatra." },
      { p: "For nine days the old city belongs to its gods. Two chariots several storeys high are dragged through brick lanes barely wide enough to take them, by hundreds of men on ropes. It is loud, moving, a little dangerous, and quite unlike anything else in the Nepali year." },
    ],
    sections: [
      {
        h2: "Bisket Jatra 2027: What Happens on Each Day",
        blocks: [
          { p: "The festival is fixed to the solar calendar, so it falls in the same part of April every year. In 2026 it ran from 10 to 18 April, and we expect the same dates in 2027. The local committee sets the hours, so treat this as a guide and confirm in Bhaktapur." },
          table(
            ["Expected date", "What happens", "Where"],
            [
              ["Saturday 10 April", "The chariot of Bhairavnath is pulled for the first time, with the upper and lower halves of the city hauling against each other", "Taumadhi Square, late afternoon"],
              ["Sunday 11 and Monday 12 April", "The chariots stay in the lower town while families visit with offerings", "Gahiti and nearby lanes"],
              ["Tuesday 13 April", "New Year's Eve. A tall wooden pole, the <em>lyasin dyo</em>, is hauled upright with ropes", "Lyasinkhel, the open ground in the lower town"],
              ["Wednesday 14 April", "New Year's Day. Worship through the day, then the pole is pulled down and the new year has begun", "Lyasinkhel, late afternoon"],
              ["Thursday 15 April", "Sindur Jatra: dozens of palanquins and clouds of orange vermilion powder", "Thimi, 20 minutes west of Bhaktapur, early morning"],
              ["Friday 16 to Sunday 18 April", "Processions of the city's goddesses, and the chariots return to Taumadhi", "Across the old city"],
            ],
            "Dates follow the 2026 pattern. Times change from year to year.",
          ),
        ],
      },
      {
        h2: "The Story of the Snakes",
        blocks: [
          { p: "The festival's name is usually explained as the death of the serpent. The legend tells of a princess whose every husband died on the wedding night. A prince who had been warned stayed awake with his sword drawn. In the dark two thin threads slipped from her nostrils and swelled into snakes. He killed them, lived, and the city celebrated." },
          { p: "The two long cloth banners that hang from the pole on New Year's Eve stand for those snakes. When the pole falls, the danger is over and the year can start." },
        ],
      },
      {
        h2: "Where to Stand, and Where Not To",
        blocks: [
          { p: "The chariots weigh several tonnes, have wooden wheels taller than a child, and no brakes. People have been hurt and killed under them. You can watch closely and stay safe if you follow a few rules." },
          {
            ul: [
              "<strong>Get above it.</strong> The cafés with balconies around Taumadhi are the best seats in the city. Reserve a table a day ahead.",
              "<strong>Never stand downhill of a moving chariot</strong>, or between it and a wall.",
              "<strong>Stay clear of the ropes.</strong> When they go tight, they sweep the whole street.",
              "<strong>Arrive by two.</strong> By four the lanes into the square are blocked solid.",
              "<strong>Watch the pole from the edge of the ground</strong>, well outside the length of its fall.",
              "<strong>Leave at once if stones or bricks are thrown.</strong> The tug-of-war between the two halves of the city sometimes gets out of hand.",
            ],
          },
          fig(
            trekImage("bhaktapur-day-tour", "02-nyatapola-temple-in-the-bhaktapur-durbar-sqr-49737973468"),
            "The tiered roofs of Nyatapola temple above the brick buildings of Bhaktapur.",
            "Nyatapola and Taumadhi Square, where the chariot of Bhairavnath begins and ends its journey. Archive photograph.",
          ),
        ],
      },
      {
        h2: "The Quieter Moments",
        blocks: [
          { p: "The chariots make the photographs, but the festival is mostly family life. On New Year's morning people queue to touch the pole and make offerings. Newar households cook feasts for married daughters who come home for the day. Small bands walk the lanes with drums and cymbals long after the crowds have gone." },
          { p: "Thimi is the other highlight. On the second morning of the year, neighbourhoods carry their gods on palanquins around the Balkumari temple, throwing vermilion until the air turns orange. Get there by seven, wear clothes you don't mind losing, and protect your camera as you would at [[post:holi-festival-nepal-guide|Holi]]." },
        ],
      },
      {
        h2: "New Year in the Rest of Nepal",
        blocks: [
          {
            ul: [
              "<strong>Kathmandu:</strong> a quiet holiday with concerts and full restaurants the night before. Museums and offices close.",
              "<strong>Pokhara:</strong> a street festival at Lakeside. Hotels fill with Nepali families, so book early.",
              "<strong>On the trail:</strong> short treks near Pokhara are packed with young Nepalis for the long weekend. Poon Hill at sunrise on New Year's Day is a party.",
              "<strong>In the hills:</strong> many villages hold fairs, with swings, archery and a great deal of food.",
            ],
          },
          { p: "Note that this is only one of Nepal's new years. The Himalayan communities celebrate [[post:lhosar-festival-nepal-guide|Lhosar]] in winter, and the Newars mark [[post:mha-puja-and-nepal-sambat-new-year|Nepal Sambat]] in autumn." },
        ],
      },
      {
        h2: "Staying in Bhaktapur",
        blocks: [
          { p: "Sleep inside the old city if you can. There are small guesthouses on and near the main squares, and they let you be there at dawn and after dark, when day visitors have left. Rooms for the festival go weeks ahead. Ask for one that does not face the chariot route if you want to sleep." },
          { p: "Foreign visitors pay an entry fee at the city gate. Keep your passport handy and ask for the ticket to be extended if you are staying more than a day; it costs nothing. Our [[post:bhaktapur-travel-guide|Bhaktapur travel guide]] covers the squares, the museums and the king curd." },
          { p: "From Kathmandu, allow 30 to 45 minutes by car, and much longer on festival afternoons, when roads around the city close. The [[trek:bhaktapur-day-tour|Bhaktapur day tour]] can be timed to the pole raising or the first chariot pull." },
          fig(
            trekImage("bhaktapur-day-tour", "01-bhaktapur-durbar-square-panorama-view"),
            "A wide view of Bhaktapur Durbar Square, with brick paving, stone columns and palace buildings.",
            "Bhaktapur Durbar Square, a few minutes' walk from the chariot route and far calmer. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Fitting It Into a Trip",
        blocks: [
          { p: "Mid-April is also the peak of the spring trekking season, and the two combine well. Watch the pole go up on the 13th and come down on the 14th, then leave for the hills on the 15th or 16th when the holiday crowds are coming home. Our guide to [[post:trekking-in-nepal-in-april|trekking in Nepal in April]] suggests routes." },
          { p: "If you have only a day or two, the [[trek:seven-world-heritage-kathmandu-day-tour|seven World Heritage Sites tour]] includes Bhaktapur. Send us your dates through the <a href=\"/contact\">contact page</a> and we will tell you which part of the festival you can catch." },
        ],
      },
    ],
    faqs: [
      faq("When is Nepali New Year in 2027?", "Wednesday 14 April 2027. It is the first day of the month of Baisakh and starts the year 2084 in the Bikram Sambat calendar."),
      faq("When is Bisket Jatra in 2027?", "We expect it to run from about Saturday 10 April to Sunday 18 April 2027, following the 2026 pattern. The biggest days are the first chariot pull, New Year's Eve and New Year's Day."),
      faq("Is Bisket Jatra the same as Biska Jatra?", "Yes. Bisket, Biska and Biskah are different spellings of the same Bhaktapur festival."),
      faq("Is Bisket Jatra safe to watch?", "From a balcony or the edge of a square, yes. The chariots are heavy and hard to control, and people have been killed, so never stand in front of one, beside a wall or near the ropes."),
      faq("Can visitors help pull the chariot?", "People do join the ropes, but we advise against it. The ropes jerk without warning, the ground is uneven and the crowd is dense."),
      faq("What should I see if I only have one day?", "The afternoon of 14 April, when the pole is pulled down to begin the new year. For pure spectacle, choose the first chariot pull at Taumadhi."),
      faq("What is Sindur Jatra in Thimi?", "A morning procession on the second day of the new year. Neighbourhoods carry their gods on palanquins and throw orange vermilion powder over everyone. It starts early and is largely over by mid-morning."),
      faq("Are shops and offices closed at Nepali New Year?", "Government offices, banks and many shops close on New Year's Day. Restaurants, hotels and tourist sites in Kathmandu and Pokhara mostly stay open and are busy."),
    ],
    relatedTreks: ["bhaktapur-day-tour", "seven-world-heritage-kathmandu-day-tour", "kathmandu-day-tour", "nepal-cultural-tour", "patan-day-tour"],
    tripsNote: "City and culture tours that can be timed to New Year week.",
    relatedPosts: ["bhaktapur-travel-guide", "holi-festival-nepal-guide", "nepal-festival-calendar", "trekking-in-nepal-in-april", "buddha-jayanti-in-nepal-guide", "indra-jatra-kathmandu-guide"],
    tags: ["nepali new year", "bisket jatra", "bhaktapur", "festivals", "nepal in april"],
    meta: {
      title: "Nepali New Year 2084 and Bisket Jatra 2027: A Guide",
      description: "Nepali New Year is on 14 April 2027. A day-by-day guide to Bisket Jatra in Bhaktapur: the chariots, the pole, where to stand safely and where to stay.",
      keywords: "Bisket Jatra 2027, Nepali New Year 2084, Biska Jatra Bhaktapur, Nepali New Year date, Sindur Jatra Thimi, Bhaktapur festival, Nepal April festival",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "trekking-in-nepal-in-may",
    title: "Trekking in Nepal in May: Warm Trails, Haze and the Last Dry Weeks",
    cluster: SEASONAL,
    date: "2027-03-09",
    hero: {
      image: trekImage("nar-phu-valley-trek", "05-bridge-in-manang"),
      alt: "A footbridge across a river in the high, dry Manang valley.",
    },
    excerpt:
      "May is the last month of spring trekking in Nepal. The high trails are warm, the crowds thin out week by week, and showers build from the second half. Which regions stay clear longest, which to leave for autumn, and how to plan around the haze.",
    intro: [
      { p: "May is a month of two halves. Until about the 15th it feels like April with fewer people: warm days, open passes, and clear mornings up high. After that the air grows heavy, cloud arrives earlier each day, and by the last week the monsoon is on its way." },
      { p: "It is a better month than its reputation, provided you go high or go north. The mistake people make in May is choosing a low trail." },
    ],
    sections: [
      {
        h2: "May Weather, Week by Week",
        blocks: [
          table(
            ["Period", "What to expect", "Best use"],
            [
              ["1 to 10 May", "Settled mornings, short afternoon showers, hazy lowlands", "Any high route, including the big passes"],
              ["11 to 20 May", "Showers most afternoons, a few thunderstorms, warm nights below 3,000 m", "Everest, Manang, Mustang"],
              ["21 to 31 May", "Cloud by mid-morning in the hills, humid valleys, first leeches in the forest", "The rain shadow: Upper Mustang, Nar Phu, Dolpo"],
            ],
            "The monsoon normally reaches eastern Nepal around the second week of June, and the west some days later.",
          ),
          { p: "Temperatures are the kindest of the year at altitude. Expect 15 to 20 °C at 3,000 m by day and nights just above freezing. At 5,000 m it still drops to about -5 °C before dawn. Below 1,500 m it is hot, often over 30 °C, and walking at midday is miserable." },
        ],
      },
      {
        h2: "About the Haze",
        blocks: [
          { p: "People worry about rain in May, and should worry more about dust. Dry fields, forest fires and still air fill the lower valleys with haze from mid-April until the first good rain. From Pokhara or Nagarkot you may not see the mountains for days." },
          { p: "Haze sits low. Above about 3,500 m the sky is usually clean, particularly early in the day. A thunderstorm also washes the air, and the morning after one is often the best of the month. So a trek that climbs quickly gives you views, and a viewpoint tour may not." },
        ],
      },
      {
        h2: "The Best Treks for May",
        blocks: [
          { h3: "Everest Base Camp: summit season" },
          { p: "Most Everest summits happen between about 10 and 25 May. Trekkers on the [[trek:everest-base-camp-trek|Everest Base Camp trek]] share the lodges with returning climbers and hear the news as it happens. The trail is quieter than in April, especially after the 10th. Lukla flights suffer more cloud delays as the month goes on, so keep two spare days. Our article on [[post:everest-climbing-season-2027-explained|how the Everest season works]] tells you what you will be looking at." },
          fig(
            trekImage("everest-base-camp-trek-with-gokyo-lakes-and-cho-la-pass", "00-everest-from-kala-patthar"),
            "A trekker above a glacier at dawn, with Everest on the skyline.",
            "Everest before sunrise. In May the summit teams are at work behind that skyline. Archive photograph.",
          ),
          { h3: "Upper Mustang: just coming into season" },
          { p: "North of the main range the rain clouds run out. The [[trek:upper-mustang-trek|Upper Mustang trek]] is good from April right through to October, and May is ideal: green barley in the villages, warm sun, cool nights. The afternoon wind in the Kali Gandaki valley is strong, so walk early. The three-day Tiji festival in Lo Manthang is expected in the first days of June in 2027; the monastery confirms the dates." },
          { h3: "Nar Phu: the quiet one" },
          { p: "The [[trek:nar-phu-valley-trek|Nar Phu Valley trek]] leaves the Annapurna Circuit at Koto and climbs to two stone villages near the Tibetan border. It takes 12 days and crosses the Kang La at 5,320 m. In May the pass is normally free of deep snow and you may share it with nobody." },
          { h3: "Annapurna Circuit: early May only" },
          { p: "The [[trek:annapurna-circuit-trek|Annapurna Circuit]] works well if you start in the first few days of the month. The lower valley is hot, so we drive as far as we can and walk from higher up. By the time you reach Manang, the climate is dry again." },
          { h3: "Shey Phoksundo: the lake in Lower Dolpo" },
          { p: "Snow has usually left the approach by early May, and the rains arrive late and lightly. The [[trek:shey-phoksundo-lake-trek|Shey Phoksundo trek]] is ten days, with flights through Nepalgunj." },
        ],
      },
      {
        h2: "What We Would Not Choose in May",
        blocks: [
          {
            ul: [
              "<strong>Poon Hill and Mardi Himal after the 15th.</strong> Hot below, cloudy on top, and the flowers are finished.",
              "<strong>Annapurna Base Camp late in the month.</strong> Afternoon storms are heavy in the narrow valley.",
              "<strong>Any trek whose main reward is a distant panorama</strong> from below 3,500 m.",
              "<strong>Low cultural trails.</strong> Heat and humidity make them hard work.",
            ],
          },
          { p: "If those are the treks you want, wait. They are far better [[post:trekking-in-nepal-in-october|in October]]." },
        ],
      },
      {
        h2: "How to Walk Well in May",
        blocks: [
          {
            ul: [
              "<strong>Start at six and finish by one.</strong> Showers and wind come in the afternoon.",
              "<strong>Drink more than you think you need.</strong> Three to four litres a day on warm sections.",
              "<strong>Pack for both ends:</strong> a thin shirt for 28 °C and a down jacket for -5 °C.",
              "<strong>Bring a proper rain jacket and pack cover</strong>, and dry bags for your sleeping bag and electronics.",
              "<strong>Watch the sky for thunder.</strong> Get off ridges and passes before noon.",
              "<strong>Expect good prices.</strong> Lodges have room, and in the second half of the month some offer discounts.",
            ],
          },
          { p: "Our article on [[post:monsoon-trekking-in-nepal-what-it-is-like|what monsoon trekking is really like]] is worth reading if your dates run into June." },
        ],
      },
      {
        h2: "Festivals and Dates to Know",
        blocks: [
          {
            ul: [
              "<strong>20 May: Buddha Jayanti</strong>, the Buddha's birthday, at Lumbini, Boudhanath and Swayambhunath. See our [[post:buddha-jayanti-in-nepal-guide|Buddha Jayanti guide]].",
              "<strong>29 May: Everest Day</strong>, the anniversary of the first ascent, with events in Kathmandu.",
              "<strong>About 1 to 3 June: Tiji</strong> in Lo Manthang.",
            ],
          },
          fig(
            trekImage("upper-mustang-trek-from-pokhara", "05-lomanthang-1"),
            "The walled town of Lo Manthang on its dry plain, with bare hills behind.",
            "Lo Manthang in Upper Mustang, where the rain shadow keeps the trails dry into summer. Archive photograph.",
          ),
          { p: "Tell us your dates in May through the <a href=\"/contact\">contact page</a>. If they fall in the last ten days, we will almost certainly point you north." },
        ],
      },
    ],
    faqs: [
      faq("Is May a good time to trek in Nepal?", "Yes for high and northern routes, especially in the first half. Everest, Manang, Nar Phu and Upper Mustang all work well. Low trails are hot and hazy."),
      faq("Does it rain a lot in May?", "Short afternoon showers are common and grow more frequent as the month goes on. Most mornings are dry. Steady rain normally waits for the monsoon in June."),
      faq("Can I trek to Everest Base Camp in May?", "Yes. The first three weeks are the best part. The trail is quieter than in April and you see the climbing season at its height. Allow two spare days for Lukla flights."),
      faq("Are the mountains visible in May?", "From above about 3,500 m, usually in the morning. From Pokhara, Nagarkot and other low viewpoints, haze often hides them until rain clears the air."),
      faq("Are there leeches in May?", "Only a few, in damp forest below about 2,500 m and mostly in the last week. The real leech season is mid-June to September."),
      faq("How hot is it in May?", "Above 30 °C in the lowlands, about 28 °C in Kathmandu and Pokhara, and 15 to 20 °C at 3,000 m. Nights at 5,000 m still fall to about -5 °C."),
      faq("Which trek is best in late May?", "Upper Mustang. It lies in the rain shadow, so it stays mostly dry while the rest of the country clouds over. Nar Phu is a good second choice."),
      faq("Is May cheaper than April for trekking?", "Often slightly. Flights and permits cost the same, but lodges have space and international fares can drop once the main season ends."),
    ],
    relatedTreks: ["everest-base-camp-trek", "upper-mustang-trek", "nar-phu-valley-trek", "shey-phoksundo-lake-trek", "annapurna-circuit-trek"],
    tripsNote: "High and northern treks that are at their best in May.",
    relatedPosts: ["trekking-in-nepal-in-april", "everest-climbing-season-2027-explained", "upper-mustang-vs-nar-phu-vs-upper-dolpo", "monsoon-trekking-in-nepal-what-it-is-like", "best-time-to-visit-nepal-trekking-seasons"],
    tags: ["trekking in may", "spring trekking", "upper mustang", "nar phu", "everest base camp", "weather"],
    meta: {
      title: "Trekking in Nepal in May: Weather and the Best Routes",
      description: "Is May good for trekking in Nepal? Weather week by week, where the haze clears, which routes stay dry longest and which treks to save for autumn.",
      keywords: "trekking in Nepal in May, Nepal weather May, Everest Base Camp May, Upper Mustang May, Nar Phu trek, pre-monsoon trekking Nepal",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "everest-climbing-season-2027-explained",
    title: "Everest Season 2027 Explained: Permits, Rules and the Climbing Calendar",
    cluster: SEASONAL,
    date: "2027-03-16",
    hero: {
      image: trekImage("everest-expedition", "00-climbers-crossing-ladders-in-the-khumbu-icefall"),
      alt: "Climbers crossing ladders between blocks of ice in the Khumbu Icefall.",
    },
    excerpt:
      "How a spring on Everest unfolds, from the first ladders in the icefall to the summit window in May. What a permit costs in 2027, which rules changed, which are still only proposals, and what trekkers will see at base camp.",
    intro: [
      { p: "Every spring a small town appears on a glacier at 5,364 m, works towards a few days in May, and disappears again. This is how that season runs, what it costs to be part of it, and which of the much-reported new rules are actually in force." },
      { p: "It is written for two readers: climbers thinking about a future season, and trekkers who will walk past the whole thing this April and want to understand it." },
    ],
    sections: [
      {
        h2: "The 2027 Season, Month by Month",
        blocks: [
          table(
            ["When", "On the mountain", "What trekkers notice"],
            [
              ["Mid to late March", "The icefall team fixes ladders and rope through the Khumbu Icefall", "Yak trains and porters carrying loads up the valley"],
              ["Early to mid April", "Teams reach base camp. Each holds a <em>puja</em>, a blessing ceremony, before anyone climbs", "Busy lodges, tents spreading over the ice"],
              ["Mid April to early May", "Acclimatisation trips to Camp 1, Camp 2 and up to Camp 3", "Climbers coming down to Dingboche and Namche to rest"],
              ["First half of May", "Sherpa teams fix rope to the summit. Everyone watches the forecast", "A quieter camp, waiting"],
              ["About 10 to 25 May", "Summit windows: spells of light wind lasting one to four days", "News travels down the valley within hours"],
              ["End of May", "The icefall route closes and camps are cleared", "Everest Day on 29 May"],
            ],
            "Weather moves these dates by a week or more every year.",
          ),
          { p: "The reason for the timing is the jet stream. For most of the year it blows across the summit at over 150 km/h. In May it shifts north for a while, before the monsoon arrives, and the top becomes climbable. In some years that gives a dozen good days. In others it gives four, and everybody goes at once." },
        ],
      },
      {
        h2: "What a Permit Costs",
        blocks: [
          { p: `Nepal raised its climbing fees on 1 September 2025. For a foreign climber on the normal South Col route, the ${source(DOT_FEES, "Department of Tourism royalty")} is now USD 15,000 in spring, up from USD 11,000. Autumn is USD 7,500, and winter and the monsoon USD 3,750.` },
          { p: "The permit is one part of the bill. A full expedition also pays for a government liaison officer, the icefall route fee, rope fixing, a refundable rubbish deposit of USD 4,000, oxygen, insurance, food for two months and, above all, people. Our breakdown of [[post:cost-of-climbing-a-peak-in-nepal|what it costs to climb in Nepal]] sets it beside other peaks." },
        ],
      },
      {
        h2: "Which New Rules Are in Force?",
        blocks: [
          { p: "There has been a lot of confident reporting about this. Here is the position as we understand it at the time of writing." },
          table(
            ["Rule", "Status", "What it means"],
            [
              ["Higher royalty", "In force since 1 September 2025", "USD 15,000 for the normal route in spring"],
              ["No solo climbing on 8,000 m peaks", "In force", "At least one guide for every two climbers"],
              ["Shorter permits", "In force", "A spring permit now lasts 55 days, down from 75"],
              ["Carry out your waste", "In force", "Climbers must bring human waste down from the high camps"],
              ["A 7,000 m peak in Nepal first", "<strong>Proposed, not confirmed as law</strong>", "Part of a tourism bill that was still in parliament in 2026"],
            ],
          ),
          { p: `The last one matters most for planning. The upper house passed the bill in February 2026, and by July ${source("https://kathmandupost.com/money/2026/07/22/lawmakers-seek-tougher-everest-climbing-rules-with-263-amendments-to-tourism-bill", "members of the lower house had filed 263 amendments")}. Until it is passed and published, it doesn't bind anyone. But it is good advice whatever happens in parliament, and we would not take a climber to Everest who hadn't been high before. Our comparison of [[post:first-7000m-peak-in-nepal|first 7,000 m peaks]] covers the obvious candidates.` },
        ],
      },
      {
        h2: "How Crowded Will It Be?",
        blocks: [
          { p: `Spring 2026 set a record, with ${source("https://kathmandupost.com/money/2026/05/08/everest-season-sees-historic-permit-surge-testing-nepal-s-crowd-control-plans", "492 permits issued to foreign climbers")} on the Nepal side despite the higher price. Add at least one Sherpa for each climber and you have over a thousand people looking at the same forecast.` },
          { p: "Queues form at narrow points when many teams choose the same day. Good leaders deal with this by carrying enough oxygen to wait, by leaving early or late in the window, and by being willing to miss the first one. Ask any operator how many reserve days are in the plan. Our [[trek:everest-expedition|Everest expedition]] runs 51 days, with four of them held in reserve and one climbing Sherpa for each client." },
          fig(
            trekImage("everest-expedition", "02-everest-lhotse-nuptse-and-khumbu-glacier"),
            "Everest, Lhotse and Nuptse above the long grey tongue of the Khumbu Glacier.",
            "The Khumbu Glacier flowing down from Everest. Base camp sits on the ice at its first bend. Archive photograph.",
          ),
        ],
      },
      {
        h2: "What Trekkers Will See",
        blocks: [
          { p: "From mid-April to late May, base camp is a working camp of several hundred tents spread over more than a kilometre of rubble and ice. Trekkers are welcome at the edge of it, at the painted boulder where everyone takes a photograph." },
          {
            ul: [
              "<strong>Don't walk into an expedition's camp uninvited.</strong> These are people's homes for two months, and climbers are careful about infections before a summit attempt.",
              "<strong>You can't see the summit from base camp.</strong> For that you climb Kala Patthar, 5,545 m, usually at dawn or sunset.",
              "<strong>You can see the icefall</strong>, and on clear nights the line of headlamps moving through it.",
              "<strong>Lodges at Gorak Shep are full.</strong> Expect shared rooms and book through a guide.",
            ],
          },
          { p: "The [[trek:everest-base-camp-trek|Everest Base Camp trek]] takes 12 days. If you would like the season's atmosphere without the crowds, walk up in early May. By then most teams are waiting for the summit window and the April rush of trekkers has passed. See our guide to [[post:trekking-in-nepal-in-may|trekking in May]]." },
          fig(
            trekImage("everest-three-pass-trek", "01-kala-patthar-26-everest-lhotse-2007-gje"),
            "The black pyramid of Everest between its neighbours, seen from Kala Patthar.",
            "Kala Patthar gives trekkers the view of the summit that base camp doesn't. Archive photograph.",
          ),
        ],
      },
      {
        h2: "If You Want to Climb It One Day",
        blocks: [
          { p: "Start with the steps, not the summit. A 6,000 m peak such as [[trek:island-peak-climbing|Island Peak]] shows you whether you enjoy this. A steeper one builds rope skills. A 7,000 m expedition shows how your body behaves in week three. Many people discover on the way that they are happier at 6,500 m, and that is worth knowing before you spend the money." },
          { p: "We are happy to talk about it honestly, including whether you should. Write to us through the <a href=\"/contact\">contact page</a> with what you have climbed so far." },
        ],
      },
    ],
    faqs: [
      faq("When is the Everest climbing season in 2027?", "Teams reach base camp in early to mid April, and most summits happen between about 10 and 25 May. The route through the icefall closes at the end of May. A few teams also try in autumn."),
      faq("How much is an Everest permit in 2027?", "USD 15,000 per foreign climber for the normal route in spring, USD 7,500 in autumn and USD 3,750 in winter and the monsoon. These rates have applied since 1 September 2025."),
      faq("Do you have to climb a 7,000 m peak before Everest?", "It is part of a tourism bill that was still before parliament in 2026, and we have not seen it confirmed as law. We recommend the experience anyway. Ask us for the current position."),
      faq("Can you climb Everest without a guide?", "No. Nepal requires at least one guide for every two climbers on peaks above 8,000 m, and solo attempts are banned."),
      faq("How long does an Everest expedition take?", "Usually seven to eight weeks. Ours is 51 days from arrival in Kathmandu to departure, including acclimatisation trips and four reserve days."),
      faq("Can trekkers visit Everest Base Camp during the climbing season?", "Yes, in April and May it is at its busiest and most interesting. Stay at the edge of the camp unless a team invites you in."),
      faq("Why do climbers summit Everest in May?", "The jet stream moves north away from the summit for a short time before the monsoon, so the wind drops. Those calm spells are called summit windows."),
      faq("How many people climb Everest each year?", "Nepal issued 492 permits to foreign climbers in spring 2026, a record. With Sherpa staff, more than a thousand people were on the mountain. Some climbers also go from the Tibetan side."),
    ],
    relatedTreks: ["everest-expedition", "everest-and-lhotse-expedition", "everest-base-camp-trek", "island-peak-climbing", "himlung-himal-expedition"],
    tripsNote: "From watching the season to joining it.",
    relatedPosts: ["trekking-in-nepal-in-may", "first-7000m-peak-in-nepal", "cost-of-climbing-a-peak-in-nepal", "international-everest-day-nepal", "island-peak-to-ama-dablam-climbing-progression", "everest-base-camp-vs-gokyo-vs-three-passes"],
    tags: ["everest", "everest season 2027", "expedition", "permits", "everest base camp"],
    meta: {
      title: "Everest Season 2027: Dates, Permit Cost and Rules",
      description: "How the 2027 Everest season works: the climbing calendar, the USD 15,000 permit, which new rules are in force and what trekkers see at base camp.",
      keywords: "Everest season 2027, Everest permit cost 2027, Everest climbing rules, 7000m rule Everest, Everest summit window, Everest Base Camp April, Everest expedition Nepal",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "paragliding-ultralight-or-zip-flyer-pokhara",
    title: "Paragliding, Ultralight or Zip Flyer: Which Pokhara Flight Is for You?",
    cluster: GUIDES,
    date: "2027-03-23",
    hero: {
      image: trekImage("paragliding-in-pokhara", "05-pokhara-view-from-kaski-nepal"),
      alt: "A red paraglider high above Phewa Lake and the Pokhara valley.",
    },
    excerpt:
      "Pokhara offers three very different ways to leave the ground: half an hour under a paraglider, a dawn flight in a two-seat ultralight, or two minutes on a very steep zip line. Time in the air, views, fear, limits and weather compared.",
    intro: [
      { p: "People arrive in Pokhara knowing they want to fly, and then find there are three ways to do it. They are sold side by side on the same street and have almost nothing in common." },
      { p: "In short: paragliding is the most beautiful, the ultralight gets you closest to the mountains, and the Zip Flyer is the biggest fright. Here is the longer answer." },
    ],
    sections: [
      {
        h2: "The Three Flights Side by Side",
        blocks: [
          table(
            ["", "Tandem paragliding", "Ultralight", "Zip Flyer"],
            [
              ["Time in the air", "25 to 35 minutes", "15, 30 or 60 minutes", "Just under 2 minutes"],
              ["Starts from", "Sarangkot ridge", "Pokhara airport", "Sarangkot ridge"],
              ["Ends at", "Beside Phewa Lake", "The airport", "Hyangja, on the valley floor"],
              ["Best time of day", "Late morning to mid-afternoon", "First light", "Any dry, calm hour"],
              ["What you feel", "Floating, with gentle turns", "Cold wind, an engine, real flight", "Speed, about 120 km/h"],
              ["How frightening", "The first ten seconds", "Mild, once you are up", "The whole thing"],
              ["Mountain views", "Excellent", "The best of the three", "Excellent, if you remember to look"],
              ["Your effort", "Run a few steps", "None", "None"],
            ],
          ),
        ],
      },
      {
        h2: "Paragliding: The One We Would Pick First",
        blocks: [
          { p: "You are clipped in front of a pilot, take a few running steps down a grassy slope, and the ground goes away. There is no drop and no jolt. The pilot finds rising air, often by following the vultures, and circles up above the ridge. Phewa Lake lies below and Machhapuchhre stands to the north." },
          { p: "The [[trek:paragliding-in-pokhara|standard tandem flight]] lasts 25 to 35 minutes and lands beside the lake at Khapaudi. Many pilots offer a few spins at the end. Say yes only if you have a strong stomach." },
          fig(
            trekImage("paragliding-in-pokhara", "02-view-of-annapurna-south-and-machapuchare-from-sarangkot-nepa"),
            "Annapurna South and Machhapuchhre seen from the ridge at Sarangkot.",
            "The view from Sarangkot, where paragliders and the Zip Flyer both start. Archive photograph.",
          ),
          { p: "If you have flown before and want more, the [[trek:cross-country-paragliding-in-pokhara|cross-country flight]] stays up for one to three hours and covers thirty kilometres or more. It needs a good thermal day and a calm stomach." },
        ],
      },
      {
        h2: "Ultralight: The Closest Look at the Mountains",
        blocks: [
          { p: "An ultralight is a tiny two-seat aircraft with an open cockpit. You sit behind the pilot in a warm suit and helmet, talk over an intercom, and climb straight towards the Annapurnas. The [[trek:ultra-light-flight-in-pokhara|ultralight flight]] comes in three lengths." },
          {
            ul: [
              "<strong>15 minutes:</strong> a circuit of the lake and the city. Fun, but short.",
              "<strong>30 minutes:</strong> out towards the foothills, with Machhapuchhre ahead of you. The best value for most people.",
              "<strong>60 minutes:</strong> close to the high peaks, on a clear day the finest hour you can buy in Pokhara.",
            ],
          },
          { p: "It flies at dawn, when the air is smooth. The operation usually stops by mid-morning, so it leaves the rest of your day free." },
        ],
      },
      {
        h2: "Zip Flyer: Two Minutes You Will Not Forget",
        blocks: [
          { p: "The [[trek:zipline-in-pokhara-zip-flyer|Zip Flyer]] runs 1.8 km from Sarangkot to the valley floor, with a vertical drop of 600 m. You sit in a harness seat, a gate opens, and you are doing 120 km/h before you have finished breathing in. Two riders can go side by side on parallel lines." },
          { p: "There is no skill and no waiting for thermals, and since you are attached to a cable the whole way, some nervous people find it easier than running off a hill. Others disagree strongly." },
          fig(
            trekImage("zipline-in-pokhara-zip-flyer", "02-pokhara-sarangkot-12-sonnenaufgang-2015-gje"),
            "Sunrise over the valley and hills seen from Sarangkot.",
            "Sunrise from Sarangkot. An early visit here fits well before a flight later in the morning. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Age and Weight Limits",
        blocks: [
          { p: "Limits come from the equipment, and each operator sets its own. As a broad guide, tandem flights and zip lines suit people from about 35 kg to about 100 kg, and cross-country paragliding has a minimum age of 16 with a weight range of 35 to 95 kg." },
          { p: "Younger children fly tandem with some operators when the wind is light and the pilot agrees. Tell us your ages and weights when you book, and we will confirm before you travel up the hill. Tell us too about pregnancy, recent surgery, or heart, back or neck problems, because all three flights exclude some of these. Our guide to [[post:nepal-adventure-activities-with-kids-and-teenagers|activities with children and teenagers]] has more." },
        ],
      },
      {
        h2: "Weather, Season and Timing",
        blocks: [
          {
            ul: [
              "<strong>October to early December</strong> has the clearest mountains and settled air. It is also the busiest.",
              "<strong>January and February</strong> are cold but often perfectly clear in the morning.",
              "<strong>March and April</strong> bring the strongest thermals and more haze as the weeks pass.",
              "<strong>June to September</strong>: few flights. Take a gap in the rain if you get one, and don't plan a trip around it.",
            ],
          },
          { p: "Every operator will cancel for wind, rain or poor visibility, and that is a good sign. Do your flight on the first clear day you have, not the last one before you leave. Paragliding hours have also been limited at times because of traffic at Pokhara's airport, so ask for the current slots." },
          { p: `Check licences as well. Nepal's aviation authority requires ${source("https://flightsafety.caanepal.gov.np/storage/app/media/Recreational%20Aviation/recreational-aviation-operator-certificate-requirements-raocr-2025.pdf", "an operator certificate and licensed tandem pilots")}. Our article on [[post:how-safe-are-adventure-sports-in-nepal|how safe adventure sports are in Nepal]] lists the questions to ask.` },
        ],
      },
      {
        h2: "Our Pick for You",
        blocks: [
          {
            ul: [
              "<strong>First time, any age, one flight only:</strong> paragliding.",
              "<strong>You didn't have time to trek:</strong> the 60-minute ultralight.",
              "<strong>Afraid of heights and determined to beat it:</strong> paragliding again. It feels calmer than it looks.",
              "<strong>Bored by scenery:</strong> the Zip Flyer, and then the [[trek:bungee-jump-in-kushma|bungee at Kushma]].",
              "<strong>Two flights in a day:</strong> ultralight at dawn, paragliding before lunch.",
            ],
          },
          { p: "Current prices are on each trip page. Tell us your dates through the <a href=\"/contact\">contact page</a> and we will book the slot and keep a spare morning for the weather." },
        ],
      },
    ],
    faqs: [
      faq("Is paragliding or the ultralight better in Pokhara?", "Paragliding is quieter, gentler and longer for the money. The ultralight goes closer to the high mountains and flies at dawn. For one flight only, we suggest paragliding."),
      faq("How long is a paragliding flight in Pokhara?", "A standard tandem flight lasts 25 to 35 minutes. Cross-country flights last one to three hours, depending on the thermals."),
      faq("How fast is the Pokhara Zip Flyer?", "About 120 km/h. It is 1.8 km long with a 600 m vertical drop, and the ride lasts just under two minutes."),
      faq("Is there a weight limit for paragliding in Pokhara?", "Yes. It varies by operator and wing, and is broadly 35 to 100 kg. The cross-country flight is 35 to 95 kg. Tell us your weight when you book so we can confirm."),
      faq("What is the best time of day to fly?", "First light for the ultralight, when the air is smooth. Late morning to mid-afternoon for paragliding, which needs the sun to warm the slopes."),
      faq("What happens if the weather is bad?", "The flight is moved to later that day or the next clear morning if your plan allows, and refunded if there is no workable window."),
      faq("Will I feel sick?", "Some people do when a paraglider circles for a long time. Eat lightly, look at the horizon, and ask the pilot to skip the acrobatics. The ultralight and Zip Flyer rarely cause trouble."),
      faq("Can I take photos in the air?", "The pilot normally carries a camera on a pole and gives you the pictures, sometimes for a fee. Loose phones are not allowed on the Zip Flyer and are risky anywhere."),
    ],
    relatedTreks: ["paragliding-in-pokhara", "ultra-light-flight-in-pokhara", "zipline-in-pokhara-zip-flyer", "cross-country-paragliding-in-pokhara", "bungee-jump-in-kushma"],
    tripsNote: "Every way we can get you off the ground in Pokhara.",
    relatedPosts: ["pokhara-travel-guide", "how-safe-are-adventure-sports-in-nepal", "nepal-adventure-activities-for-non-trekkers", "nepal-adventure-activities-with-kids-and-teenagers", "things-to-do-in-pokhara-when-it-rains", "day-hikes-from-pokhara"],
    tags: ["pokhara", "paragliding", "ultralight", "zip flyer", "adventure"],
    meta: {
      title: "Paragliding, Ultralight or Zip Flyer in Pokhara?",
      description: "Three ways to fly in Pokhara compared: paragliding, ultralight and Zip Flyer. Time in the air, views, fear factor, weight limits, season and our pick.",
      keywords: "paragliding vs ultralight Pokhara, Pokhara Zip Flyer, paragliding in Pokhara, ultralight flight Pokhara, Pokhara adventure activities, Sarangkot paragliding",
    },
  },
];
