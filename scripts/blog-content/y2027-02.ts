import type { BlogContent } from "./build";
import { trekImage } from "./images";
import { source } from "./news-a";
import { DOT_FEES, GUIDES, SEASONAL, faq, fig, table } from "./y2027-kit";

/** 2027 series, February: Holi, trekking in April, Lobuche vs Island Peak, river grades. */
export const y2027P02: BlogContent[] = [
  // ──────────────────────────────────────────────────────────────────
  {
    slug: "holi-festival-nepal-guide",
    title: "Holi in Nepal 2027: Dates, Where to Celebrate and How to Stay Safe",
    cluster: SEASONAL,
    date: "2027-02-02",
    hero: {
      image: trekImage("kathmandu-day-tour", "01-kathmandu-durbar-square-basantapur"),
      alt: "Tiered pagoda temples and open brick squares at Kathmandu Durbar Square in Basantapur.",
    },
    excerpt:
      "Holi falls on 21 March 2027 in Kathmandu and the hills, and a day later in the Terai. What the festival means, how the day unfolds in Kathmandu, Pokhara and the southern plains, and the simple precautions that keep it fun.",
    intro: [
      { p: "Holi in Nepal is one morning of coloured powder, water and noise. In 2027 it falls on <strong>Sunday 21 March</strong> in Kathmandu, Pokhara and the hills, and on <strong>Monday 22 March</strong> in the Terai, the plains along the Indian border. By early afternoon it is over, and everyone goes home to wash." },
      { p: "Nepalis also call it Fagu Purnima, the full moon of the month of Falgun. It marks the end of winter, and no one is exempt. If you are out on the street that morning, you are playing." },
    ],
    sections: [
      {
        h2: "What Holi Celebrates",
        blocks: [
          { p: "The best-known story is about a demon king, Hiranyakashipu, whose son Prahlad insisted on worshipping Vishnu. The king's sister Holika, who could not be harmed by fire, carried the boy into the flames to kill him. She burned and he walked out. The bonfires on the night before Holi remember it, and the colours celebrate good getting the better of evil." },
          { p: "In Kathmandu the festival begins a week earlier. A tall bamboo pole called the <em>chir</em>, hung with strips of coloured cloth, is raised in front of the old palace at Basantapur. On the full moon it is taken down and burned, and people carry home a little of the ash for protection." },
        ],
      },
      {
        h2: "Where to Celebrate Holi in Nepal",
        blocks: [
          table(
            ["Place", "What it is like", "Best for"],
            [
              ["Basantapur, Kathmandu", "Music, crowds and powder in front of the old royal palace. Loud and packed by mid-morning", "The full experience, for people comfortable in a crowd"],
              ["Thamel, Kathmandu", "Street parties outside hotels and bars, many travellers", "A first Holi close to your room"],
              ["Lakeside, Pokhara", "A long street party beside Phewa Lake, more open and more relaxed", "Groups, couples and most first-timers"],
              ["Bhaktapur and Patan", "Smaller neighbourhood gatherings", "Families, and people who want colour without the crush"],
              ["Janakpur and the Terai", "Celebrated a day later, with folk songs, sweets and strong Mithila tradition", "Travellers who want the festival at its most rooted"],
            ],
          ),
          { p: "Because the Terai plays a day later, it is possible to see Holi twice: Kathmandu on the 21st, then an early flight to Janakpur for the 22nd." },
          fig(
            trekImage("pokhara-day-tour", "00-phewa-lake-of-pokhara-city"),
            "Phewa Lake in Pokhara with wooden boats on the water and green hills beyond.",
            "Phewa Lake, Pokhara. The Lakeside street beside it hosts the most relaxed of Nepal's big Holi parties. Archive photograph.",
          ),
        ],
      },
      {
        h2: "How the Day Unfolds",
        blocks: [
          { p: "Holi has a rhythm, and knowing it helps you choose how much of it you want." },
          {
            ul: [
              "<strong>Before nine</strong>: quiet streets. Children on rooftops fill balloons with water, known as <em>lola</em>, and wait.",
              "<strong>Nine to eleven</strong>: families and friends smear powder on each other's cheeks. This is the gentlest time to join in.",
              "<strong>Eleven to two</strong>: the crowds, the music and the water. Expect to be soaked and several colours at once.",
              "<strong>After three</strong>: it winds down fast. Shops and restaurants reopen, and by evening the city looks as if nothing happened, except for the pink dogs.",
            ],
          },
          { p: "Most shops, offices and museums close for the morning, and taxis are few and expensive until mid-afternoon. Plan no flights, transfers or sightseeing before three o'clock if you can help it." },
        ],
      },
      {
        h2: "Staying Safe and Comfortable",
        blocks: [
          { p: "Holi is good-natured, but the crowds are dense and some people drink. A few habits make a real difference." },
          {
            ul: [
              "<strong>Go in a group</strong>, and agree where to meet if you are separated.",
              "<strong>Women should be ready for unwanted touching in the thickest crowds.</strong> Pokhara, a hotel party or a neighbourhood gathering is a much better choice than the middle of Basantapur at noon. A firm shout draws help quickly.",
              "<strong>Wear old clothes that cover your arms and legs</strong>, and shoes that grip. Everything will stain.",
              "<strong>Oil your skin and hair</strong> with coconut oil beforehand. The colour washes out far more easily.",
              "<strong>Protect your eyes</strong> with sunglasses, and take out contact lenses.",
              "<strong>Seal your phone</strong> in a waterproof pouch, and leave your passport at the hotel.",
              "<strong>Say no to drinks from strangers.</strong> <em>Bhang</em>, made with cannabis, turns up in sweets and milky drinks.",
            ],
          },
          { p: "If you don't want to play, stay in until mid-afternoon or watch from a rooftop café. A polite <em>nakhelne</em>, meaning I am not playing, works with adults. It has no effect whatsoever on children with water balloons." },
        ],
      },
      {
        h2: "Photographing Holi",
        blocks: [
          { p: "A camera that cannot survive powder and water should stay in its bag. Fine powder gets into zoom lenses and is expensive to remove. Use an old phone in a pouch, or a compact with a sealed housing, and shoot from a balcony when you want the wide view." },
          { p: "Ask before pointing a lens at anyone, children especially. On this one day people are usually delighted, and will want you in the picture as well." },
        ],
      },
      {
        h2: "Holi and Your Trek",
        blocks: [
          { p: "Late March is an excellent time to be in Nepal. The days are warm, the rhododendrons are out, and the trails are not yet at their April peak. Holi makes a good last day before a trek or a good first day after one." },
          {
            ul: [
              "<strong>Before a trek:</strong> play in Pokhara on the 21st and start the [[trek:poonhill-trek|Poon Hill trek]] or the [[trek:mardi-himal-trek|Mardi Himal trek]] on the 22nd.",
              "<strong>On a trek:</strong> lodge staff and villages often have a small celebration. Expect a smear of red on your cheek rather than a street party.",
              "<strong>Without a trek:</strong> the five-day [[trek:kathmandu-pokhara-tour|Kathmandu and Pokhara tour]] fits comfortably around the festival.",
            ],
          },
          fig(
            trekImage("kathmandu-pokhara-tour", "04-sarangkot-pokhara-nepal"),
            "The view from the ridge at Sarangkot over the hills around Pokhara.",
            "Sarangkot, above Pokhara, is a quiet place to be on the morning after Holi. Archive photograph.",
          ),
          { p: "Our guide to [[post:trekking-in-nepal-in-march|trekking in Nepal in March]] covers the weather and routes for that week, and the [[post:nepal-festival-calendar|festival calendar]] shows what comes next. Nepali New Year follows on 14 April; see our guide to [[post:nepali-new-year-and-bisket-jatra-guide|New Year and Bisket Jatra]]." },
        ],
      },
      {
        h2: "Planning Around Holi 2027",
        blocks: [
          { p: "Book rooms in Thamel or Lakeside a few weeks ahead, and pick a hotel with a rooftop if you can. Our guides know which gatherings suit families and which to avoid, and a [[trek:kathmandu-day-tour|Kathmandu day tour]] on the day before gives you the old city at its calmest, with the decorated pole standing in Basantapur." },
          { p: "Tell us your dates through the <a href=\"/contact\">contact page</a> if you would like a trek or tour built around the festival." },
        ],
      },
    ],
    faqs: [
      faq("When is Holi in Nepal in 2027?", "Sunday 21 March 2027 in Kathmandu, Pokhara and the hills, and Monday 22 March in the Terai. It follows the full moon, so check the official calendar nearer the time."),
      faq("Where is the best place for Holi in Nepal?", "Pokhara's Lakeside for most visitors: lively but with room to breathe. Basantapur in Kathmandu is the most intense. Janakpur, a day later, is the most traditional."),
      faq("Is Holi in Nepal safe for women travelling alone?", "It can be, with care. Avoid the densest crowds, celebrate with a group, and choose a hotel party or Pokhara over central Kathmandu at midday. Harassment does happen in crowds."),
      faq("What should I wear for Holi?", "Old, light-coloured clothes that cover your arms and legs, and shoes with grip. Assume you will throw them away. Coconut oil on skin and hair helps the colour wash out."),
      faq("Are shops and sights open on Holi?", "Most close until the afternoon. Taxis are scarce in the morning too. Plan sightseeing for the day before or the day after."),
      faq("Why does the Terai celebrate Holi a day later?", "Tradition. The hill districts celebrate on the full moon day and the plains on the day after, in step with northern India. The government holiday follows the same split."),
      faq("Can children enjoy Holi?", "Yes, in a small gathering or a hotel garden. Use natural powder, protect their eyes, and keep them out of the big street crowds."),
      faq("Will Holi disrupt my trek?", "Hardly. Trails and lodges run as normal. Only avoid booking a road transfer or flight connection for that morning, when transport is thin."),
    ],
    relatedTreks: ["kathmandu-pokhara-tour", "kathmandu-day-tour", "pokhara-day-tour", "poonhill-trek", "mardi-himal-trek"],
    tripsNote: "Tours and short treks that fit around Holi in the third week of March.",
    relatedPosts: ["trekking-in-nepal-in-march", "nepal-festival-calendar", "lhosar-festival-nepal-guide", "nepali-new-year-and-bisket-jatra-guide", "pokhara-travel-guide", "arriving-in-kathmandu-first-48-hours"],
    tags: ["holi", "festivals", "kathmandu", "pokhara", "nepal in march"],
    meta: {
      title: "Holi in Nepal 2027: Dates, Best Places and Safety Tips",
      description: "Holi in Nepal is on 21 March 2027 in the hills and 22 March in the Terai. Where to celebrate in Kathmandu and Pokhara, what to wear and how to stay safe.",
      keywords: "Holi in Nepal 2027, Holi Nepal date, Fagu Purnima 2027, Holi Kathmandu, Holi Pokhara, Holi festival tips, Holi Basantapur, Holi Terai",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "trekking-in-nepal-in-april",
    title: "Trekking in Nepal in April: Rhododendrons, Crowds and Best Routes",
    cluster: SEASONAL,
    date: "2027-02-09",
    hero: {
      image: trekImage("mardi-himal-trek-with-annapurna-base-camp", "05-dense-rhododendron-forests-with-background-of-machapuchare-m"),
      alt: "Red rhododendrons in flower with a snow peak of the Annapurna range behind.",
    },
    excerpt:
      "April is the best month of spring for trekking in Nepal: warm walking, open passes, hillsides in flower and Everest expeditions on the move. It is also the busiest. Weather by altitude, where the rhododendrons are, how crowded each region gets and what to book first.",
    intro: [
      { p: "If you can only come in spring, come in April. The high passes are mostly open, the days are long, the nights are bearable even at 4,000 m, and the rhododendrons are flowering between about 2,500 and 3,500 m. Every main trekking region works." },
      { p: "Everyone else knows this too. April is second only to October for crowds, so it pays to choose a route with that in mind and to book the parts that run out first." },
    ],
    sections: [
      {
        h2: "April Weather in Nepal",
        blocks: [
          table(
            ["Altitude", "Daytime in the sun", "Night", "Notes"],
            [
              ["1,000–2,000 m", "22 to 30 °C", "12 to 16 °C", "Hot at midday; start early"],
              ["2,000–3,000 m", "15 to 22 °C", "4 to 9 °C", "The most comfortable walking of the year"],
              ["3,000–4,000 m", "8 to 15 °C", "-4 to 3 °C", "Snow only in shaded gullies"],
              ["4,000–5,000 m", "2 to 9 °C", "-10 to -4 °C", "Cold nights, strong sun by day"],
              ["Above 5,000 m", "-5 to 3 °C", "-15 °C or below", "Firm snow at dawn, softer by late morning"],
            ],
            "Typical ranges in settled weather. Wind makes the higher bands feel much colder.",
          ),
          { p: "Mornings are the best part of the day. Cloud builds over the peaks from about eleven, and an afternoon shower is common, falling as snow above 4,000 m. From mid-April the lowlands also grow hazy with dust and smoke, which softens distant views until rain clears the air." },
        ],
      },
      {
        h2: "Where the Rhododendrons Are in April",
        blocks: [
          { p: "The bloom moves uphill through the month. In the first ten days it is at its best around Ghorepani, Tadapani and the Mardi ridge. By the third week the lower forests are finishing, and the pink and white species are out between 3,000 and 3,800 m, in Langtang, on the Khopra ridge and on the approach to Tengboche." },
          { p: "Our [[post:rhododendron-season-in-the-annapurna-region|rhododendron season guide]] matches dates to trails." },
        ],
      },
      {
        h2: "The Best Treks for April",
        blocks: [
          { h3: "Annapurna Circuit: the pass is open" },
          { p: "April is the most dependable spring month for the Thorong La. The [[trek:annapurna-circuit-trek|Annapurna Circuit]] takes 12 days and climbs from rice terraces through pine forest to a dry, high valley around Manang. Crossing the 5,416 m pass still means a start before dawn, because the wind rises by late morning." },
          { h3: "Everest Base Camp: expedition season" },
          { p: "April is when base camp becomes a town of tents. On the [[trek:everest-base-camp-trek|Everest Base Camp trek]] you share the trail with climbing teams, yaks carrying barrels and Sherpas who will be on the mountain a week later. It is the liveliest time to go, and the busiest." },
          fig(
            trekImage("everest-base-camp-trek", "00-kala-patthar-26-everest-lhotse-2007-gje"),
            "The dark summit of Everest behind the ridge of Nuptse, seen from Kala Patthar.",
            "Everest from Kala Patthar. In April the camp on the glacier below fills with expedition tents. Archive photograph.",
          ),
          { h3: "Langtang Valley: flowers and space" },
          { p: "The [[trek:langtang-valley-trek|Langtang Valley trek]] has April's best balance of scenery and quiet. The lower gorge is full of flowering trees, Kyanjin Gompa sits beneath big snow peaks, and there is no flight to catch." },
          { h3: "Poon Hill and Annapurna Base Camp: go early" },
          { p: "The [[trek:poonhill-trek|Poon Hill trek]] and the [[trek:annapurna-base-camp-trek|Annapurna Base Camp trek]] are superb in the first half of April and crowded around it. Aim for lodges between the usual overnight stops, and be on the trail by seven." },
          { h3: "Manaslu Circuit: for a wilder April" },
          { p: "The Larke La is normally open by the second week. The [[trek:manaslu-circuit-trek|Manaslu Circuit]] needs a restricted-area permit and a guide, which keeps numbers down. Check trail conditions before you commit, as the lower valley was hit by the October 2026 flood." },
        ],
      },
      {
        h2: "How Busy Is April, Really?",
        blocks: [
          table(
            ["Region", "Crowds in April", "How to find quiet"],
            [
              ["Everest", "Very busy, with expeditions as well as trekkers", "Take the Gokyo side, or start in the last week"],
              ["Annapurna Base Camp, Poon Hill", "Very busy, and full around Nepali New Year on 14 April", "Mohare Danda or Khopra Danda"],
              ["Annapurna Circuit", "Busy above Manang", "Walk the upper trail through Ghyaru and Ngawal"],
              ["Langtang", "Moderate", "Add a night in Kyanjin Gompa"],
              ["Manaslu, Nar Phu, Kanchenjunga", "Light", "You are already there"],
            ],
          ),
          { p: "Nepali New Year is a long weekend for Kathmandu and Pokhara, and thousands of young Nepalis go walking. It is a cheerful time on the short trails, and a hard time to find a bed without a reservation. Our guide to [[post:how-to-avoid-crowds-on-nepal-treks-in-peak-season|avoiding the crowds]] applies in April as much as in October." },
        ],
      },
      {
        h2: "What to Book First",
        blocks: [
          {
            ol: [
              "<strong>Lukla flights.</strong> In busy months they usually leave from Manthali in Ramechhap, four to five hours by road from Kathmandu, and the early seats go first.",
              "<strong>Your guide.</strong> The experienced ones are committed by the end of February.",
              "<strong>Lodges at pinch points</strong>: Namche, Dingboche, Gorak Shep, Ghorepani, Deurali and Thorong Phedi.",
              "<strong>Restricted-area permits.</strong> They need your passport details, a registered agency and at least two trekkers.",
            ],
          },
          { p: "Kit is simpler than in March: a sleeping bag rated to about -10 °C, a down jacket, a light waterproof and good sun protection. Microspikes are still worth their weight if you are crossing a pass." },
        ],
      },
      {
        h2: "Combine April With a Festival",
        blocks: [
          { p: "New Year on 14 April brings Bisket Jatra to Bhaktapur, with giant chariots hauled through medieval streets over several days. It fits neatly before or after a trek; see our guide to [[post:nepali-new-year-and-bisket-jatra-guide|Nepali New Year and Bisket Jatra]]." },
          { p: "To plan an April trek, tell us how many days you have and how you feel about crowds. We will suggest a route and dates through the <a href=\"/contact\">contact page</a>, usually within a day." },
        ],
      },
    ],
    faqs: [
      faq("Is April a good month for trekking in Nepal?", "It is the best month of spring. Passes are mostly open, days are warm, nights are milder than in autumn at the same height, and rhododendrons flower between about 2,500 and 3,500 m."),
      faq("Does it rain in April in Nepal?", "A little. Short afternoon showers are common from the middle of the month, falling as snow above about 4,000 m. Whole days of rain are unusual. Mornings are normally clear."),
      faq("How crowded is Everest Base Camp in April?", "Very. Trekkers and climbing expeditions share the trail, flights and lodges. The last week of the month is a little quieter, and the Gokyo valley is quieter throughout."),
      faq("Is the Thorong La open in April?", "Nearly always. It can close for a day or two after a storm, so keep one spare day. Start before dawn, because strong wind builds by late morning."),
      faq("Where can I see rhododendrons in April?", "Ghorepani, Tadapani and the Mardi Himal ridge in the first ten days, then Langtang, Khopra Danda and the forest below Tengboche from mid-month."),
      faq("Are mountain views clear in April?", "In the mornings, usually yes. Haze builds in the lower valleys from mid-April, so distant panoramas are softer than in autumn. Once you are above 3,500 m the air is much clearer."),
      faq("How early should I book an April trek?", "Two to three months ahead. By late February the best guides, Lukla seats and popular lodges are filling up."),
      faq("What should I wear trekking in April?", "Light layers for walking, a fleece, a down jacket for evenings, a waterproof shell and a warm hat. Bring a sun hat too: the April sun is strong at altitude."),
    ],
    relatedTreks: ["annapurna-circuit-trek", "everest-base-camp-trek", "langtang-valley-trek", "poonhill-trek", "annapurna-base-camp-trek", "manaslu-circuit-trek"],
    tripsNote: "Treks at their best in April, from three days to a full circuit.",
    relatedPosts: ["planning-a-spring-2027-trek-in-nepal", "rhododendron-season-in-the-annapurna-region", "how-to-avoid-crowds-on-nepal-treks-in-peak-season", "trekking-in-nepal-in-march", "trekking-in-nepal-in-may", "nepali-new-year-and-bisket-jatra-guide"],
    tags: ["trekking in april", "spring trekking", "rhododendrons", "everest base camp", "annapurna circuit"],
    meta: {
      title: "Trekking in Nepal in April: Weather, Flowers and Routes",
      description: "April is the best spring month to trek in Nepal. Temperatures by altitude, rhododendron timing, how busy each region gets and which treks to choose.",
      keywords: "trekking in Nepal in April, Nepal April weather, Everest Base Camp April, Annapurna Circuit April, rhododendron April Nepal, best treks April",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "lobuche-east-vs-island-peak",
    title: "Lobuche East vs Island Peak: Which Khumbu 6,000 m Peak Is Harder?",
    cluster: GUIDES,
    date: "2027-02-16",
    hero: {
      image: trekImage("lobuche-east-peak-climbing", "00-lobuche-east-from-the-southeast"),
      alt: "Lobuche East seen from the south-east, a pyramid of rock and snow above a glacial valley.",
    },
    excerpt:
      "Lobuche East is 70 m lower than Island Peak and harder to climb. How the two Khumbu peaks compare on slope, rock, summit day, crowds and cost, what experience each one asks for, and when it makes sense to climb both.",
    intro: [
      { p: "The short answer: Lobuche East is harder. At 6,119 m it is 70 m lower than Island Peak, but it is steeper for longer, mixes rock with ice and keeps you on fixed rope for much more of the day." },
      { p: "Island Peak, 6,189 m, has one demanding headwall and a narrow summit ridge. The rest is a stiff walk. That difference decides which one should be your first 6,000 m summit." },
    ],
    sections: [
      {
        h2: "Side by Side",
        blocks: [
          table(
            ["", "Lobuche East", "Island Peak"],
            [
              ["Height", "6,119 m", "6,189 m"],
              ["Grade (alpine)", "PD+ to AD", "PD+"],
              ["The hard part", "Long sections of 40 to 50° on fixed rope, over rock slabs then snow", "A headwall of 100 to 150 m on fixed rope, then an exposed ridge"],
              ["Rock", "Yes, on the lower half", "A scramble below the glacier"],
              ["Glacier and crevasses", "Little on the normal route", "A real glacier crossing, sometimes with ladders"],
              ["High camp", "About 5,400 m", "5,600 m on our itinerary"],
              ["Summit day", "9 to 12 hours", "12 to 15 hours from base camp, less from high camp"],
              ["Crowds", "Light", "The busiest trekking peak in Nepal"],
              ["View", "Everest, Nuptse, Lhotse and Ama Dablam, close and in front of you", "Lhotse's south face, Makalu and Baruntse"],
              ["Trip length", "18 days", "18 days"],
            ],
            "Grades and times describe the normal routes in good conditions. Either mountain can be a grade harder when it is icy.",
          ),
        ],
      },
      {
        h2: "Why Lobuche East Is Harder",
        blocks: [
          { p: "On Lobuche East the climbing starts soon after you leave high camp. First come smooth rock slabs, often with a skin of ice before sunrise, climbed in crampons by headtorch. Then a snow slope steepens towards the summit ridge, with hundreds of metres of fixed rope." },
          { p: "Nothing on it is extreme. What wears people down is that it doesn't let up. You are clipped to a rope, moving a jumar, at nearly 6,000 m, for hours. Then you abseil most of it on tired legs." },
          fig(
            trekImage("lobuche-east-peak-climbing", "02-dingboche-from-the-trail-to-tengboche"),
            "The village of Dingboche below bare hills, with a snow wall beyond.",
            "Dingboche, on the trail to both peaks. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Why Island Peak Is Not Easy Either",
        blocks: [
          { p: "Island Peak's reputation as a trekkers' summit catches people out. The day is long, and most of the technical climbing comes at the end of it. The headwall is short but steep, and in recent seasons it has often shown bare ice where there used to be snow. Crevasses at its foot are sometimes crossed on ladders." },
          { p: "The final ridge is only a few hundred metres, narrow and exposed on both sides. In good conditions with a guide it is a joy. In wind, it is where people turn round." },
          fig(
            trekImage("island-peak-climbing", "05-chhukung-to-imja-tse-camp-54-imja-tse-ebene-2007-gje"),
            "Island Peak rising from the flat valley floor above Chhukung.",
            "Island Peak from the plain above Chhukung. The normal route climbs the far side. Archive photograph.",
          ),
        ],
      },
      {
        h2: "What Experience Do You Need?",
        blocks: [
          table(
            ["You have…", "Island Peak", "Lobuche East"],
            [
              ["Trekked to 5,000 m, never used crampons", "Possible with training days and a strong guide", "Not yet"],
              ["Done a basic alpine or winter skills course", "Good first objective", "Possible if you are very fit"],
              ["Climbed a 5,000 to 6,000 m snow peak", "Comfortable", "Good next step"],
              ["Regular alpine climber", "Straightforward", "Enjoyable"],
            ],
          ),
          { p: "For either one, you should be able to climb a fixed rope with a jumar, pass an anchor without help and abseil in gloves. Our guide to [[post:fixed-rope-and-jumar-skills-for-nepal-peaks|fixed rope and jumar skills]] shows what to practise, and the [[post:how-to-train-for-a-trekking-peak-in-nepal|16-week training plan]] covers fitness." },
        ],
      },
      {
        h2: "Season, Permits and Cost",
        blocks: [
          { p: "Both peaks are climbed from mid-April to late May and from October to mid-November. Spring snow makes Lobuche's slabs easier; late autumn can leave them bare. Our guide to [[post:island-peak-and-mera-peak-in-spring|spring conditions on Island Peak and Mera Peak]] explains the pattern." },
          { p: `The royalty is the same for both, since each is below 6,500 m: ${source(DOT_FEES, "USD 350 per foreign climber in spring and USD 175 in autumn")}, on the rates in force since September 2025. Sagarmatha National Park and local municipality fees come on top. Lobuche East costs slightly more to climb with a team because it needs more rope and more guiding time. Current package prices are on the [[trek:lobuche-east-peak-climbing|Lobuche East]] and [[trek:island-peak-climbing|Island Peak]] pages.` },
        ],
      },
      {
        h2: "Can You Climb Both?",
        blocks: [
          { p: "Yes, and it is one of the best climbing trips in the Khumbu. The [[trek:lobuche-peak-and-island-peak-climbing|Lobuche and Island Peak climb]] takes 23 days. Acclimatisation from the first summit makes the second feel far easier, and one approach walk serves both." },
          { p: "If your eyes are on something bigger, the two together are also the classic preparation. See our article on [[post:island-peak-to-ama-dablam-climbing-progression|the steps from Island Peak to Ama Dablam]]." },
        ],
      },
      {
        h2: "Our Verdict",
        blocks: [
          {
            ul: [
              "<strong>First 6,000 m peak:</strong> Island Peak, or [[trek:mera-peak-climbing|Mera Peak]] if you want height without steep ground.",
              "<strong>Second one, or first for a trained climber:</strong> Lobuche East.",
              "<strong>Best view of Everest:</strong> Lobuche East, without question.",
              "<strong>Fewest people:</strong> Lobuche East.",
            ],
          },
          { p: "Not sure where you fit? Send us a few lines about what you have climbed through the <a href=\"/contact\">contact page</a>. If we think you should do the easier one first, we will say so." },
        ],
      },
    ],
    faqs: [
      faq("Is Lobuche East harder than Island Peak?", "Yes. It is slightly lower, but it has longer steep sections, rock slabs climbed in crampons and far more time on fixed rope. Island Peak has one steep headwall and a short exposed ridge."),
      faq("How high is Lobuche East?", "6,119 m, which is 70 m lower than Island Peak at 6,189 m."),
      faq("Can a beginner climb Lobuche East?", "We don't recommend it as a first climb. Do an alpine skills course and a peak such as Island Peak, Mera Peak or Yala Peak first."),
      faq("How long is summit day on Lobuche East?", "Usually 9 to 12 hours from high camp to the summit and back down to base camp, with a start between one and two in the morning."),
      faq("Which peak has the better view of Everest?", "Lobuche East. It faces Everest, Nuptse and Lhotse across the Khumbu glacier. From Island Peak, the huge south face of Lhotse hides Everest."),
      faq("Do both peaks need the same permit?", "Yes. Both are below 6,500 m and carry the same royalty, USD 350 in spring and USD 175 in autumn for foreign climbers, plus national park and local fees."),
      faq("Can I climb Lobuche East and Island Peak in one trip?", "Yes. The combined climb takes 23 days, and the acclimatisation from the first peak helps on the second."),
      faq("What is the best season for Lobuche East?", "Mid-April to late May, when snow covers the lower slabs, and October to mid-November for clearer views and colder, icier rock."),
    ],
    relatedTreks: ["lobuche-east-peak-climbing", "island-peak-climbing", "lobuche-peak-and-island-peak-climbing", "pokalde-island-and-lobuche-climbing", "mera-peak-climbing"],
    tripsNote: "Climbs on Lobuche East and Island Peak, separately or in one trip.",
    relatedPosts: ["mera-peak-vs-island-peak", "island-peak-and-mera-peak-in-spring", "fixed-rope-and-jumar-skills-for-nepal-peaks", "island-peak-to-ama-dablam-climbing-progression", "nma-peak-permits-and-fees", "peak-climbing-gear-list"],
    tags: ["lobuche east", "island peak", "peak climbing", "khumbu", "comparison"],
    meta: {
      title: "Lobuche East vs Island Peak: Difficulty Compared",
      description: "Lobuche East or Island Peak? Slope, rock, crevasses, summit day, crowds, views and permits compared, and which 6,000 m Khumbu peak to climb first.",
      keywords: "Lobuche East vs Island Peak, Lobuche East difficulty, Island Peak difficulty, Khumbu 6000m peaks, Lobuche Peak climbing, trekking peaks Nepal",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "rafting-grades-explained-nepal-rivers",
    title: "Whitewater Grades Explained: Class II to V on Nepal's Rivers",
    cluster: GUIDES,
    date: "2027-02-23",
    hero: {
      image: trekImage("rafting-in-bhote-koshi-river", "00-rafting-at-bhotekoshi-river-3"),
      alt: "A raft crew paddling hard through white water between boulders on the Bhote Koshi.",
    },
    excerpt:
      "River companies describe rapids by class, from I to VI. What each grade feels like from inside a raft, which Nepali river matches it, how water level changes everything, and how to choose a trip you will enjoy.",
    intro: [
      { p: "Every rafting trip in Nepal is sold with a number: class III, class IV, class V. The number matters more than the scenery, the price or the length of the trip, and it is rarely explained." },
      { p: "Here is what each grade means in plain words, with a Nepali river as the example. By the end you should know which one to book, and which to leave for next time." },
    ],
    sections: [
      {
        h2: "The Six Grades",
        blocks: [
          { p: "The scale is international and runs from I to VI. It measures how hard a rapid is to run and how serious a mistake would be." },
          table(
            ["Class", "What it looks like", "What it feels like in a raft", "Where in Nepal"],
            [
              ["I", "Moving water, small ripples", "Drifting and chatting", "Calm stretches between rapids on most rivers"],
              ["II", "Easy waves, wide clear channels", "Splashes and laughter. Nervous people relax", "The Seti near Pokhara"],
              ["III", "Irregular waves, some obstacles, a clear line through", "You get wet and you need to paddle when told", "The Trishuli"],
              ["IV", "Powerful, long rapids that need precise moves", "Heart in mouth. The raft can flip and swims are rough", "The Kali Gandaki, and the easier parts of the Marsyangdi"],
              ["V", "Violent, steep, complex, with real danger", "Continuous hard work. Mistakes have consequences", "The Bhote Koshi and the Marsyangdi"],
              ["VI", "At the edge of what is possible", "Not run commercially", "None that we would take you to"],
            ],
            "A plus or minus, as in III+, marks the top or bottom of a grade.",
          ),
        ],
      },
      {
        h2: "Why the Same River Has Different Grades",
        blocks: [
          { p: "A grade describes a rapid at a certain water level. Nepal's rivers rise and fall enormously through the year, so the Trishuli of late September is not the Trishuli of February." },
          {
            ul: [
              "<strong>High water</strong>, just after the monsoon, makes waves bigger and the current faster. A river moves up about half a grade, sometimes a full one.",
              "<strong>Low water</strong>, from December to February, slows the current and exposes rocks. Rapids are gentler but bumpier.",
              "<strong>Spring</strong>, from March to May, sits in between. Levels are moderate and the water is warmer on rivers that start low in the hills.",
              "<strong>Floods move boulders.</strong> A big monsoon can change a rapid for good, so guides scout familiar water again at the start of every season.",
            ],
          },
          { p: "That last point matters now. The floods of autumn 2026 hit several rivers in central Nepal, so ask how a trip has been checked since. Anyone who runs it should have a clear answer." },
        ],
      },
      {
        h2: "Matching Rivers to People",
        blocks: [
          { h3: "Class II to III: families and first-timers" },
          { p: "The [[trek:seti-river-rafting-in-pokhara|Seti near Pokhara]] is warm, green and friendly. It is where we send children, grandparents and anyone who isn't sure. The [[trek:trishuli-river-rafting-1-day|one-day Trishuli trip]] is a step up: bigger waves, easy road access and enough excitement for most people. The two-day version adds a night on a sandy beach." },
          { h3: "Class III to IV: fit and keen" },
          { p: "The [[trek:rafting-in-kali-gandaki-river|Kali Gandaki]] is three days through a deep gorge with camps on empty beaches. It has the best balance of adventure and scenery in the country. You don't need experience, but you should swim confidently and be happy to paddle for hours." },
          fig(
            trekImage("trishuli-river-rafting-1-day", "00-demonstration-before-raft-rafting-in-trishuli-river-nepal-30"),
            "Paddlers in helmets and life jackets listening to a safety demonstration on the river bank.",
            "The safety talk before a Trishuli trip. If a company skips it, walk away. Archive photograph.",
          ),
          { h3: "Class IV to V: experienced paddlers" },
          { p: "The [[trek:rafting-in-bhote-koshi-river|Bhote Koshi]] is steep and fast, with one rapid running into the next. The [[trek:rafting-in-marsyangdi-river|Marsyangdi]] is longer and more technical, over four days. Both suit people who have rafted before, are strong swimmers and don't panic under water. If you have never sat in a raft, do a day on the Trishuli first." },
        ],
      },
      {
        h2: "What Falling In Is Like",
        blocks: [
          { p: "Most people who raft regularly fall in sooner or later. On class II and III it is usually funny. You float up, someone pulls you back by the shoulder straps, and it becomes the story of the day." },
          { p: "On class IV and V a swim is serious. The water holds you under for longer than you expect, and it is cold. That is why harder rivers need safety kayakers, and why guides teach you the position: on your back, feet up and pointing downstream, holding your paddle if you can. Never try to stand up in fast water." },
        ],
      },
      {
        h2: "Questions to Ask Before You Book",
        blocks: [
          {
            ol: [
              "What class is the river <em>this week</em>, not in the brochure?",
              "How many safety kayaks go with each raft? On class IV and above there should be at least one.",
              "How long is the safety briefing, and do we practise in calm water?",
              "Are helmets and properly fitting life jackets provided for everyone, children included?",
              "What is the guide's experience on this river, at this level?",
              "What happens if the water is too high on the day?",
            ],
          },
          { p: "Good operators like these questions. Our article on [[post:how-safe-are-adventure-sports-in-nepal|how safe adventure sports are in Nepal]] goes further, and the [[post:rafting-in-nepal-rivers-compared|comparison of Nepal's rafting rivers]] covers days, access and season." },
        ],
      },
      {
        h2: "When to Go",
        blocks: [
          { p: "Rafting has two good seasons. September to November has the most water and the biggest rapids. March to May is warmer, calmer and better for beginners. In June, July and August most multi-day trips stop; see [[post:rafting-in-nepal-during-monsoon|which rivers stay open in the monsoon]]." },
          fig(
            trekImage("trishuli-river-rafting-1-day", "01-trishuli-river-rafting-nepal-3118"),
            "Two blue rafts on a calm stretch of the Trishuli below wooded cliffs.",
            "A quiet stretch of the Trishuli. Between the rapids there's time to look around. Archive photograph.",
          ),
          { p: "Tell us who is coming, their ages and whether everyone swims, and we will suggest a river. If the honest answer is a class II float, that is what we will say. The <a href=\"/contact\">contact page</a> reaches us directly." },
        ],
      },
    ],
    faqs: [
      faq("What does class III mean in rafting?", "Moderate rapids with irregular waves and some obstacles, but a clear route through. You will get wet and must follow paddling commands. No experience is needed. The Trishuli is Nepal's best-known class III river."),
      faq("Which rafting river in Nepal is best for beginners?", "The Seti near Pokhara, class II to III, is the gentlest. The Trishuli, class III, is the usual first choice for adults who want more excitement."),
      faq("What is the hardest rafting river in Nepal?", "Among the rivers run commercially, the Marsyangdi and the Bhote Koshi, both class IV to V. They are for people with rafting experience."),
      faq("Can non-swimmers go rafting?", "On class II and easy class III, yes, with a life jacket and a guide who knows. From class IV up you should be a confident swimmer."),
      faq("Do river grades change with the season?", "Yes. High water after the monsoon can lift a river by half a grade or more. Low winter water makes it gentler. Always ask about the current level."),
      faq("What age can children start rafting?", "It depends on the river, the water level and the operator. The Seti suits younger children than any other river in Nepal. Ask us with your children's ages and we will confirm the limit on the day's water."),
      faq("What should I wear for rafting in Nepal?", "Quick-drying clothes or swimwear, sandals that strap on, sunscreen and a change of clothes for afterwards. In winter and early spring a wetsuit or thermal layer helps."),
      faq("Is rafting in Nepal dangerous?", "It carries real risk that rises with the grade. On class II and III with proper equipment, serious accidents are rare. On class IV and V you rely heavily on your guides, so choose the operator with care."),
    ],
    relatedTreks: ["trishuli-river-rafting-1-day", "seti-river-rafting-in-pokhara", "trishuli-river-rafting-2-days", "rafting-in-kali-gandaki-river", "rafting-in-marsyangdi-river", "rafting-in-bhote-koshi-river"],
    tripsNote: "Rafting trips from a gentle class II float to continuous class V.",
    relatedPosts: ["rafting-in-nepal-rivers-compared", "how-safe-are-adventure-sports-in-nepal", "rafting-in-nepal-during-monsoon", "nepal-adventure-activities-with-kids-and-teenagers", "nepal-adventure-activities-for-non-trekkers"],
    tags: ["rafting", "whitewater", "river grades", "trishuli", "bhote koshi", "adventure"],
    meta: {
      title: "Rafting Grades Explained: Class II to V in Nepal",
      description: "What class II, III, IV and V rapids feel like, with a Nepali river for each: Seti, Trishuli, Kali Gandaki, Marsyangdi and Bhote Koshi. How to choose.",
      keywords: "rafting grades explained, rafting classes Nepal, class III rafting, class V rafting Nepal, Trishuli rafting grade, Bhote Koshi rafting, white water grades",
    },
  },
];
