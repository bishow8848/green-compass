import type { BlogContent } from "./build";
import { trekImage } from "./images";
import { source } from "./news-a";
import { DOT_FEES, GUIDES, SEASONAL, faq, fig, table } from "./y2027-kit";

/** 2027 series, 25 May to 15 June: Khumbu routes, rice planting, the free peaks, reaching Muktinath. */
export const y2027P06: BlogContent[] = [
  // ──────────────────────────────────────────────────────────────────
  {
    slug: "everest-base-camp-vs-gokyo-vs-three-passes",
    title: "Everest Base Camp, Gokyo Lakes or the Three Passes: Choosing a Khumbu Route",
    cluster: GUIDES,
    date: "2027-05-25",
    hero: {
      image: trekImage("gokyo-lake-trek", "02-gokyo-lake-the-paradise"),
      alt: "A turquoise lake at Gokyo surrounded by brown hills and snow peaks.",
    },
    excerpt:
      "All three start at Lukla and share the trail to Namche. Then one goes to the world's most famous base camp, one to a chain of blue lakes, and one over three passes above 5,300 m. Days, difficulty, crowds and views compared, with a clear pick for each type of trekker.",
    intro: [
      { p: "If you want to see Everest on foot, you have three classic choices, and a fourth that joins two of them. They begin with the same flight and the same first two days. After Namche Bazaar they become very different holidays." },
      { p: "The base camp route is the famous one. In our view it isn't automatically the best one. Here is how to decide." },
    ],
    sections: [
      {
        h2: "The Four Routes Compared",
        blocks: [
          table(
            ["", "Everest Base Camp", "Gokyo Lakes", "Base Camp, Gokyo and Cho La", "Three Passes"],
            [
              ["Days, Kathmandu to Kathmandu", "12", "10", "15", "15"],
              ["Highest point", "Kala Patthar, 5,545 m", "Gokyo Ri, 5,357 m", "Kala Patthar, 5,545 m", "Kala Patthar, 5,545 m, and Kongma La, 5,535 m"],
              ["Highest night", "5,160 m", "4,800 m", "About 5,160 m", "5,160 m"],
              ["Passes", "None", "None", "Cho La, 5,420 m", "Kongma La, Cho La, Renjo La"],
              ["Difficulty", "Challenging, from altitude", "Moderate to challenging", "Hard", "Very hard"],
              ["Crowds", "Heavy in season", "Light to moderate", "Mixed", "Light on the passes"],
              ["Best view", "Everest from Kala Patthar", "Four 8,000 m peaks from Gokyo Ri", "Both", "Both, and more"],
              ["Good for", "The name, the history, the glacier", "Scenery and calm", "Fit trekkers with two weeks", "Experienced, very fit trekkers"],
            ],
            "Day counts are for our itineraries. Add a night or two in Kathmandu at each end and one spare day for Lukla.",
          ),
        ],
      },
      {
        h2: "Everest Base Camp: The Classic",
        blocks: [
          { p: "There is a reason so many people walk to [[trek:everest-base-camp-trek|Everest Base Camp]]. The trail goes through Tengboche, whose monastery has Everest and Ama Dablam behind it, along a valley of 6,000 m peaks, and ends on a glacier at the foot of the highest mountain in the world. In spring you arrive among expeditions." },
          { p: "What surprises people is that you can't see the summit from the camp. The view comes from Kala Patthar the evening before or the next dawn, and it is a stiff climb in thin, freezing air." },
          { p: "The trade-off is company. In October and April the lodges are full and the trail has queues at the bridges. If that would spoil it for you, look at the next one." },
          fig(
            trekImage("everest-base-camp-trek", "02-view-of-tengboche-from-phortse-on-the-way-to-pheriche-nepal"),
            "Tengboche on its forested ridge, seen across the valley from Phortse.",
            "Tengboche from Phortse. The base camp trail passes through the monastery village on day four. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Gokyo Lakes: The One We Recommend Most Often",
        blocks: [
          { p: "The [[trek:gokyo-lake-trek|Gokyo Lakes trek]] leaves the crowd just past Namche and climbs a quiet side valley. The lakes are bright turquoise, fed by the longest glacier in Nepal, and the village sits right on the shore of the third one." },
          { p: "From Gokyo Ri you see Everest, Lhotse, Makalu and Cho Oyu, four of the world's six highest mountains, with the lake below you. Many trekkers who have done both say it is the better view. The nights are lower, which makes the whole trip easier on your body, and it needs two days fewer." },
          { p: "The catch is that you go home without having been to base camp. If people at work will ask, and that would bother you, take that seriously." },
        ],
      },
      {
        h2: "Both in One: Over the Cho La",
        blocks: [
          { p: "The [[trek:everest-base-camp-trek-with-gokyo-lakes-and-cho-la-pass|Base Camp, Gokyo and Cho La trek]] is the best use of fifteen days in the Khumbu, if you are fit. We go to Gokyo first, because its gentler heights prepare you, then cross the Cho La and arrive at base camp well acclimatised." },
          { p: "The pass itself is a long day: a steep, stony climb, a short glacier where you want microspikes, and a loose descent. In fresh snow it closes, and you walk round through Phortse instead, which costs a day." },
        ],
      },
      {
        h2: "The Three Passes: For People Who Train",
        blocks: [
          { p: "The [[trek:everest-three-pass-trek|Three Passes trek]] makes a full circle through the Kongma La, the Cho La and the Renjo La. You see every valley and walk almost nothing twice. It is one of the finest treks in the world, and it is punishing: three days of eight to ten hours above 5,000 m, inside a week." },
          { p: "Choose it only if you have been above 4,500 m before and slept well, can walk eight hours on consecutive days, and don't mind if weather takes a pass away from you. Our [[post:nepal-high-passes-compared|comparison of Nepal's high passes]] describes each crossing." },
          fig(
            trekImage("gokyo-lake-trek", "06-glacier-ngozumpa"),
            "The rubble-covered surface of the Ngozumpa Glacier with peaks behind.",
            "The Ngozumpa Glacier beside Gokyo. The Cho La and Three Passes routes both cross it. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Which One Should You Choose?",
        blocks: [
          {
            ul: [
              "<strong>\"I have dreamed of base camp since I was ten.\"</strong> Go to base camp. Nothing else will do.",
              "<strong>\"I want the best scenery for the least suffering.\"</strong> Gokyo.",
              "<strong>\"I hate crowds.\"</strong> Gokyo in the main season, or base camp in December.",
              "<strong>\"I'm fit and I only get to do this once.\"</strong> Base Camp, Gokyo and Cho La.",
              "<strong>\"I've done base camp already.\"</strong> Three Passes.",
              "<strong>\"I only have a week.\"</strong> None of these. The five-day [[trek:everest-view-trek|Everest View trek]] shows you Everest from the ridge above Namche.",
            ],
          },
        ],
      },
      {
        h2: "When to Go and When to Book",
        blocks: [
          { p: "All four are at their best from late September to late November and from March to May. The passes add conditions: snow can linger into early April, and storms can close them from mid-November. For the Cho La or Three Passes, mid-October to early November is the surest window." },
          { p: "For autumn 2027, book by July. Lukla flights, good guides and rooms at Gorak Shep and Gokyo go first. In peak weeks flights usually leave from Manthali, four to five hours by road from Kathmandu." },
          { p: "Current prices are on each trip page. If you're torn between two, tell us your fitness, dates and what you most want to see through the <a href=\"/contact\">contact page</a>. We'll give you a straight recommendation." },
        ],
      },
    ],
    faqs: [
      faq("Is Gokyo better than Everest Base Camp?", "For scenery and quiet, many trekkers think so. Gokyo Ri shows four 8,000 m peaks, and the trail is far less crowded. Base camp has the history, the glacier and the name."),
      faq("Is the Gokyo trek easier than Everest Base Camp?", "Slightly. It is shorter, and its highest night is about 4,800 m rather than 5,160 m. Altitude is still serious on both, so the pace matters more than your fitness."),
      faq("How hard is the Three Passes trek?", "It is the hardest of the standard Everest treks, with three crossings above 5,300 m within about a week. You need strong fitness and earlier experience at altitude."),
      faq("Can I do Everest Base Camp and Gokyo in one trek?", "Yes, by crossing the Cho La at 5,420 m. Our version takes 15 days from Kathmandu, and visits Gokyo first for better acclimatisation."),
      faq("Can you see Everest from Everest Base Camp?", "Not the summit. It is hidden behind the West Shoulder. The classic view is from Kala Patthar, 5,545 m, above Gorak Shep."),
      faq("Do I need special equipment for the Cho La?", "Microspikes and trekking poles, warm layers and sunglasses. The glacier section is short and not technical, but it is icy early in the morning."),
      faq("Which route has the fewest people?", "Gokyo is quieter than the base camp trail throughout the season. The Renjo La and Kongma La are quieter still."),
      faq("How far ahead should I book an autumn Everest trek?", "About three to four months. By August the best guides and early Lukla flights for October are largely taken."),
    ],
    relatedTreks: ["everest-base-camp-trek", "gokyo-lake-trek", "everest-base-camp-trek-with-gokyo-lakes-and-cho-la-pass", "everest-three-pass-trek", "everest-view-trek"],
    tripsNote: "Every Khumbu route in this comparison.",
    relatedPosts: ["everest-base-camp-vs-annapurna-base-camp", "kala-patthar-vs-everest-base-camp", "nepal-high-passes-compared", "how-hard-is-the-everest-base-camp-trek", "best-time-for-everest-base-camp-trek", "namche-bazaar-acclimatisation-guide"],
    tags: ["everest base camp", "gokyo lakes", "three passes", "cho la", "comparison", "khumbu"],
    meta: {
      title: "Everest Base Camp vs Gokyo vs Three Passes Trek",
      description: "Which Khumbu trek is right for you? Everest Base Camp, Gokyo Lakes, Cho La and the Three Passes compared on days, difficulty, crowds and views.",
      keywords: "Everest Base Camp vs Gokyo, Three Passes trek difficulty, Gokyo Lakes trek, Cho La pass, best Everest trek, Khumbu treks compared",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "asar-15-rice-planting-festival-nepal",
    title: "Asar 15: Join Nepal's Rice-Planting Festival in the Mud",
    cluster: SEASONAL,
    date: "2027-06-01",
    hero: {
      image: trekImage("saipal-base-camp-trek", "02-terraced-farmland-in-the-valley-outside-chainpur"),
      alt: "Terraced fields on a valley floor in the hills of Nepal, with forested slopes behind.",
    },
    excerpt:
      "On the fifteenth of Asar, around 29 June, Nepal goes into the fields. People plant rice in rows, throw mud, sing and eat beaten rice with curd. What the day means, where visitors can join in, and what to wear.",
    intro: [
      { p: "One day each year the whole of Nepal gets muddy on purpose. Asar 15, the fifteenth day of the month of Asar, falls around <strong>29 June 2027</strong>. It marks the height of rice planting, and farmers, students, soldiers and office workers all step into the paddies." },
      { p: "It has an official name, National Paddy Day, and speeches to go with it. The real thing happens in the fields: lines of women in red, a pair of oxen, a drum, a great deal of singing and mud flying in every direction." },
    ],
    sections: [
      {
        h2: "Why One Day Matters So Much",
        blocks: [
          { p: "Rice feeds Nepal, and most of it is grown on rain. Seedlings are raised in a corner of the field, then moved by hand into flooded terraces in the few weeks when the monsoon has arrived but not yet peaked. Plant late and the harvest shrinks. By tradition the work should be well under way by the middle of Asar, so the day is a celebration and a deadline." },
          { p: "Families don't do it alone. Under a system called <em>parma</em>, neighbours work each other's fields in turn and nobody is paid. The host provides the food." },
        ],
      },
      {
        h2: "What You Will See",
        blocks: [
          {
            ul: [
              "<strong>Ploughing.</strong> Oxen or small tractors turn the flooded field to a smooth brown soup.",
              "<strong>Planting.</strong> People move backwards in a line, pressing in a few seedlings at a time. Experts are astonishingly fast.",
              "<strong>Singing.</strong> Planting songs called <em>asare geet</em> go back and forth between the men and the women, and are mostly teasing.",
              "<strong>Mud.</strong> Someone always starts it. Nobody is spared, least of all a guest.",
              "<strong>The meal.</strong> <em>Dahi chiura</em>: thick curd and beaten rice, with banana, mango or pickle, eaten at the edge of the field.",
            ],
          },
          { p: "The curd and beaten rice are the taste of the day. They are cool, filling and need no cooking, which is exactly what you want at noon in June with muddy hands. Families in the city eat them too." },
        ],
      },
      {
        h2: "Where Visitors Can Join In",
        blocks: [
          table(
            ["Place", "From", "What it offers"],
            [
              ["Khokana and Bungamati", "30 minutes from Patan", "Old farming villages in the Kathmandu Valley, with paddies between them"],
              ["The fields around Bhaktapur and Sankhu", "30 to 60 minutes from Kathmandu", "Large plots, community groups and student events"],
              ["The Pokhara valley", "In and around the city", "Organised planting events with music, close to Lakeside"],
              ["Sirubari and the villages of Syangja", "Two and a half hours from Pokhara", "A homestay village where you work beside your host family"],
              ["Ghalegaun and Lamjung", "A day from Kathmandu", "High terraces, planted a little earlier"],
            ],
            "Planting dates follow the rain. High villages often finish before Asar 15, and the plains go on into July.",
          ),
          { p: "The easiest day trip is the [[trek:bungmati-khokana-village-tour|Bungamati and Khokana village tour]], which follows a path through the paddies. To take part properly, stay the night. The three-day [[trek:sirubari-village-tour|Sirubari village tour]] and the six-day [[trek:himalayan-village-tour|Himalayan Village Tour]] both use homestays where the host family will be glad of an extra pair of hands." },
          fig(
            trekImage("sirubari-village-tour", "01-beautiful-village-of-syangja"),
            "Houses and green terraced fields in a hill village in Syangja.",
            "A village in Syangja, west of Pokhara. Homestays here welcome help in the fields. Archive photograph.",
          ),
        ],
      },
      {
        h2: "How to Take Part Well",
        blocks: [
          { p: "Remember that somebody's food for the year is going into that field. It's a party, and it's also work." },
          {
            ul: [
              "<strong>Ask first.</strong> Your guide or host will find a family who is happy to have you.",
              "<strong>Let someone show you.</strong> Three or four seedlings, two fingers deep, a hand's width apart. Too deep and they rot.",
              "<strong>Stay in line</strong> and move backwards with everyone else.",
              "<strong>Wait for the mud fight</strong> to be started by them, and never throw at older people.",
              "<strong>Eat what you are offered.</strong> Sharing the meal matters more than the planting.",
              "<strong>Bring something small</strong>, such as fruit or sweets, or contribute through the homestay fund. Don't hand out cash in the field.",
            ],
          },
        ],
      },
      {
        h2: "What to Wear and Bring",
        blocks: [
          {
            ul: [
              "Shorts or trousers you can roll above the knee, and a T-shirt you don't love.",
              "Bare feet. Shoes come off in the mud. Check your feet for cuts first, and wash them well afterwards.",
              "A hat, sunscreen and an umbrella. It may be 30 °C or pouring, probably both.",
              "A dry bag for your phone, and a full change of clothes with a towel.",
              "Insect repellent for the evening.",
            ],
          },
          { p: "Leeches turn up at the edges of the fields. They are harmless, and your hosts will flick them off without breaking the conversation. Our article on [[post:monsoon-trekking-in-nepal-what-it-is-like|what the monsoon is really like]] tells you how to deal with them." },
        ],
      },
      {
        h2: "Photographing the Day",
        blocks: [
          { p: "Green seedlings, red clothes, brown mirrors of water: it is one of the most photogenic days in the calendar. The light is best before nine. Stand on the bank and shoot along the line of planters. Ask before taking close portraits, and put the camera away for a while and get in. Nobody trusts a photographer with clean knees." },
          fig(
            trekImage("bungmati-khokana-village-tour", "03-bungamati-06-platz-mit-stupa-2014-gje"),
            "A brick square with a small stupa in the village of Bungamati.",
            "Bungamati, a farming and woodcarving village south of Patan, with paddies at the end of its lanes. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Making a Trip of It",
        blocks: [
          { p: "Late June is a quiet, green and inexpensive time to visit. Combine a couple of days in the villages with the Kathmandu Valley and Pokhara, and keep the plan loose for the rain. Our guide to [[post:nepal-in-monsoon-without-trekking|Nepal in the monsoon without trekking]] suggests a route. If you would rather see the other end of the story, come back for the [[post:rice-harvest-season-in-nepal-village-walks|rice harvest]] in October." },
          { p: "If you'd like to plant on the day, tell us by early June through the <a href=\"/contact\">contact page</a>. We need to know which village still has seedlings to move that week." },
        ],
      },
    ],
    faqs: [
      faq("When is Asar 15 in 2027?", "Around 29 June 2027. It is the fifteenth day of the Nepali month of Asar, so the date in the international calendar can move by a day. Check the official calendar nearer the time."),
      faq("What is National Paddy Day in Nepal?", "The official name for Asar 15. The government has marked it since the mid-2000s to celebrate rice farming, with planting events across the country."),
      faq("Why do people eat curd and beaten rice on Asar 15?", "It is cooling, filling and needs no cooking, so it suits people working in the fields. Over time it became the traditional meal of the day."),
      faq("Can tourists take part in rice planting in Nepal?", "Yes, and they are made very welcome. Go through a guide or a homestay, so that a family is expecting you."),
      faq("Is it a public holiday?", "It isn't usually a full public holiday. Schools, clubs and offices often organise planting events, and shops stay open."),
      faq("Is it safe to stand in a paddy field?", "Yes for most people. Cover any cuts, wash thoroughly afterwards and check for leeches. If you have open wounds on your feet, watch from the bank."),
      faq("What is the weather like on Asar 15?", "Warm and wet: about 28 to 30 °C in the Kathmandu Valley and Pokhara, with showers likely at any time. Rain is considered good luck."),
      faq("Where can I see rice planting near Kathmandu?", "Khokana, Bungamati, Bhaktapur and Sankhu all have paddies within an hour of the city. Go in the morning, when the most people are working."),
    ],
    relatedTreks: ["bungmati-khokana-village-tour", "sirubari-village-tour", "himalayan-village-tour", "ghalegaun-ghanpokhara-village-tour", "nepal-cultural-tour"],
    tripsNote: "Village tours and homestays with fields on the doorstep.",
    relatedPosts: ["rice-harvest-season-in-nepal-village-walks", "nepal-in-monsoon-without-trekking", "village-homestays-in-nepal", "nepal-festival-calendar", "nepal-festivals-in-august-2027", "monsoon-trekking-in-nepal-what-it-is-like"],
    tags: ["asar 15", "rice planting", "festivals", "village life", "homestay", "monsoon"],
    meta: {
      title: "Asar 15 in Nepal 2027: Rice Planting Festival Guide",
      description: "Asar 15, around 29 June 2027, is Nepal's rice-planting festival. What happens, where visitors can join in near Kathmandu and Pokhara, and what to wear.",
      keywords: "Asar 15, Ropain festival Nepal, rice planting festival Nepal, National Paddy Day, dahi chiura, Nepal June festival, rice planting Kathmandu",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "nepal-97-free-climbing-peaks",
    title: "Nepal's 97 Free Peaks: What the Fee Waiver Covers and Whether It Still Applies",
    cluster: SEASONAL,
    date: "2027-06-08",
    hero: {
      image: trekImage("api-himal-expedition", "04-majestic-mt-api-himal-in-api-nampa-conservation-area-sudurpa"),
      alt: "The snow-covered bulk of Api Himal in far-western Nepal.",
    },
    excerpt:
      "In July 2025 Nepal dropped the climbing royalty on 97 mountains in the far west for two years. Which peaks are on the list, what you still have to pay for, why almost nobody goes, and what happens now that the two years are nearly up.",
    intro: [
      { p: "While the world was reading about the higher price of Everest, Nepal quietly made 97 other mountains free. From July 2025 the government waived the climbing royalty on peaks in its two poorest and least visited provinces, Karnali and Sudurpashchim, for two years." },
      { p: "Two years from then is about the middle of July 2027. So if you are reading this and planning a climb, the first question is whether the waiver still stands on your dates." },
    ],
    sections: [
      {
        h2: "What the Waiver Is",
        blocks: [
          table(
            ["Question", "Answer"],
            [
              ["How many peaks?", "97: 77 in Karnali province and 20 in Sudurpashchim"],
              ["How high?", "From 5,870 m to 7,132 m"],
              ["What is free?", "The government climbing royalty"],
              ["Since when?", "The Nepali fiscal year that began in mid-July 2025"],
              ["Until when?", "Two years were announced, so until about mid-July 2027"],
              ["Best-known names", "Api, 7,132 m; Api West, 7,076 m; Saipal, 7,030 m"],
            ],
          ),
          { p: `The aim was simple. In the two years before the decision, ${source("https://kathmandupost.com/money/2025/08/09/everest-fees-rise-but-nepal-s-hidden-peaks-are-now-free", "only 68 climbers")} had gone to all of these mountains put together, while more than a thousand people a year queue for a handful of peaks in the Khumbu.` },
        ],
      },
      {
        h2: "Does It Still Apply?",
        blocks: [
          { p: "At the time of writing we haven't seen an official extension, or an official end. Nepal often renews this kind of decision, and often announces it after the date has passed. There are three possibilities." },
          {
            ol: [
              "<strong>It is extended.</strong> Nothing changes for an autumn climb.",
              "<strong>It lapses.</strong> The normal royalty returns with the new fiscal year in mid-July.",
              "<strong>It changes.</strong> The list could be shortened, or a lower fee introduced.",
            ],
          },
          { p: `If it lapses, the ${source(DOT_FEES, "standard rates")} would apply. For a foreign climber that means USD 800 in spring, 400 in autumn and 200 in winter or summer for peaks between 7,001 and 7,500 m. Below 6,500 m it is USD 350, 175 and 175. Budget for the full fee and treat the waiver as a bonus. We check with the Department of Tourism before we quote any of these climbs.` },
        ],
      },
      {
        h2: "What You Still Pay For",
        blocks: [
          { p: "The word free did a lot of work in the headlines. The royalty is a small part of the cost of a remote expedition. You still need:" },
          {
            ul: [
              "A <strong>permit</strong>. It costs nothing, but you must have it, and it goes through a registered Nepali agency.",
              "A <strong>liaison officer</strong> on many expeditions, with pay, equipment and insurance.",
              "A <strong>licensed guide</strong> and climbing staff, insured to the legal minimum.",
              "<strong>Conservation area or national park fees.</strong>",
              "A <strong>refundable rubbish deposit</strong>.",
              "<strong>Transport</strong>: two flights or long drives each way, and freight for every rope and kilo of food.",
              "<strong>Porters</strong> for a week or more in each direction.",
            ],
          },
          { p: "For that reason a 6,500 m peak in the far west can cost more in total than Island Peak, royalty included. What you are paying for is the emptiness." },
        ],
      },
      {
        h2: "Which Peaks Are Worth a Look?",
        blocks: [
          { h3: "Api, 7,132 m" },
          { p: "The highest mountain on the list, close to the point where Nepal, India and Tibet meet. The [[trek:api-himal-expedition|Api Himal expedition]] runs 32 days. Its base camp is unusually low, at about 3,900 m, so there are more than 3,000 m of climbing above it. It is a serious mountain for people with 6,000 m peaks behind them." },
          fig(
            trekImage("api-himal-expedition", "03-mt-nampa-surrounded-by-clouds-in-api-nampa-conservation-area"),
            "Mount Nampa rising through cloud in the Api Nampa Conservation Area.",
            "Nampa, in the Api Nampa Conservation Area. A whole range here sees only a few parties a year. Archive photograph.",
          ),
          { h3: "Saipal, 7,030 m" },
          { p: "Saipal is a huge, icy pyramid standing alone. You don't have to climb it to see it: the 14-day [[trek:saipal-base-camp-trek|Saipal Base Camp trek]] walks to its foot at 4,100 m through villages that rarely meet a foreigner. It makes a good reconnaissance too." },
          { h3: "Kanjirowa, 6,883 m" },
          { p: "Kanjirowa stands above Phoksundo Lake in Dolpo. The [[trek:kanjirowa-expedition|Kanjirowa expedition]] takes 28 days. It is in Karnali province, but we have not been able to confirm that it is on the published list, so ask us before you count on the waiver." },
          { h3: "The unnamed and the unclimbed" },
          { p: "Many of the 97 are between 6,000 and 6,500 m and have had one ascent or none. There are no guidebooks and few photographs. For an experienced team this is the real attraction: a first ascent on a modest budget." },
        ],
      },
      {
        h2: "Why Almost Nobody Goes",
        blocks: [
          {
            ul: [
              "<strong>Access.</strong> Flights to small airstrips are cancelled often, and roads beyond them are rough.",
              "<strong>Few services.</strong> There are no lodges near most of these peaks, no other teams and no shared ropes.",
              "<strong>Rescue.</strong> A helicopter has much further to come than in the Khumbu, and needs a fuel stop.",
              "<strong>Unknown routes.</strong> You may spend a week finding out that the obvious line doesn't work.",
              "<strong>A summit nobody has heard of.</strong> For some that is the drawback. For others it's the whole point.",
            ],
          },
        ],
      },
      {
        h2: "Is It for You?",
        blocks: [
          { p: "If you have never climbed in Nepal, no. Start where there is support, on [[trek:yala-peak-climbing|Yala Peak]] or [[trek:mera-peak-climbing|Mera Peak]]. If you have two or three Himalayan climbs behind you, can deal with uncertainty and have four or five weeks, the far west is one of the last places where a small team can still explore." },
          fig(
            trekImage("saipal-base-camp-trek", "04-hill-ridges-and-snow-peak-near-chainpur"),
            "Steep, eroded ridges near Chainpur with a snow peak on the horizon.",
            "Hill country near Chainpur in Bajhang, on the way to Saipal. Archive photograph.",
          ),
          { p: "The best seasons are April and May, and mid-September to October. Our comparison of [[post:first-7000m-peak-in-nepal|first 7,000 m peaks]] puts Api in context, and [[post:cost-of-climbing-a-peak-in-nepal|the cost of climbing in Nepal]] helps with a budget. Write to us through the <a href=\"/contact\">contact page</a> for the current status of the waiver, and we will tell you what we know that week." },
        ],
      },
    ],
    faqs: [
      faq("Which peaks in Nepal are free to climb?", "97 peaks in Karnali and Sudurpashchim provinces, between 5,870 and 7,132 m, had their royalty waived from July 2025. They include Api, Api West and Saipal."),
      faq("Is the fee waiver still valid in 2027?", "It was announced for two years, so it runs to about mid-July 2027. We had not seen an extension when this was written. Ask us for the position on your dates."),
      faq("Do I still need a permit for a free peak?", "Yes. The permit is still required and must be arranged through a registered agency. Only the royalty is waived."),
      faq("Is Everest one of the free peaks?", "No. Everest's royalty went up to USD 15,000 in September 2025. All the free peaks are in the far west."),
      faq("How much does it cost to climb a free peak?", "The royalty is zero, but flights, porters, staff, food, insurance and a liaison officer remain. Remote access makes these climbs more expensive than their height suggests."),
      faq("Are the 97 peaks suitable for beginners?", "Mostly not. They are remote, rarely climbed and without fixed camps or quick rescue. Begin with an established trekking peak."),
      faq("What is the highest free peak in Nepal?", "Api, at 7,132 m, in Sudurpashchim province in the far north-west."),
      faq("How do I get to the far west of Nepal?", "By flight from Kathmandu to Nepalgunj or Dhangadhi, then a small aircraft or a long drive, then several days on foot. Allow spare days in both directions."),
    ],
    relatedTreks: ["api-himal-expedition", "saipal-base-camp-trek", "kanjirowa-expedition", "humla-limi-valley-trek", "yala-peak-climbing"],
    tripsNote: "Expeditions and treks in the far west, and an easier place to start.",
    relatedPosts: ["first-7000m-peak-in-nepal", "cost-of-climbing-a-peak-in-nepal", "nma-peak-permits-and-fees", "peak-climbing-in-nepal-beginners-guide", "off-the-beaten-path-treks-in-nepal", "everest-climbing-season-2027-explained"],
    tags: ["free peaks", "climbing permits", "api himal", "far west nepal", "expedition"],
    meta: {
      title: "Nepal's 97 Free Climbing Peaks: Is the Waiver Still On?",
      description: "Nepal waived the climbing royalty on 97 far-western peaks for two years from July 2025. Which peaks, what you still pay for, and what happens in 2027.",
      keywords: "Nepal free climbing peaks, 97 peaks free Nepal, Karnali Sudurpashchim peaks, Api Himal climbing, Saipal, Nepal climbing royalty waiver, peak permit 2027",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "how-to-get-to-muktinath",
    title: "How to Get to Muktinath: Jeep, Flight, Helicopter or on Foot",
    cluster: GUIDES,
    date: "2027-06-15",
    hero: {
      image: trekImage("muktinath-helicopter-tour-from-pokhara", "00-holy-shree-muktinath-temple"),
      alt: "The pagoda temple at Muktinath with its prayer flags and courtyard.",
    },
    excerpt:
      "Muktinath stands at 3,760 m in the dry hills of Mustang, and there are four ways to reach it. Time, comfort, cost, altitude and reliability compared for pilgrims and travellers, with advice for older visitors.",
    intro: [
      { p: "Muktinath is one of the holiest places in Nepal, for Hindus and Buddhists alike. The temple sits at 3,760 m above the Kali Gandaki valley, north of the Annapurnas, with 108 carved water spouts behind it and a flame of natural gas that has burned for as long as anyone knows." },
      { p: "Almost everyone starts from Pokhara. From there you can fly, drive, take a helicopter or walk the last part. The right choice depends on your time, your health and how you feel about rough roads." },
    ],
    sections: [
      {
        h2: "Four Ways Compared",
        blocks: [
          table(
            ["", "Jeep all the way", "Flight to Jomsom, then jeep", "Helicopter", "Flight, then walk"],
            [
              ["Time from Pokhara", "8 to 10 hours, best over two days", "20 minutes in the air, then 1 to 1.5 hours by road", "A morning, there and back", "2 walking days up from Jomsom"],
              ["Comfort", "Poor. Rough, dusty road for half the way", "Good", "Excellent", "Simple lodges"],
              ["Relative cost", "Lowest", "Middle", "Highest", "Middle"],
              ["Reliability", "Good in the dry season, landslides in summer", "Morning flights, often cancelled for wind or cloud", "Weather-dependent", "Depends on the flight"],
              ["Altitude risk", "Lower, if you stop on the way", "Moderate. You go up fast", "Short stay, so usually fine", "Lower, as you climb slowly"],
              ["Best for", "Small groups, tight budgets", "Most pilgrims", "Older people, very little time", "Anyone who enjoys walking"],
            ],
            "Current prices are on the trip pages, since fuel and air fares change.",
          ),
        ],
      },
      {
        h2: "By Road From Pokhara",
        blocks: [
          { p: "The road runs from Pokhara to Beni and then follows the Kali Gandaki north through Tatopani and Marpha to Jomsom and Kagbeni. The first part is a normal highway. After Beni it is a mountain road, mostly rough, and cut into cliffs in places. Work to widen it has been going on for years." },
          { p: "You can do it in one long day. We don't advise it. Eight or ten hours of shaking followed by a night at 3,760 m is hard on anybody. Break the journey at Tatopani, which has hot springs, or at Marpha, a whitewashed village that smells of apple brandy." },
          { p: "From June to September landslides close sections without warning. In those months allow a spare day in each direction." },
          fig(
            trekImage("jomsom-muktinath-trek-from-pokhara", "02-muktinath-kagbeni-road"),
            "The road between Kagbeni and Muktinath crossing bare brown hills.",
            "The road up from Kagbeni to Muktinath, through dry country behind the Annapurnas. Archive photograph.",
          ),
        ],
      },
      {
        h2: "By Air to Jomsom",
        blocks: [
          { p: "The flight from Pokhara takes about twenty minutes and passes between Dhaulagiri and Annapurna, both over 8,000 m. It is one of the great short flights anywhere. Aircraft go early in the morning, because by eleven the wind in the valley is too strong to land." },
          { p: "From Jomsom, jeeps take an hour or so to Ranipauwa, the village below the temple. Our four-day [[trek:muktinath-pilgrimage-tour|Muktinath pilgrimage tour]] uses this flight and keeps a night at Jomsom, at 2,720 m, to help you adjust before going higher." },
          { p: "Keep a day in hand. If the flight is cancelled, the choice is to wait or to drive, and both cost a day." },
        ],
      },
      {
        h2: "By Helicopter",
        blocks: [
          { p: "The [[trek:muktinath-helicopter-tour-from-pokhara|Muktinath helicopter tour from Pokhara]] lands near the temple, waits while you visit, and has you back by late morning. There is no rough road and no night at altitude. For many older pilgrims it is the only realistic way." },
          { p: "You can share an aircraft or charter one. A shared seat costs much less but flies only when the others are filled. If Damodar Kunda is also on your list, the [[trek:muktinath-damodar-kunda-helicopter-tour|combined helicopter tour]] links the two in a morning. At 4,890 m the stop there is kept short." },
          fig(
            trekImage("muktinath-helicopter-tour-from-pokhara", "03-panorama-of-the-kali-gandaki-gorge-in-upper-mustang"),
            "Layered red and yellow cliffs above the Kali Gandaki in Mustang.",
            "The Kali Gandaki below the cliffs of Mustang. Flights follow this river north between Dhaulagiri and Annapurna. Archive photograph.",
          ),
        ],
      },
      {
        h2: "On Foot",
        blocks: [
          { p: "For most of its history the only way to Muktinath was on foot, and arriving that way still feels different. The five-day [[trek:jomsom-muktinath-trek|Jomsom and Muktinath trek]] flies in, walks up through the medieval village of Kagbeni, and comes back down the same valley, three to five hours a day." },
          { p: "Trekkers on the [[trek:annapurna-circuit-trek|Annapurna Circuit]] reach it from the other side, after crossing the Thorong La at 5,416 m. The temple is the first green thing they have seen in days." },
        ],
      },
      {
        h2: "The Last Part, and the Altitude",
        blocks: [
          { p: "Vehicles stop at Ranipauwa. From there it is 20 to 30 minutes uphill on a stepped path. Ponies are available, and porters can carry those who can't walk; agree the price first." },
          { p: "At 3,760 m there is about a third less oxygen than at sea level. A short visit is safe for most people, but headache and breathlessness are common, and those who come up from Pokhara in a day feel it most." },
          {
            ul: [
              "Walk slowly, drink water, and skip alcohol the night before.",
              "Sleep at Jomsom or Kagbeni, not at Ranipauwa, if you came up quickly.",
              "Anyone with a <strong>heart or lung condition, high blood pressure or a recent operation</strong> should see a doctor before booking.",
              "Go down at once if someone is confused, vomiting or can't walk straight.",
              "The water in the 108 spouts is close to freezing. If you bathe, have a towel and dry clothes ready. Older people can sprinkle the water instead.",
            ],
          },
        ],
      },
      {
        h2: "Best Months and Permits",
        blocks: [
          { p: "March to June and September to November are best. Winter is clear and very cold, with snow possible at the temple. Summer is mostly dry up there, but the journey is not. The busiest days are Janai Purnima in August and Ram Navami in spring." },
          { p: "Foreign visitors need an Annapurna Conservation Area permit, NPR 3,000. The temple opens early in the morning and has a small entry charge. Dress modestly, leave leather outside the inner shrine, and don't photograph the deity." },
          { p: "Most autumn pilgrims arrange their trip in summer, as Jomsom flights and helicopter seats fill first around Dashain. Tell us who is travelling and their ages through the <a href=\"/contact\">contact page</a>, and we will suggest the safest way up." },
        ],
      },
    ],
    faqs: [
      faq("How do I get to Muktinath from Kathmandu?", "Go to Pokhara first, by a 25-minute flight or a drive of six to seven hours. From Pokhara, fly to Jomsom and take a jeep, drive the whole way, or go by helicopter."),
      faq("How long does it take to drive from Pokhara to Muktinath?", "About 8 to 10 hours in dry conditions. We recommend splitting it with a night at Tatopani, Marpha or Jomsom, for comfort and for the altitude."),
      faq("Can I visit Muktinath in one day?", "By helicopter, yes, in a morning from Pokhara. By flight and jeep it is just possible in good weather, but there is no margin, so plan at least one night."),
      faq("Is Muktinath safe for elderly people?", "Many visit every year. The helicopter or the flight with a night at Jomsom suits them best. Anyone with heart, lung or blood pressure problems should ask a doctor first."),
      faq("What is the altitude of Muktinath?", "The temple is at about 3,760 m. Jomsom, where flights land, is at about 2,700 m."),
      faq("When is the best time to visit Muktinath?", "March to June, and September to November. The temple is open all year, but winter is very cold and monsoon landslides disturb the road."),
      faq("How much walking is involved?", "From the road at Ranipauwa it is 20 to 30 minutes uphill. Ponies and porters are available. The trek from Jomsom adds two easy days."),
      faq("Do I need a permit for Muktinath?", "Foreigners need the Annapurna Conservation Area permit, NPR 3,000. Upper Mustang, further north, needs a separate restricted-area permit."),
    ],
    relatedTreks: ["muktinath-pilgrimage-tour", "muktinath-helicopter-tour-from-pokhara", "jomsom-muktinath-trek", "muktinath-damodar-kunda-helicopter-tour", "lower-mustang-trek"],
    tripsNote: "Four ways to Muktinath: by road and air, by helicopter or on foot.",
    relatedPosts: ["helicopter-tours-in-nepal-guide", "domestic-flights-in-nepal-for-trekkers", "annapurna-region-permits-acap-guide", "altitude-sickness-in-nepal-prevention-and-treatment", "nepal-festivals-in-august-2027", "thorong-la-pass-crossing-guide"],
    tags: ["muktinath", "pilgrimage", "jomsom", "mustang", "helicopter tour"],
    meta: {
      title: "How to Get to Muktinath: Road, Flight or Helicopter",
      description: "Four ways to reach Muktinath from Pokhara: jeep, Jomsom flight, helicopter or on foot. Time, comfort, cost and altitude advice for older pilgrims.",
      keywords: "how to reach Muktinath, Pokhara to Muktinath, Muktinath by helicopter, Muktinath by road, Jomsom flight, Muktinath for elderly, Muktinath altitude",
    },
  },
];
