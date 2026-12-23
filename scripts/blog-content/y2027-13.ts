import type { BlogContent } from "./build";
import { trekImage } from "./images";
import { source } from "./news-a";
import { DOT_FEES, GUIDES, SEASONAL, faq, fig, table } from "./y2027-kit";

/** 2027 series, 7 to 28 December: trekking in February, winter without trekking, day adventures, climbing costs. */
export const y2027P13: BlogContent[] = [
  // ──────────────────────────────────────────────────────────────────
  {
    slug: "trekking-in-nepal-in-february",
    title: "Trekking in Nepal in February: Late Winter, Quiet Trails and First Flowers",
    cluster: SEASONAL,
    date: "2027-12-07",
    hero: {
      image: trekImage("everest-view-trek", "01-kangtega-sunset-view-from-namche"),
      alt: "The last light on a snow summit above the houses of Namche Bazaar.",
    },
    excerpt:
      "February begins as deep winter and ends with red flowers in the forest. Temperatures by height, how much snow is still lying, which lodges reopen, the routes that suit each half of the month, and two festivals worth timing a trip for.",
    intro: [
      { p: "February is two months in one. In the first week you're still in winter, with ice on the steps and one lodge open out of five. By the last week the days are longer, the first rhododendrons are out below 2,000 m, and lodge owners are walking back up with their keys." },
      { p: "Very few trekkers know this, so the trails stay quiet right to the end. If you can choose your dates, the last ten days are some of the best value in the whole year." },
    ],
    sections: [
      {
        h2: "February Weather by Height",
        blocks: [
          table(
            ["Where", "Height", "Day", "Night"],
            [
              ["Pokhara", "820 m", "21 to 24 °C", "8 to 11 °C"],
              ["Kathmandu", "1,400 m", "18 to 22 °C", "3 to 7 °C"],
              ["Ghorepani, Namche Bazaar", "2,900 to 3,400 m", "4 to 10 °C", "−9 to −3 °C"],
              ["Kyanjin Gompa, Annapurna Base Camp", "3,900 to 4,100 m", "−1 to 5 °C", "−14 to −8 °C"],
              ["Gorak Shep", "5,160 m", "−7 to −1 °C", "−23 to −16 °C"],
            ],
            "Typical figures. The last week is usually three or four degrees warmer than the first.",
          ),
          { p: "There's a little more snow and rain than in January. Fronts come through from the west every week or ten days, and one or two may leave half a metre of snow above 3,500 m. In between, the sky is clear and the air still clean. The spring haze hasn't started." },
          { p: "You also gain light. By the end of the month there are about eleven and a half hours of it, nearly an hour more than at New Year." },
        ],
      },
      {
        h2: "Early or Late February?",
        blocks: [
          table(
            ["", "1 to 14 February", "15 to 29 February"],
            [
              ["Feels like", "Full winter", "The start of spring, lower down"],
              ["Snow on paths", "Common from 2,800 m", "Mostly above 3,200 m, slushy at noon"],
              ["Lodges", "Many high ones still shut", "Reopening week by week"],
              ["Flowers", "None yet", "First rhododendrons between 1,500 and 2,200 m"],
              ["High passes", "Closed, or close to it", "Still unreliable"],
              ["Best for", "Views and solitude", "Almost any route up to 4,000 m"],
            ],
            "2028 is a leap year, so you have an extra day to use.",
          ),
        ],
      },
      {
        h2: "Routes That Suit February",
        blocks: [
          {
            ul: [
              "<strong>[[trek:poonhill-trek|Poon Hill]], 3 days.</strong> Works all month. In the last week the lower forest is starting to turn red, a full month before the crowds arrive for the flowers.",
              "<strong>[[trek:everest-view-trek|Everest View]], 5 days.</strong> Up to 3,880 m, with Everest, Lhotse and Ama Dablam standing in clean winter air, and a warm bakery in Namche afterwards.",
              "<strong>[[trek:langtang-valley-trek|Langtang Valley]], 8 days.</strong> Better in the second half, when more of the lodges at Kyanjin are open. Leave the high viewpoints if the snow is soft.",
              "<strong>[[trek:mardi-himal-trek|Mardi Himal]], 5 days.</strong> A fine ridge walk late in the month. High Camp is cold and the last part above it may be snowed in.",
              "<strong>[[trek:pikey-peak-trek|Pikey Peak]], 6 days.</strong> Quiet and wide open, with Tibetan Buddhist villages getting ready for their new year.",
            ],
          },
          fig(
            trekImage("everest-view-trek", "06-view-of-khumjung-from-ama-dablam-side-small-hill"),
            "The houses of Khumjung on a hillside under low cloud.",
            "Khumjung, 3,790 m, the big Sherpa village above Namche, on a day of low cloud. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Annapurna Base Camp: Wait, or Go With Care",
        blocks: [
          { p: "February has a trap, and it's this route. The [[trek:annapurna-base-camp-trek|Annapurna Base Camp trek]] isn't too cold for a prepared walker. But this is when most of the winter's snow is hanging above the gorge between Dovan and Machhapuchhre Base Camp, and as days warm up it comes down." },
          { p: "Lodge owners know the danger, and sometimes the upper lodges close for that reason. If we take a group in late February, we ask them the evening before, cross the gullies early while they're frozen, and turn back without argument if it's snowed. If the base camp is your one big wish, come after the middle of March." },
        ],
      },
      {
        h2: "What About Higher Treks?",
        blocks: [
          { p: "Everest Base Camp is possible in late February for people with good cold-weather gear, and you'll walk with a handful of others. Yak trains and climbing teams don't start until late March, so lodges above Dingboche are few." },
          { p: "Thorong La, Larke La and the Everest passes are still a gamble. Our guide to [[post:trekking-in-nepal-in-march|trekking in March]] explains how they open, usually in the second half of that month." },
        ],
      },
      {
        h2: "Two Festivals to Time It For",
        blocks: [
          { p: "Maha Shivaratri, the great night of Shiva, is expected on 23 February 2028. Hundreds of thousands of pilgrims come to Pashupatinath in Kathmandu, and sadhus from all over India camp among the shrines, with fires burning through the night. It's crowded, smoky and unforgettable." },
          { p: "Gyalpo Lhosar, the Tibetan and Sherpa new year, should follow around 26 February. In the Khumbu and at Boudhanath there are masked dances, new prayer flags and open doors. Both dates follow the moon, so check them with us before you book flights. There's more in our [[post:lhosar-festival-nepal-guide|Lhosar guide]]." },
          { p: "That makes a very good plan for 2028: Shivaratri in Kathmandu, then fly to Lukla and be in Khumjung for Lhosar." },
        ],
      },
      {
        h2: "What to Pack",
        blocks: [
          { p: "Pack for winter, and add one thing for spring: a waterproof jacket and trousers you trust, because lower down February showers can be rain." },
          {
            ul: [
              "Sleeping bag with a comfort rating of −10 °C, or −15 °C for Langtang and Khumjung.",
              "Microspikes and gaiters. Afternoon slush freezes into glass by the next morning.",
              "Down jacket, mittens, a warm hat and a scarf or buff for dust and wind.",
              "Trekking poles, which are worth more on ice than anywhere else.",
              "Sunscreen and dark glasses for bright snow.",
            ],
          },
          { p: "The rest is in our [[post:nepal-trekking-packing-list|trekking packing list]] and the guide to [[post:staying-warm-on-a-winter-trek-in-nepal|staying warm in winter]]." },
          fig(
            trekImage("poonhill-trek-from-pokhara", "05-160315-019-view-from-poon-hill"),
            "The signpost at Poon Hill with Annapurna South in the distance.",
            "The viewpoint at Poon Hill, 3,210 m, on a clear day. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Is February for You?",
        blocks: [
          { p: "Say yes if you want space, sharp views and a lower price for your flight. Say no if you're set on a high pass, or on hillsides covered in flowers, which is a March and April thing." },
          { p: "Book six to eight weeks ahead, and keep two spare days if you fly to Lukla. Write to us through the <a href=\"/contact\">contact page</a> with your dates, and we'll tell you what the snow is doing this winter." },
        ],
      },
    ],
    faqs: [
      faq("Is February a good month to trek in Nepal?", "Yes, up to about 4,000 m, and especially in the second half. The views are clear, the trails are quiet and the days are getting longer. High passes are still unreliable, and nights are cold."),
      faq("How cold is Nepal in February?", "Kathmandu has 18 to 22 °C by day and 3 to 7 °C at night. At 3,000 m, nights are around −3 to −9 °C, and above 5,000 m they can fall below −20 °C."),
      faq("Is there snow in Nepal in February?", "Yes, in the mountains. Expect it on shaded paths from about 2,800 m early in the month and 3,200 m later. New falls come every week or ten days and usually clear quickly."),
      faq("Can I trek to Annapurna Base Camp in February?", "Sometimes. The cold is manageable, but the gorge below the base camp is exposed to avalanches after snowfall. We only go when local lodge owners say it's safe. Mid-March onwards is a better time."),
      faq("Can I trek to Everest Base Camp in February?", "Yes, with good equipment and some spare days. Nights at the top are around −20 °C and only a few high lodges are open. The Everest View trek gives you the mountain without the hardest nights."),
      faq("Do rhododendrons flower in February?", "The first ones do, from about the third week, on sunny slopes between 1,500 and 2,200 m. The big show at 2,500 to 3,200 m comes from mid-March to mid-April."),
      faq("Which festivals are in February 2028?", "Maha Shivaratri is expected on 23 February and Gyalpo Lhosar around 26 February. Both depend on the lunar calendar, so confirm them nearer the time."),
      faq("Are teahouses open in February?", "On lower routes such as Poon Hill and Namche, yes. Higher lodges reopen gradually through the month, most of them by early March. We check by phone before each stage."),
    ],
    relatedTreks: ["poonhill-trek", "everest-view-trek", "langtang-valley-trek", "mardi-himal-trek", "pikey-peak-trek", "annapurna-base-camp-trek"],
    tripsNote: "Routes below or around 4,000 m, which work best in late winter.",
    relatedPosts: ["trekking-in-nepal-in-january", "trekking-in-nepal-in-march", "winter-trekking-in-nepal-best-routes", "lhosar-festival-nepal-guide", "staying-warm-on-a-winter-trek-in-nepal", "rhododendron-season-in-the-annapurna-region"],
    tags: ["february", "winter trekking", "nepal weather", "shivaratri", "lhosar"],
    meta: {
      title: "Trekking in Nepal in February: Weather, Snow and Routes",
      description: "Trekking in Nepal in February: temperatures by height, snow, which lodges reopen, the best routes for early and late in the month, and festivals in 2028.",
      keywords: "trekking in nepal in february, nepal weather february, nepal trek february, maha shivaratri 2028, everest base camp february",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "nepal-in-winter-without-trekking",
    title: "Nepal in Winter Without Trekking: Warm Terai, Clear Peaks, Empty Temples",
    cluster: GUIDES,
    date: "2027-12-14",
    hero: {
      image: trekImage("chitwan-national-park-tour-3-days", "01-one-horned-rhino-at-chitwan-national-park"),
      alt: "A greater one-horned rhinoceros in Chitwan National Park.",
    },
    excerpt:
      "From December to February Nepal has warm afternoons in the lowlands, the year's sharpest mountain views and half-empty temples. A ten-day route with no trekking, real temperatures for each stop, and how to stop the morning fog from spoiling your plans.",
    intro: [
      { p: "People hear 'Nepal in winter' and think of blizzards. In fact the places most visitors go are dry and sunny, and warmer at midday than much of southern Europe. Oranges are ripe, tea tastes better, and you can stand in front of a temple without anyone else in the picture." },
      { p: "You don't need boots for this one. You do need a warm jumper, a hot-water bottle and a little respect for fog." },
    ],
    sections: [
      {
        h2: "How Warm Is It, Really?",
        blocks: [
          table(
            ["Place", "Height", "Midday", "Before dawn", "Worth knowing"],
            [
              ["Kathmandu", "1,400 m", "17 to 21 °C", "1 to 6 °C", "Misty mornings, sunny from ten"],
              ["Nagarkot", "2,175 m", "10 to 14 °C", "0 to 4 °C", "Frost, and the best views of the year"],
              ["Pokhara", "820 m", "18 to 23 °C", "6 to 10 °C", "The most comfortable place in winter"],
              ["Chitwan", "150 m", "20 to 25 °C", "7 to 11 °C", "Fog till late morning from mid-December"],
              ["Lumbini", "150 m", "15 to 23 °C", "7 to 10 °C", "Can stay foggy and cold for days in January"],
            ],
            "December to February. The coldest spell is usually from about 20 December to 20 January.",
          ),
          { p: "One warning. Houses and most hotels in Nepal have no central heating, so a bedroom can be colder than the street. Ask for a room with a heater or an air conditioner that also warms. We check this when we book your hotels." },
        ],
      },
      {
        h2: "A Ten-Day Winter Route",
        blocks: [
          {
            ol: [
              "<strong>Days 1 to 3, Kathmandu.</strong> Boudhanath at dusk, when the butter lamps are lit. Patan and Bhaktapur in the warm middle of the day.",
              "<strong>Day 4, Nagarkot.</strong> Sleep on the ridge and see the sunrise from your balcony, under a blanket.",
              "<strong>Days 5 and 6, Chitwan.</strong> A jeep safari in the afternoon, when the rhinos come out to feed and the fog has gone.",
              "<strong>Day 7, Lumbini.</strong> The birthplace of the Buddha, and very quiet in this season.",
              "<strong>Days 8 to 10, Pokhara.</strong> The lake, Sarangkot, and if you like, a paraglider. Then fly back to Kathmandu.",
            ],
          },
          { p: "Our eight-day [[trek:best-of-nepal-tour|Best of Nepal tour]] covers the same places, and we can add the extra days. If you have less time, [[trek:glimpse-of-nepal-tour|Glimpse of Nepal]] fits Kathmandu and Nagarkot into three." },
          fig(
            trekImage("nagarkot-sunrise-tour", "00-sunrise-at-nagarkot-nepal-3"),
            "Sunrise over the hills at Nagarkot.",
            "Sunrise at Nagarkot. Cold air is clear air. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Fog: The One Real Problem",
        blocks: [
          { p: "From mid-December to late January, thick fog lies over the Terai, the lowland strip along the Indian border. It can last until noon, and in bad weeks the sun hardly appears. Kathmandu has its own version, thinner and usually gone by ten." },
          { p: `Flights suffer most. In one week of December 2025, ${source("https://ekantipur.com/news/2025/12/28/en/fog-cancels-328-domestic-flights-in-a-week-58-51.html", "328 domestic flights were cancelled because of fog")}. So we plan winter trips like this:` },
          {
            ul: [
              "Go to Chitwan and Lumbini by road rather than by air, leaving after breakfast.",
              "Book any domestic flight for late morning or early afternoon, not for dawn.",
              "Be back in Kathmandu at least one full day before your flight home.",
              "Plan safaris for the afternoon, and take the morning slowly.",
              "If you can choose, go to the Terai before 15 December or after about 25 January.",
            ],
          },
        ],
      },
      {
        h2: "Why Winter Is Good for Wildlife",
        blocks: [
          { p: "In the cold months animals come out into the sun. Crocodiles lie on the riverbanks at midday, rhinos feed late into the morning, and thousands of ducks arrive from the north. In late January villagers cut the tall grass, and from then on you can see a long way. Our [[trek:chitwan-national-park-tour-3-days|three-day Chitwan tour]] runs all through winter." },
          { p: "If birds interest you, read our guide to [[post:winter-birds-of-nepal-koshi-tappu-chitwan|Nepal's winter birds]]. If it's tigers, wait for March, and see [[post:best-time-to-see-a-tiger-in-nepal|the best time to see one]]." },
        ],
      },
      {
        h2: "Mountains Without Walking",
        blocks: [
          { p: "Winter has the clearest air of the year, so this is when the easy viewpoints shine." },
          {
            ul: [
              "<strong>[[trek:nagarkot-sunrise-tour|Nagarkot at sunrise]]</strong>, an hour and a half from Kathmandu.",
              "<strong>[[trek:chandragiri-cable-car-tour|Chandragiri]]</strong>, ten minutes by cable car to 2,551 m, with children and grandparents.",
              "<strong>Sarangkot</strong>, above Pokhara, with Machhapuchhre so close it doesn't look real.",
              "<strong>[[trek:everest-mountain-flight|The Everest mountain flight]]</strong>, an hour along the whole range. Fog can delay it, so don't leave it for your last morning.",
            ],
          },
        ],
      },
      {
        h2: "Winter Food and Festivals",
        blocks: [
          { p: "This is the season for thukpa, thick noodle soup, and for sweet things made from molasses. Around 15 January, on Maghe Sankranti, everyone eats sesame balls, yam and ghee. In December the Newars make yomari, a steamed dumpling shaped like a fish and filled with dark sugar. Pokhara closes its lakeside road for a street festival at New Year." },
          { p: "In February come Maha Shivaratri at Pashupatinath, when the temple fills with sadhus, and the Tibetan new year at Boudhanath. Details are in the [[post:nepal-festival-calendar|festival calendar]]." },
          fig(
            trekImage("lumbini-tour", "00-maya-devi-temple-and-ashoka-pillar-lumbini-rupandehi-nepal"),
            "The white Maya Devi Temple and the Ashoka pillar at Lumbini.",
            "The Maya Devi Temple at Lumbini, where the Buddha was born. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Prices, Crowds and Booking",
        blocks: [
          { p: "From early January to mid-February it's low season, and hotels often have better rooms for the same money. The exception is the week from 24 December to 2 January, when Nepalis and Indians are on holiday too. Book that week two months ahead, above all in Pokhara and Chitwan." },
          { p: "Guides have more time, and you can change a plan the evening before. For us it's the most relaxed season to show people round." },
        ],
      },
      {
        h2: "What to Bring",
        blocks: [
          { p: "Think in layers. A T-shirt and light trousers for midday, a fleece and a proper jacket for morning and evening, warm socks for hotel floors, a hat for the jeep, and a scarf for dust. A down jacket is only needed for sunrise viewpoints, and you can hire one in Thamel for very little." },
          { p: "Bring layers for the safari in particular, because an open jeep at eight in the morning is the coldest seat in Nepal. Then tell us your dates through the <a href=\"/contact\">contact page</a>, and we'll plan the order of the stops around the fog." },
        ],
      },
    ],
    faqs: [
      faq("Is Nepal worth visiting in winter?", "Yes. From December to February it's dry, sunny by day and quiet, with the clearest mountain views of the year. Pokhara and the lowlands are pleasantly warm in the afternoon. Nights are cold and mornings can be foggy."),
      faq("How cold is Kathmandu in winter?", "About 17 to 21 °C in the afternoon and 1 to 6 °C before dawn. It almost never snows in the city. Rooms feel cold because buildings aren't heated, so choose a hotel with heaters."),
      faq("Where is the warmest place in Nepal in December and January?", "The Terai and Pokhara. Chitwan reaches 20 to 25 °C on a sunny afternoon and Pokhara 18 to 23 °C. In foggy weeks, though, the lowlands can be colder than the hills."),
      faq("Is Chitwan good in winter?", "Yes. Rhinos and crocodiles are easy to see in the sun, and migrating birds are there in large numbers. Mornings can be foggy from mid-December to late January, so afternoon safaris are best."),
      faq("Are domestic flights reliable in winter?", "Less than in autumn. Fog delays or cancels many flights in December and January, mainly in the morning and in the Terai. Travel by road where you can, and keep a spare day before your international flight."),
      faq("Can I see the Himalaya without trekking in winter?", "Very well. Nagarkot, Sarangkot, Chandragiri and the mountain flight all give wide views, and winter air is the clearest. Go at sunrise, and allow two mornings."),
      faq("Is winter low season in Nepal?", "Yes, apart from Christmas and New Year. January and early February are the quietest weeks, and hotels often give better rates then."),
      faq("How many days do I need?", "Eight to ten days covers Kathmandu, Nagarkot, Chitwan, Lumbini and Pokhara at an easy pace. With five or six, choose Kathmandu and Pokhara, or Kathmandu and Chitwan."),
    ],
    relatedTreks: ["best-of-nepal-tour", "chitwan-national-park-tour-3-days", "nagarkot-sunrise-tour", "glimpse-of-nepal-tour", "lumbini-tour", "chandragiri-cable-car-tour"],
    tripsNote: "Tours that are at their best between December and February, with no trekking.",
    relatedPosts: ["christmas-and-new-year-in-nepal", "chitwan-national-park-guide", "winter-birds-of-nepal-koshi-tappu-chitwan", "nagarkot-and-sunrise-viewpoints-near-kathmandu", "one-day-adventures-from-kathmandu", "nepal-in-monsoon-without-trekking"],
    tags: ["winter", "nepal tours", "chitwan", "pokhara", "kathmandu"],
    meta: {
      title: "Nepal in Winter Without Trekking: Where to Go, Dec to Feb",
      description: "Nepal in winter without trekking: temperatures for Kathmandu, Pokhara, Chitwan and Lumbini, a ten-day route, and how to plan around morning fog.",
      keywords: "nepal in winter, nepal in december, nepal in january, chitwan in winter, nepal winter weather, nepal tour without trekking",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "one-day-adventures-from-kathmandu",
    title: "One-Day Adventures From Kathmandu: Raft, Jump, Fly or Ride a Cable Car",
    cluster: GUIDES,
    date: "2027-12-21",
    hero: {
      image: trekImage("everest-mountain-flight", "01-flight-kathmandu-himalayas-22-nuptse-everest-lhotse-2014-gje"),
      alt: "Nuptse, Everest and Lhotse seen from a flight out of Kathmandu.",
    },
    excerpt:
      "One spare day in Kathmandu and no wish to see another museum? Six adventures that fit between breakfast and dinner, with honest drive times, ages and limits, what works in winter, and which ones can share a day.",
    intro: [
      { p: "Nearly every trip to Nepal has a loose day in it. Your trek ended early, your flight is tomorrow night, or half the family wants a temple and the other half wants to scream." },
      { p: "Here's what really fits into one day from Kathmandu. We've used door-to-door times, because that's where most plans go wrong. The river may be 25 km of fun, but the road to it is three hours." },
    ],
    sections: [
      {
        h2: "Six Ideas Side by Side",
        blocks: [
          table(
            ["Adventure", "Drive each way", "Whole day", "Best months", "Who it's for"],
            [
              ["[[trek:everest-mountain-flight|Everest mountain flight]]", "20 to 30 minutes", "3 to 4 hours, back for a late breakfast", "October to March", "Everyone"],
              ["[[trek:chandragiri-cable-car-tour|Chandragiri cable car]]", "45 minutes", "Half a day", "October to March", "All ages"],
              ["[[trek:nagarkot-sunrise-tour|Nagarkot sunrise]] and a ridge walk", "1.5 hours", "4 a.m. to mid-afternoon", "October to March", "Early risers, families"],
              ["[[trek:trishuli-river-rafting-1-day|Rafting on the Trishuli]]", "About 3 hours", "11 to 12 hours", "September to November, February to May", "Beginners, families with older children"],
              ["[[trek:bungee-jump-in-bhote-koshi|Bungee over the Bhote Koshi]]", "About 3 hours", "Up to 13 hours", "September to June", "16 and over, 40 to 110 kg"],
              ["[[trek:everest-base-camp-helicopter-tour|Everest by helicopter]]", "20 to 30 minutes", "4 to 5 hours", "October to December, March to May", "A big budget and a clear morning"],
            ],
            "Drive times are for an early start in normal traffic. Leave after eight and add an hour.",
          ),
        ],
      },
      {
        h2: "Fly: Everest Before Breakfast",
        blocks: [
          { p: "The mountain flight is the adventure for people who don't think they like adventures. You leave the hotel in the dark, take off with the first light and spend an hour flying along the Himalaya, with a window for every passenger. By ten you're back in town with a certificate." },
          { p: "The one thing it needs is weather. In December and January, fog at the airport often delays the first flights, and sometimes cancels them. If that happens you're moved to the next clear morning, so never book it for your last day. Our [[post:mountain-flights-in-nepal-guide|mountain flights guide]] has more, including which side to sit on." },
          fig(
            trekImage("everest-mountain-flight", "03-nuptse-nepal-himalayas"),
            "The steep, ice-covered face of Nuptse.",
            "Nuptse, Everest's long, steep neighbour. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Ride: The Chandragiri Cable Car",
        blocks: [
          { p: "West of the city, a cable car climbs a thousand metres in about ten minutes to a ridge at 2,551 m. On a clear day you look from the Annapurnas to Everest in one turn of the head. There's a temple, a viewing tower, a few places to eat and forest paths for a gentle hour." },
          { p: "It's the easiest item on this list and the best with small children or grandparents. Go early on a weekday. On Saturdays and holidays, half of Kathmandu has the same idea." },
          fig(
            trekImage("chandragiri-cable-car-tour", "05-some-part-of-the-capital-city-kathmandu-seen-from-the-cable-"),
            "Kathmandu spread out below the Chandragiri cable car.",
            "Kathmandu from the Chandragiri cable car. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Walk: Sunrise at Nagarkot, Then Down the Ridge",
        blocks: [
          { p: "Leave at four or five, watch the sun come up behind the peaks, and have breakfast on the ridge. Then walk for about three hours, down through terraces and pine forest to Changunarayan, the oldest temple in the valley. Bhaktapur is ten minutes further by car, just in time for lunch and a clay bowl of its famous yoghurt." },
          { p: "If you'd like a longer walk without the early alarm, choose one of our [[post:day-hikes-from-kathmandu|day hikes from Kathmandu]]. Shivapuri and Champadevi are the best of them." },
        ],
      },
      {
        h2: "Raft: A Day on the Trishuli",
        blocks: [
          { p: "The Trishuli runs beside the Pokhara road, which makes it the only good river for a day trip. You're on the water for three to four hours, with class III rapids: big enough to soak you, and kind enough for a first time. Children can usually join from about ten or twelve, depending on the water." },
          { p: "It's a long day in the car. If you're going on to Pokhara or Chitwan anyway, don't come back. Raft on the way, let us carry your bags, and you'll have saved six hours." },
          { p: "In December and January the river is low, green and cold. It can still be done with a wetsuit on a sunny day, but we suggest waiting until mid-February. See [[post:rafting-grades-explained-nepal-rivers|what the grades mean]] before you choose." },
        ],
      },
      {
        h2: "Jump: 160 Metres Above the Bhote Koshi",
        blocks: [
          { p: "Three hours north-east of the city, a footbridge crosses a gorge near the Tibetan border. You're weighed, checked, checked again, and walked to the middle. The fall lasts a little over three seconds. People say the walk out is worse." },
          { p: "You need to be 16 or over and between 40 and 110 kg, and in good health. Pregnancy and heart, back or eye trouble all rule it out. Friends can come to watch, and there's a swing for those who want something slightly different. If you have doubts, read our article on [[post:how-safe-are-adventure-sports-in-nepal|how safe adventure sports are]]." },
          { p: "The road is the weak point. The highway has had landslides and long repairs, so ask us about its state the day before. Some people would rather stay a night by the river and come back rested." },
          fig(
            trekImage("bungee-jump-in-bhote-koshi", "01-bhotekoshi-river-in-bahrabise-sindhupalchok-district-nepal"),
            "The Bhote Koshi river running through its gorge.",
            "The Bhote Koshi near Barhabise, on the road to the bungee bridge. Archive photograph.",
          ),
        ],
      },
      {
        h2: "What Goes With What",
        blocks: [
          {
            ul: [
              "<strong>Mountain flight and Chandragiri:</strong> yes. Morning in the air, afternoon on the ridge.",
              "<strong>Mountain flight and Bhaktapur:</strong> yes, and it's a lovely day.",
              "<strong>Nagarkot sunrise and Bhaktapur:</strong> made for each other.",
              "<strong>Rafting and anything else:</strong> only if you sleep by the river or carry on to Pokhara.",
              "<strong>Bungee and anything else:</strong> no. You'll be home at seven, talking too fast.",
            ],
          },
          { p: "Whatever you choose, don't book a jump, a raft or a flight on the day you leave the country. Roads close, fog comes, and planes don't wait." },
        ],
      },
      {
        h2: "Before You Book",
        blocks: [
          { p: "Check that your travel insurance covers the activity by name. Many policies include rafting and leave out bungee. Take a change of clothes, cash for lunch and photos, and motion-sickness tablets for the bungee road." },
          { p: "Give us two days' notice if you can, and in Christmas week a fortnight. Tell us who's in your group, their ages and how early you're willing to get up through the <a href=\"/contact\">contact page</a>, and we'll match a day to them." },
        ],
      },
    ],
    faqs: [
      faq("What adventure can I do in one day from Kathmandu?", "The Everest mountain flight, the Chandragiri cable car, a Nagarkot sunrise with a ridge walk, rafting on the Trishuli and bungee jumping over the Bhote Koshi. A helicopter trip to the Everest region also fits into a morning."),
      faq("Can I go rafting from Kathmandu for a day?", "Yes, on the Trishuli. It's about three hours by road each way with three to four hours on class III water, so plan 11 to 12 hours in all. It's more comfortable as a stop on the way to Pokhara or Chitwan."),
      faq("How far is the bungee jump from Kathmandu?", "About three hours by road to the north-east, near the Tibetan border. The day runs from six in the morning until about seven in the evening. Road repairs can make it longer."),
      faq("What is the age limit for bungee in Nepal?", "Sixteen, and you must weigh between 40 and 110 kg. Those under 18 need a parent's written consent. There's a short health form, and staff can refuse a jump."),
      faq("Is the Everest mountain flight worth it?", "If you aren't trekking in the Khumbu, yes. It's an hour beside the highest mountains on Earth, and everybody gets a window. Go on a clear morning between October and March, and allow a spare day for fog."),
      faq("What can I do in Kathmandu in winter?", "The cable car, Nagarkot and the mountain flight are at their best, because the air is so clear. Rafting is cold in December and January and better from mid-February. The bungee runs through winter."),
      faq("Which one is best with children?", "Chandragiri from any age, the mountain flight from about five, and Nagarkot if they don't mind an early start. Rafting suits children from about ten or twelve, depending on the water level."),
      faq("Can I do two adventures in one day?", "The mountain flight combines well with Chandragiri or Bhaktapur. Rafting and bungee each fill a whole day, mostly because of the drive."),
    ],
    relatedTreks: ["everest-mountain-flight", "chandragiri-cable-car-tour", "nagarkot-sunrise-tour", "trishuli-river-rafting-1-day", "bungee-jump-in-bhote-koshi"],
    tripsNote: "All of these start and finish in Kathmandu on the same day.",
    relatedPosts: ["mountain-flights-in-nepal-guide", "bungee-and-zip-flyer-in-nepal", "day-hikes-from-kathmandu", "how-safe-are-adventure-sports-in-nepal", "nepal-adventure-activities-for-non-trekkers", "nagarkot-and-sunrise-viewpoints-near-kathmandu"],
    tags: ["adventure activities", "kathmandu", "rafting", "bungee", "mountain flight"],
    meta: {
      title: "One-Day Adventures From Kathmandu: Raft, Jump, Fly or Ride",
      description: "One day adventure from Kathmandu: mountain flight, cable car, Nagarkot, Trishuli rafting or Bhote Koshi bungee, with drive times, ages and best months.",
      keywords: "one day adventure from kathmandu, kathmandu day trips, bungee jump kathmandu, trishuli rafting day trip, chandragiri cable car, everest mountain flight",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "cost-of-climbing-a-peak-in-nepal",
    title: "How Much Does It Cost to Climb in Nepal? 6,000, 7,000 and 8,000 m Budgets",
    cluster: GUIDES,
    date: "2027-12-28",
    hero: {
      image: trekImage("manaslu-expedition", "00-manaslu-peak"),
      alt: "The twin summits of Manaslu, 8,163 m.",
    },
    excerpt:
      "A 6,000 m peak costs about as much as a good long holiday. A 7,000 m peak costs about as much as a small car. Everest costs more than most people earn in a year. Where the money goes at each height, what's never in the price, and where not to save.",
    intro: [
      { p: "New Year is when people decide to climb something, and the first question is always money. You'll find Island Peak for 1,500 dollars on one website and 4,000 on another, and nobody explains the difference." },
      { p: "Here's how the cost is built up at each height, with the starting prices of our own trips as examples. They're correct at the time of writing. Prices and permit fees can change for 2028, and the trip page always has the current figure." },
    ],
    sections: [
      {
        h2: "The Short Answer",
        blocks: [
          table(
            ["Height", "Example", "Days", "Our price from", "Realistic total before flights"],
            [
              ["5,000 m", "[[trek:yala-peak-climbing|Yala Peak]], 5,520 m", "15", "USD 1,690", "USD 2,300 to 2,800"],
              ["6,000 m", "[[trek:island-peak-climbing|Island Peak]], 6,189 m", "18", "USD 2,450", "USD 3,200 to 4,000"],
              ["6,000 m", "[[trek:mera-peak-climbing|Mera Peak]], 6,476 m", "18", "USD 2,850", "USD 3,600 to 4,400"],
              ["6,800 m, technical", "[[trek:ama-dablam-expedition|Ama Dablam]], 6,812 m", "30", "USD 12,500", "USD 15,000 to 18,000"],
              ["7,000 m", "[[trek:himlung-himal-expedition|Himlung Himal]], 7,126 m", "29", "USD 18,500", "USD 21,000 to 25,000"],
              ["8,000 m", "[[trek:manaslu-expedition|Manaslu]], 8,163 m", "47", "USD 26,000", "USD 31,000 to 37,000"],
              ["Everest", "[[trek:everest-expedition|Everest]], 8,849 m", "51", "USD 45,000", "USD 52,000 to 60,000"],
            ],
            "'From' is the price per person in our largest groups; a pair or a solo climber pays more. Totals are our estimates and include insurance, visa, tips, extras and some equipment, but not international flights. If you must buy everything new, add more.",
          ),
          fig(
            trekImage("island-peak-climbing", "01-island-peak-imja-tse-from-dingboche-village"),
            "Island Peak seen from the village of Dingboche.",
            "Island Peak from Dingboche. For most people the first Himalayan climb is on this scale, in height and in cost. Archive photograph.",
          ),
        ],
      },
      {
        h2: "What the Permit Costs",
        blocks: [
          { p: `The government charges a royalty per foreign climber, and it's lower outside spring. These figures are from the ${source(DOT_FEES, "Department of Tourism")} and have applied since 1 September 2025.` },
          table(
            ["Height", "Spring", "Autumn", "Winter and summer"],
            [
              ["Below 6,500 m", "USD 350", "USD 175", "USD 175"],
              ["6,501 to 6,999 m", "USD 500", "USD 250", "USD 125"],
              ["Ama Dablam", "USD 1,000", "USD 1,000", "USD 500"],
              ["7,001 to 7,500 m", "USD 800", "USD 400", "USD 200"],
              ["7,501 to 7,999 m", "USD 1,000", "USD 500", "USD 250"],
              ["Manaslu", "USD 1,500", "USD 3,000", "USD 1,500"],
              ["Other 8,000 m peaks", "USD 3,000", "USD 1,500", "USD 750"],
              ["Everest", "USD 15,000", "USD 7,500", "USD 3,750"],
            ],
          ),
          { p: "On top of this come national park or conservation fees, restricted area permits for some mountains, and a refundable garbage deposit, from USD 500 for a small peak to USD 4,000 for Everest. On our trips the permits and deposit are in the price." },
        ],
      },
      {
        h2: "6,000 Metres: Where the Money Goes",
        blocks: [
          { p: "For a trekking peak, the climb itself is two or three days inside a trek of nearly three weeks. You're mostly paying for people and logistics: a licensed climbing guide, one Sherpa for every two climbers, food and lodging for everybody, the Lukla flight, tents at base camp, ropes and permits." },
          { p: "What isn't in our price for Island Peak, and roughly what to allow:" },
          {
            ul: [
              "<strong>Personal climbing gear:</strong> about USD 170 to rent harness, crampons, axe and the rest. Boots are extra.",
              "<strong>Insurance to 6,500 m with helicopter rescue:</strong> usually a few hundred dollars, depending on your age and country.",
              "<strong>Visa:</strong> USD 50 for 30 days.",
              "<strong>Tips:</strong> USD 200 to 300 for the whole crew.",
              "<strong>Showers, charging, snacks, drinks, meals in Kathmandu:</strong> USD 200 to 300.",
              "<strong>A personal porter,</strong> if you'd like one.",
            ],
          },
          { p: "Climbing in a pair or a group brings the cost per person down. So does autumn, when the permit is half the price." },
        ],
      },
      {
        h2: "7,000 Metres: Why It Costs Seven Times as Much",
        blocks: [
          { p: "People expect 7,000 m to cost a little more than 6,000 m. In fact it's a different kind of trip. You need a base camp for two weeks or longer with a cook, heated dining tent and power, two or three camps above it, and a high-altitude Sherpa for each climber. There's a government liaison officer to pay for, a great deal of freight, and a satellite link." },
          { p: "Your own list grows as well. Double boots, a down suit or very heavy down clothing and a −30 °C sleeping bag can cost USD 2,000 to 4,000 if you own none of it. A bonus for your Sherpa after the summit is customary, and insurance to 7,500 m costs more. Compare the peaks in our guide to a [[post:first-7000m-peak-in-nepal|first 7,000 m peak]]." },
          fig(
            trekImage("himlung-himal-expedition", "01-annapurna-massif-panorama"),
            "The Annapurna range above the Manang valley, with a white chorten in the foreground.",
            "The Annapurnas from the Manang valley, near the start of the walk to Himlung Himal. Archive photograph.",
          ),
        ],
      },
      {
        h2: "8,000 Metres: Oxygen, Sherpas and Time",
        blocks: [
          { p: "Above 8,000 m three things drive the price. Oxygen has to be bought, tested and carried up by someone. Sherpas work one to one with climbers, through the most dangerous part of the mountain, and should be paid and insured properly for it. And everybody has to be fed and housed at base camp for five to seven weeks." },
          { p: "Our Manaslu price includes five bottles of oxygen, and Everest seven. On Everest the spring permit alone is a third of our price. Allow for a down suit, 8,000 m boots, insurance that names the height, a summit bonus for your Sherpa, tips for the camp team, and a 90-day visa at USD 125." },
          { p: "Manaslu is the usual first choice at this height. It costs less than Everest, needs less time and teaches you how your body works on oxygen." },
        ],
      },
      {
        h2: "Why Some Offers Are So Much Cheaper",
        blocks: [
          { p: "When a price is far below the others, something has been left out. Ask about these." },
          {
            ul: [
              "How many climbers share one Sherpa above base camp?",
              "Are flights, all meals, the permit and the garbage deposit included?",
              "Are guides and porters insured, and for how much?",
              "How many reserve days are there? One missing day can cost you the summit.",
              "How much oxygen is held for emergencies, and who pays if it's used?",
              "Does the leader decide alone when to turn back?",
            ],
          },
          { p: "You can save safely on hotels, on souvenirs and by renting gear you'll use once. Don't save on the guide, on days for acclimatisation or on insurance. Those three are what bring you home." },
        ],
      },
      {
        h2: "How to Pay Less, Sensibly",
        blocks: [
          {
            ul: [
              "<strong>Climb in autumn.</strong> The royalty is half the spring rate for nearly every peak.",
              "<strong>Join a group.</strong> Our prices fall as the group grows.",
              "<strong>Combine two peaks.</strong> [[trek:lobuche-peak-and-island-peak-climbing|Lobuche East and Island Peak together]] start at USD 4,250, well below the price of two separate trips, and you only fly to Nepal once.",
              "<strong>Rent hardware, buy boots.</strong> Your feet will thank you, and you'll use them again.",
              "<strong>Build up slowly.</strong> A 6,000 m peak first shows you whether you even like it, before you spend 20,000 dollars finding out.",
            ],
          },
          { p: "Some remote peaks in the far west have also had their permit fee waived. Read [[post:nepal-97-free-climbing-peaks|what the waiver covers]] before you get too excited, because the journey there costs more than the fee." },
        ],
      },
      {
        h2: "Planning for 2028",
        blocks: [
          { p: "For a 6,000 m peak in April or May, book by the end of January and start training now. For autumn, book by June. For 7,000 m and above, give yourself at least a year, with a smaller peak on the way. Our [[post:island-peak-to-ama-dablam-climbing-progression|climbing progression]] shows an order that works." },
          { p: "Tell us what you'd like to climb, what you've already done and what you want to spend, through the <a href=\"/contact\">contact page</a>. You'll get a written list of what's in the price and what isn't. If the honest answer is a smaller mountain, we'll say that too." },
        ],
      },
    ],
    faqs: [
      faq("How much does it cost to climb a 6,000 m peak in Nepal?", "Our trips start at USD 2,450 for Island Peak and USD 2,850 for Mera Peak, for 18 days with permits, guide, food and lodging. With insurance, tips, gear rental and extras, allow USD 3,200 to 4,400 before international flights."),
      faq("What is the cheapest peak to climb in Nepal?", "Of our climbs it's Yala Peak, 5,520 m, from USD 1,690 for 15 days. It's reached by road from Kathmandu, so there's no flight to pay for, and it's a good first climb."),
      faq("How much does it cost to climb a 7,000 m peak?", "Himlung Himal starts at USD 18,500 with us, and other 7,000 m peaks are in a similar range. With clothing, insurance, tips and a Sherpa bonus, plan on USD 21,000 to 25,000."),
      faq("How much does it cost to climb Everest?", "Our expedition starts at USD 45,000, including the USD 15,000 spring permit, a personal Sherpa and seven bottles of oxygen. Personal equipment, insurance, bonus and tips add several thousand more. Prices elsewhere range from about USD 35,000 to well over 100,000."),
      faq("Why is Manaslu cheaper than Everest?", "The permit is USD 3,000 in autumn instead of 15,000, the expedition is shorter, there's no icefall route to pay for, and climbers use less oxygen. It's still a serious 8,000 m mountain."),
      faq("Is the climbing permit included in the price?", "On our trips, yes, along with park permits and the garbage deposit. Visa, travel insurance, personal equipment, tips and international flights are extra."),
      faq("How much should I tip on a climbing trip?", "On a trekking peak, about USD 200 to 300 per climber for the whole team. On an expedition a separate summit bonus for your Sherpa is customary, and on 8,000 m peaks it's usually USD 1,000 or more. We'll tell you the usual amount before you leave."),
      faq("Will permit fees change in 2028?", "They might. The last increase came into force in September 2025, and nothing further had been announced when this was written. We confirm the fee when you book, and it's in your written quote."),
    ],
    relatedTreks: ["island-peak-climbing", "mera-peak-climbing", "yala-peak-climbing", "himlung-himal-expedition", "manaslu-expedition", "everest-expedition"],
    tripsNote: "From a first 5,500 m peak to Everest, with current prices on each page.",
    relatedPosts: ["nma-peak-permits-and-fees", "peak-climbing-in-nepal-beginners-guide", "first-7000m-peak-in-nepal", "island-peak-to-ama-dablam-climbing-progression", "nepal-97-free-climbing-peaks", "travel-insurance-for-trekking-in-nepal"],
    tags: ["climbing cost", "peak climbing", "permits", "everest", "manaslu"],
    meta: {
      title: "Cost of Climbing in Nepal: 6,000, 7,000 and 8,000 m Peaks",
      description: "The cost of climbing in Nepal in 2028: permits, guides, gear, insurance and tips for 6,000, 7,000 and 8,000 m peaks, with real starting prices.",
      keywords: "cost of climbing in nepal, island peak cost, mera peak cost, manaslu expedition cost, everest climbing cost, nepal climbing permit fee",
    },
  },
];
