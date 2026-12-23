import type { BlogContent } from "./build";
import { DASHAIN, FESTIVALS, trekImage } from "./images";
import { GUIDES, SEASONAL, faq, fig, table } from "./y2027-kit";

/** 2027 series, 17 August to 7 September: autumn festivals, trek lengths, Pokhara day hikes, climbing steps. */
export const y2027P09: BlogContent[] = [
  // ──────────────────────────────────────────────────────────────────
  {
    slug: "nepal-festivals-and-events-autumn-2027",
    title: "Nepal Festivals and Events, Autumn 2027: Dashain, Tihar and Mani Rimdu Dates",
    cluster: SEASONAL,
    date: "2027-08-17",
    hero: {
      image: FESTIVALS.kathmanduTiharNight,
      alt: "Kathmandu at night during Tihar, with lights across the city around Swayambhu.",
    },
    excerpt:
      "One dated calendar for September to November 2027: Teej, Indra Jatra, Dashain, Tihar, Nepal Sambat, Chhath and Mani Rimdu. What happens at each, what closes, how it affects flights and treks, and what to book first.",
    intro: [
      { p: "Autumn in Nepal is trekking season and festival season at the same time. In 2027 both big holidays come early: <strong>Dashain starts on 30 September</strong> and <strong>Tihar at the end of October</strong>. That puts them right on top of the best trekking weeks." },
      { p: "Used well, that's a gift. You can walk to a mountain and be blessed by somebody's grandmother in the same week. It only goes wrong if you find out about the holiday at the bus station." },
    ],
    sections: [
      {
        h2: "The Autumn 2027 Calendar",
        blocks: [
          table(
            ["Date", "Festival", "Where to see it", "Effect on travellers"],
            [
              ["3 September", "Teej", "Pashupatinath, Kathmandu", "Roads near the temple close"],
              ["12 to 19 September, main day the 14th", "Indra Jatra", "Basantapur, Kathmandu", "Valley offices close on the main day"],
              ["30 September", "Dashain begins (Ghatasthapana)", "Homes everywhere", "None yet"],
              ["6 October", "Phulpati", "Kathmandu, Gorkha", "The holiday block starts. Buses and flights packed"],
              ["<strong>9 October</strong>", "<strong>Vijaya Dashami, the tika</strong>", "Every family home", "Quietest day of the year. Little transport"],
              ["14 October", "Dashain ends, full moon", "Homes and temples", "Heavy traffic back to Kathmandu from the 12th"],
              ["About 27 to 31 October", "Tihar", "Everywhere; Kathmandu and Bhaktapur at night", "Offices closed for some days, shops and lodges open"],
              ["About 29 October", "Laxmi Puja, night of lights", "Ason, Patan, Bhaktapur", "The most beautiful evening of the year"],
              ["About 30 October", "Mha Puja and Newar New Year", "Kathmandu Valley", "Processions in the morning"],
              ["About 4 November", "Chhath", "Janakpur, Terai rivers, Rani Pokhari", "Terai flights busy"],
              ["Mid-November, to be confirmed", "Mani Rimdu", "Tengboche Monastery, Khumbu", "Lodges around Tengboche full"],
            ],
            "Dates come from published almanacs. The government can move a holiday by a day, and monasteries set their own dates.",
          ),
        ],
      },
      {
        h2: "Dashain: 30 September to 14 October",
        blocks: [
          { p: "Dashain is the largest festival of the year, and it's a family one. For fifteen days people travel home, fly kites, build bamboo swings and eat well. On the 9th, elders press a mixture of rice, yoghurt and red powder onto the foreheads of the young and give them a blessing and a crisp banknote." },
          { p: "Visitors rarely see the heart of it unless they're invited. In a village or a trekking lodge you very likely will be. Our [[post:dashain-festival-nepal-travel-guide|Dashain travel guide]] explains what to do when someone waves you in." },
          fig(
            DASHAIN.swingKites,
            "Children on a tall bamboo swing during Dashain, with kites in the sky.",
            "A bamboo swing at Dashain. They go up in every village and come down after Tihar. Archive photograph.",
          ),
          {
            ul: [
              "<strong>Travel before 3 October or after the 16th</strong> if you can. In between, book every seat.",
              "<strong>Get permits done by 5 October.</strong> Offices then close for several days.",
              "<strong>Carry cash.</strong> Banks shut and machines run dry.",
              "<strong>Tip kindly.</strong> A guide who works on the 9th is missing Christmas.",
            ],
          },
        ],
      },
      {
        h2: "Tihar: About 27 to 31 October",
        blocks: [
          { p: "Three weeks later comes the festival of lights, and for visitors it's the better one. Everything happens outdoors. One day crows are fed, the next every dog in the country wears a garland, then lamps are lit in each doorway for the goddess Laxmi, and on the last day sisters bless their brothers with a tika of seven colours." },
          { p: "Be in Kathmandu, Patan or Bhaktapur for Laxmi Puja, on or about Friday 29 October. Groups of young people sing from house to house, and the lanes smell of marigolds and frying bread. Our [[post:tihar-festival-nepal-travel-guide|Tihar guide]] covers each day." },
          fig(
            FESTIVALS.kukurTiharGarland,
            "A dog wearing a garland of marigolds and a red tika on its forehead.",
            "Kukur Tihar, the day of the dogs. In 2027 it falls on or about 28 October. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Mani Rimdu: Dates to Be Confirmed",
        blocks: [
          { p: "This is the great festival of the Sherpas, held at Tengboche Monastery on the Everest trail. After two weeks of closed prayer come three public days: a blessing, a full day of masked dances in the courtyard, and a fire ceremony." },
          { p: "The monastery sets the date by the Tibetan calendar, usually around a full moon in October or November. Dates for 2027 had not been announced when this was written. The November full moon is on the 14th, so <strong>our own estimate is about the middle of the month</strong>. Please don't book flights on an estimate. Ask us, and we'll pass on the date when the monastery publishes it." },
          { p: "You can reach Tengboche in four days on foot from Lukla, with a rest day at Namche. The [[trek:everest-view-trek|Everest View trek]] can be extended to it, and the [[trek:everest-base-camp-trek|Everest Base Camp trek]] passes the door. The [[post:mani-rimdu-festival-tengboche-guide|Mani Rimdu guide]] explains the dances." },
        ],
      },
      {
        h2: "Trek and Festival Combinations for 2027",
        blocks: [
          table(
            ["You arrive", "Plan"],
            [
              ["About 11 September", "Indra Jatra on the 14th, then an early trek in the Annapurnas from the 20th"],
              ["About 28 September", "Start walking by the 1st, and spend tika day in a lodge on the trail"],
              ["About 10 October", "Watch the end of Dashain in the city, trek from the 12th, home before Tihar"],
              ["About 14 October", "Trek for ten days, and be back in Kathmandu for Tihar"],
              ["About 5 November", "Everest region, with Mani Rimdu if the dates agree"],
            ],
          ),
          { p: "The fourth line is our favourite. You get peak-season weather, the mountains first and the lights last. The eight-day [[trek:best-of-nepal-tour|Best of Nepal tour]] and the seven-day [[trek:nepal-cultural-tour|Nepal cultural tour]] do the same for people who'd rather not trek." },
        ],
      },
      {
        h2: "What to Book First",
        blocks: [
          {
            ol: [
              "<strong>Domestic flights</strong> between 2 and 8 October, and 12 and 16 October. These sell out first.",
              "<strong>Kathmandu and Bhaktapur hotels</strong> for the last days of October.",
              "<strong>Your guide.</strong> Agree in writing whether they'll be with you on the 9th.",
              "<strong>Lukla flights</strong> for late October and November.",
              "<strong>Lodges near Tengboche,</strong> as soon as the Mani Rimdu date is known.",
            ],
          },
          { p: "For trekkers, our article on [[post:trekking-in-nepal-in-october|trekking in Nepal in October]] goes into weather and crowds. Send us your dates through the <a href=\"/contact\">contact page</a> and we'll tell you which festivals you'll meet." },
        ],
      },
    ],
    faqs: [
      faq("When is Dashain in 2027?", "30 September to 14 October 2027, with the main tika day on Saturday 9 October. These are provisional dates from published calendars and can shift by a day."),
      faq("When is Tihar in 2027?", "About 27 to 31 October 2027. Laxmi Puja, the main night of lights, falls on or about Friday 29 October, and Bhai Tika on the 31st."),
      faq("When is Mani Rimdu in 2027?", "The monastery hadn't announced it when we wrote this. We estimate the middle of November, around the full moon on the 14th. Wait for confirmation before booking."),
      faq("Is everything closed during Dashain?", "Government offices, banks and many shops close for several days around 6 to 11 October. Hotels, tourist restaurants, sights and trekking lodges mostly stay open."),
      faq("Is it a good idea to visit Nepal during Dashain or Tihar?", "Yes, with planning. Tihar is easier to enjoy as a visitor, because it happens in the street. Dashain is quieter and more private, and transport is harder."),
      faq("Can I trek during Dashain?", "Yes. Trails and lodges on the main routes stay open. Have permits, cash and flights arranged before the holiday starts, and expect to pay staff a bonus."),
      faq("What is the best festival for photographers?", "Laxmi Puja for lights, Indra Jatra for masks and chariots, and Mani Rimdu for monastic dance with mountains behind it."),
      faq("Do festival dates change every year?", "Yes. They follow lunar calendars, so they move by about eleven days a year and jump back every two or three years. In 2026 Dashain was almost two weeks later."),
    ],
    relatedTreks: ["nepal-cultural-tour", "best-of-nepal-tour", "everest-view-trek", "everest-base-camp-trek", "kathmandu-day-tour", "bhaktapur-day-tour"],
    tripsNote: "Tours and treks that can be timed around the autumn festivals.",
    relatedPosts: ["dashain-festival-nepal-travel-guide", "tihar-festival-nepal-travel-guide", "mani-rimdu-festival-tengboche-guide", "indra-jatra-kathmandu-guide", "trekking-in-nepal-in-october", "nepal-festival-calendar"],
    tags: ["festivals", "dashain 2027", "tihar 2027", "mani rimdu", "autumn", "events"],
    meta: {
      title: "Nepal Festivals Autumn 2027: Dashain and Tihar Dates",
      description: "Dashain runs 30 September to 14 October 2027 and Tihar about 27 to 31 October. A dated calendar with Indra Jatra, Chhath and Mani Rimdu, and what to book.",
      keywords: "Dashain 2027 dates, Tihar 2027 dates, Nepal festivals October 2027, Mani Rimdu 2027, Indra Jatra 2027, Chhath 2027, Laxmi Puja 2027, Nepal festival calendar",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "how-many-days-to-trek-in-nepal",
    title: "How Many Days Do You Need to Trek in Nepal? Routes for 5, 7, 10, 14 and 21 Days",
    cluster: GUIDES,
    date: "2027-08-24",
    hero: {
      image: trekImage("everest-base-camp-trek", "05-namche-bazaar-from-above"),
      alt: "The horseshoe of houses at Namche Bazaar seen from the hillside above.",
    },
    excerpt:
      "Trek lengths in brochures leave out flights, jet lag, transfers and the spare day you'll be glad of. What you can really do with 5, 7, 10, 14 and 21 days in Nepal, counted door to door.",
    intro: [
      { p: "Most people plan the wrong way round. They fall in love with a route, then try to push it into their leave. It's easier to start with the number of days you have from landing to take-off, and see what fits with room to breathe." },
      { p: "The short version: <strong>a week is enough for a real Himalayan trek, two weeks is enough for Everest Base Camp, and three weeks is enough for anything.</strong>" },
    ],
    sections: [
      {
        h2: "The Days Nobody Counts",
        blocks: [
          { p: "Before the route, take these off your total:" },
          {
            ul: [
              "<strong>Arrival day.</strong> You'll land tired, and need a visa, a hotel and a SIM card. No walking.",
              "<strong>Kathmandu to Pokhara and back,</strong> if you trek in the Annapurnas. A flight takes 25 minutes, the road most of a day.",
              "<strong>One spare day,</strong> for a cancelled flight, a storm or a bad stomach. Two if you fly to Lukla, Jomsom or Dolpo.",
              "<strong>A last night in Kathmandu.</strong> Never fly home on the day you come off the trail.",
            ],
          },
          { p: "So a 12-day trek needs about 15 or 16 days in Nepal, plus your international flights." },
        ],
      },
      {
        h2: "What Fits: The Table",
        blocks: [
          table(
            ["Days in Nepal", "Best choices", "Trek days", "Highest point"],
            [
              ["5", "Poon Hill, or day hikes from Kathmandu or Pokhara", "3", "3,210 m"],
              ["7", "Mardi Himal", "5", "4,500 m"],
              ["7 to 8", "Annapurna Base Camp from Pokhara", "5", "4,130 m"],
              ["7 to 8", "Everest View trek", "5", "3,880 m"],
              ["10", "Langtang Valley", "8", "About 5,000 m, optional"],
              ["12 to 13", "Khopra Danda, or Gokyo Lakes", "9 or 10", "4,660 m or 5,357 m"],
              ["15 to 16", "Everest Base Camp, or the Annapurna Circuit", "12", "5,545 m or 5,416 m"],
              ["16 to 17", "Manaslu Circuit", "13", "5,106 m"],
              ["18 to 19", "Three Passes, or Base Camp with Gokyo", "15", "5,545 m"],
              ["21 to 23", "Kanchenjunga Circuit, or Island Peak", "18 to 19", "5,143 m or 6,189 m"],
              ["28", "Upper Dolpo", "24", "5,360 m"],
            ],
            "Trek days are our itineraries. The first column adds arrival, transfers and one or two spare days.",
          ),
        ],
      },
      {
        h2: "5 Days: Yes, It's Possible",
        blocks: [
          { p: "Fly to Pokhara the morning after you land. The [[trek:poonhill-trek|Poon Hill trek]] is three days: a drive to Ulleri, a sunrise over Dhaulagiri and Annapurna, and the Gurung village of Ghandruk on the way out. Fly back on day five. It's tight, but it's a true trek with a famous view." },
          { p: "If a flight delay would ruin it, stay near Kathmandu instead and use our [[post:short-treks-near-kathmandu|short treks near Kathmandu]]." },
        ],
      },
      {
        h2: "7 Days: The Best Value for Time",
        blocks: [
          { p: "The five-day [[trek:mardi-himal-trek|Mardi Himal trek]] is what we'd choose. In three days you go from forest to a bare ridge right under Machhapuchhre, and you're back in Pokhara for a last evening by the lake." },
          { p: "[[trek:annapurna-base-camp-trek|Annapurna Base Camp]] in five days from Pokhara is possible for fit walkers, with long days. If Everest is the dream, the five-day [[trek:everest-view-trek|Everest View trek]] goes to the ridge above Namche, though you must keep a day free for Lukla." },
          fig(
            trekImage("mardi-himal-trek-from-pokhara", "01-high-camp-of-mardi-himal-trek-08"),
            "The lodges of Mardi Himal High Camp on a ridge below the snow peaks.",
            "High Camp on Mardi Himal, three days from Pokhara. Archive photograph.",
          ),
        ],
      },
      {
        h2: "10 Days: Langtang Is Made for This",
        blocks: [
          { p: "The [[trek:langtang-valley-trek|Langtang Valley trek]] takes eight days and starts with a drive from Kathmandu, so there is no flight to miss. You get glaciers, yak pastures, a famous cheese factory and, if you're feeling strong, a viewpoint at 5,000 m. Add arrival and departure and it fills ten days exactly." },
        ],
      },
      {
        h2: "14 to 16 Days: The Big Names",
        blocks: [
          { p: "This is the range for the [[trek:everest-base-camp-trek|Everest Base Camp trek]] and the [[trek:annapurna-circuit-trek|Annapurna Circuit]], both twelve days. With fifteen or sixteen days in the country you have a proper buffer." },
          { p: "With exactly fourteen, base camp can be done, but one cancelled flight at the wrong end means a missed plane home. Choose the Annapurna Circuit, which has no mountain flight, or keep enough in your budget for a helicopter out of Lukla." },
          { p: "The [[trek:manaslu-circuit-trek|Manaslu Circuit]], thirteen days, needs one day more in Kathmandu for the restricted-area permit." },
          fig(
            trekImage("annapurna-circuit-trek", "01-muktinath-valley-view-of-thorong-la-pass-mountains-nepal"),
            "The broad, bare slopes leading up to the Thorong La from the Muktinath side.",
            "Looking back towards the Thorong La from the Muktinath valley, on the Annapurna Circuit. Archive photograph.",
          ),
        ],
      },
      {
        h2: "21 Days and More: Anything You Like",
        blocks: [
          { p: "Three weeks opens the wild end of the map: the [[trek:kanchenjunga-circuit-trek|Kanchenjunga Circuit]] in 19 days, a first climbing peak in 18, or two shorter treks with a few days in Chitwan between them. For most people who have never been to Nepal, the last is the nicest: ten days in Langtang, three in the jungle, five on Mardi Himal." },
        ],
      },
      {
        h2: "Why You Shouldn't Squeeze",
        blocks: [
          { p: "Could you do Everest Base Camp in nine days? The walking is possible. The altitude isn't. Above 3,000 m the usual guidance is to sleep no more than about 300 to 500 m higher each night, with a rest day every three or four days. Cut those days and you raise the odds of a headache, a miserable week, and a rescue." },
          { p: "If time is short, choose a lower trek rather than a faster one. Our guide to [[post:altitude-sickness-in-nepal-prevention-and-treatment|altitude sickness]] explains why." },
          { p: "Tell us your landing and departure times through the <a href=\"/contact\">contact page</a>. We'll work out what fits, including the days you haven't thought of." },
        ],
      },
    ],
    faqs: [
      faq("How many days do you need for Everest Base Camp?", "The trek takes 12 days from Kathmandu and back. Allow 15 or 16 days in Nepal, with arrival, departure and spare days for the Lukla flight."),
      faq("Is one week enough to trek in Nepal?", "Yes. Poon Hill takes three days and Mardi Himal five, both from Pokhara. Either fits a week with transfers."),
      faq("What is the best 10-day trip in Nepal?", "The Langtang Valley trek, eight days with a road transfer from Kathmandu. It needs no internal flight, so it's hard to disrupt."),
      faq("Can I do Everest Base Camp in 10 days?", "We advise against it. Shortening the trek removes the acclimatisation days, and the risk of altitude sickness rises sharply. Some people walk up and fly out by helicopter to save three days."),
      faq("What is the shortest trek in Nepal with mountain views?", "Poon Hill, three days from Pokhara, with sunrise over Dhaulagiri and Annapurna South from 3,210 m."),
      faq("How many hours a day do you walk?", "Usually five to seven, with breaks. Pass days and summit mornings can be eight to ten."),
      faq("How many spare days should I keep?", "One for treks reached by road. Two if your trek depends on a flight to Lukla, Jomsom, Juphal or Simikot."),
      faq("Is two weeks enough for Nepal?", "Yes, for one major trek, or a short trek with Kathmandu, Pokhara and Chitwan. It isn't enough for Everest Base Camp and a tour as well."),
    ],
    relatedTreks: ["poonhill-trek", "mardi-himal-trek", "langtang-valley-trek", "annapurna-circuit-trek", "everest-base-camp-trek", "manaslu-circuit-trek"],
    tripsNote: "Treks from three days to thirteen, in order of length.",
    relatedPosts: ["short-treks-from-pokhara", "short-treks-near-kathmandu", "first-time-trekking-in-nepal-what-to-know", "nepal-trek-difficulty-grades-explained", "short-everest-treks-without-base-camp", "lukla-flight-guide"],
    tags: ["planning", "short treks", "itinerary", "everest base camp", "langtang", "mardi himal"],
    meta: {
      title: "How Many Days to Trek in Nepal? 5 to 21-Day Routes",
      description: "What fits in 5, 7, 10, 14 or 21 days in Nepal, counted door to door with flights, transfers and spare days. Trek lengths and heights in one table.",
      keywords: "how many days to trek in Nepal, 7 day trek Nepal, 10 day trek Nepal, 14 day trek Nepal, Everest Base Camp how many days, short treks Nepal",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "day-hikes-from-pokhara",
    title: "Day Hikes From Pokhara: Sarangkot, the Peace Pagoda, Australian Camp and More",
    cluster: GUIDES,
    date: "2027-08-31",
    hero: {
      image: trekImage("pokhara-day-tour", "01-sunrise-over-pokhara-peace-pagoda-and-annapurna-range"),
      alt: "The Annapurna range at sunrise beyond the Peace Pagoda above Pokhara.",
    },
    excerpt:
      "Six walks from Pokhara that start after breakfast, or before it, and end in time for dinner by the lake. Distance, climb, start point, permits and best time of day for each, from an easy lakeshore stroll to a long forest ridge.",
    intro: [
      { p: "You don't need five days and a backpack to walk under the Annapurnas. Pokhara sits at 822 m in a bowl of green ridges, with peaks of 7,000 and 8,000 m thirty kilometres behind them. Climb almost any of those ridges and there they are." },
      { p: "These are the walks we suggest to people who have a free day before a trek, tired legs after one, or no plan to trek at all." },
    ],
    sections: [
      {
        h2: "Six Walks Compared",
        blocks: [
          table(
            ["Walk", "Time on foot", "Climb", "Difficulty", "Best time"],
            [
              ["World Peace Pagoda from the lake", "2 to 3 hours return", "About 300 m", "Easy to moderate", "Late afternoon"],
              ["Sarangkot from Lakeside", "2 to 3 hours up", "About 800 m", "Moderate, steep", "Start at 4 am, or go up by car and walk down"],
              ["Kande to Australian Camp and Dhampus", "4 to 5 hours", "About 350 m", "Easy to moderate", "Morning"],
              ["Kahun Danda", "2 to 3 hours return", "About 500 m", "Easy", "Early morning"],
              ["Begnas and Rupa lakes", "3 to 4 hours", "About 250 m", "Easy", "Morning or late afternoon"],
              ["Panchase", "7 to 9 hours, or two days", "1,000 m and more", "Hard", "Start by seven"],
            ],
            "Times are walking times at a normal pace, without long stops.",
          ),
        ],
      },
      {
        h2: "World Peace Pagoda: The Best Half Day",
        blocks: [
          { p: "Take a rowing boat across Phewa Lake, get out on the far shore, and climb through forest for 45 minutes to an hour. At the top a white Japanese stupa looks over the lake, the city and the whole Annapurna range." },
          { p: "Go in the afternoon, when the light is on the mountains, and walk down the other side towards Devi's Fall to make a loop. After rain the forest path is slippery and has leeches." },
          fig(
            trekImage("pokhara-day-tour", "03-peace-pagoda-stupa"),
            "The white dome of the World Peace Pagoda above Pokhara.",
            "The World Peace Pagoda, an hour's climb from the far shore of Phewa Lake. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Sarangkot: On Foot, One Way",
        blocks: [
          { p: "Almost everybody goes to Sarangkot at dawn by taxi, stands in a crowd, and goes home. Do half of that. Drive up in the dark for the sunrise from 1,592 m, wait for the crowd to leave, then walk down to Lakeside. It takes about an hour and a half, through terraced fields and villages, with paragliders launching over your head." },
          { p: "Walking up is a good training climb: 800 m of steps, all in one go. The [[trek:pokhara-day-tour-with-sarangkot-sunrise|Pokhara day tour with sunrise]] can drop you there and send the car on ahead." },
        ],
      },
      {
        h2: "Australian Camp and Dhampus: A Trek in Miniature",
        blocks: [
          { p: "If you do one walk from this list, make it this one. Drive an hour to Kande, climb a stone staircase through forest for an hour to an hour and a half, and come out on a meadow at 2,060 m. Annapurna South, Hiunchuli and Machhapuchhre fill the sky, so close that people lower their voices." },
          { p: "Have tea, then follow the ridge down to Dhampus, a Gurung village of slate roofs, and on to the road. You've walked the first stage of the Mardi Himal trek, slept nowhere, and had the view." },
          { p: "<strong>You need a permit.</strong> This walk enters the Annapurna Conservation Area, so foreigners need the ACAP permit, NPR 3,000, even for a day. Get it in Pokhara the day before; our [[post:annapurna-region-permits-acap-guide|Annapurna permit guide]] explains how. Rules on guides are changing too, so check with us first." },
          fig(
            trekImage("mardi-himal-trek-from-pokhara", "05-annapurna-himalayan-range-from-pokhara"),
            "The Annapurna range rising behind green hills near Pokhara.",
            "The Annapurnas from the hills near Pokhara. In clear weather, any ridge will do. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Quieter Walks",
        blocks: [
          { h3: "Kahun Danda" },
          { p: "A hill of 1,443 m on the eastern side of town, with an old watchtower. You look back over the whole city, the deep slot of the Seti gorge, and the mountains. It's 20 minutes from Lakeside and you may have it to yourself." },
          { h3: "Begnas and Rupa lakes" },
          { p: "Half an hour east by road are two lakes with a ridge between them. Walk along it from Begnas bazaar, look down on both, and finish with fried fish on the shore. Good with children, and lovely in the evening." },
          { h3: "Panchase" },
          { p: "A forested hill of about 2,500 m, south-west of the lake, known for orchids and birds. In one day it's a hard walk with an early drive. Better, sleep in a village on the way and make it two." },
        ],
      },
      {
        h2: "When to Go, and What to Take",
        blocks: [
          { p: "From October to early December and in January and February you have the best chance of a clear view, mostly before ten in the morning. In March and April the walks are warm and flowery but hazy. From June to mid-September, mountains are a bonus." },
          {
            ul: [
              "Shoes with a proper sole. The steps are steep and polished.",
              "One and a half litres of water. Villages sell tea and snacks.",
              "A light rain jacket from March to October, and sun protection all year.",
              "Small notes for tea, boats and entry fees.",
              "A torch, if you start or finish in the dark.",
            ],
          },
          { p: "Most of these are safe to do alone in daylight, on busy paths. For Panchase, or anything in the forest, take a guide. Trails split without signs, and a twisted ankle is no fun with nobody near." },
        ],
      },
      {
        h2: "If You'd Rather Drive",
        blocks: [
          { p: "The [[trek:five-himalayan-viewpoints-tour-from-pokhara|Five Himalayan Viewpoints tour]] links Sarangkot, Kahun Danda, Pumdikot, the Peace Pagoda and Begnas in a day, with only short strolls. It suits older travellers and anyone resting their knees." },
          { p: "And if a day isn't enough after all, our [[post:short-treks-from-pokhara|short treks from Pokhara]] start at three days. Ask through the <a href=\"/contact\">contact page</a> if you'd like a guide and car for any of these." },
        ],
      },
    ],
    faqs: [
      faq("What is the best day hike from Pokhara?", "Kande to Australian Camp and Dhampus. It takes four to five hours, climbs only about 350 m and has the closest mountain views of any day walk near the city."),
      faq("Do I need a permit for day hikes near Pokhara?", "For Australian Camp and Dhampus, yes: the Annapurna Conservation Area permit, NPR 3,000 for foreigners. Sarangkot, the Peace Pagoda, Kahun Danda and Begnas need none, though some viewpoints have a small entry fee."),
      faq("How long does it take to walk to Sarangkot?", "Two to three hours up from Lakeside, with about 800 m of climbing, and around an hour and a half down."),
      faq("How do you get to the World Peace Pagoda?", "By boat across Phewa Lake and then 45 minutes to an hour on foot, or by taxi to a car park near the top and a short flight of steps."),
      faq("Can I do these walks without a guide?", "The popular ones, yes, in daylight. Take a guide for Panchase and for quiet forest trails, and check the current guide rule for the Annapurna Conservation Area."),
      faq("Which walk is best for children?", "Begnas and Rupa lakes, or the Peace Pagoda with a boat ride. Both are short, with something to look forward to at the end."),
      faq("Can you see the mountains all year?", "They're clearest from October to February, usually before ten in the morning. In the monsoon you may go several days without seeing them."),
      faq("Are there leeches on day hikes from Pokhara?", "In the forest from June to September, yes. Wear long socks, or choose Sarangkot by road and the lakeshore instead."),
    ],
    relatedTreks: ["pokhara-day-tour-with-sarangkot-sunrise", "five-himalayan-viewpoints-tour-from-pokhara", "pokhara-day-tour", "annapurna-photography-tour", "mardi-himal-trek", "poonhill-trek"],
    tripsNote: "Days out from Pokhara, and the short treks they lead to.",
    relatedPosts: ["pokhara-travel-guide", "short-treks-from-pokhara", "things-to-do-in-pokhara-when-it-rains", "annapurna-region-permits-acap-guide", "day-hikes-from-kathmandu", "best-places-to-photograph-the-himalayas"],
    tags: ["pokhara", "day hikes", "sarangkot", "australian camp", "dhampus", "peace pagoda"],
    meta: {
      title: "Day Hikes From Pokhara: 6 Walks With Mountain Views",
      description: "Six day hikes from Pokhara compared: Peace Pagoda, Sarangkot, Australian Camp and Dhampus, Kahun Danda, Begnas and Panchase. Times, climbs and permits.",
      keywords: "day hikes from Pokhara, Sarangkot hike, World Peace Pagoda hike, Australian Camp Dhampus day hike, Panchase hike, Begnas lake walk, hiking in Pokhara",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "island-peak-to-ama-dablam-climbing-progression",
    title: "From Island Peak to Ama Dablam: A Climbing Progression for Nepal",
    cluster: GUIDES,
    date: "2027-09-07",
    hero: {
      image: trekImage("ama-dablam-expedition", "00-ama-dablam-from-dingboche"),
      alt: "Ama Dablam rising above the valley, seen from Dingboche.",
    },
    excerpt:
      "Ama Dablam is the mountain people fall in love with on the way to Everest Base Camp, and it isn't a trekking peak. Which climbs teach which skills, a realistic timeline from first crampons to the Yellow Tower, and an honest test of when you're ready.",
    intro: [
      { p: "Somewhere around Tengboche it happens to nearly everyone who climbs a bit. You look up at Ama Dablam, 6,812 m, with its two long arms and its hanging glacier, and you think: that one." },
      { p: "It's a wonderful ambition and a serious one. The route is steep rock and ice from the first camp, and one trekking peak is nowhere near enough preparation. This is the order we'd do things in, and why." },
    ],
    sections: [
      {
        h2: "The Steps at a Glance",
        blocks: [
          table(
            ["Step", "Peak", "Grade", "What it teaches", "Days"],
            [
              ["0", "A skills course at home or in the Alps", "–", "Crampons, axe, rope systems, moving in a team", "5 to 7"],
              ["1", "Island Peak, 6,189 m, or Mera Peak, 6,476 m", "PD+ or F+", "Altitude, a cold start, a headwall on fixed rope", "18"],
              ["2", "Lobuche East, 6,119 m", "PD+ to AD", "Hours on a rope, rock in crampons, long abseils", "18"],
              ["3", "Alpine rock and mixed climbing", "AD to D", "Confidence on steep rock in boots", "Several seasons"],
              ["4", "Kyajo Ri, 6,186 m, or Chulu East, 6,584 m", "AD+ and similar", "Mixed ground and exposure with few people around", "16 to 19"],
              ["5", "Ama Dablam, 6,812 m", "TD-", "All of it at once, for three weeks", "30"],
            ],
            "Grades are for normal conditions on the usual routes.",
          ),
          { p: "Nobody checks a card at each stage. Some strong alpinists go straight to step four. What matters is the skill, not the summit." },
        ],
      },
      {
        h2: "What Island Peak Gives You, and What It Doesn't",
        blocks: [
          { p: "[[trek:island-peak-climbing|Island Peak]] shows you how you cope with 6,000 m, and gives you one good headwall on a jumar. That's a lot for eighteen days. But the steep part is perhaps two hours long, and someone else has chosen the line and fixed it." },
          { p: "It doesn't teach you rock climbing in big boots, sleeping on a ledge, or keeping your concentration for twelve hours. Those are what Ama Dablam is made of." },
        ],
      },
      {
        h2: "Lobuche East: Time on the Rope",
        blocks: [
          { p: "[[trek:lobuche-east-peak-climbing|Lobuche East]] is lower, and harder. You climb slabs by headtorch, then hundreds of metres of fixed rope, and abseil most of the way back. After it, changing over at an anchor should be automatic. Our comparison of [[post:lobuche-east-vs-island-peak|Lobuche East and Island Peak]] explains the difference." },
          { p: "If you find it dull, good. If you find it frightening, stay at this level for another season." },
        ],
      },
      {
        h2: "The Step People Skip",
        blocks: [
          { p: "Between Lobuche and Ama Dablam there's a gap that no trekking peak fills: <strong>climbing rock, outdoors, on a big mountain, in boots and gloves.</strong>" },
          { p: "On the Yellow Tower, at nearly 6,000 m, you climb steep rock of about UIAA IV+. At sea level in rock shoes many people would enjoy it. In double boots, with a pack, after a bad night, it's another matter. There are fixed ropes, and you must still be able to climb." },
          {
            ul: [
              "Lead easy multi-pitch routes, UIAA IV or about 5.6, in mountain boots.",
              "Do several alpine ridges of AD to D, in the Alps or wherever you live.",
              "Climb mixed ground with an axe in one hand.",
              "Abseil ten pitches in a row, in the wind, without a mistake.",
            ],
          },
          { p: "Two summers of weekends will do more for you than another trekking peak." },
        ],
      },
      {
        h2: "Kyajo Ri: The Dress Rehearsal",
        blocks: [
          { p: "Kyajo Ri stands in a side valley between Namche and Thame that sees perhaps a dozen parties in a busy season. The south-west ridge is a mix of rock, snow and ice, graded AD+, with a sharp summit pyramid. Base camp is a yak pasture with nobody on it." },
          { p: "The [[trek:kyajo-ri-peak-climbing|Kyajo Ri climb]] takes sixteen days. We don't accept people whose only mountains are trekking peaks, and that tells you where it stands. If you come down from it wanting more, you're nearly there." },
          fig(
            trekImage("kyajo-ri-peak-climbing", "03-machermo-kyajo-ri-nepal"),
            "The rocky pyramid of Kyajo Ri above the Gokyo valley at Machhermo.",
            "Kyajo Ri seen from Machhermo in the Gokyo valley. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Ama Dablam: What You're Preparing For",
        blocks: [
          { p: "We won't describe the route pitch by pitch here; the [[trek:ama-dablam-expedition|Ama Dablam expedition page]] does that. These are the things that separate it from everything before:" },
          {
            ul: [
              "<strong>Exposure without a break.</strong> From Camp 1 to the top there is almost nowhere to relax.",
              "<strong>Camp 2</strong> is a few tents on a tower of rock. You're clipped in to brush your teeth.",
              "<strong>A long summit day,</strong> from Camp 2, because the old Camp 3 lies under a glacier that has fallen before.",
              "<strong>Other people.</strong> In a busy autumn you share the ropes, and must be patient and quick at the same time.",
              "<strong>Going down.</strong> Most accidents on steep mountains happen on the abseils.",
            ],
          },
          fig(
            trekImage("ama-dablam-expedition", "01-ama-dablam-and-deboche-from-phortse"),
            "Ama Dablam above the forest and valley, seen from Phortse.",
            "Ama Dablam from Phortse. Every one of its ridges is steep. Archive photograph.",
          ),
        ],
      },
      {
        h2: "An Honest Test",
        blocks: [
          { p: "You're ready if you can say yes to all of these." },
          {
            ol: [
              "I have been above 6,000 m at least twice and stayed strong.",
              "I have climbed AD+ or D in the mountains, some of it on rock.",
              "I could abseil past a knot, in gloves, at night, and I've practised it this year.",
              "I have slept badly for a week and still climbed well.",
              "I have turned back below a summit, and I'm not sorry.",
              "If my guide were hurt, I could get myself down.",
            ],
          },
          { p: "The last one matters most. On Ama Dablam your guide is your partner, not your lifeline." },
        ],
      },
      {
        h2: "A Realistic Timeline",
        blocks: [
          { p: "Three to five years, from first crampons, for someone with a job and a family. A climber who already does alpine routes can do it in one or two: Lobuche East or Kyajo Ri one year, Ama Dablam the next. The season is October and November, with a smaller one in spring." },
          { p: "If your interest is height rather than difficulty, take the other branch, towards [[post:first-7000m-peak-in-nepal|a first 7,000 m peak]]. And tell us where you are now through the <a href=\"/contact\">contact page</a>. We'll suggest the next step, which may not be the one you were hoping for." },
        ],
      },
    ],
    faqs: [
      faq("What experience do you need for Ama Dablam?", "Two or more climbs above 6,000 m, solid alpine climbing at AD+ to D including rock, and complete confidence with fixed ropes and abseils. One trekking peak isn't enough."),
      faq("Can you climb Ama Dablam after Island Peak?", "Not directly, for most people. Island Peak has one short headwall. Ama Dablam has days of steep rock, ice and exposure. Climb Lobuche East, Kyajo Ri and alpine rock routes in between."),
      faq("How hard is Ama Dablam?", "About TD- on the alpine scale. The hardest rock, the Yellow Tower, is around UIAA IV+, climbed in big boots at nearly 6,000 m."),
      faq("Is Ama Dablam harder than Everest?", "Technically, yes, by a long way. Everest is much higher, colder and longer, so altitude is the greater danger there. They ask for different things."),
      faq("Which peak is the best preparation for Ama Dablam?", "Kyajo Ri. It is AD+, mixed rock and ice, and quiet. Alpine rock ridges at home are just as valuable."),
      faq("How high is Ama Dablam?", "6,812 m. It stands above the Everest Base Camp trail near Tengboche and Pangboche."),
      faq("When is the Ama Dablam season?", "October and November mainly, when the rock is dry and the weather settled. A smaller number of teams climb in April and May."),
      faq("How long does it take to get ready for Ama Dablam?", "Three to five years from a standing start. One to two years for someone who already climbs alpine routes."),
    ],
    relatedTreks: ["island-peak-climbing", "lobuche-east-peak-climbing", "kyajo-ri-peak-climbing", "ama-dablam-expedition", "chulu-east-peak-climbing", "mera-peak-climbing"],
    tripsNote: "The climbs in this progression, in order.",
    relatedPosts: ["lobuche-east-vs-island-peak", "first-7000m-peak-in-nepal", "fixed-rope-and-jumar-skills-for-nepal-peaks", "how-to-train-for-a-trekking-peak-in-nepal", "peak-climbing-in-nepal-beginners-guide", "glacier-travel-and-crevasse-safety-nepal-peaks"],
    tags: ["ama dablam", "island peak", "kyajo ri", "climbing progression", "lobuche east", "skills"],
    meta: {
      title: "Island Peak to Ama Dablam: How to Progress in Nepal",
      description: "Which peaks to climb before Ama Dablam and what each one teaches: Island Peak, Lobuche East, Kyajo Ri and alpine rock, with an honest test of readiness.",
      keywords: "Ama Dablam experience required, Island Peak to Ama Dablam, climbing progression Nepal, Kyajo Ri climbing, Ama Dablam difficulty, how to prepare for Ama Dablam",
    },
  },
];
