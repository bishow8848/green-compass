import type { BlogContent } from "./build";
import { trekImage } from "./images";
import { source } from "./news-a";
import { DOT_FEES, GUIDES, SEASONAL, faq, fig, table } from "./y2027-kit";

/** 2027 series, 9 to 30 November: trekking in January, winter climbing, homestays, mountain photography. */
export const y2027P12: BlogContent[] = [
  // ──────────────────────────────────────────────────────────────────
  {
    slug: "trekking-in-nepal-in-january",
    title: "Trekking in Nepal in January: The Coldest Month, the Clearest Skies",
    cluster: SEASONAL,
    date: "2027-11-09",
    hero: {
      image: trekImage("pikey-peak-trek", "00-first-light-over-the-himalayas-from-pikey-peak-solukhumbu"),
      alt: "The sun rising over dark ridges, seen from Pikey Peak.",
    },
    excerpt:
      "January is the coldest month to trek in Nepal, and one of the most beautiful. What the nights are really like at each height, which lodges stay open, how much snow to expect, and the routes that work when the high passes don't.",
    intro: [
      { p: "In January you can have a famous viewpoint to yourself. The sky is a deep, hard blue, the whole range is white, and in the evening the lodge family makes room for you at the stove." },
      { p: "You pay for it at night. This is the coldest month of the year, and some routes that are easy in November are closed or unwise now. Choose the right one, and January is a real pleasure. Here's how." },
    ],
    sections: [
      {
        h2: "January Weather by Height",
        blocks: [
          table(
            ["Where", "Height", "Day", "Night"],
            [
              ["Chitwan", "150 m", "20 to 23 °C", "7 to 9 °C"],
              ["Pokhara", "820 m", "18 to 20 °C", "6 to 8 °C"],
              ["Kathmandu", "1,400 m", "16 to 19 °C", "1 to 4 °C"],
              ["Ghorepani, Namche Bazaar", "2,900 to 3,400 m", "3 to 8 °C", "−10 to −4 °C"],
              ["Kyanjin Gompa, Annapurna Base Camp", "3,900 to 4,100 m", "−2 to 4 °C", "−16 to −10 °C"],
              ["Gorak Shep", "5,160 m", "−8 to −2 °C", "−25 to −18 °C"],
            ],
            "Typical figures on clear days. Wind makes any of them feel much colder.",
          ),
          { p: "It's a dry month. Most days are clear from morning to evening. Two or three times, a weather front comes in from the west and leaves snow above 2,500 or 3,000 m, and then the sky opens again." },
          { p: "Days are short, with a little over ten and a half hours of light. Start walking at eight, when the sun reaches the trail, and aim to be inside by three." },
        ],
      },
      {
        h2: "Early January or Late January?",
        blocks: [
          { p: "The first few days belong to the New Year holiday. Poon Hill, Nagarkot and Pokhara are lively until about the 3rd. After that it goes quiet, and it stays quiet for weeks." },
          { p: "Usually the coldest nights fall in the middle of the month. Late January is a touch milder in the sun, but by then more snow has built up on shaded paths and high slopes. If you want dry trails, go early. If you want white hills all around you, go late." },
        ],
      },
      {
        h2: "Four Routes That Work",
        blocks: [
          table(
            ["Trek", "Days", "Highest point", "Why it works in January"],
            [
              ["[[trek:poonhill-trek|Poon Hill]]", "3", "3,210 m", "Lodges open all winter, and the sharpest sunrise of the year"],
              ["[[trek:pikey-peak-trek|Pikey Peak]]", "6", "4,065 m", "Everest and a very long line of peaks, with almost nobody there"],
              ["[[trek:langtang-valley-trek|Langtang Valley]]", "8", "3,870 m at Kyanjin Gompa", "A sunny valley you reach by road, so no flights to wait for"],
              ["[[trek:mardi-himal-trek|Mardi Himal]]", "5", "3,580 m at High Camp", "Machhapuchhre very close; turn back early if the ridge is deep in snow"],
            ],
            "We'd usually leave out the highest viewpoints, such as Tserko Ri and Mardi Base Camp, unless the snow is firm.",
          ),
          { p: "The [[trek:everest-view-trek|Everest View trek]] is a fifth. It stays below 3,900 m, and its lodges in Namche and Khumjung are among the warmest in the hills. Our [[post:winter-trekking-in-nepal-best-routes|winter routes guide]] has more choices." },
          fig(
            trekImage("pikey-peak-trek", "04-sunset-from-pikey-peak-towards-west"),
            "Sunset colours over ridges, looking west from Pikey Peak.",
            "Looking west from Pikey Peak at sunset, in the clear air of the dry season. Archive photograph.",
          ),
        ],
      },
      {
        h2: "What About Everest Base Camp and Annapurna Base Camp?",
        blocks: [
          { p: "Everest Base Camp can be done in January by people who know they cope well with cold. The path is usually clear and some lodges stay open all the way to Gorak Shep, but expect −20 °C at night and icy wind on Kala Patthar. Bring a sleeping bag rated to −20 °C or lower, and leave three spare days for the flights." },
          { p: "Annapurna Base Camp is a different question. The walk isn't too cold. The danger is above it, because the narrow gorge between Deurali and Machhapuchhre Base Camp lies under avalanche slopes. After heavy snow the lodges may close and the path should be left alone. We decide a day or two before, with news from the lodge owners." },
          { p: "Leave Thorong La, Larke La and the three Everest passes for another season. They can open for a few days, but you can't plan a holiday around it." },
        ],
      },
      {
        h2: "Which Lodges Stay Open?",
        blocks: [
          {
            ul: [
              "<strong>Open all winter:</strong> the Poon Hill loop, Ghandruk, Namche, Khumjung, Lukla, and most villages in lower Langtang.",
              "<strong>Partly open:</strong> Kyanjin Gompa, Mardi High Camp, Tengboche, Dingboche, Lobuche, Gorak Shep. Often one or two lodges share the work.",
              "<strong>Often closed:</strong> high camps below passes, the upper Annapurna Circuit after snow, and remote areas such as Manaslu, Kanchenjunga and Dolpo.",
            ],
          },
          { p: "This is one month when a guide with phone numbers is worth a lot. We ring ahead, so you don't reach a locked door at dusk. Rooms aren't heated, but the dining room is, and with few guests you'll get a seat beside the stove." },
        ],
      },
      {
        h2: "What to Pack for January",
        blocks: [
          {
            ul: [
              "A sleeping bag with a comfort rating of −10 °C for low routes, and −20 °C above 4,000 m.",
              "A thick down jacket with a hood. You'll put it on at three in the afternoon and keep it on.",
              "Warm mittens as well as thin gloves, and two hats, in case one gets wet.",
              "Microspikes. Shaded steps hold ice for weeks, even at 2,500 m.",
              "Two hard water bottles. One becomes a hot-water bottle at night, and tubes on hydration packs freeze.",
              "Strong sunscreen and good sunglasses. Snow doubles the sun.",
            ],
          },
          { p: "Our guide to [[post:staying-warm-on-a-winter-trek-in-nepal|staying warm on a winter trek]] covers layers, sleep and the early signs of frostbite." },
        ],
      },
      {
        h2: "Festivals in January",
        blocks: [
          { p: "The month has more going on than you'd think. Maghe Sankranti, around 15 January, marks the turn towards longer days. Families eat yam, sesame sweets and molasses, and bathe where rivers meet. Sonam Lhosar, the Tamang new year, follows the moon and falls late in the month in 2028, so check the date when you book. Our [[post:lhosar-festival-nepal-guide|Lhosar guide]] tells you where to see it, and Tamang villages in Langtang are a good place to be." },
          fig(
            trekImage("langtang-valley-trek", "00-enroute-to-kyanjin-gompa"),
            "A small shrine beside a frozen stream on the way to Kyanjin Gompa.",
            "A frozen stream near Kyanjin Gompa, Langtang. In January the sun is warm by mid-morning and gone by half past three. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Is January Right for You?",
        blocks: [
          { p: "Come in January if you like quiet, love photographs and don't mind a cold bedroom. It also suits people who can only travel in their winter break. Choose another month if a warm shower every day matters to you, if you dream of a high pass, or if it's your first time above 4,000 m." },
          { p: "Book six to eight weeks ahead. Not for rooms, which are easy now, but so that we can match the route to the year's snow. Tell us your dates through the <a href=\"/contact\">contact page</a>, and we'll tell you honestly what's likely to be open." },
        ],
      },
    ],
    faqs: [
      faq("Is January a good time to trek in Nepal?", "Yes, below about 4,000 m. The skies are among the clearest of the year and the trails are nearly empty. Nights are very cold, and high passes are usually closed, so the choice of route matters more than in autumn."),
      faq("How cold is it in Nepal in January?", "In Kathmandu it's about 16 to 19 °C by day and close to freezing before dawn. At 3,000 m nights are around −5 to −10 °C, and at Everest Base Camp height they reach −20 °C or lower."),
      faq("Can I trek to Everest Base Camp in January?", "It's possible, and quiet, for people with good cold-weather gear and some experience at height. Expect −20 °C nights at Gorak Shep, fewer open lodges and possible flight delays. The Everest View trek is an easier choice."),
      faq("Does it snow in January in Nepal?", "In the mountains, yes, a few times in the month, mostly above 2,500 to 3,000 m. Between those days it's dry and sunny. Kathmandu and Pokhara almost never see snow."),
      faq("Are teahouses open in January?", "On the lower, popular routes nearly all are. Higher up, some owners go down to warmer villages, and one or two lodges stay open in each place. We ring ahead to check."),
      faq("Which is the best trek in Nepal in January?", "Poon Hill for a short one, Pikey Peak for the best view of Everest with few people, and Langtang for a full valley trek you can reach by road."),
      faq("Is Thorong La open in January?", "Sometimes, for a few days between snowfalls, but you can't rely on it. There's nowhere to go if the weather changes high up. We don't plan the full Annapurna Circuit in January."),
      faq("Are treks cheaper in January?", "Some costs are, such as hotels in Kathmandu and Pokhara, and you can often join or start a trip at short notice. Permits, guides and transport cost the same all year. Ask us about your dates."),
    ],
    relatedTreks: ["poonhill-trek", "pikey-peak-trek", "langtang-valley-trek", "mardi-himal-trek", "everest-view-trek"],
    tripsNote: "Five treks that stay low enough, or sunny enough, for the coldest month.",
    relatedPosts: ["winter-trekking-in-nepal-best-routes", "staying-warm-on-a-winter-trek-in-nepal", "trekking-in-nepal-in-december", "trekking-in-nepal-in-february", "lhosar-festival-nepal-guide", "nepal-in-winter-without-trekking"],
    tags: ["january", "winter trekking", "nepal weather", "poon hill", "pikey peak"],
    meta: {
      title: "Trekking in Nepal in January: Weather, Lodges and Routes",
      description: "Trekking in Nepal in January: temperatures by height, which teahouses stay open, snow, what to pack, and the routes that work in the coldest month.",
      keywords: "trekking in nepal in january, nepal weather january, nepal trek january, winter trekking nepal, everest base camp january",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "winter-climbing-in-nepal",
    title: "Winter Climbing in Nepal: What Is Possible From December to February",
    cluster: GUIDES,
    date: "2027-11-16",
    hero: {
      image: trekImage("everest-view-trek", "03-close-up-view-of-mount-everest-from-kala-patthar-5644-m-in-2"),
      alt: "Everest with a plume of cloud blowing from its summit, seen from Kala Patthar.",
    },
    excerpt:
      "Winter climbing in the Himalaya has a heroic history and a simple problem: wind. What the cold season is really like on the peaks, which smaller summits can make sense in December, what the permits cost, and why most climbers should wait for April.",
    intro: [
      { p: "On 17 February 1980 two Polish climbers, Krzysztof Wielicki and Leszek Cichy, stood on top of Everest in the middle of winter. Nobody had ever climbed an 8,000 m peak in that season. It started a chapter of Himalayan climbing that only closed in 2021, when ten Nepalis walked together to the winter summit of K2." },
      { p: "Most of us aren't those people. Still, we're asked every year whether a smaller peak can be climbed between December and February. The honest answer is: a few, some of the time, with the right expectations." },
    ],
    sections: [
      {
        h2: "What Makes Winter Different",
        blocks: [
          { p: "<strong>The wind.</strong> In winter the jet stream, the river of fast air that circles the planet, sits right over the Himalaya. On high summits it can blow at 100 km/h or more for weeks. Lower peaks get less, but a day that looks perfect from the village may be impossible at 6,000 m." },
          { p: "<strong>The cold.</strong> At 5,500 m a normal January night is −25 °C. With wind it's far worse, and frostbite can start in minutes on bare skin. Batteries fail, stoves struggle and simple jobs take twice as long." },
          { p: "<strong>The ice.</strong> Wind strips the snow away and leaves hard blue ice. Slopes you could kick steps into in May become a job for front points and sharp tools." },
          { p: "<strong>The light.</strong> There are ten and a half hours of day. A slow summit climb begins and ends in the dark." },
          { p: "In return you get dry, clear air, empty camps, and a silence on the glacier that you won't find in any other month." },
        ],
      },
      {
        h2: "Which Peaks Can Make Sense",
        blocks: [
          table(
            ["Peak", "Height", "First half of December", "January and February"],
            [
              ["[[trek:yala-peak-climbing|Yala Peak]]", "5,520 m", "A reasonable choice for prepared groups", "February in a settled spell; many lodges at Kyanjin shut"],
              ["[[trek:island-peak-climbing|Island Peak]]", "6,189 m", "Possible, with a harder and icier headwall", "Experienced climbers only, and wind often decides"],
              ["[[trek:mera-peak-climbing|Mera Peak]]", "6,476 m", "Possible early, before snow blocks the way in", "Rarely sensible; the Zatrwa La can shut behind you"],
              ["Ama Dablam", "6,812 m", "Some teams finish in early December", "A serious winter climb for experts"],
              ["Peaks above 7,000 m", "", "No", "Expedition climbing for very few people"],
            ],
            "Our set departures run in spring and autumn. Winter dates are only arranged privately, after a talk about your experience.",
          ),
          { p: "Look closely at that table and you'll see that most of what we'd recommend is really late autumn. The first two weeks of December often keep November's calm weather, with colder nights and nobody else around. After the 20th it's another world." },
          fig(
            trekImage("yala-peak-climbing", "00-yala-peak"),
            "The snow slopes of Yala Peak in Langtang.",
            "Yala Peak in Langtang. Its modest height makes it the most practical cold-season climb. Archive photograph.",
          ),
        ],
      },
      {
        h2: "What Counts as Winter?",
        blocks: [
          { p: "There are two answers, and climbers argue about them. For permits, Nepal's winter season is December to February. For the record books, many climbers accept only ascents between the solstice, about 21 December, and the equinox in March." },
          { p: "It matters if you want to write 'winter ascent' in your climbing log. It doesn't matter to your toes, which are cold either way." },
        ],
      },
      {
        h2: "What the Permits Cost",
        blocks: [
          { p: `Winter fees are lower, because few people come. In the ${source(DOT_FEES, "Department of Tourism's table")}, in force since September 2025, the winter rate for foreign climbers is:` },
          {
            ul: [
              "Peaks below 6,500 m: USD 175, the same as in autumn and half the spring rate.",
              "6,501 to 6,999 m: USD 125.",
              "Ama Dablam: USD 500, against USD 1,000 in spring and autumn.",
              "Manaslu: USD 1,500. The other 8,000 m peaks apart from Everest: USD 750.",
              "Everest: USD 3,750, a quarter of the spring price.",
            ],
          },
          { p: "Don't let the discount decide. In winter you spend more on staff, fuel and equipment than you save on paper. Rates can change, so we confirm them when you book. The full system is in our guide to [[post:nma-peak-permits-and-fees|peak permits and fees]]." },
        ],
      },
      {
        h2: "Clothes and Equipment",
        blocks: [
          { p: "Take the standard list for a 6,000 m peak and move everything up a grade." },
          {
            ul: [
              "<strong>Boots:</strong> double boots made for 6,000 m at the least. For January, the type made for 8,000 m isn't too much.",
              "<strong>Hands:</strong> two pairs of expedition mittens, plus gloves you can clip a carabiner with.",
              "<strong>Suit:</strong> a heavy down jacket and down trousers for summit day.",
              "<strong>Sleeping bag:</strong> rated to −30 °C comfort, with a thick mat and a foam mat under it.",
              "<strong>Ice gear:</strong> sharp steel crampons and an axe that bites. Aluminium is for spring snow.",
              "<strong>Face:</strong> goggles and a mask that leaves no skin showing.",
            ],
          },
          { p: "Most of this can be rented in Thamel. Try boots on with your thickest socks, and look at the crampon points before you pay. The full list is in our [[post:peak-climbing-gear-list|peak climbing gear guide]]." },
        ],
      },
      {
        h2: "A Better Way to Use the Winter",
        blocks: [
          { p: "For most people the best winter climb in Nepal is the one they get ready for. Use the cold months for training, ice practice at home and a winter trek that shows you how you cope at −15 °C. Langtang in December or [[trek:pikey-peak-trek|Pikey Peak]] in January will teach you a great deal, with a stove to come back to." },
          { p: "Then climb in April or October, when the odds are on your side. Our [[post:how-to-train-for-a-trekking-peak-in-nepal|16-week plan]] started in mid-December brings you to a spring summit in good shape." },
        ],
      },
      {
        h2: "If You Still Want to Go",
        blocks: [
          { p: "Good. Some people do, and it can be the climb of a lifetime. Here's what we'd ask of you." },
          {
            ul: [
              "At least one 6,000 m peak already, and real winter climbing at home.",
              "Three or four spare days for wind, not one.",
              "Insurance that covers climbing to your height, in winter. Read the wording, because some policies name the months.",
              "A calm acceptance that you may not stand on top. In winter that's the most likely ending.",
            ],
          },
          { p: "Write to us through the <a href=\"/contact\">contact page</a> with your climbing history and dates. If we think it's a bad idea, we'll tell you why, and suggest a better one." },
          fig(
            trekImage("mera-and-island-peak-climbing", "01-chhukung-ri-154-imja-tse-und-tsho-2007-gje"),
            "Island Peak and the Imja glacier, seen from Chhukung Ri.",
            "Island Peak and the Imja glacier from Chhukung Ri. Wind closes the climb more often than snow does. Archive photograph.",
          ),
        ],
      },
    ],
    faqs: [
      faq("Can you climb in Nepal in winter?", "Yes. Permits are given all year, and winter is December to February for that purpose. Yala Peak, and Island Peak early in December, are the most realistic choices. High wind and deep cold make success much less likely than in spring or autumn."),
      faq("Can I climb Island Peak in December?", "In the first half of the month it's possible in a settled spell, with experience and very good equipment. The headwall is icier and high camp is much colder than in November. Later in the month the wind usually takes over."),
      faq("Is Mera Peak possible in winter?", "Rarely a good idea. The route in crosses the Zatrwa La at 4,610 m, which can fill with snow and cut you off. Early December is the latest we'd consider."),
      faq("How cold is it on a 6,000 m peak in January?", "Around −25 °C at high camp on a calm night, and −30 °C or lower near the summit before dawn. Wind can make it feel like −45 °C, at which bare skin freezes in minutes."),
      faq("Are winter climbing permits cheaper?", "Than in spring, yes. For peaks below 6,500 m a foreign climber pays USD 175 in winter, against USD 350 in spring. Everest falls from USD 15,000 to USD 3,750. The other costs of climbing go up."),
      faq("Who first climbed Everest in winter?", "Krzysztof Wielicki and Leszek Cichy of Poland, on 17 February 1980. It was the first winter ascent of any 8,000 m peak."),
      faq("Do you run fixed winter climbing departures?", "No. Our regular dates are in spring and autumn. We'll discuss a private winter climb with experienced people, usually for early December or for Yala Peak in February."),
      faq("What is the best month to climb a peak in Nepal?", "Late April and May, or October to early November. Those weeks have the calmest weather of the year at 6,000 m. May is the warmest of them and October has the clearest skies."),
    ],
    relatedTreks: ["yala-peak-climbing", "island-peak-climbing", "mera-peak-climbing", "naya-kanga-peak-climbing", "pikey-peak-trek"],
    tripsNote: "Our climbs run in spring and autumn. Ask about private early-December dates.",
    relatedPosts: ["peak-climbing-in-nepal-in-november", "nma-peak-permits-and-fees", "how-to-train-for-a-trekking-peak-in-nepal", "peak-climbing-gear-list", "staying-warm-on-a-winter-trek-in-nepal", "peak-climbing-in-langtang-near-kathmandu"],
    tags: ["winter climbing", "peak climbing", "yala peak", "island peak", "permits"],
    meta: {
      title: "Winter Climbing in Nepal: Peaks, Cold, Wind and Permits",
      description: "Winter climbing in Nepal from December to February: wind and cold, the few peaks that make sense, winter permit fees, gear, and when to wait for spring.",
      keywords: "winter climbing nepal, island peak in december, yala peak winter, winter climbing permit nepal, himalaya winter ascent",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "village-homestays-in-nepal",
    title: "Village Homestays in Nepal: Sirubari, Ghalegaun and How to Choose",
    cluster: GUIDES,
    date: "2027-11-23",
    hero: {
      image: trekImage("ghalegaun-ghanpokhara-village-tour", "00-ghalegaun-village-in-lamjung"),
      alt: "Houses of Ghalegaun village on its ridge in Lamjung.",
    },
    excerpt:
      "A night in a village house teaches you more about Nepal than a week of hotels. How homestays work, what the room, the food and the toilet are like, good manners in a Nepali kitchen, and which village suits which traveller.",
    intro: [
      { p: "You arrive on a ridge in the middle of the afternoon, someone puts marigolds round your neck, and an hour later you're sitting on a low stool in a stranger's kitchen, shelling beans. That's a homestay. It isn't a small hotel, and it isn't a show." },
      { p: "Nepal has hundreds of them now, and they vary a lot. Some are well-run village projects with a rota and a shared fund. Others are a guesthouse with a new sign. Here's how to tell, and what to expect." },
    ],
    sections: [
      {
        h2: "How a Village Homestay Works",
        blocks: [
          { p: `In 1997 the village of Sirubari, in Syangja, decided to welcome guests in its own homes instead of building a hotel. It's usually called Nepal's first organised homestay, and ${source("https://ekantipur.com/news/2025/01/22/en/homestay-business-spread-from-sirubari-19-48.html", "the idea spread from there")} across the country.` },
          { p: "In the good ones a village committee runs everything. It checks the houses, sets one price, and gives guests to families in turn, so that nobody competes and nobody is left out. Part of what you pay goes to the host, and part to a common fund for paths, the school or the community hall." },
          { p: "That's why you usually can't pick your house. It's a feature, not a fault." },
        ],
      },
      {
        h2: "What It's Like, Honestly",
        blocks: [
          {
            ul: [
              "<strong>The room:</strong> simple and clean, with a real bed, a mattress and thick blankets. You may share with one other person from your group. There's no heating.",
              "<strong>The bathroom:</strong> usually outside or shared. Expect a squat toilet in many houses, and a bucket of hot water for washing. Some homes have a Western toilet, so ask ahead if you need one.",
              "<strong>The food:</strong> dal bhat, cooked on a wood or gas stove, with vegetables from the garden. Millet bread, honey, buffalo milk and home-made raksi often appear.",
              "<strong>The evening:</strong> supper by seven, some talk, often singing and dancing, and bed by nine.",
              "<strong>The morning:</strong> cocks, prayer bells and sweeping, from about five.",
            ],
          },
          { p: "Younger people often speak some English, and older ones may speak Hindi or a few army phrases, because many hill villages have sent men to the Gurkha regiments for generations. With a guide to translate, you get past smiles and into real conversation." },
          fig(
            trekImage("ghalegaun-ghanpokhara-village-tour", "01-ghalegaun-mountain-view"),
            "A long line of snow peaks beyond dark ridges, seen from Ghalegaun at dusk.",
            "The mountains from Ghalegaun, 2,100 m, in the last light. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Which Village Suits You?",
        blocks: [
          table(
            ["Village", "Height", "From", "Character", "Best for"],
            [
              ["Sirubari", "1,700 m", "Pokhara, about 2.5 hours", "The original: very tidy, with a garland welcome and a send-off", "First homestay, families, short of time"],
              ["Ghalegaun and Ghanpokhara", "2,100 m", "Besisahar, then a hill road", "Two Gurung villages on a ridge facing the Annapurnas", "Big mountain views, tea gardens, walking"],
              ["Bandipur and around", "1,030 m", "The Pokhara highway", "A bazaar town, with Magar villages nearby", "Mixing comfort with a village day"],
              ["Tamang villages below Langtang", "2,000 to 2,500 m", "Kathmandu by road", "Wooden houses, Buddhist culture, walking between villages", "Trekkers"],
              ["Tharu villages by Chitwan and Bardia", "150 m", "The parks", "Mud-and-thatch houses, stick dances, rice and fish", "Combining with a safari"],
            ],
          ),
          { p: "The [[trek:sirubari-village-tour|Sirubari tour]] is three days from Pokhara. The [[trek:ghalegaun-ghanpokhara-village-tour|Ghalegaun and Ghanpokhara tour]] is four. If you'd like both, with Bandipur between them, the [[trek:himalayan-village-tour|Himalayan Village Tour]] takes six." },
        ],
      },
      {
        h2: "Good Manners in the House",
        blocks: [
          {
            ul: [
              "Take your shoes off at the door, and ask before you enter the kitchen. In some homes the cooking area is sacred.",
              "Eat with your right hand or a spoon, and don't touch shared food with a hand you've eaten from.",
              "If you're full, put your hand over the plate and say <em>pugyo</em>, enough. Otherwise more rice will come.",
              "Dress as the village does, with shoulders and knees covered, and never wash at the tap without clothes on.",
              "Ask before you photograph people, and show them the picture afterwards.",
              "Don't promise to send things unless you will.",
            ],
          },
          { p: "Small gifts are welcome, but keep them useful: tea, fruit, school supplies given to the teacher rather than to children in the lane. A photo of your own family is the best conversation starter there is." },
        ],
      },
      {
        h2: "How to Tell a Good Homestay",
        blocks: [
          { p: "Ask three questions before you book, whoever you book with. Does a village committee share out the guests? Does the money reach the family that cooks for you? Do the hosts sleep in the same house?" },
          { p: "If the answers are yes, it's real. If the owner lives in Kathmandu and a manager checks you in, it's a guesthouse. That may be a perfectly nice place, but it isn't what you came for." },
          { p: "Be careful too with villages that offer visits to schools or children's homes as an activity. We don't include them. Children aren't an attraction, and lessons matter more than guests." },
        ],
      },
      {
        h2: "When to Go",
        blocks: [
          { p: "October to April is the season. Late October and November have the harvest and the clearest views, and we've written about [[post:rice-harvest-season-in-nepal-village-walks|harvest walks]]. December and January are quiet and sunny by day, with nights near 3 or 4 °C at 2,000 m, so bring a warm layer and a sleeping-bag liner. March and April bring rhododendrons, and a little haze." },
          { p: "June, for rice planting, is muddy and joyful. July and August are for those who don't mind leeches and landslides on the road." },
          fig(
            trekImage("ghalegaun-ghanpokhara-village-tour", "04-lamjung-himal"),
            "Lamjung Himal seen from the ridge near Ghalegaun.",
            "Lamjung Himal from the Ghalegaun ridge. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Is It for You?",
        blocks: [
          { p: "A homestay is wonderful with children of about five and over, who find friends in minutes. It works well as the soft end of a hard trek. It's less good if you have trouble with squat toilets or uneven steps, or if you need a private bathroom to enjoy your holiday. There's no shame in that. Stay in Bandipur, and visit the villages by day." },
          { p: "Give it two nights if you can. On the first you're a guest. On the second, somebody hands you a knife and a pile of potatoes. Tell us how you like to travel through the <a href=\"/contact\">contact page</a>, and we'll suggest a village." },
        ],
      },
    ],
    faqs: [
      faq("What is a homestay in Nepal?", "You sleep and eat in a family's own house in a village. In the best ones a committee shares guests between households at one fixed price, and part of the money goes to a village fund."),
      faq("Which was the first homestay village in Nepal?", "Sirubari, in Syangja district south-west of Pokhara, is generally recognised as the first organised one. It began in 1997. Ghalegaun in Lamjung followed and is now one of the best known."),
      faq("Are homestays in Nepal safe?", "Yes. You're a guest of the whole village, and people look after you. Use the normal sense you'd use anywhere: drink treated water, carry a torch for the path at night and keep valuables simple."),
      faq("Do homestays have hot showers and Western toilets?", "Some do, many don't. A bucket of hot water and a squat toilet are normal. Tell us in advance if you need a Western toilet, and we'll ask the village for a house that has one."),
      faq("What food will I eat?", "Mostly dal bhat, with lentils, rice, garden vegetables and pickle, twice a day. Breakfast is often bread or beaten rice with tea and eggs. Vegetarians are very easy to feed. Tell us about allergies before you go."),
      faq("Do I need a guide for a homestay?", "You can go without one, but you'll miss most of the conversation. A guide translates, explains customs and helps the hosts understand you too. All our village tours include one."),
      faq("Is a homestay suitable for children?", "Yes, from about five years old. There's space, animals and other children to play with, and the walking is short. Nights are cold in winter, so bring warm pyjamas."),
      faq("How long should I stay?", "Two nights in one village is best. With one night you arrive late and leave early, and you miss the ordinary day in between, which is the good part."),
    ],
    relatedTreks: ["sirubari-village-tour", "ghalegaun-ghanpokhara-village-tour", "himalayan-village-tour", "nepal-cultural-tour", "tamang-heritage-trek"],
    tripsNote: "Village tours of three to six days, staying with families, with a guide who translates.",
    relatedPosts: ["bandipur-gorkha-tansen-hill-towns-nepal", "rice-harvest-season-in-nepal-village-walks", "asar-15-rice-planting-festival-nepal", "nepal-cultural-tour-itineraries", "food-on-the-trail-in-nepal"],
    tags: ["homestay", "village tours", "sirubari", "ghalegaun", "culture"],
    meta: {
      title: "Homestay in Nepal: Sirubari, Ghalegaun and How to Choose",
      description: "What a village homestay in Nepal is really like: rooms, food, toilets and manners, how the money is shared, and whether Sirubari or Ghalegaun suits you.",
      keywords: "homestay in nepal, sirubari homestay, ghalegaun homestay, village tour nepal, nepal village stay",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "best-places-to-photograph-the-himalayas",
    title: "Photographing the Himalaya: Best Viewpoints, Months and Light",
    cluster: GUIDES,
    date: "2027-11-30",
    hero: {
      image: trekImage("nepal-photography-tour", "03-mountain-view-from-bandipur-nepal"),
      alt: "Himalayan peaks at dawn above a sea of cloud, framed by pine branches at Bandipur.",
    },
    excerpt:
      "Where to stand for each of the great mountains, which month has the clearest air, and simple settings for snow, first light and stars. For phones as well as big cameras, and with viewpoints you can reach by car as well as on foot.",
    intro: [
      { p: "Most disappointing mountain photographs have the same cause. The place was right and the hour was wrong. At noon the Himalaya looks flat and pale, and at six in the morning the same ridge is on fire." },
      { p: "So this guide is as much about time as about places. You don't need an expensive camera for it. You do need an alarm clock." },
    ],
    sections: [
      {
        h2: "Where to Stand for Each Big Peak",
        blocks: [
          table(
            ["Mountain", "Best viewpoint", "Best light", "How you get there"],
            [
              ["Everest, 8,849 m", "Kala Patthar, 5,545 m", "Sunset, when the last sun is on the summit", "Everest Base Camp trek"],
              ["Everest, Lhotse, Makalu", "Gokyo Ri or Renjo La, about 5,360 m", "Late afternoon", "Gokyo trek"],
              ["Everest from low down", "Pikey Peak, 4,065 m", "Sunrise", "A six-day trek"],
              ["Ama Dablam, 6,812 m", "Tengboche and Khumjung", "Late afternoon", "Everest View trek and beyond"],
              ["Machhapuchhre, 6,993 m", "Sarangkot, Mardi Himal ridge", "Sunrise", "By car, or a five-day trek"],
              ["Annapurna South, Hiunchuli", "Ghandruk, Poon Hill", "Sunrise", "By jeep, or a short trek"],
              ["Annapurna I, 8,091 m", "Annapurna Base Camp", "First sun on the south face", "A trek of five days or more"],
              ["Dhaulagiri, 8,167 m", "Poon Hill, 3,210 m", "Sunrise", "A three-day trek"],
              ["Manaslu, 8,163 m", "Samagaun and Birendra lake", "Early morning", "Manaslu Circuit"],
              ["Langtang Lirung, 7,227 m", "Kyanjin Ri, above Kyanjin Gompa", "Early morning", "Langtang trek"],
            ],
          ),
          { p: "Notice how many of the easy ones are around Pokhara. No other town in the world has peaks of 7,000 and 8,000 m so close and so high above it." },
        ],
      },
      {
        h2: "Views Without Trekking",
        blocks: [
          {
            ul: [
              "<strong>Sarangkot, 1,592 m.</strong> A drive of half an hour from Pokhara. Machhapuchhre turns pink while the lake below is still dark.",
              "<strong>Nagarkot, 2,175 m.</strong> On the rim of the Kathmandu valley, with a wide, distant line of peaks. Best from late October to December.",
              "<strong>Phewa Lake.</strong> For the reflection you need no wind. Be on the shore, or in a boat, before seven.",
              "<strong>Bandipur, 1,030 m.</strong> A sea of cloud fills the valley on many winter mornings, with the summits floating above it.",
              "<strong>A mountain flight.</strong> An hour along the range, with Everest at eye level through the window. Hold the lens close to the glass, and wear dark clothes against reflections.",
            ],
          },
          { p: "Our eight-day [[trek:nepal-photography-tour|Nepal Photography Tour]] links Nagarkot, Bandipur, Sarangkot and Chitwan, with every sunrise and sunset planned. The [[trek:annapurna-photography-tour|Annapurna Photography Tour]] stays with one range for five days." },
          fig(
            trekImage("annapurna-photography-tour", "05-annapurna-range-and-the-phewa-lake"),
            "Phewa Lake at Pokhara with Machhapuchhre and the Annapurna range above it.",
            "The Annapurnas above Phewa Lake. The water is stillest in the first hour after sunrise. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Which Month Has the Best Light?",
        blocks: [
          table(
            ["Months", "Air", "What you get"],
            [
              ["October", "Washed clean by the monsoon", "Green hills, white peaks, and other photographers"],
              ["November to mid-December", "The clearest of the year", "Hard blue skies and long, low light"],
              ["Late December to February", "Very clear high up; fog low down", "Snow on the ridges, cloud seas, empty viewpoints"],
              ["March to April", "Hazier every week", "Rhododendrons, softer colours, best before eight"],
              ["May", "Haze and afternoon cloud", "Storm light, if you're lucky"],
              ["June to September", "Mostly cloud", "Mist, green terraces, and sudden clearings; Mustang is dry"],
            ],
          ),
          { p: "For stars, go near the new moon and above 3,000 m. The Milky Way's bright centre is in the evening sky from about April to October. In winter you get Orion above the snow instead, which is no hardship." },
        ],
      },
      {
        h2: "Simple Settings That Work",
        blocks: [
          {
            ul: [
              "<strong>Snow turns grey</strong> because the camera tries to darken it. Add one stop of exposure, or on a phone touch the snow and slide the brightness up a little. Check that the white still has detail.",
              "<strong>Sunrise</strong> starts before the sun does. Be ready thirty minutes early. The best colour on the summits often lasts under five minutes.",
              "<strong>Use a longer lens than you think.</strong> A wide lens makes giant mountains look small. Between 70 and 200 mm they become giants again. On a phone, use the 3× lens and don't pinch further.",
              "<strong>Put something in front.</strong> A chorten, a yak, a roof or a person gives the peak its size.",
              "<strong>Stars:</strong> tripod, widest aperture, 15 to 20 seconds, ISO 1600 to 3200, and focus by hand on a bright star.",
            ],
          },
        ],
      },
      {
        h2: "Looking After Your Kit in the Cold",
        blocks: [
          { p: "Cold empties batteries. Carry two or three spares in an inside pocket, and take them to bed with you. Charging in lodges costs money and gets dearer as you climb, so a power bank pays for itself in a week." },
          { p: "When you come in from the cold, leave the camera closed in its bag for an hour. Otherwise water condenses inside it. Bring a blower, because dust is a bigger enemy than snow on the lower trails and in Mustang. And bring twice the memory cards you expect to fill." },
        ],
      },
      {
        h2: "Mustang and the Desert Light",
        blocks: [
          { p: "Behind the Annapurnas there's another Nepal, in red, ochre and grey. The cliffs of Dhakmar and the walls of Lo Manthang are at their best in the first and last hour of sun, and it hardly rains there even in July. The [[trek:upper-mustang-photography-tour|Upper Mustang Photography Tour]] goes by jeep, so your equipment rides with you." },
          { p: "You can't take pictures inside the old monasteries, whose wall paintings are five hundred years old. The rule is enforced, and it's fair. Look instead. You'll remember more." },
          fig(
            trekImage("upper-mustang-photography-tour", "03-dhakmar-cliffs"),
            "Eroded red, ochre and grey cliffs above a river gorge at Dhakmar in Upper Mustang.",
            "The cliffs at Dhakmar, Upper Mustang. Archive photograph.",
          ),
        ],
      },
      {
        h2: "People, Temples and Drones",
        blocks: [
          { p: "Ask before you photograph someone, with a smile and a lifted camera if you have no words. Accept no the first time. Don't photograph cremations at Pashupatinath from close by, however many others do. Sadhus who pose will expect a small payment, so agree on it first." },
          { p: `Drones are another story. Foreign visitors must first ${source("https://caanepal.gov.np/functions/general-aviation/drones", "register the drone with the Civil Aviation Authority")}, and flying in a national park or conservation area needs further permission. That covers nearly every place in this article. It takes time and money, and drones have been confiscated. If you're not on a professional job, leave it at home.` },
        ],
      },
      {
        h2: "Plan Around the Light",
        blocks: [
          { p: "Give each place two mornings, because one will be cloudy. That single rule improves people's pictures more than any lens does. Then sleep where you want to shoot, not an hour away, and rest in the middle of the day, when the light is poor anyway." },
          { p: "For the city, a day with our [[trek:kathmandu-photography-tour|Kathmandu photography guide]] starts at Boudhanath at dawn. For everything else, tell us which mountain you've always wanted on your wall through the <a href=\"/contact\">contact page</a>, and we'll plan the dates backwards from there." },
        ],
      },
    ],
    faqs: [
      faq("What is the best place to photograph Mount Everest?", "Kala Patthar at 5,545 m, in the last light of the day, when the summit glows above Nuptse. Gokyo Ri and Renjo La give a wider view with lakes and more peaks. Without trekking, a mountain flight is the closest you'll get."),
      faq("Which month has the clearest mountain views in Nepal?", "November, followed by the first half of December and October. January and February are very clear too, at height, with fog in the low valleys on many mornings. April and May are the haziest dry months."),
      faq("Where can I photograph the Himalaya without trekking?", "Sarangkot and Phewa Lake at Pokhara, Nagarkot near Kathmandu, and Bandipur between them. All are reached by car. Ghandruk needs a jeep ride and a very short walk."),
      faq("Is a phone good enough?", "Yes, for most people. Modern phones do well at sunrise and even at night on something steady. Their weak point is distant peaks, so use the built-in telephoto lens and don't zoom beyond it."),
      faq("What lens should I bring on a trek?", "One zoom from about 24 to 105 or 24 to 120 mm covers most of it. If you'll carry a second, make it a light 70 to 200 or 70 to 300 mm. For wildlife in Chitwan or Bardia, take 300 mm or more."),
      faq("Can I fly a drone in Nepal?", "Only with permission. Foreigners must register the drone with the Civil Aviation Authority, and national parks and conservation areas need separate approval. Flying without it can mean a fine and losing the drone."),
      faq("Can I take photos inside temples and monasteries?", "Outside, nearly always. Inside, ask each time. Many monasteries forbid it to protect old paintings, and some Hindu temples don't admit visitors who aren't Hindu. A guide will know."),
      faq("Do your photography tours include teaching?", "They're planned around light and places, with a guide who knows where to stand and when, rather than as a classroom. If you'd like a professional photographer as a teacher, ask when you book and we'll quote for one."),
    ],
    relatedTreks: ["nepal-photography-tour", "annapurna-photography-tour", "upper-mustang-photography-tour", "kathmandu-photography-tour", "poonhill-trek", "pikey-peak-trek"],
    tripsNote: "Tours built around first and last light, plus two short treks with famous sunrises.",
    relatedPosts: ["nagarkot-and-sunrise-viewpoints-near-kathmandu", "photographing-tihar-in-nepal", "photographing-dashain-in-nepal", "mountain-flights-in-nepal-guide", "day-hikes-from-pokhara", "best-time-to-visit-nepal-trekking-seasons"],
    tags: ["photography", "viewpoints", "himalaya", "sunrise", "pokhara"],
    meta: {
      title: "Best Places to Photograph the Himalaya in Nepal",
      description: "The best places to photograph the Himalaya in Nepal: a viewpoint for each big peak, the clearest months, simple camera settings and the rules on drones.",
      keywords: "best places to photograph himalayas nepal, nepal photography, everest photography, sunrise nepal, sarangkot sunrise, nepal drone rules",
    },
  },
];
