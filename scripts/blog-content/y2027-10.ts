import type { BlogContent } from "./build";
import { DASHAIN, trekImage } from "./images";
import { source } from "./news-a";
import { GUIDES, faq, fig, table } from "./y2027-kit";

/** 2027 series, 14 September to 5 October: the big wild treks, the Pokhara road, adventure safety, glaciers. */
export const y2027P10: BlogContent[] = [
  // ──────────────────────────────────────────────────────────────────
  {
    slug: "kanchenjunga-vs-makalu-vs-dhaulagiri-trek",
    title: "Kanchenjunga, Makalu or Dhaulagiri: Nepal's Wild Long Treks Compared",
    cluster: GUIDES,
    date: "2027-09-14",
    hero: {
      image: trekImage("dhaulagiri-circuit-trek", "00-dhaulagiri-tukuche-dhampus"),
      alt: "The snow summits of Dhaulagiri, Tukuche and Dhampus in a line.",
    },
    excerpt:
      "Three treks to the feet of 8,000 m mountains, far from the busy trails. One circles the third-highest peak on Earth, one ends in a hidden valley below Makalu, and one crosses two glacier passes with a tent. Remoteness, difficulty, lodges and days compared.",
    intro: [
      { p: "After Everest and Annapurna, people come back asking for something wilder. Nepal has three obvious answers, each built around an 8,000 m mountain, and each one a big step up in commitment." },
      { p: "They're often mentioned in one breath. They shouldn't be. One is long and beautiful, one is steep and wet and magnificent, and one is really a mountaineering trip without a summit." },
    ],
    sections: [
      {
        h2: "The Three Treks Side by Side",
        blocks: [
          table(
            ["", "Kanchenjunga Circuit", "Makalu Base Camp", "Dhaulagiri Circuit"],
            [
              ["Mountain", "Kanchenjunga, 8,586 m, 3rd highest", "Makalu, 8,485 m, 5th highest", "Dhaulagiri I, 8,167 m, 7th highest"],
              ["Days", "19", "15", "14, from Pokhara"],
              ["Highest point", "5,143 m, North Base Camp", "4,870 m, base camp", "5,360 m, French Pass"],
              ["Where you sleep", "Simple lodges, a night or two in tents", "Simple lodges, basic high up", "Tents nearly all the way"],
              ["Hardest part", "Length, and long climbs", "The Khongma ridge, steep and exposed to weather", "Glacier walking and two passes above 5,000 m"],
              ["Shape", "A loop, with two base camps", "There and back", "A crossing, ending in Mustang"],
              ["Way in", "Flight to Bhadrapur, then a long drive", "Flight to Tumlingtar, then a drive to Num", "Road from Pokhara"],
              ["Special permit", "Yes, restricted area, two trekkers minimum", "National park permit", "Annapurna conservation permit"],
              ["Difficulty", "Hard, for its length", "Hard", "Very hard"],
              ["Other trekkers", "Few", "Very few", "Almost none"],
            ],
          ),
        ],
      },
      {
        h2: "Kanchenjunga: The Complete Journey",
        blocks: [
          { p: "The [[trek:kanchenjunga-circuit-trek|Kanchenjunga Circuit]] starts among tea and cardamom in the far east and climbs through every kind of country Nepal has. You walk to the north base camp at Pangpema, 5,143 m, under a wall of ice three kilometres high. Then you cross a series of passes to the southern side and look at the same mountain from the Oktang viewpoint." },
          { p: "What stays with people is the variety, and the villages. Ghunsa has wooden houses, prayer flags and a monastery, and sees a handful of visitors a day in high season. There's a lodge almost every night, except on the Sele La section, where we camp." },
          { p: "It isn't technically hard. It is nineteen days long, and you need to be happy with simple food and cold rooms by the third week." },
          fig(
            trekImage("kanchenjunga-circuit-trek", "02-sunrise-from-taplejung"),
            "Sunrise over layered hills seen from Taplejung in eastern Nepal.",
            "Sunrise from Taplejung, the hill town where the road to Kanchenjunga begins. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Makalu: The Hidden Valley",
        blocks: [
          { p: "The [[trek:makalu-base-camp-trek|Makalu Base Camp trek]] is the shortest way to feel completely alone below an 8,000 m peak. It begins low and hot, by the Arun river, and climbs over a high wet ridge, which protects what's behind it. Beyond is the Barun valley: waterfalls falling a thousand metres, forest that looks prehistoric, and then the huge clean pyramid of Makalu." },
          { p: "The ridge at Khongma is the price. You climb to 3,760 m and cross several small passes, up to about 4,200 m, often in cloud, snow or rain, and you do it again on the way out. The lodges are the most basic of the three treks, and in bad weather there's nowhere to hide." },
          fig(
            trekImage("makalu-base-camp-trek", "00-makalu-base-camp"),
            "A stony stream between banks of snow near Makalu Base Camp.",
            "Snow and meltwater near Makalu Base Camp, 4,870 m. On most days you'll have the valley to yourself. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Dhaulagiri: An Expedition With No Summit",
        blocks: [
          { p: "The [[trek:dhaulagiri-circuit-trek|Dhaulagiri Circuit]] is another category. After the last village you're on or beside a glacier for days, with a cook, tents and everything you need on your crew's backs. You sleep at 4,750 m and at 5,050 m, cross the French Pass at 5,360 m and the Dhampus Pass at 5,290 m, sometimes in crampons, and there is no quick way out from the middle." },
          { p: "Then you drop into Marpha, where there are apple orchards and hot showers, and it seems impossible that both places are on the same trek." },
          { p: "Go only if you've been above 5,000 m before, camp willingly in the cold, and aren't frightened by loose ground. If all of that is true, it's one of the great walks of the world." },
        ],
      },
      {
        h2: "Which Season?",
        blocks: [
          {
            ul: [
              "<strong>Kanchenjunga:</strong> October to mid-November, and April to mid-May. The east gets more rain than the rest of Nepal, and the monsoon arrives there first and leaves last.",
              "<strong>Makalu:</strong> October to mid-November is best. Late April and May are good for rhododendrons, with a shower most afternoons.",
              "<strong>Dhaulagiri:</strong> mid-September to late October, and late April to May. By mid-November the passes are bitterly cold and snow can shut them.",
            ],
          },
          { p: "If you're reading this with spring in mind, book by the end of the year. Good crews for these routes are few, and they go to whoever asks first." },
        ],
      },
      {
        h2: "Cost, Permits and Practical Points",
        blocks: [
          { p: "These treks cost more per day than the popular ones. There are more staff, more freight and longer transfers, and a camping trek needs a whole kitchen on the move. Current prices are on each trip page." },
          { p: "Kanchenjunga lies in a restricted area. The permit is USD 20 per person per week and needs an agency, a guide and at least two trekkers. Makalu needs the Makalu Barun National Park permit. Dhaulagiri isn't restricted and uses the Annapurna Conservation Area permit." },
          { p: "On all three you'll be without a phone signal for days. We carry a satellite device, and you need insurance that covers helicopter evacuation to 6,000 m. It's not a box to tick here; it's the only fast way out. Read our [[post:travel-insurance-for-trekking-in-nepal|insurance guide]]." },
        ],
      },
      {
        h2: "Our Advice",
        blocks: [
          {
            ul: [
              "<strong>First remote trek, three weeks free:</strong> Kanchenjunga.",
              "<strong>Two weeks, fit, and tired of other people:</strong> Makalu.",
              "<strong>Experienced, hardy, and wanting to be tested:</strong> Dhaulagiri.",
              "<strong>Never been above 4,500 m:</strong> none of them yet. Do the [[trek:manaslu-circuit-trek|Manaslu Circuit]] first. It's the best introduction to this kind of trekking.",
            ],
          },
          { p: "Prepare for four to six months. Our [[post:how-to-train-for-a-nepal-trek|training plan]] is a good base; add weekends of consecutive long days with a pack. Then write to us through the <a href=\"/contact\">contact page</a>, and tell us honestly how you sleep in a tent." },
        ],
      },
    ],
    faqs: [
      faq("Which is harder, Kanchenjunga or Makalu?", "Makalu has harder days, because of its steep, exposed ridge and basic lodges. Kanchenjunga is longer, at 19 days against 15, so it asks for more stamina."),
      faq("Is the Dhaulagiri Circuit dangerous?", "It's the most serious of the three. You walk on glaciers, camp above 5,000 m and cross two high passes with no road or lodge near. With experience, a strong crew and patience with the weather it's managed well."),
      faq("Do these treks have lodges?", "Kanchenjunga and Makalu have simple lodges most of the way. Dhaulagiri is a camping trek apart from the lower valleys and Marpha."),
      faq("Do I need a special permit for Kanchenjunga?", "Yes. It is a restricted area. The permit costs USD 20 per week and needs a registered agency, a licensed guide and at least two trekkers."),
      faq("Can I trek to Makalu alone?", "A guide is strongly recommended and in practice needed. The trail is hard to follow in cloud, lodges may be shut, and help is far away."),
      faq("How long is the Kanchenjunga Circuit?", "Nineteen days on our itinerary from Kathmandu to Kathmandu, including both the north base camp and the southern viewpoint."),
      faq("What is the best month for these treks?", "October. All three have their most settled weather then. Late April and May is the second choice."),
      faq("Do I need climbing experience for the French Pass?", "No, but you should be steady on snow and rough ice. Your guide teaches crampon use at base camp when it's needed. Experience above 5,000 m matters more."),
    ],
    relatedTreks: ["kanchenjunga-circuit-trek", "makalu-base-camp-trek", "dhaulagiri-circuit-trek", "manaslu-circuit-trek", "upper-dolpo-trek"],
    tripsNote: "Nepal's great remote treks, and the best one to do first.",
    relatedPosts: ["off-the-beaten-path-treks-in-nepal", "restricted-area-trekking-permits-in-nepal", "nepal-trek-difficulty-grades-explained", "nepal-high-passes-compared", "upper-mustang-vs-nar-phu-vs-upper-dolpo", "travel-insurance-for-trekking-in-nepal"],
    tags: ["kanchenjunga", "makalu", "dhaulagiri", "remote treks", "comparison"],
    meta: {
      title: "Kanchenjunga vs Makalu vs Dhaulagiri Trek Compared",
      description: "Nepal's three great wild treks compared: Kanchenjunga Circuit, Makalu Base Camp and Dhaulagiri Circuit. Days, lodges or tents, difficulty and best season.",
      keywords: "Kanchenjunga vs Makalu trek, Dhaulagiri Circuit difficulty, Makalu Base Camp trek, remote treks Nepal, Kanchenjunga Circuit trek, hardest treks Nepal",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "kathmandu-to-pokhara-flight-bus-or-car",
    title: "Kathmandu to Pokhara: Flight, Tourist Bus or Private Car?",
    cluster: GUIDES,
    date: "2027-09-21",
    hero: {
      image: trekImage("ultra-light-flight-in-pokhara", "01-a-morning-view-from-pokhara-nepal"),
      alt: "Phewa Lake and Pokhara from the air, with the Annapurna range on the horizon.",
    },
    excerpt:
      "It is 200 km from Kathmandu to Pokhara and there are three sensible ways to cover it: 25 minutes in the air, or six to nine hours on a road that follows a river gorge. Time, comfort, cost and reliability compared, with the stops worth making.",
    intro: [
      { p: "Almost everyone who visits Nepal makes this journey. By air it takes 25 minutes, with the Himalaya in the window. By road it takes most of a day, along a river, through hills and past a lot of roadside kitchens." },
      { p: "Neither is wrong. If your time is short, fly. If the road is open and you've a day to spend, there's a lot to see on the way." },
    ],
    sections: [
      {
        h2: "The Options Compared",
        blocks: [
          table(
            ["", "Flight", "Tourist bus", "Private car or jeep"],
            [
              ["Door to door", "About 3 hours", "8 to 10 hours", "6 to 8 hours"],
              ["Time moving", "25 minutes", "7 to 9 hours", "6 to 7 hours"],
              ["Relative cost", "Highest per person", "Lowest", "Good value for three or four people"],
              ["Comfort", "Good", "Fair to good. Better seats on deluxe buses", "Good, with your own stops"],
              ["Departures", "Many a day, early morning to late afternoon", "Around seven in the morning", "Whenever you like"],
              ["What stops it", "Fog in winter, storms, peak-season queues", "Landslides, road works, traffic, strikes", "The same as the bus"],
              ["Best for", "Short trips, bad backs, monsoon months", "Tight budgets", "Families, groups, and anyone who likes to stop"],
            ],
            "Times are for normal conditions. Ask for the current state of the road in the week you travel.",
          ),
        ],
      },
      {
        h2: "Flying",
        blocks: [
          { p: "Several airlines fly the route all day in small turboprops, and it's among the most dependable domestic flights in the country. Sit on the right going to Pokhara for the mountains: Langtang, Ganesh Himal, Manaslu and then the Annapurnas. On the way back, sit on the left." },
          { p: "Go as early as you can. Morning flights have clearer views and fewer delays, because each late plane makes the next one later. In December and January, though, fog in Kathmandu often holds up everything until ten or eleven." },
          { p: "The luggage limit is usually 15 to 20 kg plus 5 kg by hand. Foreign visitors pay a higher fare than Nepalis, and that's normal." },
        ],
      },
      {
        h2: "The Road: What It's Like Now",
        blocks: [
          { p: "The Prithvi Highway climbs out of the Kathmandu Valley, drops to the Trishuli river and follows it for about 60 km to Mugling, then turns through gentler hills to Pokhara. For several years it's been under widening works, and the river section is the weak part. In the autumn of 2026 floods and landslides closed it more than once." },
          { p: "A great deal has been repaired and rebuilt, but it still changes from month to month. Three habits will save you grief:" },
          {
            ul: [
              "<strong>Start by seven.</strong> Traffic leaving Kathmandu is terrible after eight.",
              "<strong>Never travel this road at night.</strong>",
              "<strong>Between mid-June and the end of September, fly</strong> if you possibly can.",
            ],
          },
          fig(
            trekImage("trishuli-river-rafting-1-day", "05-trishuli-river-at-malekhu"),
            "The Trishuli river flowing through a wide valley at Malekhu.",
            "The Trishuli at Malekhu. The highway follows this river for about 60 km. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Tourist Bus or Private Car?",
        blocks: [
          { p: "Tourist buses leave Kathmandu at about seven from a fixed stop near Thamel, and make two or three breaks for food. The better ones have reclining seats, air conditioning and a toilet stop that isn't a bush. Book a day ahead, more at Dashain, and choose a seat near the front if you get travel-sick. Avoid night buses and the cheap local ones." },
          { p: "A private car costs more, and for three or four people it's often little dearer than bus tickets plus taxis. The real advantage is stopping. With a car, the drive can be the day's activity instead of something to survive." },
        ],
      },
      {
        h2: "Stops Worth Making",
        blocks: [
          table(
            ["Stop", "From Kathmandu", "Why", "Allow"],
            [
              ["Trishuli river", "2.5 to 3 hours", "A half day of class III rafting, right beside the road", "3 to 4 hours"],
              ["Malekhu", "2.5 hours", "Fried river fish from roadside stalls", "30 minutes"],
              ["Manakamana cable car", "3.5 hours", "A ten-minute ride up to a famous hill temple", "2 to 3 hours"],
              ["Gorkha", "5 hours, with a detour", "The palace-fort where modern Nepal began", "Half a day, or a night"],
              ["Bandipur", "5 hours, 8 km off the road", "A car-free Newar town with mountain views", "Lunch, or better a night"],
            ],
          ),
          { p: "If you can spare one night, break the journey at Bandipur. It turns two tiring half days into two good ones. Our guide to [[post:bandipur-gorkha-tansen-hill-towns-nepal|Bandipur, Gorkha and Tansen]] will help you choose." },
          { p: "The other good idea is to raft on the way. The [[trek:trishuli-river-rafting-1-day|one-day Trishuli trip]] can start from Kathmandu and finish in Pokhara, with your luggage waiting in the vehicle." },
          fig(
            DASHAIN.cableCar,
            "Cable cars crossing a deep river valley on the way to Manakamana temple.",
            "The Manakamana cable car, about halfway to Pokhara. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Which Should You Choose?",
        blocks: [
          {
            ul: [
              "<strong>You have under ten days in Nepal:</strong> fly both ways.",
              "<strong>You're trekking in the Annapurnas:</strong> fly out, so you start fresh. Come back by road if you have a day in hand.",
              "<strong>You have children:</strong> a private car with stops, or fly. Not the bus.",
              "<strong>You get travel-sick:</strong> fly, or sit in the front of a car. The river section has hundreds of bends.",
              "<strong>You're watching every dollar:</strong> a good tourist bus is fine in the dry season.",
              "<strong>You're visiting at Dashain:</strong> whatever you choose, book it now. In 2027 the rush runs from about 3 to 8 October, and back from the 12th to the 16th.",
            ],
          },
        ],
      },
      {
        h2: "Making It Part of the Trip",
        blocks: [
          { p: "Our five-day [[trek:kathmandu-pokhara-tour|Kathmandu and Pokhara tour]] goes by road with a night at Nagarkot on the way, and we can swap either leg for a flight. Trekkers can add the flight or bus to any Annapurna trek when they book." },
          { p: "Tell us your dates through the <a href=\"/contact\">contact page</a>. We'll check the road that week and say plainly whether we'd drive it." },
        ],
      },
    ],
    faqs: [
      faq("How long does it take from Kathmandu to Pokhara?", "25 minutes by air, or about three hours door to door. By road, six to eight hours in a car and eight to ten by tourist bus, depending on road works and traffic."),
      faq("Is the road from Kathmandu to Pokhara safe?", "In daylight, in the dry season, with a careful driver, yes. The river section suffers landslides in the monsoon. Avoid night travel at any time of year."),
      faq("Which side of the plane has the mountain view?", "The right side flying from Kathmandu to Pokhara, and the left side coming back."),
      faq("Is the tourist bus comfortable?", "The better ones are. Expect reclining seats, air conditioning and stops for meals. The road itself is slow and bumpy in places."),
      faq("Should I fly or drive in the monsoon?", "Fly. Landslides close the highway without warning between mid-June and September. Keep a spare day even if you fly, because storms cause delays."),
      faq("Can I stop on the way from Kathmandu to Pokhara?", "Yes, by private car. Bandipur, the Manakamana cable car, Gorkha and rafting on the Trishuli are the best stops."),
      faq("How far is Pokhara from Kathmandu?", "About 200 km by road and 140 km in a straight line."),
      faq("Can I fly into Pokhara directly from abroad?", "Pokhara has an international airport, opened in 2023, but regular international flights are few and change often. Most visitors arrive through Kathmandu."),
    ],
    relatedTreks: ["kathmandu-pokhara-tour", "trishuli-river-rafting-1-day", "pokhara-day-tour", "himalayan-village-tour", "best-of-nepal-tour"],
    tripsNote: "Trips that make something of the journey between the two cities.",
    relatedPosts: ["pokhara-travel-guide", "domestic-flights-in-nepal-for-trekkers", "bandipur-gorkha-tansen-hill-towns-nepal", "arriving-in-kathmandu-first-48-hours", "short-treks-from-pokhara", "travelling-around-nepal-during-dashain"],
    tags: ["kathmandu", "pokhara", "transport", "domestic flights", "tourist bus"],
    meta: {
      title: "Kathmandu to Pokhara: Flight, Bus or Car Compared",
      description: "How to get from Kathmandu to Pokhara: a 25-minute flight, tourist bus or private car. Travel times, comfort, road conditions and the best stops on the way.",
      keywords: "Kathmandu to Pokhara, Kathmandu to Pokhara flight, Kathmandu to Pokhara bus, Kathmandu Pokhara road, private car Kathmandu Pokhara, Prithvi Highway",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "how-safe-are-adventure-sports-in-nepal",
    title: "How Safe Are Adventure Sports in Nepal? What to Check Before You Jump, Fly or Raft",
    cluster: GUIDES,
    date: "2027-09-28",
    hero: {
      image: trekImage("bungee-jump-in-kushma", "04-bungee-jump-is-freedom"),
      alt: "A bungee jumper falling into a deep river gorge.",
    },
    excerpt:
      "Bungee, paragliding, rafting and zip lines in Nepal range from excellent to careless, and the difference is easy to see if you know where to look. Licences, equipment, weather calls and insurance, with the exact questions to ask before you pay.",
    intro: [
      { p: "It's a fair question, and it deserves more than a shrug. Adventure sports carry risk everywhere. In Nepal the best operators work to standards you'd recognise from New Zealand or the Alps, and the worst work to none. They may have offices next to each other." },
      { p: "You can't inspect a bungee cord. You can ask six questions and watch how they're answered. This is what we look for." },
    ],
    sections: [
      {
        h2: "Where the Risk Really Lies",
        blocks: [
          table(
            ["Activity", "Main risk", "What controls it"],
            [
              ["Bungee", "Wrong cord for your weight, or a harness error", "Weighing on the day, a cord log, a second person checking"],
              ["Paragliding", "Weather, crowded air, pilot judgement", "Licensed tandem pilot, wind limits, willingness to cancel"],
              ["Ultralight", "Weather and maintenance", "Operator certificate, dawn flights only"],
              ["Zip line", "Harness and braking", "Double attachment, daily checks, wind limits"],
              ["Rafting", "High water, and drowning in class IV to V", "Correct river for the season, life jacket fit, safety kayak"],
              ["The drive there", "Road accidents", "Daylight, a rested driver, seat belts"],
            ],
          ),
          { p: "The last line isn't a joke. For most visitors the road is the most dangerous part of the day." },
        ],
      },
      {
        h2: "Licences: What the Law Asks For",
        blocks: [
          { p: `Anything that flies comes under Nepal's civil aviation authority. Paragliding and ultralight companies need ${source("https://flightsafety.caanepal.gov.np/storage/app/media/Recreational%20Aviation/recreational-aviation-operator-certificate-requirements-raocr-2025.pdf", "a Recreational Aviation Operator Certificate")}, and every tandem pilot needs a tandem licence. It's a photo card. Ask to see it.` },
          { p: "Rafting guides should hold a river guide certificate, and on harder rivers have rescue training too. Bungee and zip lines have no single national standard that visitors can check, so the operator's own procedures count for more: who trained the staff, how the cords are logged, and when the structure was last inspected." },
        ],
      },
      {
        h2: "The Questions to Ask",
        blocks: [
          {
            ol: [
              "<strong>May I see your licence?</strong> For the company and for my pilot or guide.",
              "<strong>What makes you cancel?</strong> You want numbers: a wind speed, a river level.",
              "<strong>When did you last cancel?</strong> \"Never\" is the wrong answer.",
              "<strong>Who checks the equipment, and is it written down?</strong>",
              "<strong>What insurance do you carry</strong> for me, and what does it leave out?",
              "<strong>What happens if someone is hurt here?</strong> Which hospital, how far, how do we get there?",
            ],
          },
          { p: "Good operators answer without fuss, and often look pleased. If you're told not to worry, worry." },
        ],
      },
      {
        h2: "Bungee",
        blocks: [
          { p: "Nepal's two best-known sites are [[trek:bungee-jump-in-bhote-koshi|Bhote Koshi]], about 160 m over a river gorge, and [[trek:bungee-jump-in-kushma|Kushma]], about 228 m. At both you should be weighed on the site, have your weight written down, wear two harnesses, and be checked twice by two people. Watch the jumper before you. If a step is skipped, step away." },
          { p: "Don't jump if you're pregnant, or have high blood pressure, heart trouble, epilepsy, eye disease such as glaucoma or a detached retina, a recent operation, or any back or neck problem. Tell the truth on the form. It exists to protect you." },
          fig(
            trekImage("bungee-jump-in-bhote-koshi", "00-bhote-koshi-river-in-tataopani-sindhupalchok-district-nepal"),
            "The Bhote Koshi river running through its steep gorge.",
            "The Bhote Koshi gorge, site of Nepal's first bungee jump. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Paragliding and Ultralights",
        blocks: [
          { p: "Pokhara is one of the world's busiest tandem sites, and that's part of the risk. In good conditions there may be dozens of wings in the same rising air. Pilots who have worked there for years handle it calmly." },
          { p: "Look for a reserve parachute, a helmet for you as well as the pilot, a proper briefing on running and landing, and a pilot who studies the sky before you're clipped in. In spring, fly before the afternoon, when the air gets rough. The [[trek:paragliding-in-pokhara|tandem flight we book]] is moved or refunded if the pilot isn't happy." },
        ],
      },
      {
        h2: "Rafting",
        blocks: [
          { p: "Rivers cause the most serious accidents, and nearly always in the same way: too much water for the river, the boat or the people. Match the [[post:rafting-grades-explained-nepal-rivers|grade]] to the least experienced swimmer among you." },
          {
            ul: [
              "Your life jacket should be tight enough that nobody can lift it over your ears.",
              "Your helmet should fit, and stay on.",
              "There should be a safety talk and practice in calm water <em>before</em> the first rapid.",
              "On class IV and V, there must be a safety kayak.",
              "After heavy rain, expect a change of plan. Be glad of it.",
            ],
          },
          fig(
            trekImage("trishuli-river-rafting-2-days", "01-demonstration-before-raft-rafting-in-trishuli-river-nepal-30"),
            "A river guide showing paddling technique to a group before a rafting trip.",
            "The briefing before a Trishuli trip. This is the part to listen to. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Insurance: Read the List",
        blocks: [
          { p: "Many travel policies exclude bungee, paragliding, or rafting above class III, and some exclude anything over a certain height. Find the list of activities, and check each by name. If one is missing, ring and add it before you travel; it usually costs little. The operator's own cover is for its liability, and won't fly you home." },
          { p: "Our [[post:travel-insurance-for-trekking-in-nepal|insurance guide]] covers trekking and evacuation too." },
        ],
      },
      {
        h2: "Your Part of It",
        blocks: [
          {
            ul: [
              "No alcohol the night before or that morning.",
              "Say your real weight.",
              "Say if you're scared. Good staff slow down for it.",
              "Leave pockets empty and glasses tied on.",
              "Never let friends push you. Walking away is always allowed.",
              "Don't bargain on safety. The cheapest flight on the street is cheap for a reason.",
            ],
          },
          { p: "We book only with licensed, insured operators, and if the weather says no, we say no. Ask us anything on this page through the <a href=\"/contact\">contact page</a> before you decide." },
        ],
      },
    ],
    faqs: [
      faq("Is paragliding in Nepal safe?", "With a licensed tandem pilot, good equipment and suitable weather, it has a good reputation. Risk rises with wind, crowded air and careless operators. Ask to see the pilot's licence, and accept cancellations gladly."),
      faq("Is bungee jumping in Nepal safe?", "The established sites weigh every jumper, log their cords and double-check harnesses. Check that you see all of this on the day, and be honest about your health."),
      faq("Who regulates adventure sports in Nepal?", "The Civil Aviation Authority covers paragliding and ultralights. Rafting companies are licensed through the tourism authorities and their trade association. Bungee and zip lines rely more on the operator's own standards."),
      faq("Does travel insurance cover bungee and paragliding?", "Sometimes, often only as an extra. Look for each activity by name in the policy, and check height and age limits."),
      faq("Is it safe to raft in Nepal after heavy rain?", "Not on the harder rivers. Levels can rise in hours. A responsible operator will change the river, delay or cancel."),
      faq("What medical conditions stop you from bungee jumping?", "Pregnancy, high blood pressure, heart disease, epilepsy, eye conditions such as glaucoma, recent surgery and back or neck injuries. If in doubt, ask a doctor first."),
      faq("How do I find a reliable operator?", "Ask the six questions in this article, look for written procedures, watch a jump or launch before yours, and be wary of the lowest price."),
      faq("What should I wear?", "Closed shoes that stay on, comfortable clothes, and hair tied back. For flying, add a windproof layer. For rafting, quick-drying clothes and strapped sandals."),
    ],
    relatedTreks: ["paragliding-in-pokhara", "bungee-jump-in-kushma", "bungee-jump-in-bhote-koshi", "trishuli-river-rafting-1-day", "ultra-light-flight-in-pokhara", "zipline-in-pokhara-zip-flyer"],
    tripsNote: "Adventure days we book with operators we have checked.",
    relatedPosts: ["bungee-and-zip-flyer-in-nepal", "paragliding-ultralight-or-zip-flyer-pokhara", "rafting-grades-explained-nepal-rivers", "nepal-adventure-activities-with-kids-and-teenagers", "travel-insurance-for-trekking-in-nepal", "nepal-adventure-activities-for-non-trekkers"],
    tags: ["safety", "bungee", "paragliding", "rafting", "adventure", "insurance"],
    meta: {
      title: "How Safe Are Adventure Sports in Nepal? What to Check",
      description: "Is bungee, paragliding or rafting in Nepal safe? Licences, equipment checks, weather limits, insurance and six questions to ask before you pay.",
      keywords: "is paragliding in Nepal safe, bungee jumping Nepal safety, rafting Nepal safety, adventure sports Nepal, CAAN paragliding licence, Pokhara paragliding safe",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "glacier-travel-and-crevasse-safety-nepal-peaks",
    title: "Glacier Travel and Crevasse Safety on Nepal's Peaks",
    cluster: GUIDES,
    date: "2027-10-05",
    hero: {
      image: trekImage("everest-expedition", "06-120410-khumbu-glacier-pano"),
      alt: "A wide view across the broken ice and rubble of the Khumbu Glacier.",
    },
    excerpt:
      "On Mera Peak, Island Peak and every expedition above them, you'll walk roped across a glacier. How the rope works, what spacing is for, how to move and when to worry, what happens if somebody falls in, and which parts your guide takes care of.",
    intro: [
      { p: "Most people meet their first glacier in the dark, half asleep, an hour after leaving high camp. Somebody ties them to a rope and says keep it tight. It helps a great deal to know why." },
      { p: "This isn't a course, and reading won't make you safe on ice. It should make the instructions you'll get at base camp easy to follow, and tell you what good practice looks like." },
    ],
    sections: [
      {
        h2: "What a Crevasse Is",
        blocks: [
          { p: "A glacier is a river of ice. Where it bends or steepens the surface can't stretch, so it cracks. Those cracks may be a hand wide or wide enough for a bus, and 30 m deep. Open ones are easy to avoid. The dangerous ones are roofed by snow." },
          { p: "Snow bridges are strongest when frozen, before sunrise, and weakest on a warm afternoon. That is one of the reasons you get up at one in the morning." },
        ],
      },
      {
        h2: "Where You'll Meet Glaciers in Nepal",
        blocks: [
          table(
            ["Climb", "Glacier", "What to expect"],
            [
              ["Mera Peak", "Long and gentle, for most of the climb", "Hours roped together, crevasses usually visible, some covered"],
              ["Island Peak", "Short, but broken near the headwall", "Open crevasses, sometimes crossed on ladders"],
              ["Lobuche East", "Little on the normal route", "Rock and snow slopes instead"],
              ["Yala Peak", "Small and easy", "A good place to learn"],
              ["Naya Kanga, Pisang, Chulu", "Moderate", "Roped approach, conditions change each year"],
              ["Himlung, Putha Hiunchuli, Baruntse", "Large", "Several days between camps on the ice"],
            ],
            "Glaciers change quickly. A route that was smooth three years ago may need ladders now.",
          ),
        ],
      },
      {
        h2: "The Rope: Spacing and Tension",
        blocks: [
          { p: "On a glacier three to five people tie into one rope, some way apart. If one breaks through, the others stop the fall with their weight. That works only if two things are right." },
          {
            ul: [
              "<strong>Distance.</strong> About 8 to 12 m between people. Too close, and two may stand on the same bridge.",
              "<strong>A nearly tight rope.</strong> It should just brush the snow between you. Slack means the person falls further, and hits you harder.",
            ],
          },
          { p: "Everything else follows. You walk at the pace of the slowest. You stop when the rope goes tight behind you. You don't bunch up for a chat or a photo. You keep loops of rope out of your hand, where they could break your fingers." },
          fig(
            trekImage("mera-peak-climbing", "03-8th-day-of-the-hike-mera-peak-last-few-meters-ascent-to-the-"),
            "Climbers following a track up the last snow slope of Mera Peak.",
            "Mera Peak. Most of the climb is glacier, gentle in angle but crossed by crevasses. Archive photograph.",
          ),
        ],
      },
      {
        h2: "How to Move",
        blocks: [
          {
            ul: [
              "<strong>Step where the person in front stepped,</strong> unless told otherwise.",
              "<strong>Cross crevasses at a right angle,</strong> one at a time, with the rope kept snug on either side.",
              "<strong>On a ladder,</strong> put the front points of your crampons over one rung and the heel over the next, look at the ladder and not the hole, and keep both safety lines at an even tension.",
              "<strong>Never unrope to go to the toilet</strong> on a glacier. Yes, it's awkward. Everybody has been there.",
              "<strong>Don't sit or drop your pack</strong> until the guide has probed the place.",
              "<strong>Keep your harness, gloves and jacket on</strong> through the whole crossing. If you do go in, it's cold, and you may hang there for half an hour.",
            ],
          },
        ],
      },
      {
        h2: "If Someone Falls In",
        blocks: [
          { p: "Most falls are to the waist. The person leans forward, rolls out, and everyone laughs nervously. If it's worse, this is roughly what happens:" },
          {
            ol: [
              "<strong>Everyone drops</strong> and digs in, with axe and crampons.",
              "<strong>Nobody moves</strong> until the weight is held. Then someone shouts to find out if the person is hurt.",
              "<strong>The guide builds an anchor</strong> in the snow and moves the load onto it.",
              "<strong>Somebody goes carefully to the edge,</strong> still tied on, and pads the lip so the rope won't cut in.",
              "<strong>The team hauls,</strong> with a simple pulley. If the person isn't injured, they can often climb the rope with their jumar.",
            ],
          },
          { p: "On our climbs the guide leads this. What you need to do is stop, hold, keep quiet and follow orders. We go through it at base camp before anyone goes onto the ice." },
        ],
      },
      {
        h2: "What Your Guide Is Doing",
        blocks: [
          { p: "While you're looking at your boots, the person in front is reading the snow for sagging lines and changes of colour, probing with a pole, choosing which bridge to trust, and watching the clock. If they say we turn at nine whether we're up or not, it's usually because the bridges you crossed in the dark will be soft by eleven." },
          { p: "Things you're entitled to ask before you leave:" },
          {
            ul: [
              "How many people will be on a rope, and who leads each one?",
              "Who carries the rescue gear: pulleys, slings, snow anchors, a second rope?",
              "When was the route last checked this season?",
              "What is our turnaround time?",
            ],
          },
          fig(
            trekImage("island-peak-climbing", "01-island-peak-imja-tse-from-dingboche-village"),
            "Island Peak seen from the fields at Dingboche.",
            "Island Peak from Dingboche. The glacier and the headwall are out of sight, on the far side. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Learn It Before You Go",
        blocks: [
          { p: "A two- or three-day course on any glacier at home teaches you to walk in crampons, stop with an axe and tie into a rope team. If you've no glacier, practise the parts you can: crampons on steep grass or ice, a jumar on a rope from a tree, knots with gloves on. Our article on [[post:fixed-rope-and-jumar-skills-for-nepal-peaks|fixed rope and jumar skills]] covers those." },
          { p: "[[trek:mera-peak-climbing|Mera Peak]] is the best place in Nepal to get used to glacier walking, because it's long and gentle. [[trek:yala-peak-climbing|Yala Peak]] is a shorter first taste. For a full expedition on ice, see the [[trek:baruntse-expedition|Baruntse expedition]]." },
          { p: "If any of this has made you nervous, good. It's meant to. Send your questions to our climbing team through the <a href=\"/contact\">contact page</a>." },
        ],
      },
    ],
    faqs: [
      faq("Are there crevasses on Mera Peak?", "Yes. Most of the climb is on a glacier. The angle is gentle and the route is marked, but climbers rope up because some crevasses are covered by snow."),
      faq("Are there crevasses on Island Peak?", "Yes, mainly between the rock section and the headwall. In some seasons ladders are placed across the widest ones."),
      faq("How far apart should climbers be on a glacier?", "Usually about 8 to 12 m, with the rope almost tight. The guide adjusts it for the number of people and the size of the crevasses."),
      faq("What happens if you fall into a crevasse?", "The rope team stops the fall, the guide builds an anchor, and you're pulled out or climb the rope yourself. Most falls go no deeper than the waist."),
      faq("Do I need to know crevasse rescue to climb a trekking peak?", "You don't need to lead one; your guide does that. You need to know how to stop a fall, hold it, and follow instructions. We practise this at base camp."),
      faq("Why do climbs start at one or two in the morning?", "Frozen snow is firmer and safer, bridges over crevasses are stronger, and you're down before afternoon wind and melting."),
      faq("Can I cross a glacier without a rope?", "On bare ice, where every crack is visible, experienced people sometimes do. On snow-covered glaciers it's a serious mistake, however easy it looks."),
      faq("Are glaciers in Nepal becoming more dangerous?", "Many are changing. They're thinning, opening new crevasses and leaving bare ice where there was snow. Guides check and alter routes every season."),
    ],
    relatedTreks: ["mera-peak-climbing", "island-peak-climbing", "yala-peak-climbing", "himlung-himal-expedition", "baruntse-expedition"],
    tripsNote: "Climbs where you'll use these skills, from gentle to serious.",
    relatedPosts: ["fixed-rope-and-jumar-skills-for-nepal-peaks", "how-to-train-for-a-trekking-peak-in-nepal", "first-7000m-peak-in-nepal", "peak-climbing-gear-list", "mera-peak-vs-island-peak", "island-peak-to-ama-dablam-climbing-progression"],
    tags: ["glacier travel", "crevasse", "climbing skills", "mera peak", "island peak", "safety"],
    meta: {
      title: "Glacier Travel and Crevasse Safety on Nepal's Peaks",
      description: "How to walk roped on a glacier in Nepal: spacing, tension, ladders, crevasse falls and what your guide handles, for Mera Peak, Island Peak and beyond.",
      keywords: "glacier travel Nepal, crevasse safety, Mera Peak crevasses, Island Peak ladders, roped glacier walking, crevasse rescue, trekking peak skills",
    },
  },
];
