import type { BlogContent } from "./build";
import { trekImage } from "./images";
import { source } from "./news-a";
import { DOT_FEES, GUIDES, SEASONAL, faq, fig, table } from "./y2027-kit";

/** 2027 series, January: trekking in March, Lhosar, spring peaks, tigers. */
export const y2027P01: BlogContent[] = [
  // ──────────────────────────────────────────────────────────────────
  {
    slug: "trekking-in-nepal-in-march",
    title: "Trekking in Nepal in March: Weather, Snow on the Passes and Best Routes",
    cluster: SEASONAL,
    date: "2027-01-05",
    hero: {
      image: trekImage("poonhill-trek-from-pokhara", "02-annapurna-i-annapurna-south-and-himchuli-from-ghorepani-poon"),
      alt: "Annapurna South and its neighbours in blue dawn light, seen from Poon Hill.",
    },
    excerpt:
      "March is when Nepal's trekking season starts again: longer days, the first rhododendrons and lodges reopening. It is also the month when high passes can still be shut by snow. What the weather does at each altitude, which treks suit March and which to leave for April.",
    intro: [
      { p: "March is the month Nepal's trails wake up. Lodges that closed for the winter reopen, the days stretch towards twelve hours of light, and the first rhododendrons turn the hillsides red below 2,600 m. You get much of what makes spring good, with fewer people than in April." },
      { p: "The catch is snow. Winter storms can leave the highest passes blocked well into the month, so March rewards trekkers who choose the right altitude more than any other spring month. This guide covers the weather, the state of the passes and the routes we would pick." },
    ],
    sections: [
      {
        h2: "March Weather by Altitude",
        blocks: [
          { p: "The first half of March still feels like late winter above 3,000 m. By the last week, days are warm enough to walk in a shirt at that height. Mornings are usually clear, and cloud tends to build over the peaks after midday." },
          table(
            ["Altitude", "Daytime in the sun", "Night", "What to expect"],
            [
              ["1,000–2,000 m", "18 to 25 °C", "7 to 12 °C", "Warm, dry walking through villages and forest"],
              ["2,000–3,000 m", "12 to 18 °C", "0 to 6 °C", "Rhododendrons opening, cold evenings in the lodge"],
              ["3,000–4,000 m", "5 to 12 °C", "-8 to -2 °C", "Patches of old snow on shaded slopes"],
              ["4,000–5,000 m", "0 to 6 °C", "-15 to -8 °C", "Snow on the ground after storms; warm sleeping bag essential"],
              ["Above 5,000 m", "-8 to 0 °C", "-20 °C and below", "Winter conditions; passes may be closed"],
            ],
            "Typical ranges. A cold spell can take any of these several degrees lower, and early March is noticeably colder than late March.",
          ),
          { p: "Rain is light in March, but short storms still arrive from the west every week or two. In the hills they bring a wet afternoon. Above about 3,500 m they bring fresh snow, and that is what decides which routes are open." },
        ],
      },
      {
        h2: "Snow on the Passes: What Is Usually Open",
        blocks: [
          { p: "No one can promise the state of a pass weeks ahead. What we can tell you is the pattern in most years, and which plans need a fallback." },
          table(
            ["Pass", "Height", "March outlook"],
            [
              ["Thorong La (Annapurna Circuit)", "5,416 m", "Sometimes crossable, sometimes shut for days after a storm. Better odds in the last ten days"],
              ["Larke La (Manaslu Circuit)", "5,106 m", "Often under deep snow until late March; some lodges near the pass stay closed"],
              ["Cho La (Everest region)", "5,420 m", "Icy and demanding. Needs microspikes, a guide and a clear forecast"],
              ["Kang La (Nar Phu)", "5,320 m", "Usually better left until April"],
            ],
          ),
          { p: "If a pass is the heart of your trip, go in April. If your dates are fixed in March, build in two spare days and be ready to turn back. Our guide to [[post:thorong-la-pass-crossing-guide|crossing Thorong La]] explains how the decision is made on the day." },
          fig(
            trekImage("annapurna-circuit-trek", "01-muktinath-valley-view-of-thorong-la-pass-mountains-nepal"),
            "The Muktinath valley with the snow-covered mountains around the Thorong La rising behind it.",
            "The Muktinath side of the Thorong La. In March the pass can hold snow long after the valley below is dry. Archive photograph.",
          ),
        ],
      },
      {
        h2: "The Best Treks for March",
        blocks: [
          { h3: "Poon Hill: the safest choice" },
          { p: "The [[trek:poonhill-trek|Poon Hill trek]] stays below 3,210 m, so snow rarely stops it, and the climb from Ulleri to Ghorepani passes through one of Nepal's great rhododendron forests. It takes three days from Pokhara. Go in the second half of the month for the flowers." },
          { h3: "Mardi Himal: close views, some snow" },
          { p: "The [[trek:mardi-himal-trek|Mardi Himal trek]] climbs a forested ridge to High Camp with Machhapuchhre straight ahead. The forest is at its best in mid to late March. Expect snow above High Camp early in the month, when the walk to the 4,500 m viewpoint can be icy." },
          { h3: "Langtang Valley: big mountains, quiet trail" },
          { p: "The [[trek:langtang-valley-trek|Langtang Valley trek]] is reached by road from Kathmandu, so there is no flight to be delayed. Kyanjin Gompa, at 3,870 m, sits under peaks of 6,000 and 7,000 m. March is quieter here than in the Annapurnas." },
          { h3: "Annapurna Base Camp: good, with one caution" },
          { p: "The [[trek:annapurna-base-camp-trek|Annapurna Base Camp trek]] is popular in March, and rightly so. The stretch between Deurali and Machhapuchhre Base Camp crosses avalanche chutes, and it needs care for a day or two after heavy snow. A guide who talks to the lodges ahead matters more here than fitness does." },
          { h3: "Everest Base Camp: clear, cold and not yet busy" },
          { p: "The [[trek:everest-base-camp-trek|Everest Base Camp trek]] works well from mid-March. Nights at Gorak Shep are still well below freezing, but the air is clear and the expedition crowds don't arrive until April." },
        ],
      },
      {
        h2: "Rhododendrons: Where They Are in March",
        blocks: [
          { p: "The bloom climbs the hills as the weather warms. In early March the crimson tree rhododendrons flower between 1,500 and 2,000 m. By the last week the colour has reached 2,600 m, which puts Ghorepani, Tadapani and the lower Mardi ridge at their peak." },
          { p: "The timing moves by a week or two from year to year. Our [[post:rhododendron-season-in-the-annapurna-region|rhododendron season guide]] has the full table by altitude." },
          fig(
            trekImage("mardi-himal-trek-with-annapurna-base-camp", "05-dense-rhododendron-forests-with-background-of-machapuchare-m"),
            "Red rhododendrons in flower with a snow peak of the Annapurna range behind.",
            "Rhododendrons below the Annapurnas. The flowers climb the hills through March and April. Archive photograph.",
          ),
        ],
      },
      {
        h2: "What to Pack for March",
        blocks: [
          { p: "Pack for winter nights and spring days. The mistake we see most often is a light sleeping bag brought because the brochure said spring." },
          {
            ul: [
              "<strong>A sleeping bag comfortable to -10 °C</strong>, or -15 °C if you are going above 4,000 m.",
              "<strong>A down jacket</strong> for lodge evenings and early starts.",
              "<strong>Microspikes</strong> for Mardi Himal, Annapurna Base Camp and anything with a pass. They weigh little and turn an icy path into an easy one.",
              "<strong>A waterproof shell</strong>. March storms are short, and they are wet below the snow line.",
              "<strong>Sun protection</strong>. Sun on snow at 4,000 m burns faster than most people expect.",
            ],
          },
          { p: "Our [[post:nepal-trekking-packing-list|packing list by altitude]] covers the rest, and the guide to [[post:staying-warm-on-a-winter-trek-in-nepal|staying warm on a winter trek]] is still worth reading for the first half of the month." },
        ],
      },
      {
        h2: "Early or Late March?",
        blocks: [
          { p: "If you can choose, take the last two weeks. The difference is real: warmer nights, more lodges open, better odds on the passes and the best of the flowers. Early March suits people who want empty trails and are happy to stay below 4,000 m." },
          { p: "Holi falls on 21 March in the hills in 2027. Kathmandu and Pokhara spend the day covered in coloured powder, which is a fine way to start or finish a trek. Our [[post:holi-festival-nepal-guide|guide to Holi in Nepal]] explains where to be." },
        ],
      },
      {
        h2: "Booking a March Trek",
        blocks: [
          { p: "January is the right time to book. Good guides fill their spring calendars early, and it leaves you time to train and sort out insurance. For the wider picture, see [[post:planning-a-spring-2027-trek-in-nepal|planning a spring 2027 trek]] or tell us your dates through the <a href=\"/contact\">contact page</a>. We reply within 24 hours." },
        ],
      },
    ],
    faqs: [
      faq("Is March a good time to trek in Nepal?", "Yes, especially the second half. Days are getting longer and warmer, trails are quieter than in April and rhododendrons are flowering below about 2,600 m. The main limit is snow on the highest passes, which can stay closed into late March."),
      faq("How cold is it on the trail in March?", "At 3,000 m expect 8 to 14 °C in the sun and around freezing at night. Above 4,000 m nights commonly fall to between -8 and -15 °C. Early March is several degrees colder than late March."),
      faq("Is the Thorong La open in March?", "Sometimes. Snow can close the Thorong La for days at a time, particularly in the first three weeks. If you walk the Annapurna Circuit in March, carry microspikes, keep two spare days and be ready to turn back."),
      faq("Can I trek to Everest Base Camp in March?", "Yes. From mid-March it is a good choice: clear mornings, cold nights and fewer people than in April. Lukla flights still depend on the weather, so keep a buffer day."),
      faq("When do rhododendrons bloom in March?", "Between 1,500 and 2,000 m in early March, reaching about 2,600 m by the end of the month. The Ghorepani and lower Mardi Himal forests are usually at their best in the second half."),
      faq("Which trek is easiest in March?", "Poon Hill. It takes three days from Pokhara, stays below 3,210 m and is rarely blocked by snow. Add Ghandruk for an extra village and more forest."),
      faq("Are teahouses open in March?", "Nearly all of them on the Everest, Annapurna and Langtang trails. A few high lodges near the Larke La and the Thorong La open later in the month, once the snow lets staff get back up."),
      faq("Do I need crampons in March?", "Microspikes are enough for most trekking routes. Full crampons are only needed for peak climbing or for a pass in hard winter conditions, which we would not plan for."),
    ],
    relatedTreks: ["poonhill-trek", "mardi-himal-trek", "langtang-valley-trek", "annapurna-base-camp-trek", "everest-base-camp-trek"],
    tripsNote: "Treks that work well in March, from three days below the snow line to a full Himalayan valley.",
    relatedPosts: ["planning-a-spring-2027-trek-in-nepal", "rhododendron-season-in-the-annapurna-region", "trekking-in-nepal-in-april", "best-time-to-visit-nepal-trekking-seasons", "short-treks-from-pokhara", "staying-warm-on-a-winter-trek-in-nepal"],
    tags: ["trekking in march", "spring trekking", "rhododendrons", "nepal weather", "best treks"],
    meta: {
      title: "Trekking in Nepal in March: Weather, Snow and Best Routes",
      description: "March trekking in Nepal: temperatures by altitude, which passes may still be snowed in, where rhododendrons bloom and the five best routes for the month.",
      keywords: "trekking in Nepal in March, Nepal in March, Nepal March weather, Thorong La in March, Everest Base Camp in March, Poon Hill March, rhododendron March",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "lhosar-festival-nepal-guide",
    title: "Lhosar in Nepal: Tamu, Sonam and Gyalpo, and Where to See Them",
    cluster: SEASONAL,
    date: "2027-01-12",
    hero: {
      image: trekImage("kathmandu-day-tour", "02-boudhanath-stupa-img-7048"),
      alt: "The white dome and painted eyes of Boudhanath Stupa, hung with lines of prayer flags.",
    },
    excerpt:
      "Nepal has three Himalayan new years, not one. Tamu Lhosar belongs to the Gurung, Sonam Lhosar to the Tamang, and Gyalpo Lhosar to the Sherpa and other Tibetan Buddhist communities. The 2027 dates, what happens at each, and where a visitor is welcome to join in.",
    intro: [
      { p: "Ask in Kathmandu when Lhosar is and you may get three different answers, all of them right. Nepal celebrates three separate Lhosars between late December and March, each kept by different communities, with its own songs, food and dress." },
      { p: "For a traveller this is good news. Lhosar falls in the quietest part of the year, when flights and hotels are easy, and at least one of the three is likely to match your dates." },
    ],
    sections: [
      {
        h2: "The Three Lhosars at a Glance",
        blocks: [
          { p: "The word joins <em>lho</em>, year, with <em>sar</em>, new. Each community counts years in a cycle of twelve animals, so you will hear people ask which <em>lho</em> you were born in. The year beginning in 2027 is that of the sheep." },
          table(
            ["Festival", "Community", "Date", "Where to see it"],
            [
              ["Tamu Lhosar", "Gurung (Tamu)", "30 December each year (15 Poush)", "Kathmandu's Tundikhel, Pokhara, and Gurung villages such as Ghandruk and Ghalegaun"],
              ["Sonam Lhosar", "Tamang, and some Hyolmo and Himalayan groups", "7 February 2027", "Tundikhel in Kathmandu, Boudhanath, and Tamang villages in Rasuwa and Nuwakot"],
              ["Gyalpo Lhosar", "Sherpa, Tibetan, Bhote, Hyolmo and others", "9 March 2027", "Boudhanath and Swayambhunath, the Khumbu, Mustang"],
            ],
            "Sonam and Gyalpo Lhosar follow the lunar calendar and move each year. The 2027 dates are those on Nepal's government holiday list.",
          ),
        ],
      },
      {
        h2: "Tamu Lhosar: The Gurung New Year",
        blocks: [
          { p: "Tamu Lhosar is the easiest to plan for, because it is fixed to the solar calendar and always lands on 30 December. Gurung families gather at Tundikhel, the parade ground in the middle of Kathmandu, and in Pokhara, which has a large Gurung population. Women wear velvet blouses and heavy gold; men wear the white crossed cloth called <em>bhangra</em>." },
          { p: "There is dancing, there are speeches, and there is a great deal of food. If you are in Nepal between Christmas and New Year, it pairs well with the ideas in our guide to [[post:christmas-and-new-year-in-nepal|Christmas and New Year in Nepal]]." },
        ],
      },
      {
        h2: "Sonam Lhosar: The Tamang New Year",
        blocks: [
          { p: "Sonam Lhosar falls on the new moon of the month of Magh, close to the Chinese new year. In 2027 that is Sunday 7 February. The Tamang are one of the largest communities in the hills around Kathmandu, so the city celebration is big." },
          { p: "Listen for the <em>damphu</em>, a flat hand drum, and <em>Tamang selo</em>, the quick, teasing songs sung with it. At home, families clean the house, hang new prayer flags, visit the monastery and share <em>babar</em>, a fried bread. At the stupas, butter lamps burn from early morning." },
          fig(
            trekImage("tamang-heritage-trek", "03-gatlang-village-as-seen-from-naagthali-langtang"),
            "The Tamang village of Gatlang spread over terraced hillsides, seen from high on the Nagthali ridge.",
            "Gatlang, one of the largest Tamang villages in Rasuwa, seen from Nagthali. Archive photograph.",
          ),
          { p: "To see it outside the city, head for the villages of Rasuwa. The [[trek:tamang-heritage-trek|Tamang Heritage trek]] passes through Gatlang and Thuman. February is cold there, with frost most nights, and the villages are at home rather than out in the fields." },
        ],
      },
      {
        h2: "Gyalpo Lhosar: The Sherpa and Tibetan New Year",
        blocks: [
          { p: "Gyalpo Lhosar is the one most visitors picture: maroon robes, long horns and fresh prayer flags at Boudhanath. In 2027 it falls on Tuesday 9 March, and the celebration runs over several days." },
          {
            ul: [
              "<strong>Two days before</strong>, families eat <em>guthuk</em>, a noodle soup with nine ingredients. Dumplings hide small objects that tease the person who finds them: chilli for a talker, charcoal for a black heart. Then the old year is driven out with noise and torches.",
              "<strong>Day one</strong> is for family. People put on their best clothes, visit the household shrine and exchange the greeting <em>Tashi Delek</em>.",
              "<strong>Day two</strong> is for visiting friends and relatives.",
              "<strong>Day three</strong> is the public one. Monasteries burn juniper, old prayer flags come down, new ones go up, and people throw pinches of barley flour into the air for luck.",
            ],
          },
          { p: "Boudhanath on the third morning is one of the finest sights in the Kathmandu Valley. Arrive before eight, walk clockwise with everyone else and stay for the flag raising." },
          fig(
            trekImage("kathmandu-day-tour", "04-a-view-of-boudhanath-premises-2017-31"),
            "People walking around the base of Boudhanath Stupa, with its whitewashed dome above them.",
            "The kora, or circuit, around Boudhanath. Always walk clockwise. Archive photograph.",
          ),
        ],
      },
      {
        h2: "How to Join In Politely",
        blocks: [
          { p: "Lhosar is a family festival that spills into public. Visitors are welcome at the stupas and the open-air programmes, and with an introduction you may be asked into a home." },
          {
            ul: [
              "<strong>Learn one greeting.</strong> <em>Lhosar Tashi Delek</em> works for Gyalpo Lhosar. For the other two, <em>Lhosar ko shubhakamana</em>, Nepali for Lhosar good wishes, is always right.",
              "<strong>Bring a khata</strong>, the white silk scarf, if you are invited to a home or monastery. Shops around Boudhanath sell them for a few hundred rupees or less.",
              "<strong>Ask before photographing people.</strong> The clothes are splendid and most will say yes.",
              "<strong>Dress modestly at monasteries</strong>, and leave shoes and hats at the door.",
              "<strong>Accept the tea.</strong> A sip of butter tea is enough if you don't take to it, but refusing outright can seem cold.",
            ],
          },
        ],
      },
      {
        h2: "Fitting Lhosar Into a Trip",
        blocks: [
          { p: "Lhosar works well at the start or end of a winter or early spring trek. A day in Kathmandu with a guide covers Boudhanath, Swayambhunath and the old city; our [[trek:kathmandu-day-tour|Kathmandu day tour]] can be timed to the festival. For more on Buddhist Nepal, the [[trek:buddhist-pilgrimage-tour-nepal|Buddhist pilgrimage tour]] adds Lumbini." },
          { p: "Expect some shops around Boudhanath to close on the main days, and Sherpa lodge owners in the Khumbu to be busy with their own celebrations. Trails stay open. Government offices close on each Lhosar, so collect any permits a day or two earlier." },
          { p: "Our [[post:nepal-festival-calendar|Nepal festival calendar]] shows what else falls in the same months, and the guide to [[post:tengboche-monastery-and-sherpa-culture|Tengboche and Sherpa culture]] is good background if you are heading for the Everest region." },
        ],
      },
    ],
    faqs: [
      faq("When is Lhosar in Nepal in 2027?", "There are three. Tamu Lhosar is on 30 December every year, Sonam Lhosar is on Sunday 7 February 2027 and Gyalpo Lhosar is on Tuesday 9 March 2027."),
      faq("What is the difference between Losar and Lhosar?", "They are two spellings of the same word, new year. Losar is the usual spelling for the Tibetan festival, and Lhosar is the one used in Nepal for all three celebrations."),
      faq("Where is the best place to see Lhosar in Kathmandu?", "Boudhanath for Gyalpo Lhosar, especially on the third morning when prayer flags are replaced. Tundikhel, the open ground in the city centre, hosts the big Tamu and Sonam Lhosar gatherings."),
      faq("Can tourists take part in Lhosar?", "Yes. The gatherings at the stupas and at Tundikhel are public. Homes are by invitation, and a guide from the community can often arrange a visit."),
      faq("Is Lhosar a public holiday in Nepal?", "Yes, all three appear on the government holiday list. Government offices close, while most tourist shops, restaurants and hotels stay open."),
      faq("Which Lhosar do Sherpas celebrate?", "Gyalpo Lhosar, usually in February or March. In the Khumbu it is kept at home and in the monasteries over several days."),
      faq("What food is eaten at Lhosar?", "Guthuk, a nine-ingredient noodle soup, before Gyalpo Lhosar, then fried khapse pastries and butter tea. Tamang families make a fried bread called babar. Meat dishes and home-brewed drinks appear at all three."),
      faq("Is February a good time to visit Nepal?", "Yes, if you don't mind cold nights. Skies are clear, prices are lower and Kathmandu is quiet. Low and mid-altitude treks are open, and Sonam Lhosar adds a festival."),
    ],
    relatedTreks: ["kathmandu-day-tour", "buddhist-pilgrimage-tour-nepal", "tamang-heritage-trek", "seven-world-heritage-kathmandu-day-tour"],
    tripsNote: "Trips that visit the stupas and villages where Lhosar is celebrated.",
    relatedPosts: ["nepal-festival-calendar", "holi-festival-nepal-guide", "tengboche-monastery-and-sherpa-culture", "christmas-and-new-year-in-nepal", "kathmandu-valley-unesco-sites-guide", "trekking-in-nepal-in-february"],
    tags: ["lhosar", "losar", "festivals", "boudhanath", "tamang", "sherpa culture"],
    meta: {
      title: "Lhosar in Nepal 2027: Tamu, Sonam and Gyalpo Dates",
      description: "Nepal has three Lhosar new years. The 2027 dates for Tamu, Sonam and Gyalpo Lhosar, what happens at each, and where visitors can join in.",
      keywords: "Lhosar festival Nepal 2027, Losar Nepal, Sonam Lhosar 2027, Gyalpo Lhosar 2027, Tamu Lhosar, Boudhanath Lhosar, Tamang new year, Sherpa new year",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "island-peak-and-mera-peak-in-spring",
    title: "Climbing Island Peak and Mera Peak in Spring: April and May Conditions",
    cluster: GUIDES,
    date: "2027-01-19",
    hero: {
      image: trekImage("mera-peak-climbing", "03-8th-day-of-the-hike-mera-peak-last-few-meters-ascent-to-the-"),
      alt: "Climbers on the wide final snow slope of Mera Peak under a deep blue sky.",
    },
    excerpt:
      "Spring is the main climbing season on Nepal's two most popular 6,000 m peaks. How April differs from May, what the snow and wind do on summit day, how spring compares with autumn, and how to choose dates for Island Peak or Mera Peak.",
    intro: [
      { p: "Most people who climb a trekking peak in Nepal climb Island Peak or Mera Peak, and most of them go in spring or autumn. The two seasons are not the same. Spring is warmer and snowier, with cloudier afternoons. Autumn is colder and clearer, with firmer snow." },
      { p: "This guide covers what April and May are like on both mountains, so you can pick dates that suit you. If you are still choosing between the peaks, start with [[post:mera-peak-vs-island-peak|Mera Peak vs Island Peak]]." },
    ],
    sections: [
      {
        h2: "The Spring Season in Brief",
        blocks: [
          table(
            ["Period", "Conditions", "Verdict"],
            [
              ["Late March", "Cold, winter snow still deep on the approach to Mera over the Zatrwa La", "Possible, but for people happy to turn back"],
              ["1–20 April", "Cold nights, firm snow at dawn, strong wind on some days", "Good, and quieter than later"],
              ["20 April – 15 May", "Warmest settled period; routes usually fixed and tracked", "The best window for most climbers"],
              ["15–31 May", "Warm, softer snow, cloud and snow showers most afternoons", "Workable with an early start and spare days"],
            ],
            "A guide to typical years. Weather windows on any 6,000 m peak are decided a few days ahead, not a few months.",
          ),
          { p: "The high-altitude wind known as the jet stream sits over the Himalaya through winter and moves north in May. That is why Everest is climbed in May, and it helps the smaller peaks too." },
        ],
      },
      {
        h2: "Island Peak in April and May",
        blocks: [
          { p: "Island Peak, 6,189 m, is the more technical of the two. After crossing a glacier you climb a headwall on fixed rope, then follow a narrow ridge to the top. Conditions on that headwall change from month to month and from year to year." },
          {
            ul: [
              "<strong>April</strong> tends to give firm snow on the headwall at dawn, which crampons like. It is colder at high camp, often below -15 °C.",
              "<strong>May</strong> is milder, but the headwall softens quickly once the sun is on it. Climbers who start late find themselves kicking steps in wet snow.",
              "<strong>The glacier</strong> opens up as the season goes on. Ladders are sometimes placed over crevasses, and the line can change within weeks.",
              "<strong>Queues</strong> form on the fixed rope on good days in late April and early May. An early start or a midweek summit day helps.",
            ],
          },
          fig(
            trekImage("island-peak-climbing", "04-chhukung-to-imja-tse-camp-24-nuptse-imja-tse-2007-gje"),
            "Island Peak standing alone in the valley above Chhukung, with the wall of Nuptse to one side.",
            "Island Peak from the trail above Chhukung, the last village before base camp. Archive photograph.",
          ),
          { p: "Our [[trek:island-peak-climbing|Island Peak climb]] takes 18 days. It follows the Everest trail through Namche and Tengboche to Dingboche, with acclimatisation days on the way, then turns off to Chhukung and base camp. A spare summit day is built in." },
        ],
      },
      {
        h2: "Mera Peak in April and May",
        blocks: [
          { p: "Mera, 6,476 m, is higher and simpler. The climb is a long walk up a broad glacier with one short steep step below the top. The difficulty is altitude and cold rather than technique." },
          { p: "Spring has one extra question here: the approach. The direct way from Lukla crosses the Zatrwa La at about 4,600 m, and it can hold deep snow in March and early April. If it does, teams use the longer southern approach through lower forest, which adds days but is safer and better for acclimatising." },
          {
            ul: [
              "<strong>April</strong> brings rhododendrons in the Hinku valley and cold, clear mornings on the glacier.",
              "<strong>May</strong> brings warmer nights at high camp, though still well below freezing at 5,800 m, and more afternoon cloud. In poor visibility the wide glacier is easy to get lost on, which is why we keep a spare summit day.",
            ],
          },
          fig(
            trekImage("mera-peak-climbing", "05-kothe-a-loggia-and-a-shop-end-of-the-3th-day-of-the-hike-eve"),
            "A small stone lodge with prayer flags at Kothe, on the way to Mera Peak.",
            "A lodge at Kothe, on the walk in to Mera Peak. Archive photograph.",
          ),
          { p: "The [[trek:mera-peak-climbing|Mera Peak climb]] is also 18 days. If you want both mountains in one trip, the [[trek:mera-and-island-peak-climbing|Mera and Island Peak climb]] links them over 25 days." },
        ],
      },
      {
        h2: "Spring or Autumn?",
        blocks: [
          table(
            ["", "Spring (April–May)", "Autumn (October–November)"],
            [
              ["Temperature", "Milder, especially in May", "Colder, with November noticeably harsh"],
              ["Snow", "More of it, softer by mid-morning", "Firmer, with more bare ice late in the season"],
              ["Views", "Hazy at times; cloud after midday", "The clearest air of the year"],
              ["Crowds", "Busy, with Everest teams on the same trails", "Busy in October, quieter from mid-November"],
              ["Royalty", "Higher", "Half the spring rate"],
            ],
          ),
          { p: `The Department of Tourism's royalty for peaks below 6,500 m is ${source(DOT_FEES, "USD 350 per climber in spring and USD 175 in autumn")}, under the schedule in force since 1 September 2025. It is included in our climbing packages. For the other half of the year, see [[post:peak-climbing-in-nepal-in-november|Island Peak and Mera Peak in November]].` },
        ],
      },
      {
        h2: "Summit Day in Spring",
        blocks: [
          { p: "Both climbs start in the dark, usually between one and three in the morning. In spring there are two reasons for that. The snow is frozen and safe to walk on before sunrise, and the cloud usually arrives by early afternoon." },
          {
            ol: [
              "Leave high camp early enough to be on the summit by about nine.",
              "Agree a turn-around time before you leave, and keep to it however close the top looks.",
              "Keep a spare pair of gloves inside your jacket. Fixed rope soaks the first pair.",
              "Drink before you are thirsty. Hoses freeze; insulated bottles don't.",
              "Save something for the descent. Most accidents on these peaks happen on the way down.",
            ],
          },
          { p: "If ropes and jumars are new to you, read our guide to [[post:fixed-rope-and-jumar-skills-for-nepal-peaks|fixed rope skills]] and practise before you leave home." },
        ],
      },
      {
        h2: "Who Spring Suits Best",
        blocks: [
          { p: "Choose spring if you feel the cold, if you want to see Everest Base Camp full of expedition tents, or if this is your first time above 6,000 m and you would like the milder nights. Choose autumn if clear views matter more than warmth." },
          { p: "For April and May climbs, book by early February. Training takes at least twelve weeks, and climbing guides are committed early. Tell us which peak you have in mind through the <a href=\"/contact\">contact page</a> and we will suggest dates." },
        ],
      },
    ],
    faqs: [
      faq("What is the best month to climb Island Peak?", "Late April to mid-May in spring, or late October to mid-November in autumn. Spring is milder and snowier, autumn is colder and clearer."),
      faq("What is the best month to climb Mera Peak?", "Late April to mid-May is the most reliable spring window. By then the Zatrwa La approach is usually clear of deep snow, and the glacier has a trodden track."),
      faq("Is it too warm to climb in May?", "No, but you must start early. Snow on the Island Peak headwall softens once the sun reaches it, and cloud often builds after midday. Summits by nine in the morning avoid both."),
      faq("How cold is high camp in spring?", "Around -15 °C or below on Island Peak in April, and similar or colder at Mera's high camp at about 5,800 m. A sleeping bag rated to -20 °C or lower is sensible for both."),
      faq("How much is the climbing permit in spring?", "The government royalty for peaks below 6,500 m is USD 350 per foreign climber in spring, under the rates in force since September 2025. Autumn is half that."),
      faq("Are Island Peak and Mera Peak crowded in spring?", "Island Peak is the busier of the two, with queues on the fixed rope on the best days of late April and early May. Mera is spread out enough that it rarely feels crowded."),
      faq("Do I need climbing experience?", "For Mera, strong fitness and basic crampon skills are enough. For Island Peak you should also be comfortable climbing a fixed rope with a jumar and abseiling down it. We run a refresher before the climb."),
      faq("Can I combine either climb with Everest Base Camp?", "Yes, for Island Peak. The two routes share a trail as far as Dingboche, so a visit to base camp adds a few days and helps you acclimatise. Mera Peak lies in a different valley, so combining it takes a longer trip."),
    ],
    relatedTreks: ["island-peak-climbing", "mera-peak-climbing", "mera-and-island-peak-climbing", "lobuche-east-peak-climbing"],
    tripsNote: "Climbs on Nepal's two most popular 6,000 m peaks, alone or together.",
    relatedPosts: ["mera-peak-vs-island-peak", "peak-climbing-in-nepal-in-november", "fixed-rope-and-jumar-skills-for-nepal-peaks", "peak-climbing-gear-list", "lobuche-east-vs-island-peak", "peak-climbing-in-nepal-beginners-guide"],
    tags: ["island peak", "mera peak", "peak climbing", "spring climbing", "everest region"],
    meta: {
      title: "Island Peak and Mera Peak in Spring: April vs May",
      description: "What April and May are like on Island Peak and Mera Peak: snow, wind, crowds, summit-day timing and royalties, and how spring compares with autumn.",
      keywords: "Island Peak spring, Mera Peak spring, Island Peak April, Mera Peak May, best time to climb Island Peak, best time Mera Peak, Nepal peak climbing season",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "best-time-to-see-a-tiger-in-nepal",
    title: "Best Time to See a Tiger in Nepal: Bardia and Chitwan Month by Month",
    cluster: GUIDES,
    date: "2027-01-26",
    hero: {
      image: trekImage("bardia-jungle-safari-tour-5-days", "03-grassland-of-bardia-national-park"),
      alt: "Open grassland backed by forest in Bardia National Park.",
    },
    excerpt:
      "Nepal's 2026 census counted an estimated 429 wild tigers. Your chance of seeing one depends mostly on the month, the park and how many days you stay. How grass, heat and water change the odds in Bardia and Chitwan, month by month.",
    intro: [
      { p: "The best time to see a tiger in Nepal is from March to May. The grass is short, the forest has thinned, and the heat brings animals to the few places that still hold water. It is also the hottest and least comfortable time to be there, which is the trade you make." },
      { p: "Tigers are never guaranteed. This guide explains what moves the odds: the season, the park, the number of days and the way you look." },
    ],
    sections: [
      {
        h2: "How Many Tigers Are There?",
        blocks: [
          { p: `Nepal's national survey, published in July 2026, put the wild population at ${source("https://kathmandupost.com/national/2026/07/30/habitat-concerns-grow-as-nepal-counts-a-record-429-tigers", "an estimated 429 tigers")}, up from 355 in 2022 and 121 in 2009. It is one of the great recoveries in conservation.` },
          table(
            ["Park", "Estimated tigers, 2026", "For a visitor"],
            [
              ["Chitwan", "145", "Largest number, but dense grass and busy trails make sightings uncommon"],
              ["Bardia", "112", "Fewer visitors, open river country and the best reputation for sightings"],
              ["Parsa", "71", "Borders Chitwan; few facilities"],
              ["Banke", "51", "Close to Bardia; little visited"],
              ["Shuklaphanta", "50", "Superb open grassland in the far west; a long way to go"],
            ],
            "Figures from the 2026 national tiger survey. The national total carries an estimated range of 402 to 500.",
          ),
          { p: "Bardia's number fell from 125 in 2022, while the other parks rose. It remains the park we would choose for tigers, because what counts for a visitor is how visible they are." },
        ],
      },
      {
        h2: "Month by Month",
        blocks: [
          table(
            ["Month", "Conditions", "Tiger odds"],
            [
              ["October – November", "Pleasant weather, elephant grass up to six metres tall", "Low. Good for rhino, birds and scenery"],
              ["December", "Cool, morning fog, grass still tall", "Low to fair"],
              ["January", "Cold foggy mornings; villagers begin cutting grass", "Fair, improving"],
              ["February", "Warming, grass cut and burnt, new shoots draw deer", "Good"],
              ["March", "Warm and dry, long views across the grassland", "Very good"],
              ["April", "Hot, 35 °C and more, water shrinking", "Best"],
              ["May", "Very hot, 40 °C at times, animals tied to water", "Best, if you can bear the heat"],
              ["June – September", "Monsoon, flooded tracks, tall new grass", "Poor. Much of the parks is inaccessible"],
            ],
          ),
          { p: "The turning point is the grass. Each winter local people are allowed in to cut thatch, and the rest is burnt. Within weeks fresh green shoots appear, deer move out to feed on them, and tigers follow the deer." },
        ],
      },
      {
        h2: "Bardia or Chitwan for Tigers?",
        blocks: [
          { h3: "Bardia: the serious choice" },
          { p: "Bardia lies in the far west, beside the Karnali river. Few people make the journey, so you often have a sighting to yourselves. Guides here work on foot as well as by jeep, and the usual method is patient: find fresh pug marks, listen for the alarm calls of deer and langur, then sit quietly above a river crossing for hours." },
          { p: "The [[trek:bardia-jungle-safari-tour-5-days|five-day Bardia safari]] gives you time for that. A [[trek:2-night-3-days-bardia-tour|three-day Bardia trip]] is possible if you fly, but it leaves only one full day in the park." },
          fig(
            trekImage("bardia-jungle-safari-tour-5-days", "04-male-spotted-deer-axis-axis-in-golden-light-at-bardiya-natio"),
            "A male spotted deer with branching antlers standing in golden light in Bardia National Park.",
            "Spotted deer are a tiger's main prey, and their alarm call is often the first sign that one is near. Archive photograph.",
          ),
          { h3: "Chitwan: the easy choice" },
          { p: "Chitwan has more tigers but you are less likely to see one. The forest is thick, the grass is high and the most visited parts are busy. What Chitwan does give you is rhinoceros, seen on most visits, along with crocodiles and more than 500 species of bird. The [[trek:chitwan-national-park-tour-3-days|three-day Chitwan tour]] is the simplest safari in Nepal." },
          fig(
            trekImage("chitwan-national-park-tour-3-days", "01-one-horned-rhino-at-chitwan-national-park"),
            "A greater one-horned rhinoceros standing in grass in Chitwan National Park.",
            "A greater one-horned rhinoceros in Chitwan, where sightings are close to routine. Archive photograph.",
          ),
        ],
      },
      {
        h2: "How to Improve Your Chances",
        blocks: [
          {
            ul: [
              "<strong>Stay longer.</strong> Four or five days in the park beats every other tip. A single safari is mostly luck.",
              "<strong>Go in March or April.</strong> You get most of the advantage of the hot season without the worst of May.",
              "<strong>Be out at first and last light.</strong> Tigers move when it is cool.",
              "<strong>Mix walking, jeep and river.</strong> Each covers different ground, and waiting at a river crossing often works best of all.",
              "<strong>Wear dull colours and stay quiet.</strong> A phone call ends a wait in seconds.",
              "<strong>Hire a local naturalist.</strong> Someone who was in the same block yesterday knows which tracks are fresh.",
            ],
          },
          { p: "Go for the forest and treat the tiger as a bonus. People who do that come home happy either way." },
        ],
      },
      {
        h2: "Safety on Foot",
        blocks: [
          { p: "Walking safaris are allowed in Nepal's parks and are the best way to learn the forest. They are not a stroll. You go with at least two licensed guides, you are briefed on what to do if you meet a rhino, bear, elephant or tiger, and you follow instructions at once. Rhinos and wild elephants cause more trouble for walkers than tigers do." },
          { p: "Living beside big cats is hard for villages on the park edge, where people and livestock are killed each year. Staying in locally owned lodges and hiring local guides puts money where the cost falls." },
        ],
      },
      {
        h2: "Planning the Trip",
        blocks: [
          { p: "Chitwan is four to five hours by road from Kathmandu, on a highway that monsoon damage can slow. Bardia is a flight to Nepalgunj and then two to three hours by road. Our [[post:jungle-safari-in-nepal-guide|comparison of Nepal's safari parks]] and the full [[post:bardia-national-park-guide|Bardia guide]] cover lodges, permits and what else you will see." },
          { p: "A Bardia safari in March fits neatly before or after a spring trek. Tell us your dates through the <a href=\"/contact\">contact page</a> and we will say honestly whether the season is on your side." },
        ],
      },
    ],
    faqs: [
      faq("What is the best month to see tigers in Nepal?", "April, with March and May close behind. Grass is short and water is scarce, so tigers are easier to see and more predictable. Expect daytime temperatures of 35 °C or more."),
      faq("How many tigers are there in Nepal?", "The 2026 national survey estimated 429 wild tigers, up from 355 in 2022. Chitwan has the most with 145, followed by Bardia with 112."),
      faq("Is Bardia or Chitwan better for tigers?", "Bardia. Chitwan has more tigers, but Bardia's open riverbanks, walking safaris and small number of visitors give better odds of seeing one."),
      faq("What are the chances of seeing a tiger?", "On a single safari, low anywhere. Over four or five days in Bardia between March and May they become reasonable, but no honest guide will promise a sighting."),
      faq("How many days do I need for a tiger safari?", "At least three full days in the park, and four or five if tigers are your main reason for going. Bardia needs an extra day at each end for travel."),
      faq("Is a walking safari in tiger country safe?", "It carries real risk, which licensed guides manage well. You walk with at least two of them, keep together and follow instructions. People who prefer less risk can use jeeps and watchtowers."),
      faq("Can you see tigers in winter?", "Occasionally. Fog and tall grass make December and early January difficult. Odds improve from February, once the grass has been cut and burnt."),
      faq("Are the parks open in the monsoon?", "Partly. From late June to September many tracks flood and most jeep safaris stop. It is the worst time of year for seeing tigers."),
    ],
    relatedTreks: ["bardia-jungle-safari-tour-5-days", "2-night-3-days-bardia-tour", "chitwan-national-park-tour-3-days", "bird-watching-in-chitwan-national-park"],
    tripsNote: "Safaris in Nepal's two best-known tiger parks.",
    relatedPosts: ["bardia-national-park-guide", "chitwan-national-park-guide", "jungle-safari-in-nepal-guide", "winter-birds-of-nepal-koshi-tappu-chitwan", "nepal-adventure-activities-for-non-trekkers"],
    tags: ["tigers", "bardia", "chitwan", "wildlife", "safari", "best time"],
    meta: {
      title: "Best Time to See a Tiger in Nepal: Month-by-Month Guide",
      description: "When and where to see wild tigers in Nepal: Bardia and Chitwan month by month, 2026 census numbers, how long to stay and how to improve your chances.",
      keywords: "best time to see tigers in Nepal, tiger safari Nepal, Bardia tiger, Chitwan tiger, Nepal tiger census 2026, tiger season Nepal, Bardia safari",
    },
  },
];
