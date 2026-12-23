import type { BlogContent } from "./build";
import { trekImage } from "./images";
import { GUIDES, SEASONAL, faq, fig, table } from "./y2027-kit";

/** 2027 series, 27 April to 18 May: the monsoon on foot, by road and by river, and Everest Day. */
export const y2027P05: BlogContent[] = [
  // ──────────────────────────────────────────────────────────────────
  {
    slug: "monsoon-trekking-in-nepal-what-it-is-like",
    title: "What Monsoon Trekking in Nepal Is Really Like: Leeches, Cloud and Empty Trails",
    cluster: GUIDES,
    date: "2027-04-27",
    hero: {
      image: trekImage("langtang-valley-trek", "06-beautiful-cloud-formation-gosainkunda-trail"),
      alt: "Banks of cloud filling the valleys below a mountain trail near Gosaikunda.",
    },
    excerpt:
      "Rain in the night, cloud by ten, leeches in the forest and a whole lodge to yourself. An honest day-by-day picture of trekking in Nepal between June and September, with the kit that works, the real risks, and who should wait for autumn.",
    intro: [
      { p: "Most articles about the monsoon tell you either to stay away or that it is a secret paradise. It is neither. It is a particular kind of trek with real discomforts and real rewards, and whether you enjoy it depends almost entirely on what you expect." },
      { p: "So this is a description, not a sales pitch. If you decide to go, our guide to [[post:monsoon-trekking-in-nepal-where-to-go|where to trek in the monsoon]] covers the choice of route." },
    ],
    sections: [
      {
        h2: "A Typical Monsoon Day",
        blocks: [
          table(
            ["Time", "Weather", "What you are doing"],
            [
              ["5:30 am", "The rain has stopped. Peaks may show for half an hour", "Out of bed with a camera, before breakfast"],
              ["7:00", "Bright, humid, everything dripping", "Walking. This is the best part of the day"],
              ["10:00", "Cloud rises out of the valley", "Views gone. Forest, waterfalls, mist"],
              ["1:00 pm", "First drops", "Arriving at the lodge, if you planned well"],
              ["3:00", "Heavy rain", "Tea, cards, drying socks by the stove"],
              ["9:00", "Drumming on the roof", "Asleep"],
            ],
            "South of the main range, from late June to early September. It is much drier behind the mountains.",
          ),
          { p: "It rarely rains for a full day. The pattern is afternoons and nights, with clear spells at dawn. Trekkers who start at six and stop at one get wet far less than people imagine. Every week or two a wetter spell settles in and lasts two or three days." },
        ],
      },
      {
        h2: "About the Leeches",
        blocks: [
          { p: "Yes, there are leeches. They live in damp forest and grass between about 1,000 and 3,000 m. They are small, painless and harmless, and they carry no known disease in Nepal. What they do carry is an anticoagulant, so a bite bleeds for a while and looks far worse than it is." },
          {
            ul: [
              "<strong>Tuck your trousers into long socks.</strong> Tightly woven leech socks are sold cheaply in Kathmandu.",
              "<strong>Salt works.</strong> Tie some in a small cloth bag, damp it, and dab it on any leech that has attached.",
              "<strong>Repellent with DEET</strong> on boots and socks helps for an hour or two.",
              "<strong>Don't pull, and don't burn.</strong> Slide a fingernail or a card under the narrow end, and flick.",
              "<strong>Check at every stop</strong>: ankles, waist, behind the knees.",
              "<strong>Clean the bite and cover it.</strong> Infection from scratching is the only real problem.",
            ],
          },
          { p: "Above 3,000 m, and everywhere in Mustang and Dolpo, there are none at all." },
        ],
      },
      {
        h2: "What You Get in Return",
        blocks: [
          {
            ul: [
              "<strong>Silence.</strong> On trails that see hundreds of people a day in October, you may meet ten.",
              "<strong>Colour.</strong> The hills are a green that autumn visitors never see. Rice terraces shine, orchids flower on tree trunks, and the high meadows are full of primulas, gentians and blue poppies.",
              "<strong>Waterfalls.</strong> Every cliff has one, and most don't exist in November.",
              "<strong>Time with people.</strong> A lodge owner with two guests sits down and talks. You are cooked for as family.",
              "<strong>Moving cloud.</strong> A peak appearing for thirty seconds through a gap can be more exciting than a whole morning of clear sky.",
            ],
          },
          fig(
            trekImage("shey-phoksundo-lake-trek", "03-blick-auf-ringmo-ber-den-phoksundo-see"),
            "The village of Ringmo beside the bright blue water of Phoksundo Lake.",
            "Ringmo village and Phoksundo Lake in Lower Dolpo, behind the main range. Archive photograph.",
          ),
        ],
      },
      {
        h2: "The Risks That Matter",
        blocks: [
          { h3: "Landslides and roads" },
          { p: "This is the serious one. The danger is greater on the drive to the trailhead than on the trail. Hill roads slip after a night of heavy rain, and jeeps should not travel in the dark or during a downpour. Allow a spare day at each end, and never pressure a driver to go." },
          { h3: "Rivers and bridges" },
          { p: "Side streams that you hop across in October can be thigh-deep in July. The safe rule is simple: cross early in the morning when the water is lowest, or don't cross. Our article on [[post:flash-floods-without-rain-himalaya-trekking-safety|flash floods in the Himalaya]] explains why a river can rise under a blue sky." },
          { h3: "Flights" },
          { p: "Jomsom, Juphal and Lukla flights are cancelled often, sometimes for days. The mountains at your destination may be clear while the airport you leave from is under cloud." },
          { h3: "Slippery ground" },
          { p: "Wet stone steps cause more injuries than anything else in the season. Poles, good soles and patience going downhill prevent nearly all of them." },
        ],
      },
      {
        h2: "Kit That Earns Its Place",
        blocks: [
          table(
            ["Bring", "Why"],
            [
              ["A folding umbrella", "Better than a jacket in warm rain. Every local carries one"],
              ["A light, breathable rain jacket", "For wind and for higher up"],
              ["Dry bags inside your pack", "Pack covers leak and blow off"],
              ["Quick-drying clothes, and one set you never wear outside", "Dry clothes at night change everything"],
              ["Trail shoes or boots that drain and dry", "Your feet will get wet; the question is for how long"],
              ["Foot powder and spare socks", "Blisters and wet skin end treks"],
              ["Leech socks and salt", "See above"],
              ["Water treatment", "Springs run dirty after rain, and stomach bugs peak in summer"],
            ],
          ),
          { p: "Leave the heavy down jacket at home unless you are going above 4,000 m. Nights at 3,000 m are around 8 to 12 °C." },
        ],
      },
      {
        h2: "Who Should Wait for Autumn",
        blocks: [
          {
            ul: [
              "Anyone whose dream is a clear view of Everest or the Annapurnas. You might get it, but don't stake the trip on it.",
              "People with a fixed return flight and no spare days.",
              "First-time trekkers who would find mud, damp and cloud discouraging.",
              "Anyone planning the high passes on the southern side, or a glacier peak.",
            ],
          },
          { p: "And who will love it? Photographers of people and plants, second-time visitors, teachers with only summer free, and anyone who would rather have a quiet trail than a perfect panorama." },
        ],
      },
      {
        h2: "Where It Works Best",
        blocks: [
          { p: "The surest choice is to go where the rain doesn't. [[trek:upper-mustang-trek|Upper Mustang]] is dry and at its greenest in July. The [[trek:lower-mustang-trek|Lower Mustang trek]] takes only a week from Pokhara. Dolpo is dry too, but the approach to [[trek:shey-phoksundo-lake-trek|Phoksundo Lake]] is not, so June and September are better than the two months between. Our [[post:upper-mustang-vs-nar-phu-vs-upper-dolpo|comparison of the rain-shadow treks]] will help you choose." },
          fig(
            trekImage("lower-mustang-trek-from-pokhara", "06-farming-in-kagbeni-nepal"),
            "Green barley fields and mud-walled houses at Kagbeni, with dry hills behind.",
            "Kagbeni in Lower Mustang. Irrigated fields turn bright green in summer while the hills stay bare. Archive photograph.",
          ),
          { p: "Write to us through the <a href=\"/contact\">contact page</a> with your summer dates. We will tell you frankly whether the route you have in mind makes sense that month." },
        ],
      },
    ],
    faqs: [
      faq("Is it possible to trek in Nepal during the monsoon?", "Yes. Trails and most lodges stay open. South of the main range you will have cloud, mud and leeches. North of it, in Mustang and Dolpo, summer is the best season."),
      faq("How bad are the leeches in Nepal?", "Common in wet forest between about 1,000 and 3,000 m from mid-June to September. They are harmless and painless. Long socks, salt and regular checks keep them under control."),
      faq("Does it rain all day in the monsoon?", "Rarely. Most rain falls in the afternoon and at night. Early mornings are often dry and sometimes clear, though a wet spell can last two or three days."),
      faq("Will I see the mountains in July or August?", "Perhaps, in short windows around dawn. South of the range don't count on it. In Upper Mustang and Dolpo the odds are far better."),
      faq("Is monsoon trekking dangerous?", "The main risks are landslides on roads, swollen streams and slippery steps. A guide who knows the area, early starts and spare days reduce them a great deal. High passes and glacier peaks are best avoided."),
      faq("Are lodges open in summer?", "On the main routes, yes, though some owners go home to plant rice and a few smaller lodges close. You will almost never need to book."),
      faq("Is trekking cheaper in the monsoon?", "A little. Lodges offer better rates and international flights can be cheaper outside the school holidays. Permits cost the same in most areas."),
      faq("When does the monsoon start and end in Nepal?", "It usually reaches the east around the second week of June and leaves in late September. The dates shift by a week or more each year."),
    ],
    relatedTreks: ["upper-mustang-trek", "lower-mustang-trek", "shey-phoksundo-lake-trek", "nar-phu-valley-trek", "jomsom-muktinath-trek"],
    tripsNote: "Treks on the dry side of the mountains, for summer dates.",
    relatedPosts: ["monsoon-trekking-in-nepal-where-to-go", "upper-mustang-vs-nar-phu-vs-upper-dolpo", "nepal-in-monsoon-without-trekking", "trekking-in-nepal-in-september", "flash-floods-without-rain-himalaya-trekking-safety", "drinking-water-while-trekking-in-nepal"],
    tags: ["monsoon", "leeches", "summer trekking", "weather", "rain shadow"],
    meta: {
      title: "Monsoon Trekking in Nepal: Leeches, Rain and Reality",
      description: "What trekking in Nepal in the monsoon is really like: a typical day, leeches, landslide risk, kit that works, and who should wait for autumn instead.",
      keywords: "monsoon trekking Nepal, leeches Nepal trek, trekking Nepal July, trekking Nepal August, rainy season Nepal, monsoon packing list Nepal",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "nepal-in-monsoon-without-trekking",
    title: "Nepal in the Monsoon Without Trekking: Tours That Work From June to August",
    cluster: GUIDES,
    date: "2027-05-04",
    hero: {
      image: trekImage("patan-day-tour", "00-sundari-chowk-patan-durbar-square-patan-lalitpur-nepal-rajes"),
      alt: "The carved stone water spout and brick courtyard of Sundari Chowk in Patan.",
    },
    excerpt:
      "Summer is Nepal's green season: warm, quiet, cheap and full of festivals. Which towns and tours work between June and August, how to plan around the rain, what to skip, and a ten-day route that never depends on a clear sky.",
    intro: [
      { p: "If your only free weeks are in July or August, you can still have a very good trip to Nepal. Leave the high passes for another year and come for the other half of the country: old cities, village life, food, craft and a run of festivals that autumn visitors never see." },
      { p: "The trick is to plan for rain rather than hope against it. Here is how we would do it." },
    ],
    sections: [
      {
        h2: "What the Weather Does to Your Day",
        blocks: [
          table(
            ["Place", "Daytime", "Rain pattern", "Verdict"],
            [
              ["Kathmandu Valley", "27 to 29 °C", "Afternoon and night showers, mornings often dry", "Very good"],
              ["Pokhara", "28 to 31 °C", "The wettest big town in Nepal; heavy bursts", "Good, with patience"],
              ["Bandipur, Ghalegaun and the hills", "22 to 26 °C", "Mist and showers, bright spells", "Good for villages, poor for views"],
              ["Lumbini and the Terai", "33 to 36 °C, very humid", "Storms, then sun", "Early mornings only"],
              ["Jomsom and Mustang", "20 to 25 °C", "Mostly dry", "Excellent, if you can get there"],
            ],
          ),
          { p: "Do your outdoor sightseeing from seven until noon. Keep museums, workshops, long lunches and massages for the afternoon. You will lose very little." },
        ],
      },
      {
        h2: "Kathmandu Valley: The Best Rainy-Season Base in Nepal",
        blocks: [
          { p: "The valley has seven World Heritage sites within an hour of each other, most with a roof somewhere nearby. In summer the squares are quiet enough to hear your own footsteps, and wet brick and carved timber photograph beautifully." },
          {
            ul: [
              "<strong>Patan</strong> first. The [[trek:patan-day-tour|Patan day tour]] centres on the Durbar Square and its museum, the finest in the country, and the lanes where bronze statues are still cast by hand.",
              "<strong>Bhaktapur</strong> next, ideally overnight, when the day visitors leave and the lamps come on.",
              "<strong>Boudhanath</strong> at dusk, under an umbrella with the monks.",
              "<strong>A cooking class or a market walk</strong> on the wettest afternoon. See our guide to [[post:food-experiences-in-kathmandu|food experiences in Kathmandu]].",
            ],
          },
          fig(
            trekImage("patan-day-tour", "01-panoramic-view-of-patan-durbar-square"),
            "Temples and the old palace lining Patan Durbar Square.",
            "Patan Durbar Square. The museum in the old palace is ideal for a wet afternoon. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Pokhara: Come for the Lake, Not the Mountains",
        blocks: [
          { p: "Pokhara gets more rain than almost anywhere else in the country. It also has caves, waterfalls at full strength, good cafés and a lake that looks wonderful in the mist. And every few days, often at dawn, the whole Annapurna range steps out of the cloud. Give it three nights rather than one, so you have three chances." },
          { p: "The [[trek:kathmandu-pokhara-tour|Kathmandu and Pokhara tour]] works in summer with a few extra nights added. Our list of [[post:things-to-do-in-pokhara-when-it-rains|what to do in Pokhara when it rains]] has more than enough for two wet days." },
        ],
      },
      {
        h2: "Villages, Festivals and Rice",
        blocks: [
          { p: "Summer is when the hills work hardest. Late June is rice-planting time, and on [[post:asar-15-rice-planting-festival-nepal|Asar 15]], around the 29th, whole villages plant together in the mud with music. In August the festivals begin: Janai Purnima, Gai Jatra and Krishna's birthday, all listed in our [[post:nepal-festivals-in-august-2027|August 2027 festival guide]]." },
          { p: "The seven-day [[trek:nepal-cultural-tour|Nepal cultural tour]] joins the valley's old cities to Bandipur and a homestay in Ghalegaun. In the monsoon it is green and unhurried, and host families have more time for you than in October." },
          fig(
            trekImage("nepal-cultural-tour", "02-the-process-of-making-metal-buddha-statues-by-newar-artisans"),
            "A Newar craftsman working on a metal Buddha statue.",
            "Metalworkers in the Kathmandu Valley keep working whatever the weather. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Lumbini in Summer",
        blocks: [
          { p: "The Buddha's birthplace is hot and humid, and also empty and very green. If it matters to you, go: enter the garden at six, rest from ten until four, and return for the evening. The [[trek:lumbini-tour|three-day Lumbini tour]] uses flights both ways, which spares you a long wet drive. If you only want to tick it off, save it for winter." },
        ],
      },
      {
        h2: "What to Skip Until Autumn",
        blocks: [
          {
            ul: [
              "<strong>Jungle safaris.</strong> The grass is taller than the jeep, tracks flood and many lodges close. Go between October and May.",
              "<strong>Sunrise viewpoints</strong> such as Nagarkot, unless you are staying the night anyway.",
              "<strong>Mountain flights and paragliding.</strong> They run on clear mornings, and you can't plan a day around that.",
              "<strong>Big rivers.</strong> See [[post:rafting-in-nepal-during-monsoon|rafting in the monsoon]].",
              "<strong>Long night drives.</strong> Landslides close hill roads. Travel by day and keep the plan loose.",
            ],
          },
        ],
      },
      {
        h2: "A Ten-Day Summer Route",
        blocks: [
          {
            ul: [
              "<strong>Days 1 to 3:</strong> Kathmandu, Boudhanath and Patan.",
              "<strong>Day 4:</strong> Bhaktapur, with a night in the old city.",
              "<strong>Day 5:</strong> drive to Bandipur, a car-free hill town.",
              "<strong>Days 6 to 8:</strong> Pokhara.",
              "<strong>Day 9:</strong> fly or drive back to Kathmandu.",
              "<strong>Day 10:</strong> a spare day. You will want it.",
            ],
          },
          { p: "Swap days 6 to 8 for Jomsom and Muktinath if you want bare mountains and blue sky, and allow an extra day for the flight." },
          { p: "Pack a small umbrella, sandals with grip, light trousers, insect repellent and a dry bag. Drink only treated water and choose cooked food; stomach upsets are more common in summer. Tell us your dates through the <a href=\"/contact\">contact page</a> and we will build a route with room to move." },
        ],
      },
    ],
    faqs: [
      faq("Is it worth visiting Nepal in July or August?", "Yes, if you come for culture, food, festivals and green landscapes. If clear mountain views are the point of the trip, choose October to April."),
      faq("Does it rain every day in Kathmandu in the monsoon?", "Most days have some rain, usually in the late afternoon or at night. Mornings are often dry, so sightseeing is rarely spoiled."),
      faq("Can I see the Himalaya in summer?", "Sometimes, at dawn after a night of rain. Mustang is the exception, with clear skies on most summer days."),
      faq("Are roads safe in the monsoon?", "Main roads are usable but landslides cause delays and closures. Travel by day, avoid driving in heavy rain and keep a spare day before your flight home."),
      faq("Can I go on safari in Chitwan in the monsoon?", "It is possible but not recommended. Long grass hides the animals and flooding closes tracks. Sightings improve from late October."),
      faq("Is Nepal cheaper in the rainy season?", "Hotels often are, sometimes by a third or more. International flights can still be expensive in the July and August school holidays."),
      faq("What festivals are there in Nepal in summer?", "Rice planting in late June, then Janai Purnima, Gai Jatra, Krishna Janmashtami and Teej in August and early September, followed by Indra Jatra in mid-September."),
      faq("What should I pack for Nepal in summer?", "A small umbrella, light quick-drying clothes, sandals with grip, insect repellent, a dry bag for your phone and something warmer for the hills in the evening."),
    ],
    relatedTreks: ["nepal-cultural-tour", "kathmandu-pokhara-tour", "patan-day-tour", "bhaktapur-day-tour", "lumbini-tour"],
    tripsNote: "Tours that don't depend on a clear sky.",
    relatedPosts: ["monsoon-trekking-in-nepal-where-to-go", "things-to-do-in-pokhara-when-it-rains", "nepal-festivals-in-august-2027", "asar-15-rice-planting-festival-nepal", "food-experiences-in-kathmandu", "nepal-cultural-tour-itineraries"],
    tags: ["monsoon", "summer in nepal", "cultural tours", "kathmandu", "pokhara"],
    meta: {
      title: "Nepal in the Monsoon Without Trekking: What Works",
      description: "Visiting Nepal in June, July or August? Which tours and towns work in the rainy season, what to skip, summer festivals and a ten-day route.",
      keywords: "Nepal in monsoon, visit Nepal July, visit Nepal August, Nepal rainy season tour, Kathmandu monsoon, Pokhara in summer, Nepal summer holiday",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "international-everest-day-nepal",
    title: "Everest Day, 29 May: Tenzing, Hillary and How Nepal Marks the First Ascent",
    cluster: SEASONAL,
    date: "2027-05-11",
    hero: {
      image: trekImage("everest-three-pass-trek", "00-south-face-of-mount-everest-from-renjo-la-pass-5345m-with-go"),
      alt: "Mount Everest seen from the Renjo La, with the Gokyo valley below.",
    },
    excerpt:
      "On 29 May 1953 Tenzing Norgay and Edmund Hillary stood on top of the world. Nepal has marked the date as Everest Day since 2008. The story of the climb, what happens in Kathmandu and the Khumbu, and how to be there that week.",
    intro: [
      { p: "At half past eleven on the morning of <strong>29 May 1953</strong>, a Sherpa from the Khumbu and a beekeeper from New Zealand stepped onto the highest point on Earth. They stayed about fifteen minutes. Nobody has looked at mountains in quite the same way since." },
      { p: "Nepal has celebrated the date as Everest Day since 2008, the year Sir Edmund Hillary died. In 2027 it falls on a Saturday, the 74th anniversary of the climb." },
    ],
    sections: [
      {
        h2: "The Climb of 1953",
        blocks: [
          { p: "The British expedition led by John Hunt was large: over 350 porters, twenty Sherpas and several tonnes of equipment, walking in from the edge of the Kathmandu Valley because there was no road and no airstrip at Lukla. The walk alone took more than two weeks." },
          { p: "They were not the first choice for the summit. On 26 May Tom Bourdillon and Charles Evans climbed to the South Summit, less than 100 m below the top, and turned back exhausted, with an oxygen set failing. Three days later Tenzing and Hillary set out from a tiny tent at 8,500 m. Hillary's boots had frozen solid overnight and he spent two hours thawing them over a stove." },
          { p: "Below the top they met a step of rock and ice about twelve metres high. Hillary squeezed up a crack at its side and brought Tenzing up after him. It was called the Hillary Step until the 2015 earthquake appears to have changed its shape." },
          { p: "Hillary photographed Tenzing holding up an ice axe with four flags. There is no picture of Hillary on the summit. He explained later that Tenzing had never used a camera, and that the top of Everest was not the place to teach him." },
        ],
      },
      {
        h2: "The Man Who Had Tried Six Times",
        blocks: [
          { p: "Tenzing Norgay was 39 and on his seventh Everest expedition. The year before he had reached almost 8,600 m with the Swiss climber Raymond Lambert, higher than anyone was known to have climbed. Few people alive knew the mountain better." },
          { p: "For years reporters demanded to know which of the two had stepped up first. Both men said they had climbed as a team. Tenzing later wrote that Hillary was a few steps ahead, and that it didn't matter. It is still the best answer." },
          fig(
            trekImage("everest-view-trek", "06-view-of-khumjung-from-ama-dablam-side-small-hill"),
            "The houses of Khumjung on a hillside under low cloud.",
            "Khumjung, where Hillary built the first Sherpa school in 1961. Archive photograph.",
          ),
        ],
      },
      {
        h2: "What Hillary Did Next",
        blocks: [
          { p: "People in the Khumbu honour Hillary less for the summit than for what followed. He asked Sherpa friends what they needed, and the answer was a school. The one at Khumjung opened in 1961. His Himalayan Trust went on to build many more, along with the hospital at Khunde and the airstrip at Lukla." },
          { p: "You can visit both villages on an easy walk above Namche Bazaar. The [[trek:everest-view-trek|Everest View trek]], five days including flights, climbs to the ridge just beside them, with the summit in sight on a clear morning." },
        ],
      },
      {
        h2: "How Nepal Marks the Day",
        blocks: [
          { p: "The programme changes each year and is usually announced only a week or two before. Expect something like this:" },
          {
            ul: [
              "<strong>Kathmandu:</strong> a morning rally with climbers, guides and students, followed by speeches and awards for that season's summiteers.",
              "<strong>The summiteers' gathering:</strong> in 2026 people who had climbed Everest, from 26 countries, met in the capital two days before the anniversary.",
              "<strong>Khumjung and Namche:</strong> small ceremonies in the villages, with butter lamps for climbers who died on the mountain.",
              "<strong>The Everest marathon:</strong> traditionally run on 29 May from near base camp down to Namche Bazaar, over 42 km of trail.",
            ],
          },
          { p: "The day has changed in tone. Alongside the medals there is now more talk of melting ice, rubbish on the high camps and the safety and pay of Sherpa workers. That feels right." },
        ],
      },
      {
        h2: "Being in the Khumbu That Week",
        blocks: [
          { p: "Late May is a curious, lovely time on the Everest trail. The climbing season is finishing, expeditions are breaking camp, and lodges are full of thin, sunburnt people eating chips. The monsoon is about ten days away, so mornings are usually clear and afternoons cloudy." },
          {
            ul: [
              "<strong>To reach base camp on the day itself</strong>, start the 12-day [[trek:everest-base-camp-trek|Everest Base Camp trek]] around 21 May.",
              "<strong>With a week,</strong> take the Everest View trek and spend the 29th in Khumjung.",
              "<strong>With one morning,</strong> the [[trek:everest-mountain-flight|Everest mountain flight]] from Kathmandu passes along the range in an hour, if the clouds allow.",
            ],
          },
          { p: "Add two spare days for Lukla, where late-May cloud delays flights. Our guides to [[post:trekking-in-nepal-in-may|trekking in May]] and to [[post:lukla-flight-delays-peak-season-backup-plans|flight delays]] cover the details." },
          fig(
            trekImage("everest-mountain-flight", "00-8-848m-everest-8-516m-lhotse-himalaya-mountain-flights-nepal"),
            "Everest and Lhotse seen from an aircraft above the clouds.",
            "Everest and Lhotse from the mountain flight out of Kathmandu. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Places to Remember the Climb",
        blocks: [
          {
            ul: [
              "<strong>The Tenzing Norgay memorial</strong> on the trail out of Namche, with Everest and Ama Dablam behind it.",
              "<strong>The Sherpa Culture Museum</strong> on the hill above Namche, a room of photographs, letters and old equipment.",
              "<strong>Khumjung School,</strong> with Hillary's bust in the yard.",
              "<strong>The memorials above Dughla,</strong> stone cairns with prayer flags for climbers who did not come home. Walk through quietly.",
              "<strong>The International Mountain Museum</strong> in Pokhara, if your trip goes the other way.",
            ],
          },
          { p: "If the story makes you want to do more than look, our article on [[post:everest-climbing-season-2027-explained|how the Everest season works]] explains what climbing it involves today. To plan a trek around Everest Day, write to us through the <a href=\"/contact\">contact page</a>." },
        ],
      },
    ],
    faqs: [
      faq("When is International Everest Day?", "29 May every year, the date of the first ascent in 1953. In 2027 it falls on a Saturday."),
      faq("Who was first on top of Everest, Hillary or Tenzing?", "They climbed as a team. Tenzing later wrote that Hillary was a few steps ahead of him on the rope, and both men said it was not important."),
      faq("Why does Nepal celebrate Everest Day?", "The government began marking it in 2008, the year Sir Edmund Hillary died, to honour the first climbers and everyone who works on the mountain."),
      faq("What events are held on Everest Day?", "Usually a rally, awards and speeches in Kathmandu, small ceremonies in the Khumbu and a high-altitude marathon. The programme is announced shortly before the day."),
      faq("How long did Hillary and Tenzing stay on the summit?", "About fifteen minutes. They took photographs, left small offerings in the snow, and started down because their oxygen was limited."),
      faq("How old was Tenzing Norgay when he climbed Everest?", "He was 39. The exact date of his birth was not recorded, so he later chose to celebrate his birthday on 29 May."),
      faq("Can I trek to Everest Base Camp for Everest Day?", "Yes. Start the 12-day trek around 21 May. Expect clear mornings, cloudy afternoons and expeditions packing up. Allow spare days for flights."),
      faq("Can you see Everest without trekking?", "Yes, from the mountain flight out of Kathmandu, and on very clear days as a small point from ridges such as Nagarkot and Chandragiri."),
    ],
    relatedTreks: ["everest-view-trek", "everest-base-camp-trek", "everest-mountain-flight", "everest-expedition", "gokyo-lake-trek"],
    tripsNote: "Ways to see Everest, from one hour to seven weeks.",
    relatedPosts: ["everest-climbing-season-2027-explained", "tengboche-monastery-and-sherpa-culture", "trekking-in-nepal-in-may", "short-everest-treks-without-base-camp", "namche-bazaar-acclimatisation-guide", "eight-thousand-metre-peaks-in-nepal"],
    tags: ["everest day", "everest", "tenzing norgay", "edmund hillary", "khumbu", "history"],
    meta: {
      title: "Everest Day 29 May: Tenzing, Hillary and the Events",
      description: "Everest Day marks the first ascent on 29 May 1953. The story of Tenzing and Hillary, how Nepal celebrates, and how to be in the Khumbu that week.",
      keywords: "Everest Day, International Everest Day 29 May, first ascent of Everest, Tenzing Norgay, Edmund Hillary, Everest Day Nepal 2027, Khumjung school",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "rafting-in-nepal-during-monsoon",
    title: "Rafting in Nepal in the Monsoon: Which Rivers Stay Open?",
    cluster: GUIDES,
    date: "2027-05-18",
    hero: {
      image: trekImage("trishuli-river-rafting-2-days", "05-rafting-in-trishuli-river-nepal-3087"),
      alt: "A blue raft pulled up on a sandy bank beside the brown, swollen Trishuli River.",
    },
    excerpt:
      "From mid-June to early September most of Nepal's rafting stops, and for good reason. What a flood does to each river, the short trips that may still run on the right day, when the season restarts, and what to do instead.",
    intro: [
      { p: "A lot of people ask whether the monsoon is the best time to raft, because there is so much water. It isn't. A river in flood is not a bigger version of the same river. It is brown, fast and full of trees, and the beaches where you would stop are gone." },
      { p: "Most multi-day trips in Nepal close from mid-June to early September. A few gentle half-day and one-day trips can still run, depending on the water that morning. Here is how we decide." },
    ],
    sections: [
      {
        h2: "River by River",
        blocks: [
          table(
            ["River", "Normal class", "In the monsoon", "Restarts"],
            [
              ["Seti, Pokhara", "II to III", "Short trips possible on a stable day at a sensible level", "Early September"],
              ["Trishuli", "III", "Lower, easier sections only, and only when the guide passes the level", "Mid-September"],
              ["Kali Gandaki", "III to IV", "Closed", "Late September"],
              ["Marsyangdi", "IV to V", "Closed. It cannot be run safely in flood", "Late October"],
              ["Bhote Koshi", "IV to V", "Closed. The road also suffers landslides", "Late September to October"],
            ],
            "Dates depend on the year. A wet September pushes everything back.",
          ),
        ],
      },
      {
        h2: "What High Water Does",
        blocks: [
          {
            ul: [
              "<strong>Rapids change completely.</strong> Some disappear under the flood. Others become holes that can hold a raft.",
              "<strong>There is nowhere to stop.</strong> Eddies and beaches vanish, so a swimmer can be carried for a kilometre or more.",
              "<strong>Debris.</strong> Whole trees float down, and are far more dangerous than waves.",
              "<strong>Sudden rises.</strong> A storm upstream, invisible to you, can lift the river by a metre in an hour.",
              "<strong>Rescue is harder.</strong> Safety kayakers cannot reach people as fast, and roads out may be blocked.",
            ],
          },
          { p: "This is why a number such as class III means little in July. Our [[post:rafting-grades-explained-nepal-rivers|guide to river grades]] explains how a grade belongs to a water level, not only to a river." },
        ],
      },
      {
        h2: "The Trips That May Still Run",
        blocks: [
          { h3: "The Seti near Pokhara" },
          { p: "The [[trek:seti-river-rafting-in-pokhara|Seti]] is Nepal's gentlest rafting river, with warm water and forested banks. After two or three dry days in summer it can be a pleasant half-day float. After a storm it can't, so we would book it only as a possibility, never as the reason for going to Pokhara." },
          fig(
            trekImage("seti-river-rafting-in-pokhara", "06-seti-river-of-pokhara12345"),
            "The Seti River running between green banks near Pokhara.",
            "The Seti near Pokhara, the mildest of Nepal's rafting rivers. Archive photograph.",
          ),
          { h3: "The lower Trishuli" },
          { p: "The [[trek:trishuli-river-rafting-1-day|one-day Trishuli trip]] uses a stretch beside the Kathmandu to Pokhara highway. In early June and from mid-September it runs at a lively, high level. Through July and August we look at the gauge, the colour of the water and the forecast, and quite often say no. The [[trek:trishuli-river-rafting-2-days|two-day trip]], which camps on the beach, waits until the beaches come back." },
        ],
      },
      {
        h2: "How to Tell a Good Operator in July",
        blocks: [
          { p: "Rafts do go out in the monsoon with companies that never cancel. Ask these questions, and trust the ones who hesitate." },
          {
            ol: [
              "What is the river level today, and what is your cut-off?",
              "Who decides, the guide or the office?",
              "If you cancel, do I get my money back?",
              "Is there a safety kayak with us, even on this easy section?",
              "Where can we leave the river if it rises?",
            ],
          },
          { p: "A refund or a change of date should be automatic when the water is too high. If it isn't, the guide is under pressure to go, and you don't want to be in that boat. There is more on this in our article about [[post:how-safe-are-adventure-sports-in-nepal|how safe adventure sports are in Nepal]]." },
        ],
      },
      {
        h2: "When the Season Restarts",
        blocks: [
          { p: "The rains normally leave Nepal in the last third of September, and the rivers fall quickly." },
          {
            ul: [
              "<strong>Mid to late September:</strong> big, brown and powerful. Superb for experienced crews on the Trishuli and, by the end of the month, the Kali Gandaki.",
              "<strong>October:</strong> the classic month. Clear water, strong rapids, warm days, white beaches.",
              "<strong>November to early December:</strong> levels keep dropping and the harder rivers come into their best condition.",
              "<strong>March to May:</strong> warm and friendly, ideal for families and first-timers.",
            ],
          },
          { p: "If your dates are flexible by even two weeks, move them. The same river in the first week of October is a different experience." },
          fig(
            trekImage("trishuli-river-rafting-2-days", "03-rafting-camp-nepal"),
            "Tents and rafts on a sandy river beach.",
            "A river camp. Beaches like this are under water from late June to September. Archive photograph.",
          ),
        ],
      },
      {
        h2: "What to Do Instead in July and August",
        blocks: [
          {
            ul: [
              "<strong>Bungee and zip lines.</strong> The bridges at [[trek:bungee-jump-in-bhote-koshi|Bhote Koshi]] and Kushma operate between downpours, and the river below is at its most dramatic. Sites close in heavy rain and high wind.",
              "<strong>Caves and waterfalls</strong> around Pokhara. See [[post:things-to-do-in-pokhara-when-it-rains|what to do in Pokhara when it rains]].",
              "<strong>Mustang.</strong> The dry side of the mountains is at its best in summer.",
              "<strong>Culture and festivals.</strong> Our guide to [[post:nepal-in-monsoon-without-trekking|Nepal in the monsoon without trekking]] has a ten-day route.",
            ],
          },
          { p: "If you are set on a river, tell us your dates through the <a href=\"/contact\">contact page</a>. We will give you the realistic odds for that week, and if the water says no on the day, the trip is moved or refunded." },
        ],
      },
    ],
    faqs: [
      faq("Can you go rafting in Nepal in July?", "Only on gentle sections such as the Seti or the lower Trishuli, and only on days when the level is safe. Multi-day trips and hard rivers are closed."),
      faq("Is monsoon rafting in Nepal dangerous?", "On most rivers, yes. Flood water removes stopping places, carries trees and makes rescue much harder. That is why most operators suspend their trips."),
      faq("Which rivers are closed in the monsoon?", "The Kali Gandaki, Marsyangdi and Bhote Koshi. All three restart between late September and late October, when levels have dropped."),
      faq("When is the best time for rafting in Nepal?", "October and November for clear water and strong rapids. March to May is warmer and gentler, and better for beginners and families."),
      faq("Is the Trishuli open during the monsoon?", "Sometimes, on its easier lower sections when the guide judges the level safe. Expect a decision on the morning, not a promise in advance."),
      faq("What happens if my rafting trip is cancelled for high water?", "We move it to another day if your plan allows, or refund it if there is no workable window."),
      faq("Is the water cold in summer?", "Less than you would think at low altitude. Rivers fed by snowmelt stay cool, but warm air makes a wetsuit unnecessary on the Seti and lower Trishuli."),
      faq("What can I do instead of rafting in the monsoon?", "Bungee jumping, caves and waterfalls near Pokhara, city tours in the Kathmandu Valley, or a trip to dry Mustang."),
    ],
    relatedTreks: ["seti-river-rafting-in-pokhara", "trishuli-river-rafting-1-day", "trishuli-river-rafting-2-days", "bungee-jump-in-bhote-koshi", "bungee-jump-in-kushma"],
    tripsNote: "Gentle river trips, and dry alternatives for wet weeks.",
    relatedPosts: ["rafting-in-nepal-rivers-compared", "rafting-grades-explained-nepal-rivers", "how-safe-are-adventure-sports-in-nepal", "nepal-in-monsoon-without-trekking", "things-to-do-in-pokhara-when-it-rains", "bungee-and-zip-flyer-in-nepal"],
    tags: ["rafting", "monsoon", "trishuli", "seti", "adventure"],
    meta: {
      title: "Rafting in Nepal in the Monsoon: Which Rivers Are Open?",
      description: "Which Nepal rivers can you raft from June to September? What floods do to the Trishuli, Seti, Kali Gandaki and Bhote Koshi, and when trips restart.",
      keywords: "rafting in Nepal monsoon, rafting Nepal July, Trishuli rafting August, Nepal rafting season, best time rafting Nepal, Seti river rafting",
    },
  },
];
