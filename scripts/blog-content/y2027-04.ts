import type { BlogContent } from "./build";
import { trekImage } from "./images";
import { source } from "./news-a";
import { DOT_FEES, GUIDES, SEASONAL, faq, fig, table } from "./y2027-kit";

/** 2027 series, 30 March to 20 April: rain-shadow treks, Buddha Jayanti, Langtang peaks, families. */
export const y2027P04: BlogContent[] = [
  // ──────────────────────────────────────────────────────────────────
  {
    slug: "upper-mustang-vs-nar-phu-vs-upper-dolpo",
    title: "Upper Mustang, Nar Phu or Upper Dolpo: Nepal's Rain-Shadow Treks Compared",
    cluster: GUIDES,
    date: "2027-03-30",
    hero: {
      image: trekImage("upper-mustang-photography-tour", "00-tsarang-monastery"),
      alt: "The red monastery at Charang in Upper Mustang, among eroded cliffs.",
    },
    excerpt:
      "North of the main Himalayan wall the monsoon barely arrives. Upper Mustang, Nar Phu, Upper Dolpo and Humla's Limi Valley all lie in that dry strip, and they suit very different people. Days, permits, comfort, difficulty and season side by side.",
    intro: [
      { p: "The Himalaya stops rain. Clouds rise from the south, hit a wall of mountains 7,000 to 8,000 m high, and leave very little for the other side. What lies behind is another country: bare hills in red and ochre, whitewashed villages, barley fields fed by snowmelt, and a culture that is Tibetan in language, food and faith." },
      { p: "Four treks go there. All need a special permit and a guide. Beyond that they have less in common than you might expect. This comparison should save you from booking the wrong one." },
    ],
    sections: [
      {
        h2: "The Four Treks at a Glance",
        blocks: [
          table(
            ["", "Upper Mustang", "Nar Phu", "Upper Dolpo", "Humla and Limi"],
            [
              ["Days", "12, from Pokhara", "12, from Kathmandu", "24", "18"],
              ["Highest point", "About 4,000 m", "5,320 m, Kang La", "5,360 m, Kang La (Dolpo)", "About 4,400 m on our route"],
              ["Nights", "Lodges throughout", "Simple lodges", "Mostly camping", "Camping about half the time, homestays the rest"],
              ["Getting there", "Flight or jeep to Jomsom", "Jeep to Dharapani", "Two flights, to Juphal", "Two flights, to Simikot"],
              ["Difficulty", "Moderate", "Challenging", "Demanding and very remote", "Challenging and remote"],
              ["Permit", "USD 50 per day", "USD 100 a week in autumn, USD 75 the rest of the year", "USD 500 for 10 days, then USD 50 a day", "USD 50 for 7 days, then USD 10 a day"],
              ["Best months", "April to October", "April to June, September to November", "Late May to September", "Late May to September"],
              ["People you will meet", "Some", "Few", "Almost none", "Almost none"],
            ],
            "Permit fees are per foreign trekker, set by the government and revised from time to time.",
          ),
        ],
      },
      {
        h2: "Upper Mustang: Culture, Comfort and Wide Skies",
        blocks: [
          { p: "The [[trek:upper-mustang-trek|Upper Mustang trek]] is the easiest of the four and, for many people, the most rewarding. You walk from Kagbeni to Lo Manthang, a walled town at 3,770 m that was the capital of a small kingdom until 2008. There are monasteries with 15th-century murals, cave houses cut into cliffs, and an old palace in the middle of town." },
          { p: `It also became better value. In November 2025 Nepal ${source("https://kathmandupost.com/money/2025/11/20/nepal-scraps-500-upper-mustang-trekking-fee-for-foreigners-sets-50-daily", "replaced the flat USD 500 permit with a fee of USD 50 per day")}. You still need an agency and a guide, but you no longer pay for ten days if you want six.` },
          { p: "The drawbacks are the road, which jeeps now drive all the way to Lo Manthang, and the wind, which blows hard up the valley every afternoon. A good guide knows the old trails on the other side of the river, and has you indoors by one." },
          fig(
            trekImage("upper-mustang-trek-from-pokhara", "01-choprang-gompa-lo-manthang-15377480134"),
            "A monastery built against bare hills near Lo Manthang in Upper Mustang.",
            "A gompa near Lo Manthang. The monasteries here are older than most of those in Kathmandu. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Nar Phu: The Best Short Adventure",
        blocks: [
          { p: "The [[trek:nar-phu-valley-trek|Nar Phu Valley trek]] turns off the busy Annapurna Circuit at Koto, enters a narrow gorge, and does not meet another road for a week. Phu, at 4,080 m, is a cluster of stone houses stacked on a hill like a fort. Nar sits higher still, among terraced fields and white stupas." },
          { p: "It is a proper mountain trek, with thin air and a real pass at the end. The Kang La, 5,320 m, gives one of the finest views of the Annapurnas from the north. You finish at Ngawal, back among lodges and hot showers." },
          { p: "Choose it if you have two weeks, are fit, and want wild country without camping." },
        ],
      },
      {
        h2: "Upper Dolpo: The Big One",
        blocks: [
          { p: "The [[trek:upper-dolpo-trek|Upper Dolpo trek]] is an expedition on foot. It lasts 24 days, starts with two flights and has no road out until the end. You pass the turquoise lake at Phoksundo, cross two passes above 5,000 m, stay at Shey Gompa below the Crystal Mountain, and walk through villages where yaks still carry salt and grain." },
          { p: "You camp most nights, with a cook and pack animals. If something goes wrong, help is days away or arrives by helicopter in good weather. It suits experienced trekkers who are comfortable being cold, dusty and out of contact, and who would be bored by a lodge." },
          fig(
            trekImage("upper-dolpo-trek", "01-turquoise-serenity-in-the-heart-of-the-himalayas-shey-phoksu"),
            "The deep turquoise water of Phoksundo Lake below steep cliffs.",
            "Phoksundo Lake, on day five of the Upper Dolpo trek. Archive photograph.",
          ),
          { p: "Short of time or money? The ten-day [[trek:shey-phoksundo-lake-trek|Shey Phoksundo trek]] reaches the lake and stays in Lower Dolpo, where the permit costs only USD 20 a week." },
        ],
      },
      {
        h2: "Humla and the Limi Valley: The Far Corner",
        blocks: [
          { p: "The [[trek:humla-limi-valley-trek|Humla and Limi Valley trek]] is in the far north-west, on the old trade route towards Mount Kailash. Three stone villages, Jang, Halji and Til, live much as they always have. Halji's monastery is about a thousand years old." },
          { p: "It is lower than Upper Dolpo, a week shorter and cheaper on permits. What it shares is the remoteness, and the flights through Nepalgunj that depend on the weather." },
        ],
      },
      {
        h2: "When to Go",
        blocks: [
          { p: "These are the treks to choose when the rest of Nepal is wet. From June to September the valleys are green with barley and buckwheat, and the high meadows are full of flowers. Expect a shower now and then rather than steady rain." },
          { p: "The catch is the journey. Flights to Jomsom, Juphal and Simikot leave from the wet side and are cancelled in cloud. Add two or three spare days in summer. Our guide to [[post:monsoon-trekking-in-nepal-where-to-go|where to trek in the monsoon]] covers this in detail." },
          { p: "One date to know: the [[post:tiji-festival-upper-mustang|Tiji festival]] in Lo Manthang, three days of masked dances, is expected around 1 to 3 June 2027. The monastery sets the dates by the Tibetan calendar, so confirm before you book flights." },
        ],
      },
      {
        h2: "Which One Is Yours?",
        blocks: [
          {
            ul: [
              "<strong>First time behind the mountains, or travelling with someone less fit:</strong> Upper Mustang.",
              "<strong>Two weeks and strong legs:</strong> Nar Phu.",
              "<strong>A month, and a wish to disappear:</strong> Upper Dolpo.",
              "<strong>You have done the others:</strong> Humla and Limi.",
              "<strong>On a tight budget:</strong> Nar Phu, or Shey Phoksundo.",
              "<strong>You want photographs of people and buildings:</strong> Upper Mustang, ideally at Tiji.",
            ],
          },
          { p: "All four need at least two trekkers on the permit. If you are alone, ask us through the <a href=\"/contact\">contact page</a> which departures you could join. The [[post:restricted-area-trekking-permits-in-nepal|restricted-area permit guide]] explains the paperwork, which we handle." },
        ],
      },
    ],
    faqs: [
      faq("Which is better, Upper Mustang or Upper Dolpo?", "Upper Mustang for culture, comfort and a two-week holiday. Upper Dolpo for wilderness, camping and high passes over nearly a month. Most people should do Mustang first."),
      faq("How much is the Upper Mustang permit now?", "USD 50 per person per day since November 2025. The old rule of USD 500 for the first ten days no longer applies. You also need the Annapurna conservation area permit."),
      faq("How much does the Upper Dolpo permit cost?", "USD 500 per person for the first ten days inside the restricted area and USD 50 for each day after that."),
      faq("Can I trek in the rain shadow on my own?", "No. All these areas require a licensed guide, a registered agency and at least two trekkers on the permit."),
      faq("What does rain shadow mean?", "Land behind a mountain range that receives very little rain because the mountains catch it first. Mustang, Dolpo and Nar Phu lie north of the Annapurna and Dhaulagiri ranges."),
      faq("Which of these treks has lodges?", "Upper Mustang has lodges throughout, and Nar Phu has simple ones. Upper Dolpo is mostly camping. Humla is a mix of camping and homestays."),
      faq("How high do these treks go?", "Upper Mustang reaches about 4,000 m. Nar Phu crosses the Kang La at 5,320 m, and Upper Dolpo crosses a pass at 5,360 m. The Limi Valley route tops out at about 4,400 m."),
      faq("Can I drive to Upper Mustang instead?", "Yes. A rough road reaches Lo Manthang, and jeep trips take about a week from Pokhara. You still need the restricted-area permit."),
    ],
    relatedTreks: ["upper-mustang-trek", "nar-phu-valley-trek", "upper-dolpo-trek", "humla-limi-valley-trek", "shey-phoksundo-lake-trek"],
    tripsNote: "The dry-side treks, from a comfortable week in Mustang to a month in Dolpo.",
    relatedPosts: ["monsoon-trekking-in-nepal-where-to-go", "restricted-area-trekking-permits-in-nepal", "tiji-festival-upper-mustang", "trekking-in-nepal-in-may", "monsoon-trekking-in-nepal-what-it-is-like", "off-the-beaten-path-treks-in-nepal"],
    tags: ["upper mustang", "nar phu", "upper dolpo", "humla", "restricted area", "comparison"],
    meta: {
      title: "Upper Mustang vs Nar Phu vs Upper Dolpo Compared",
      description: "Nepal's rain-shadow treks compared: Upper Mustang, Nar Phu, Upper Dolpo and Humla. Days, permit costs, lodges or camping, difficulty and best months.",
      keywords: "Upper Mustang vs Upper Dolpo, Nar Phu trek, rain shadow treks Nepal, Upper Mustang permit 2027, Limi Valley trek, restricted area treks Nepal",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "buddha-jayanti-in-nepal-guide",
    title: "Buddha Jayanti in Nepal: Lumbini, Boudhanath and Swayambhunath",
    cluster: SEASONAL,
    date: "2027-04-06",
    hero: {
      image: trekImage("buddhist-pilgrimage-tour-nepal", "00-boudhanath-buddhist-stup-panorama"),
      alt: "The white dome of Boudhanath stupa with strings of prayer flags under a wide sky.",
    },
    excerpt:
      "Buddha Jayanti, the birthday of the Buddha, falls on Thursday 20 May 2027. What happens at Lumbini, Boudhanath and Swayambhunath, what time to arrive, what to wear and how to visit respectfully in the heat of May.",
    intro: [
      { p: "On the full moon of the month of Baisakh, Buddhists remember three events at once: the birth of Siddhartha Gautama, his enlightenment, and his death. In 2027 it falls on <strong>Thursday 20 May</strong>, and it is a public holiday across Nepal." },
      { p: "Nepal has a special claim to the day, because the Buddha was born here, at Lumbini in the southern plains. But you don't have to go that far. Two of the great stupas of the Buddhist world stand in Kathmandu, a taxi ride apart." },
    ],
    sections: [
      {
        h2: "Three Places to Spend the Day",
        blocks: [
          table(
            ["", "Lumbini", "Boudhanath", "Swayambhunath"],
            [
              ["What it is", "The Buddha's birthplace", "One of the largest stupas in the world", "The hilltop stupa above the city"],
              ["Best hours", "Dawn, then after five", "Six to nine in the morning, and after dusk", "Dawn"],
              ["What you will see", "Pilgrims from across Asia, monks chanting under the Bodhi tree", "Processions, prayers and thousands of butter lamps", "Newar Buddhist families with offerings, long queues on the steps"],
              ["Crowds", "Large, spread over a big park", "Very large, moving in a circle", "Very large, on narrow stairs"],
              ["Temperature in May", "38 to 42 °C", "26 to 29 °C", "26 to 29 °C"],
            ],
          ),
        ],
      },
      {
        h2: "Lumbini: Where It Began",
        blocks: [
          { p: "The centre of the day is the Maya Devi Temple, built over the spot where the birth is said to have taken place. A stone pillar beside it was put up by the emperor Ashoka in 249 BC. Pilgrims arrive from Thailand, Sri Lanka, Myanmar, India and all over Nepal, each group with its own robes and its own way of chanting." },
          { p: "Officials hold a formal ceremony in the morning. The better hours are on either side of it. At first light the garden is cool, and people sit in silence by the pool. In the evening, lamps are lit along the brick ruins." },
          fig(
            trekImage("lumbini-tour", "00-maya-devi-temple-and-ashoka-pillar-lumbini-rupandehi-nepal"),
            "The white Maya Devi Temple and the Ashoka Pillar in the gardens at Lumbini.",
            "The Maya Devi Temple and the Ashoka Pillar at Lumbini. Archive photograph.",
          ),
          { p: "May is the hottest month in the plains, and this matters more than anything else you plan. Visit before nine and after five, rest indoors between, and drink constantly. Rooms are booked months ahead for this week. Our [[trek:lumbini-tour|three-day Lumbini tour]] adds Tilaurakot, the palace town where the Buddha grew up, and our [[post:lumbini-travel-guide|Lumbini travel guide]] covers the monasteries." },
        ],
      },
      {
        h2: "Boudhanath: The Easiest Place to Join In",
        blocks: [
          { p: "Boudhanath is where most visitors should go. The stupa stands in a ring of monasteries, shops and rooftop cafés, and the whole neighbourhood walks around it, always clockwise. On Buddha Jayanti the monasteries bring out large images of the Buddha and carry them through the crowd with horns and drums." },
          { p: "Stay for the evening. As it gets dark, families light butter lamps on the lower terraces, and the dome turns gold. You can light one yourself for a small donation. It is the kind of hour people remember long after they have forgotten the mountains." },
          fig(
            trekImage("kathmandu-day-tour", "04-a-view-of-boudhanath-premises-2017-31"),
            "The base of Boudhanath stupa with people walking around it.",
            "The path around Boudhanath. Join it clockwise and at the pace of the people in front. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Swayambhunath: Go at Dawn",
        blocks: [
          { p: "The stupa on the hill to the west of the city is sacred to the Newar people, the valley's original inhabitants. A flight of 365 steps leads up the eastern side. By eight on the festival morning it is almost impossible to move, so aim for half past five. You get the sunrise over the city, the smell of incense, and a hundred monkeys looking for breakfast." },
          { p: "If the steps are too much, a road reaches a car park on the southern side." },
        ],
      },
      {
        h2: "How to Behave",
        blocks: [
          {
            ul: [
              "<strong>Walk clockwise</strong> around stupas, and keep prayer wheels turning the same way.",
              "<strong>Cover your shoulders and knees.</strong> White or pale clothing is traditional, and cooler.",
              "<strong>Take off shoes and hats</strong> before entering a temple or monastery hall.",
              "<strong>Don't point your feet</strong> at a statue, a monk or another person when you sit.",
              "<strong>Ask before photographing</strong> anyone at prayer. Many halls do not allow cameras at all.",
              "<strong>Don't bring meat or alcohol.</strong> Many people eat only vegetarian food on this day.",
              "<strong>Give money to the donation box</strong>, not to people who press lamps or bracelets on you.",
            ],
          },
          { p: "Nobody will test your beliefs. Visitors are welcome at all three sites, and a quiet interest is all that is asked of you." },
        ],
      },
      {
        h2: "Practical Details for 20 May 2027",
        blocks: [
          {
            ul: [
              "<strong>Transport:</strong> roads around Boudhanath and Swayambhu close to traffic for part of the day. Walk the last kilometre.",
              "<strong>Offices and banks</strong> are closed. Restaurants and shops in tourist areas are open.",
              "<strong>Flights to Bhairahawa</strong>, the airport for Lumbini, take about 35 minutes and fill early for this week.",
              "<strong>Entry fees</strong> for foreigners apply at all three sites. Carry small notes.",
              "<strong>Weather:</strong> expect a possible thunderstorm late in the afternoon.",
            ],
          },
          { p: "The date follows the lunar calendar, and it matches Nepal's official holiday list for the year 2084. If a revised list appears we will update this page." },
        ],
      },
      {
        h2: "Building a Trip Around It",
        blocks: [
          { p: "With two days, see Swayambhunath at dawn and Boudhanath at dusk, and spend the hours between in [[trek:patan-day-tour|Patan]], whose Golden Temple is a working Buddhist monastery. With six, take the [[trek:buddhist-pilgrimage-tour-nepal|Buddhist pilgrimage tour]], which links the Kathmandu stupas, Lumbini and the hilltop monastery at Namobuddha." },
          { p: "Mid to late May also suits a high trek. Everest is in its [[post:everest-climbing-season-2027-explained|summit season]], and the monasteries at Tengboche and Pangboche mark the day too, on a smaller scale. See our guide to [[post:trekking-in-nepal-in-may|trekking in May]], or ask us through the <a href=\"/contact\">contact page</a> to combine the two." },
        ],
      },
    ],
    faqs: [
      faq("When is Buddha Jayanti in Nepal in 2027?", "Thursday 20 May 2027, the full moon day of the month of Baisakh. It is a public holiday."),
      faq("Is Buddha Jayanti the same as Vesak?", "It marks the same events. Countries use different names and sometimes slightly different dates. In Nepal it is also called Buddha Purnima or Swanya Punhi."),
      faq("Where is the best place to celebrate Buddha Jayanti in Kathmandu?", "Boudhanath, for its processions and evening butter lamps. Go to Swayambhunath at dawn as well if you can."),
      faq("Is it worth going to Lumbini in May?", "For pilgrims, yes. For others, know that it is around 40 °C and very busy. Visit early and late in the day, and book a hotel with air conditioning well ahead."),
      faq("Can non-Buddhists take part?", "Yes. You are welcome to walk around the stupas, light a lamp and watch the prayers. Dress modestly and follow what others do."),
      faq("How do I get to Lumbini from Kathmandu?", "A 35-minute flight to Bhairahawa and half an hour by road, or a drive of eight to nine hours. Lumbini also pairs well with Chitwan National Park."),
      faq("Are there entry fees on the festival day?", "Foreign visitors normally pay the usual entry fee at each site. Bring small notes in Nepali rupees."),
      faq("Was the Buddha born in Nepal or India?", "In Lumbini, in today's Nepal. The emperor Ashoka's pillar there records his visit to the birthplace in 249 BC. The Buddha's enlightenment and first teaching took place in what is now India."),
    ],
    relatedTreks: ["buddhist-pilgrimage-tour-nepal", "lumbini-tour", "kathmandu-day-tour", "patan-day-tour", "nepal-cultural-tour"],
    tripsNote: "Tours that visit Nepal's great Buddhist sites.",
    relatedPosts: ["lumbini-travel-guide", "nepal-festival-calendar", "kathmandu-valley-unesco-sites-guide", "where-to-meditate-in-kathmandu-before-a-trek", "trekking-in-nepal-in-may", "nepali-new-year-and-bisket-jatra-guide"],
    tags: ["buddha jayanti", "lumbini", "boudhanath", "swayambhunath", "festivals"],
    meta: {
      title: "Buddha Jayanti in Nepal 2027: Date, Lumbini and Boudha",
      description: "Buddha Jayanti is on 20 May 2027. What happens at Lumbini, Boudhanath and Swayambhunath, the best hours to go, what to wear and how to visit well.",
      keywords: "Buddha Jayanti 2027, Buddha Jayanti Nepal, Lumbini Buddha Jayanti, Boudhanath festival, Buddha Purnima 2027, Vesak Nepal, Swayambhunath",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "peak-climbing-in-langtang-near-kathmandu",
    title: "Climbing Near Kathmandu: Yala Peak, Naya Kanga and the Langtang Peaks Compared",
    cluster: GUIDES,
    date: "2027-04-13",
    hero: {
      image: trekImage("yala-peak-climbing", "00-yala-peak"),
      alt: "Snow slopes and rock ridges around Yala Peak in the Langtang valley.",
    },
    excerpt:
      "You can be standing at a Himalayan base camp a week after landing in Kathmandu, with no mountain flight to catch. Yala Peak, Naya Kanga and Langshisha Ri compared: height, slope, days, permits and which one fits your experience.",
    intro: [
      { p: "Most climbers go to the Khumbu, which means Lukla, and Lukla means weather. The Langtang valley has peaks too, and you reach it by road. It is a drive of seven to eight hours from Kathmandu to Syabrubesi, then three days on foot to Kyanjin Gompa at 3,870 m, with snow peaks on every side." },
      { p: "Three climbs start from there. One is for beginners, one is for people who want to learn, and one is for people who already know. All three fit in 15 to 17 days, including Kathmandu." },
    ],
    sections: [
      {
        h2: "The Langtang Peaks Side by Side",
        blocks: [
          table(
            ["", "Yala Peak", "Naya Kanga", "Langshisha Ri"],
            [
              ["Height", "5,520 m", "5,844 m", "6,427 m"],
              ["Character", "A snow walk in crampons", "A glacier, then a steep face", "A remote alpine climb"],
              ["Steepest ground", "Up to about 35°", "About 45°, with fixed rope", "45 to 50° for long stretches, on fixed rope"],
              ["Alpine grade", "F", "PD+ to AD-", "AD"],
              ["High camp", "5,000 m", "5,100 m", "5,400 m"],
              ["Summit day", "7 to 9 hours", "10 to 14 hours", "Long, on ground nobody else has prepared"],
              ["Trip length", "15 days", "16 days", "17 days"],
              ["Other climbers", "A few", "Rarely", "You will be alone"],
              ["For whom", "First summit ever", "Fit people who have worn crampons, or learn fast", "Climbers with a 6,000 m peak behind them"],
            ],
            "Grades and hours describe normal conditions on the usual routes.",
          ),
        ],
      },
      {
        h2: "Yala Peak: A First Himalayan Summit",
        blocks: [
          { p: "Yala is a broad, gentle dome north-east of Kyanjin Gompa. You walk up through yak pastures to a high camp at 5,000 m, practise with crampons and axe the afternoon before, and leave in the dark. The last hour is a snow slope and a short ridge, roped to your guide." },
          { p: "Nothing about it is technical. What makes it hard is the altitude, and the cold before sunrise. The reward is a view of Langtang Lirung, 7,227 m, and into Tibet to the north." },
          { p: "The [[trek:yala-peak-climbing|Yala Peak climb]] has a reserve day built in, so one bad morning doesn't cost you the summit. We recommend it to anyone who wonders whether climbing is for them." },
          fig(
            trekImage("yala-peak-climbing", "02-kyanjin-gompa-langtang"),
            "The lodges of Kyanjin Gompa below a wall of snow peaks.",
            "Kyanjin Gompa, high in the Langtang valley, the starting point for all three climbs. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Naya Kanga: A Real Climb",
        blocks: [
          { p: "Naya Kanga stands across the valley from Kyanjin and looks like a mountain should. From high camp there are about two hours of moraine and glacier, then four to five hours up a face that steepens to 45 degrees, with fixed rope on the headwall. A short exposed ridge leads to the top." },
          { p: "Strong hill walkers do learn on it, because the [[trek:naya-kanga-peak-climbing|Naya Kanga climb]] includes training at base camp. But you will enjoy it far more if you have worn crampons before. Think of it as similar to Island Peak, with fewer people and no Lukla flight." },
        ],
      },
      {
        h2: "Langshisha Ri: For People Who Want to Be Alone",
        blocks: [
          { p: "Langshisha Ri is at the far end of the valley, where the glaciers bend towards Tibet. Only a handful of parties attempt it in ten years. There is no fixed rope waiting, no line of camps and no one to follow." },
          { p: "You need solid experience: a 6,000 m summit, confidence on 50-degree snow and ice, and crevasse knowledge. In exchange, the [[trek:langshisha-ri-expedition|Langshisha Ri expedition]] gives you a true expedition in 17 days, at a fraction of the time and cost of a 7,000 m peak." },
          fig(
            trekImage("langshisha-ri-expedition", "00-mt-gangchempo-6387-m-kyanjin-gompa-lantang-valley-img-2731"),
            "The fluted snow pyramid of Gangchempo above the Langtang valley.",
            "Gangchempo, 6,387 m, stands beside the route towards Langshisha Ri. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Why Climb in Langtang?",
        blocks: [
          {
            ul: [
              "<strong>No flight.</strong> Bad weather at Lukla can cost you three days. Here you drive.",
              "<strong>Short approach.</strong> Three walking days bring you to Kyanjin, which has bakeries, warm lodges and a clinic in season.",
              "<strong>Good acclimatisation on the doorstep.</strong> Kyanjin Ri at 4,773 m and Tserko Ri at 4,984 m are day walks.",
              "<strong>Fewer people.</strong> Even in October you won't queue on a rope.",
              "<strong>Lower cost.</strong> No Lukla flight, and shorter staff contracts.",
            ],
          },
          { p: "The weak point is the road. The highway towards Syabrubesi is rough, closes after heavy rain, and lost bridges in the autumn 2026 floods. We check its condition before each departure. If you want the valley without the climbing, the [[trek:langtang-valley-trek|Langtang Valley trek]] takes eight days." },
        ],
      },
      {
        h2: "Permits and Season",
        blocks: [
          { p: `All three are below 6,500 m. For foreign climbers the ${source(DOT_FEES, "government royalty for that height")} is USD 350 in spring and USD 175 in the other seasons. Yala Peak has at times been treated as exempt; we include the permit in the price and confirm the current rule when you book. You also need the Langtang National Park entry permit. Our [[post:nma-peak-permits-and-fees|guide to peak permits]] explains the system.` },
          { p: "Climb from April to late May, or from October to mid-November. Spring brings more snow, which makes Naya Kanga's face easier. Autumn has clearer views and harder ice. Yala also works in late March, and it is one of the few peaks that make sense [[post:winter-climbing-in-nepal|in winter]] for well-equipped climbers." },
        ],
      },
      {
        h2: "If You Are Planning Late",
        blocks: [
          { p: "This is the part of Nepal we suggest to people who decide in April to climb in May. There are no flight seats to fight over, and crews can be organised quickly. We still need your passport details at least a week ahead for the permit, and proof of insurance that covers roped climbing to the height of your peak." },
          { p: "Tell us what you have done and how many days you have, through the <a href=\"/contact\">contact page</a>. For a wider view of the options, start with our [[post:peak-climbing-in-nepal-beginners-guide|beginner's guide to peak climbing]]." },
        ],
      },
    ],
    faqs: [
      faq("Which climbing peak is closest to Kathmandu?", "The Langtang peaks. Yala Peak, Naya Kanga and Langshisha Ri are reached by a drive of seven to eight hours and three to four days on foot."),
      faq("Is Yala Peak good for beginners?", "Yes. At 5,520 m, with slopes up to about 35 degrees and no technical climbing, it is one of the gentlest real summits in Nepal. You need good fitness and time to acclimatise."),
      faq("Is Naya Kanga harder than Yala Peak?", "Much harder. It is 5,844 m, crosses a glacier, steepens to about 45 degrees and has a fixed-rope headwall and an exposed ridge. Summit day can take 14 hours."),
      faq("Can I climb in Langtang without flying to Lukla?", "Yes, that is its great advantage. You drive from Kathmandu to Syabrubesi and walk from there."),
      faq("Do I need a permit for Yala Peak?", "Policy on Yala has varied over the years. We include the peak permit as the safe assumption, along with the Langtang National Park permit, and confirm the current rule when you book."),
      faq("How long does a Langtang climb take?", "15 days for Yala Peak, 16 for Naya Kanga and 17 for Langshisha Ri, counted from arrival in Kathmandu to departure."),
      faq("What is the best month to climb in Langtang?", "April, May, October and early November. Spring usually has better snow, and autumn has clearer skies."),
      faq("Can I combine Yala Peak and Naya Kanga?", "Yes. Yala makes excellent preparation, and both start from Kyanjin Gompa. Ask us for a combined plan of about three weeks."),
    ],
    relatedTreks: ["yala-peak-climbing", "naya-kanga-peak-climbing", "langshisha-ri-expedition", "langtang-valley-trek", "island-peak-climbing"],
    tripsNote: "Climbs and treks that start from the Langtang valley, by road.",
    relatedPosts: ["peak-climbing-in-nepal-beginners-guide", "nma-peak-permits-and-fees", "mera-peak-vs-island-peak", "fixed-rope-and-jumar-skills-for-nepal-peaks", "winter-climbing-in-nepal", "peak-climbing-gear-list"],
    tags: ["langtang", "yala peak", "naya kanga", "langshisha ri", "peak climbing"],
    meta: {
      title: "Langtang Peaks Compared: Yala, Naya Kanga, Langshisha",
      description: "Climb near Kathmandu with no Lukla flight. Yala Peak, Naya Kanga and Langshisha Ri compared by height, slope, days, permits and experience needed.",
      keywords: "Langtang peak climbing, Yala Peak climbing, Naya Kanga climbing, Langshisha Ri, climbing near Kathmandu, beginner peak Nepal, trekking peaks Langtang",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "nepal-adventure-activities-with-kids-and-teenagers",
    title: "Adventure Activities in Nepal With Kids and Teenagers: Ages, Limits and Safety",
    cluster: GUIDES,
    date: "2027-04-20",
    hero: {
      image: trekImage("chandragiri-cable-car-tour", "00-chandragiri-cable-car-hills"),
      alt: "Cable car gondolas climbing over forested hills at Chandragiri.",
    },
    excerpt:
      "What can a six-year-old do in Nepal, and what will impress a fifteen-year-old? Safaris, rafting, zip lines, cable cars and bungee sorted by age and nerve, with the limits operators set and the questions parents should ask.",
    intro: [
      { p: "Families often assume Nepal means trekking, and trekking means children complaining by day two. It doesn't have to. Between the jungle, the rivers and the hills around Pokhara there is enough to keep any age busy for two weeks without a single high pass." },
      { p: "Here is what works for whom. Limits are set by the equipment and by each operator, so treat the ages as a guide and give us your children's ages and weights before you book." },
    ],
    sections: [
      {
        h2: "What Works at Each Age",
        blocks: [
          table(
            ["Age", "Good choices", "Wait a few years for"],
            [
              ["Under 6", "Chandragiri cable car, boats on Phewa Lake, jeep safari in Chitwan, temple squares in short doses", "Anything with a harness"],
              ["6 to 9", "Canoe and jeep safari, easy day walks near Pokhara, caves, village homestays, a mountain flight", "Rafting beyond a gentle float"],
              ["10 to 12", "The zip line at Kushma (from 10, and 35 kg), gentle rafting in low water, sunrise at Sarangkot, short treks", "Bungee, cross-country paragliding"],
              ["13 to 15", "Class III rafting, tandem paragliding, Zip Flyer, Poon Hill or Mardi Himal", "Bungee, which starts at 16"],
              ["16 and over", "Everything, with a parent's signature for bungee until 18", "Nothing. They will want the lot"],
            ],
            "Weight matters as much as age. Many activities need at least 35 kg, whatever the birthday.",
          ),
        ],
      },
      {
        h2: "Safaris: The Best Place to Start",
        blocks: [
          { p: "If you do only one thing with children, make it the jungle. In [[trek:chitwan-national-park-tour-3-days|Chitwan National Park]] they can see wild rhinos on the first day, drift past crocodiles in a dugout canoe and visit a Tharu village in the evening. There is no altitude, the hotels have gardens and pools, and three days is the right length." },
          { p: "Two pieces of advice. Children must be able to sit quietly when the guide asks, so jungle walks on foot are better from about ten. And skip elephant rides; watch elephants being fed and bathed by their keepers at a responsible camp instead. For older children who are serious about wildlife, [[post:best-time-to-see-a-tiger-in-nepal|Bardia]] is quieter and wilder." },
          fig(
            trekImage("chitwan-national-park-tour-3-days", "01-one-horned-rhino-at-chitwan-national-park"),
            "A greater one-horned rhinoceros standing in the grass at Chitwan National Park.",
            "A one-horned rhino in Chitwan. Sightings here are close to certain on a full-day safari. Archive photograph.",
          ),
        ],
      },
      {
        h2: "On the River",
        blocks: [
          { p: "Choose the river by the youngest person in the boat. The [[trek:seti-river-rafting-in-pokhara|Seti]] near Pokhara is warm and gentle, class II to III. The [[trek:trishuli-river-rafting-1-day|Trishuli]] is bigger and suits teenagers who swim. Go in spring, when the water is lower and warm, and avoid the weeks right after the monsoon." },
          { p: "The one thing you must check is the life jacket. An adult jacket on a child is dangerous, because it slides over their head in the water. Ask in advance whether the operator has children's sizes, and put it on them yourself. If you want to know what the numbers mean, read our [[post:rafting-grades-explained-nepal-rivers|guide to river grades]]." },
        ],
      },
      {
        h2: "In the Air",
        blocks: [
          { p: "<strong>Cable car.</strong> The [[trek:chandragiri-cable-car-tour|Chandragiri cable car]] climbs from the edge of Kathmandu to 2,551 m in about ten minutes. There is a playground, a viewing deck and, on a clear day, a line of peaks from Annapurna to Everest. Any age." },
          { p: "<strong>Zip lines.</strong> At Kushma, the [[trek:zip-flyer-in-kushma|zip line across the gorge]] takes children from ten, with a guardian present and a weight of at least 35 kg. The faster [[trek:zipline-in-pokhara-zip-flyer|Pokhara Zip Flyer]] suits most teenagers." },
          { p: "<strong>Paragliding.</strong> Tandem flights in Pokhara depend on weight and wind more than age, and the pilot decides on the day. Ask for a slot with very light wind for younger teenagers." },
          { p: "<strong>Mountain flight.</strong> The one-hour [[trek:everest-mountain-flight|Everest mountain flight]] gives every passenger a window, and is one of the few ways to show a small child the highest mountain on Earth." },
          fig(
            trekImage("everest-mountain-flight", "01-flight-kathmandu-himalayas-22-nuptse-everest-lhotse-2014-gje"),
            "Nuptse, Everest and Lhotse seen from an aircraft window.",
            "Nuptse, Everest and Lhotse from the mountain flight, about an hour from breakfast in Kathmandu. Archive photograph.",
          ),
        ],
      },
      {
        h2: "For Teenagers Who Want to Be Frightened",
        blocks: [
          { p: "Bungee starts at 16 at both of Nepal's main sites, and under 18 a parent or guardian must sign. The minimum weight is 40 kg at [[trek:bungee-jump-in-bhote-koshi|Bhote Koshi]] and 45 kg at [[trek:bungee-jump-in-kushma|Kushma]]. Everyone is weighed on arrival, and the scale has the last word." },
          { p: "Three suggestions for parents. Don't let one teenager jump because the other did. Don't pay for it as a surprise. And agree beforehand that turning back on the platform is completely fine. The staff see it every day." },
        ],
      },
      {
        h2: "Questions Parents Should Ask",
        blocks: [
          {
            ol: [
              "Do you have helmets, harnesses and life jackets in <strong>children's sizes</strong>?",
              "What are the minimum age and weight, and who checks them?",
              "How many children has this guide or pilot taken before?",
              "What happens if my child changes their mind? Do we pay?",
              "What is the weather or water limit at which you cancel?",
              "Does our <strong>travel insurance</strong> cover each of us for this activity? Many policies exclude under-16s or anything with a height limit.",
            ],
          },
          { p: "Our article on [[post:how-safe-are-adventure-sports-in-nepal|how safe adventure sports are in Nepal]] explains licences and checks in more depth. A good operator answers all of these without irritation." },
        ],
      },
      {
        h2: "Seasons, School Holidays and a Sample Week",
        blocks: [
          { p: "October half-term, Christmas and Easter are the best school holidays for Nepal. July and August are possible but wet: flights are often cancelled, rivers are high and jungle grass hides the animals. If summer is your only choice, see [[post:nepal-in-monsoon-without-trekking|what works in the monsoon]] and keep the plan loose." },
          { p: "A week that suits most families with children over eight:" },
          {
            ul: [
              "<strong>Day 1:</strong> Kathmandu, with a temple square and momos.",
              "<strong>Day 2:</strong> Chandragiri cable car in the morning.",
              "<strong>Days 3 and 4:</strong> Chitwan safari.",
              "<strong>Day 5:</strong> drive to Pokhara, with an afternoon on the lake.",
              "<strong>Day 6:</strong> sunrise at Sarangkot, then the zip line or a gentle raft trip.",
              "<strong>Day 7:</strong> a spare day for whatever the weather stopped.",
            ],
          },
          { p: "If they catch the bug, our guide to [[post:trekking-in-nepal-with-children|trekking with children]] has routes by age. Send us your children's ages through the <a href=\"/contact\">contact page</a> and we will put together a plan that nobody has to be talked into." },
        ],
      },
    ],
    faqs: [
      faq("Is Nepal good for a family adventure holiday?", "Yes. Safaris, gentle rafting, cable cars, zip lines and short walks suit most ages, and Nepali people are very welcoming to children. Go between October and April for the best weather."),
      faq("What is the minimum age for bungee jumping in Nepal?", "16 at both Kushma and Bhote Koshi. Anyone under 18 needs a parent or guardian to sign. Minimum weight is 45 kg at Kushma and 40 kg at Bhote Koshi."),
      faq("Can children go paragliding in Pokhara?", "Sometimes. It depends on the child's weight, the wind and the pilot. Tell us their age and weight in advance. Long cross-country flights start at 16."),
      faq("What age can children go zip lining in Nepal?", "From ten at the Kushma zip line, with a guardian present and a weight of at least 35 kg. The Pokhara Zip Flyer has its own limits, which we confirm when you book."),
      faq("Is rafting safe for children in Nepal?", "On a gentle river such as the Seti, in low water, with a properly fitting child's life jacket and a guide used to families, yes. Avoid class IV and V, and high water after the monsoon."),
      faq("Can young children go on safari in Chitwan?", "Yes. Jeep and canoe trips suit all ages if the child can sit quietly for short periods. Keep walking safaris for children of about ten and over."),
      faq("Which activity is best for a six-year-old?", "A jeep safari in Chitwan. After that, the Chandragiri cable car, a rowing boat on Phewa Lake and feeding time at a village homestay."),
      faq("Will travel insurance cover my children?", "Often only partly. Check that each activity is named in the policy and that there is no minimum age. Bungee and paragliding are common exclusions."),
    ],
    relatedTreks: ["chitwan-national-park-tour-3-days", "chandragiri-cable-car-tour", "seti-river-rafting-in-pokhara", "zip-flyer-in-kushma", "everest-mountain-flight", "poonhill-trek"],
    tripsNote: "Trips that work well for families, from all ages to teenagers.",
    relatedPosts: ["trekking-in-nepal-with-children", "nepal-adventure-activities-for-non-trekkers", "rafting-grades-explained-nepal-rivers", "how-safe-are-adventure-sports-in-nepal", "paragliding-ultralight-or-zip-flyer-pokhara", "jungle-safari-in-nepal-guide"],
    tags: ["family travel", "children", "teenagers", "adventure", "safari", "rafting"],
    meta: {
      title: "Nepal Adventure Activities With Kids and Teenagers",
      description: "Family adventures in Nepal by age: safaris, rafting, zip lines, cable cars, paragliding and bungee, with age and weight limits and what parents should ask.",
      keywords: "Nepal with kids, Nepal family adventure, adventure activities for teenagers Nepal, Nepal rafting children, bungee age limit Nepal, Chitwan with children",
    },
  },
];
