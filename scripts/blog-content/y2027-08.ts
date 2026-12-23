import type { BlogContent } from "./build";
import { DASHAIN, trekImage } from "./images";
import { source } from "./news-a";
import { DOT_FEES, GUIDES, SEASONAL, faq, fig, table } from "./y2027-kit";

/** 2027 series, 20 July to 10 August: October trekking, Indra Jatra, a first 7,000 m peak, Kathmandu food. */
export const y2027P08: BlogContent[] = [
  // ──────────────────────────────────────────────────────────────────
  {
    slug: "trekking-in-nepal-in-october",
    title: "Trekking in Nepal in October: Best Weather, Biggest Crowds and How to Book",
    cluster: SEASONAL,
    date: "2027-07-20",
    hero: {
      image: trekImage("manaslu-circuit-trek", "00-samagaun-village-manaslu-circuit-03"),
      alt: "The stone village of Samagaun below snow peaks on the Manaslu Circuit.",
    },
    excerpt:
      "October has the most reliable weather of the year and more trekkers than any other month. What to expect at each altitude, how Dashain changes things in 2027, what to book now, and the routes where the weather is just as good and the trail is not full.",
    intro: [
      { p: "Ask any guide which month they'd choose and most say October. The rain has gone, the air is clean, the passes are open, and you can walk in a T-shirt at 3,000 m and sleep without shivering at 4,000." },
      { p: "Everybody else has asked the same guides. October is when Nepal's trails are at their fullest, and in 2027 the biggest national holiday falls in the first half of the month. With ten weeks' notice you can still have a wonderful trek. With two, you'll be taking what is left." },
    ],
    sections: [
      {
        h2: "October Weather by Altitude",
        blocks: [
          table(
            ["Altitude", "Daytime in the sun", "Night", "Notes"],
            [
              ["1,000–2,000 m", "20 to 27 °C", "10 to 15 °C", "Warm walking, golden rice"],
              ["2,000–3,000 m", "14 to 20 °C", "3 to 8 °C", "Close to perfect"],
              ["3,000–4,000 m", "8 to 14 °C", "-5 to 2 °C", "Frost from mid-month"],
              ["4,000–5,000 m", "2 to 8 °C", "-12 to -5 °C", "Water bottles freeze by the end of the month"],
              ["Above 5,000 m", "-5 to 2 °C", "-18 to -10 °C", "Firm snow in the shade, bare ground in the sun"],
            ],
            "Typical ranges in settled weather.",
          ),
          { p: "Settled doesn't mean guaranteed. Every few years a storm from the Bay of Bengal or a late burst of monsoon hits in October and drops heavy snow on the passes, as happened in 2014, in early October 2025 and in the last days of October 2026. Keep one spare day in any trek with a pass, and listen when your guide says wait." },
        ],
      },
      {
        h2: "Dashain in 2027: What It Changes",
        blocks: [
          { p: "Dashain runs from <strong>30 September to 14 October</strong> in 2027, with the main family day, the tika, on <strong>Saturday 9 October</strong>. For most Nepalis it is Christmas and a summer holiday in one." },
          {
            ul: [
              "<strong>Buses and domestic flights</strong> are packed from about 3 to 8 October as Kathmandu empties, and again from the 12th to the 16th as it fills.",
              "<strong>Government offices</strong> close for several days around the 6th to the 11th. Restricted-area permits must be ready before that.",
              "<strong>Guides and porters</strong> want to be with their families on the 9th. Many work through it, usually for a bonus and the chance of a tika on the trail.",
              "<strong>Lodges</strong> stay open on the main routes, sometimes with a smaller menu.",
            ],
          },
          { p: "The simplest plan is to be in Lukla, Besisahar or Pokhara by 2 October, or to start after the 11th. Being on the trail for tika day itself is a privilege; see our guide to [[post:trekking-in-nepal-during-dashain|trekking during Dashain]]." },
        ],
      },
      {
        h2: "How Busy Is It, Honestly?",
        blocks: [
          table(
            ["Route", "In mid to late October", "What it feels like"],
            [
              ["Everest Base Camp", "Fullest of all", "Queues at bridges, shared rooms at Gorak Shep"],
              ["Annapurna Base Camp", "Very full", "Rooms at Deurali and base camp gone by noon"],
              ["Poon Hill", "Very full", "Several hundred people at sunrise"],
              ["Annapurna Circuit", "Busy", "Fine until Thorong Phedi"],
              ["Manaslu Circuit", "Moderate", "Pressure on beds at Dharmasala before the pass"],
              ["Langtang", "Moderate", "Room for everyone most nights"],
              ["Khopra, Mohare, Pikey, Nar Phu", "Light", "Quiet trails, a handful of guests"],
            ],
          ),
          { p: "Crowds are a matter of hours as well as routes. Leave at six instead of eight, stop one village before or after the usual place, and you'll often walk alone. Our article on [[post:how-to-avoid-crowds-on-nepal-treks-in-peak-season|avoiding crowds]] has the details." },
        ],
      },
      {
        h2: "The Classics, Done Well",
        blocks: [
          { h3: "Everest Base Camp" },
          { p: "The [[trek:everest-base-camp-trek|Everest Base Camp trek]] in October gives you the sharpest views of the year. Start in the first days of the month or after the 25th, when flights are easier. Lukla flights normally run from Manthali, a four to five hour drive from Kathmandu." },
          { h3: "Annapurna Base Camp" },
          { p: "Our [[trek:annapurna-base-camp-trek|Annapurna Base Camp trek]] takes five days from Pokhara. The valley narrows above Bamboo and there are only a few lodges at each stop, so a guide who phones ahead is worth more here than anywhere." },
          fig(
            trekImage("annapurna-base-camp-trek-from-pokhara", "03-annapurna-base-camp-perspective"),
            "Annapurna Base Camp in its ring of snow peaks.",
            "Annapurna Base Camp. In October the lodges here fill by early afternoon. Archive photograph.",
          ),
          { h3: "Manaslu Circuit" },
          { p: "The [[trek:manaslu-circuit-trek|Manaslu Circuit]] has the best balance of big scenery and manageable numbers. It takes 13 days, needs a restricted-area permit and crosses the Larke La at 5,106 m. The lower valley was damaged by flooding in October 2026, so ask us how the trail stands." },
        ],
      },
      {
        h2: "Same Weather, Fewer People",
        blocks: [
          {
            ul: [
              "<strong>Instead of Poon Hill:</strong> the [[trek:khopra-danda-trek|Khopra Danda trek]], nine days on a higher, wilder ridge with a close view of Dhaulagiri.",
              "<strong>Instead of Everest Base Camp:</strong> the [[trek:gokyo-lake-trek|Gokyo Lakes]].",
              "<strong>Instead of the Annapurna Circuit:</strong> the [[trek:nar-phu-valley-trek|Nar Phu Valley]], which leaves it at Koto.",
              "<strong>Instead of any of them, with a week:</strong> [[trek:langtang-valley-trek|Langtang]], reached by road.",
            ],
          },
          fig(
            trekImage("khopra-danda-trek-from-pokhara", "05-160315-019-view-from-poon-hill"),
            "The signpost at Poon Hill with Annapurna South in the distance.",
            "Poon Hill, after the sunrise crowd has gone. The ridges on either side have the same view and far fewer people. Archive photograph.",
          ),
        ],
      },
      {
        h2: "What to Book, and When",
        blocks: [
          table(
            ["Do this", "By"],
            [
              ["International flights", "Now"],
              ["Your guide and trek dates", "The end of July"],
              ["Lukla flights", "Early August"],
              ["Restricted-area permits", "Papers to us by mid-September, because of Dashain"],
              ["Lodges at the pinch points", "Your guide does this in August and September"],
              ["Kathmandu hotel", "August"],
            ],
          ),
          { p: "Travelling at short notice? You can still go. Choose Langtang, Khopra or the second half of the month, be flexible about rooms, and let us do the phoning. Send your dates through the <a href=\"/contact\">contact page</a>." },
        ],
      },
    ],
    faqs: [
      faq("Is October the best month to trek in Nepal?", "For weather and views, yes. It has the clearest skies, mild days and open passes. The price is crowds on the best-known routes."),
      faq("How cold is Everest Base Camp in October?", "Around 0 to 5 °C in the sun by day and -10 to -15 °C at night. Early October is several degrees warmer than the end of the month."),
      faq("Is early or late October better?", "Early October is warmer and greener, with a small risk of late rain, and in 2027 overlaps with Dashain. Late October is drier, colder and busier with trekkers."),
      faq("When is Dashain in 2027?", "30 September to 14 October, with the main tika day on Saturday 9 October. Transport is crowded on the days before and after."),
      faq("Can I trek in October without booking ahead?", "On quieter routes, yes. On the Everest, Annapurna Base Camp and Manaslu trails you risk having no bed, no flight seat and no experienced guide."),
      faq("Which October trek has the fewest people?", "Nar Phu, Khopra Danda, Pikey Peak and Mohare Danda are all quiet. Kanchenjunga and Makalu are quieter still if you have three weeks."),
      faq("Does it snow in October?", "Above 4,500 m, sometimes. A major storm in October happens every few years and can close the passes for several days."),
      faq("What should I pack for October?", "Layers for warm days and freezing nights: a sleeping bag rated to about -12 °C for high routes, a down jacket, a shell, a hat and gloves, sunglasses and high-factor sunscreen."),
    ],
    relatedTreks: ["everest-base-camp-trek", "annapurna-base-camp-trek", "manaslu-circuit-trek", "khopra-danda-trek", "langtang-valley-trek", "gokyo-lake-trek"],
    tripsNote: "October treks, from the great classics to quieter alternatives.",
    relatedPosts: ["trekking-in-nepal-during-dashain", "how-to-avoid-crowds-on-nepal-treks-in-peak-season", "trekking-in-nepal-in-september", "trekking-in-nepal-in-november", "nepal-festivals-and-events-autumn-2027", "lukla-flight-delays-peak-season-backup-plans"],
    tags: ["trekking in october", "autumn trekking", "peak season", "dashain", "everest base camp"],
    meta: {
      title: "Trekking in Nepal in October: Weather, Crowds, Booking",
      description: "October has Nepal's best trekking weather and its biggest crowds. Temperatures by altitude, Dashain 2027 dates, what to book now and quieter routes.",
      keywords: "trekking in Nepal in October, Nepal October weather, Everest Base Camp October, Annapurna October, Dashain 2027 trekking, quiet treks October",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "indra-jatra-kathmandu-guide",
    title: "Indra Jatra in Kathmandu: The Living Goddess, Masked Dances and Chariots",
    cluster: SEASONAL,
    date: "2027-07-27",
    hero: {
      image: DASHAIN.hanumanDhokaNight,
      alt: "Hanuman Dhoka and the old palace buildings of Kathmandu lit up at night.",
    },
    excerpt:
      "For eight days each September old Kathmandu belongs to masked dancers, a beer-pouring god and a living goddess in a wooden chariot. Dates for 2027, what each procession means, where to stand at Basantapur and how to enjoy it safely.",
    intro: [
      { p: "Indra Jatra is Kathmandu's own festival. Dashain belongs to the whole country, and most of it happens behind family doors. This happens in the street, at night, in masks." },
      { p: "In 2027 the main day is <strong>Tuesday 14 September</strong>. That afternoon the Kumari, the young girl worshipped as a living goddess, leaves her house and is pulled through the old city in a chariot. It's one of the few days in the year when anyone can see her." },
    ],
    sections: [
      {
        h2: "The Eight Days",
        blocks: [
          table(
            ["Expected date", "What happens", "Where"],
            [
              ["Sunday 12 September", "A tall pine pole, the <em>yosin</em>, is raised to open the festival", "Hanuman Dhoka, early morning"],
              ["12 to 13 September", "Families walk a route through the old city at night, placing lamps for relatives who have died", "The old city, evening"],
              ["<strong>Tuesday 14 September</strong>", "The Kumari's chariot is pulled through the southern part of the old city, with the chariots of Ganesh and Bhairav", "Basantapur, from mid-afternoon"],
              ["Wednesday 15 September", "The chariots go round the northern part. Full moon", "Basantapur to Ason and Indra Chowk"],
              ["About 18 September", "The last chariot day, by tradition the one added so a king could see the procession pass a favourite's house", "Kilagal and Nardevi"],
              ["About 19 September", "The pole is lowered and the masks are put away", "Hanuman Dhoka"],
            ],
            "Hours are set each year by the committee and are often announced late. Dates are what we expect from the lunar calendar.",
          ),
        ],
      },
      {
        h2: "The Story of the Captured God",
        blocks: [
          { p: "Indra, lord of the heavens, came down to the valley disguised as a farmer to steal a flower, the night-scented <em>parijat</em>, for his mother. The people caught him and tied him up like any thief. His mother came to find him. When they understood who their prisoner was, they let him go, and she promised morning mist through autumn and winter to ripen their crops." },
          { p: "You'll see images of Indra on platforms with his arms stretched out and tied, and masks of the sky god hung on houses. And when the fog lies on the valley in November, people still say she kept her word." },
        ],
      },
      {
        h2: "Who the Masked Dancers Are",
        blocks: [
          {
            ul: [
              "<strong>Majipa Lakhey:</strong> a red-faced, wild-haired demon who protects children. He dances down the lanes with drums, spinning and chasing. Small boys shout insults and run.",
              "<strong>Pulu Kisi:</strong> Indra's white elephant, made of wicker and cloth, who charges through the crowd looking for his master. Get out of the way.",
              "<strong>Sawa Bhakku:</strong> a group in blue and red, one with a sword, who move slowly and accept offerings.",
              "<strong>Mahakali dancers:</strong> from other parts of the valley, telling old stories of gods and demons.",
            ],
          },
          { p: "They have no timetable. You hear drums, you follow them." },
          fig(
            DASHAIN.mahakaliMask,
            "A carved and painted mask of the goddess Mahakali worn by a dancer.",
            "A Mahakali mask. Masked dance is at the heart of every Newar festival. Archive photograph.",
          ),
        ],
      },
      {
        h2: "The Beer-Pouring God",
        blocks: [
          { p: "For the rest of the year a wooden lattice at Hanuman Dhoka hides an enormous gilded face with fangs and a crown of skulls. This is Sweta Bhairav, put up in the 1790s. During Indra Jatra the lattice opens, and in the evenings rice beer runs from a pipe in his mouth while young men fight to drink from it. A small fish is said to be hidden in it, and whoever swallows it has a lucky year." },
          { p: "Go in the evening, stand well back, and enjoy it. Joining the scrum is a good way to lose your glasses." },
        ],
      },
      {
        h2: "Seeing the Kumari",
        blocks: [
          { p: "The Kumari is chosen as a small child from a Newar Buddhist family and lives in a carved house on the edge of the square until she grows up, when another girl takes her place. For the chariot day she's carried out so that her feet don't touch the ground, dressed in red and gold, with a third eye painted on her forehead." },
          { p: "The head of state comes to receive her blessing, as kings did before. Two boys representing Ganesh and Bhairav ride in smaller chariots in front of her." },
          { p: "You may photograph the procession. You may not photograph her inside her house, ever. And she's a child doing something hard: cheer, but don't shout at her to look at your camera." },
        ],
      },
      {
        h2: "Where to Stand",
        blocks: [
          {
            ul: [
              "<strong>The temple steps</strong> on the west side of Basantapur have the best view, and are full by one o'clock on the main day.",
              "<strong>A rooftop café</strong> on the square. Reserve, and expect a minimum charge.",
              "<strong>Indra Chowk or Ason</strong> on the second day, where the chariot squeezes between houses and the crowd is mostly local.",
              "<strong>For the dancers,</strong> any lane around Majipat and Jaisideval after dark.",
            ],
          },
          { p: "Arrive two hours early, carry almost nothing, and keep your phone in a front pocket. The crush near the chariot is real; don't stand in its path or take a small child into the middle. The square charges foreigners an entry fee, on festival days too." },
          fig(
            trekImage("glimpse-of-nepal-tour", "00-kathmandu-durbar-square-shiva-parvati-temple-nepal"),
            "People sitting on the brick steps of a temple at Kathmandu Durbar Square.",
            "Kathmandu Durbar Square. The stepped temple plinths become grandstands on chariot day. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Planning Your Visit",
        blocks: [
          { p: "Mid-September is the tail of the monsoon: warm, green and showery, with fewer tourists. Bring an umbrella. Offices in the Kathmandu Valley close on the main day." },
          { p: "Two days earlier, take the [[trek:kathmandu-day-tour|Kathmandu day tour]] or the [[trek:seven-world-heritage-kathmandu-day-tour|seven World Heritage Sites tour]] so you know the square before it fills. Photographers should look at our [[trek:kathmandu-photography-tour|Kathmandu photography tour]]." },
          { p: "Afterwards you're perfectly placed for an early autumn trek. Set off around the 20th, when the rain is fading; our guide to [[post:trekking-in-nepal-in-september|trekking in September]] says where. For help with dates, use the <a href=\"/contact\">contact page</a>." },
        ],
      },
    ],
    faqs: [
      faq("When is Indra Jatra in 2027?", "The main day, when the Kumari's chariot is pulled, is Tuesday 14 September 2027. The festival lasts eight days, from about 12 to 19 September."),
      faq("Can tourists see the Kumari?", "Yes, on the chariot days, and sometimes for a moment at a window of her house. Photographing her inside the house is forbidden."),
      faq("What time does the chariot procession start?", "Usually between three and four in the afternoon, after the head of state arrives. It often runs late. Be in place by one."),
      faq("Is Indra Jatra safe?", "Yes, with ordinary care. The crowd is dense near the chariots, so watch from steps or a rooftop, look after your phone and keep children at the edges."),
      faq("Is it the same as Yenya?", "Yes. Yenya Punhi is the Newar name, meaning the festival of Kathmandu."),
      faq("Does it rain during Indra Jatra?", "Often a little. Mid-September is the end of the monsoon. The processions go on regardless, so bring an umbrella or a light jacket."),
      faq("Is there an entry fee for Durbar Square on festival days?", "Foreign visitors pay the usual entry fee. Keep the ticket, as it can be extended for your stay at the site office."),
      faq("Is Indra Jatra celebrated outside Kathmandu?", "Bhaktapur and other Newar towns mark it in smaller ways. The Kumari chariot and the great masks belong to Kathmandu's old city."),
    ],
    relatedTreks: ["kathmandu-day-tour", "seven-world-heritage-kathmandu-day-tour", "kathmandu-photography-tour", "bhaktapur-day-tour", "nepal-cultural-tour"],
    tripsNote: "City tours that work well around the festival.",
    relatedPosts: ["nepal-festivals-in-august-2027", "nepal-festivals-and-events-autumn-2027", "kathmandu-valley-unesco-sites-guide", "nepal-festival-calendar", "trekking-in-nepal-in-september", "food-experiences-in-kathmandu"],
    tags: ["indra jatra", "kumari", "kathmandu", "festivals", "september"],
    meta: {
      title: "Indra Jatra 2027 in Kathmandu: Dates and Where to Watch",
      description: "Indra Jatra's main day is 14 September 2027. The Kumari chariot, masked dancers and Sweta Bhairav explained, with where to stand and what time to arrive.",
      keywords: "Indra Jatra 2027, Kumari Jatra, Yenya festival Kathmandu, living goddess Nepal, Lakhey dance, Basantapur festival, Kathmandu September festival",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "first-7000m-peak-in-nepal",
    title: "Your First 7,000 m Peak in Nepal: Himlung, Baruntse, Putha Hiunchuli and Tilicho",
    cluster: GUIDES,
    date: "2027-08-03",
    hero: {
      image: trekImage("tilicho-peak-expedition", "00-tilicho-peak-seen-from-manang-panoramio"),
      alt: "The snow face of Tilicho Peak seen from the Manang valley.",
    },
    excerpt:
      "A 7,000 m peak is a different undertaking from a trekking peak: a month away, high camps and a summit day in very thin air. Nepal's four most popular choices compared on difficulty, days, permits and wind, with a clear view of who each one suits.",
    intro: [
      { p: "Between Island Peak and Everest there's a gap that people underestimate. It isn't mainly technical. A 7,000 m expedition means living at 5,000 m for two weeks, carrying loads to camps and coming down again, waiting for weather, and then climbing for ten hours with less than half the oxygen of sea level." },
      { p: "Four mountains in Nepal are the usual first choice. All are between 7,126 and 7,246 m. They differ far more than the numbers suggest." },
    ],
    sections: [
      {
        h2: "The Four Peaks Compared",
        blocks: [
          table(
            ["", "Himlung Himal", "Putha Hiunchuli", "Baruntse", "Tilicho Peak"],
            [
              ["Height", "7,126 m", "7,246 m", "7,129 m", "7,134 m"],
              ["Alpine grade", "AD", "PD+", "AD+", "AD+"],
              ["Hardest part", "A long snow slope with fixed rope", "A short section of about 45°", "Steep ice to a col, then a corniced ridge", "A summit ridge above 6,800 m for hours"],
              ["Main problem", "Altitude and length", "Altitude and remoteness", "Technique and exposure", "Wind"],
              ["Base camp", "4,900 m", "4,900 m", "5,400 m", "5,000 m"],
              ["Highest camp", "6,350 m", "6,600 m", "6,400 m", "6,300 m"],
              ["Trip length", "29 days", "29 days", "34 days", "30 days"],
              ["Approach", "Road, then the Nar Phu valley", "Two flights, then five to six days on foot in Dolpo", "Lukla and the Hinku valley", "Road, then the Annapurna Circuit"],
              ["Other teams", "A few", "Very few", "Some in October", "Often none"],
              ["As a first 7,000 m peak", "<strong>Our usual advice</strong>", "Best if you are not technical", "Best if you are", "Only for experienced alpinists"],
            ],
            "Figures are from our itineraries. Grades assume normal conditions on the usual route.",
          ),
        ],
      },
      {
        h2: "Himlung Himal: The Sensible First Choice",
        blocks: [
          { p: "[[trek:himlung-himal-expedition|Himlung]] has no single hard passage. It has a glacier, a long snow slope and a broad ridge, with fixed rope where it steepens. That lets you concentrate on the real lesson, which is how your body behaves in week three." },
          { p: "The approach is a trip in itself, up a gorge past abandoned cave houses to Phu, a stone village at 4,080 m. It lies in a restricted area, so numbers are low. If you know you want to go on to 8,000 m, this is where we would start you." },
        ],
      },
      {
        h2: "Putha Hiunchuli: The Gentle Giant",
        blocks: [
          { p: "The highest of the four is also the least technical. [[trek:putha-hiunchuli-expedition|Putha Hiunchuli]] is a long glacier walk with crevasses and one steeper section, and strong climbers have skied from the top. If your rope skills are ordinary and your endurance is excellent, look here first." },
          { p: "What you accept in return is distance. Base camp is deep in Dolpo, beyond two flights that depend on the weather, and help is a long way off." },
        ],
      },
      {
        h2: "Baruntse: The One That Makes You a Climber",
        blocks: [
          { p: "[[trek:baruntse-expedition|Baruntse]] stands between Everest and Makalu, in a valley where nobody lives. The face up to the col is real ice climbing on fixed rope, and the ridge above is long, narrow in places and overhung with cornices. It has to be good weather." },
          { p: "Of the four, it is the one that teaches you most about climbing. It also turns more parties around than Himlung does. It takes 34 days and crosses two high passes on the way in, with [[trek:mera-peak-climbing|Mera Peak]] beside the route for anyone who wants to acclimatise on a summit." },
          fig(
            trekImage("baruntse-expedition", "01-baruntse-mountain"),
            "The long snow ridge of Baruntse under a clear sky.",
            "Baruntse, 7,129 m. The summit ridge is the crux, and wind decides whether you go. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Tilicho Peak: For People Who Know What They're Doing",
        blocks: [
          { p: "It looks convenient. A road goes most of the way, and the base camp is beside one of the most beautiful lakes in the Himalaya. But [[trek:tilicho-peak-expedition|Tilicho Peak]] keeps you on an exposed ridge above 6,800 m for hours, in a place well known for wind. Some seasons nobody reaches the top." },
          { p: "Choose it as a second or third expedition. If you only want the lake, trek there from Manang." },
        ],
      },
      {
        h2: "Permits, Season and the Everest Question",
        blocks: [
          { p: `All four fall in the 7,001 to 7,500 m band. The ${source(DOT_FEES, "government royalty for foreign climbers")} is USD 800 in spring, USD 400 in autumn and USD 200 in winter and summer. On top come a refundable rubbish deposit of USD 2,000 for peaks in the Annapurna and Khumbu regions, local area permits, a liaison officer and insurance.` },
          { p: "Autumn, from mid-September to early November, is the main season for all of them. Spring works well too, with more snow." },
          { p: `You may have read that Everest climbers will need a 7,000 m peak in Nepal first. That rule was part of a tourism bill that was ${source("https://kathmandupost.com/money/2026/07/22/lawmakers-seek-tougher-everest-climbing-rules-with-263-amendments-to-tourism-bill", "still being amended in parliament in July 2026")}. If it becomes law, these four are the obvious candidates and will get busier. Ask us for the current position.` },
        ],
      },
      {
        h2: "Are You Ready for 7,000 m?",
        blocks: [
          {
            ul: [
              "You've climbed at least one 6,000 m peak and slept above 5,500 m <strong>without serious altitude problems</strong>.",
              "You can put on crampons, clip, climb a fixed rope and abseil in big gloves, in the dark, without thinking.",
              "You can carry 12 to 15 kg for six hours at 5,500 m.",
              "You can live in a tent for three weeks and stay good company.",
              "You can turn round 100 m below the top because someone else says so.",
            ],
          },
          { p: "If you're missing one or two, a peak such as [[trek:lobuche-east-peak-climbing|Lobuche East]] or a six-month build-up will fix that. Our [[post:island-peak-to-ama-dablam-climbing-progression|climbing progression for Nepal]] shows the order we suggest." },
          fig(
            trekImage("himlung-himal-expedition", "02-bridge-in-manang"),
            "A bridge over the river in the upper Manang valley.",
            "The Manang side of the Annapurnas, the way in to both Himlung and Tilicho Peak. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Planning for 2028",
        blocks: [
          { p: "Start about nine to twelve months ahead. That gives you time to train, to break in 7,000 m boots, to save, and to join or form a team of three or more, which brings the cost down for everybody. Our guide to [[post:cost-of-climbing-a-peak-in-nepal|what climbing in Nepal costs]] will help you set a budget." },
          { p: "Send us your climbing history through the <a href=\"/contact\">contact page</a>. We'll tell you which of the four we would put you on, or whether we'd wait a year." },
        ],
      },
    ],
    faqs: [
      faq("What is the easiest 7,000 m peak in Nepal?", "Technically, Putha Hiunchuli, 7,246 m, graded PD+. Himlung Himal is slightly steeper but easier to reach and better supported. None of them is easy, because of the altitude."),
      faq("Which 7,000 m peak is best before Everest or Manaslu?", "Himlung and Baruntse. Himlung teaches expedition life without technical stress. Baruntse adds steep ice and an exposed ridge."),
      faq("How long does a 7,000 m expedition take?", "Four to five weeks. Ours are 29 days for Himlung and Putha Hiunchuli, 30 for Tilicho Peak and 34 for Baruntse, from arrival to departure."),
      faq("Do you use oxygen on 7,000 m peaks?", "Not for climbing, normally. Our teams carry emergency oxygen for medical use at base camp and the high camp."),
      faq("How much is the permit for a 7,000 m peak?", "For peaks from 7,001 to 7,500 m the government royalty is USD 800 per foreign climber in spring, USD 400 in autumn and USD 200 in winter and summer."),
      faq("Do I need 6,000 m experience first?", "Yes. We ask for at least one 6,000 m summit, and for Baruntse or Tilicho Peak solid fixed-rope and ice experience as well."),
      faq("When is the best season for 7,000 m peaks in Nepal?", "Mid-September to early November is the main season. April and May are also good, with more snow on the route and warmer days."),
      faq("Is a 7,000 m peak compulsory before Everest?", "It has been proposed, not confirmed as law when we last checked. We recommend one in any case."),
    ],
    relatedTreks: ["himlung-himal-expedition", "putha-hiunchuli-expedition", "baruntse-expedition", "tilicho-peak-expedition", "lobuche-east-peak-climbing"],
    tripsNote: "The four expeditions in this comparison, and a good peak to do before them.",
    relatedPosts: ["everest-climbing-season-2027-explained", "island-peak-to-ama-dablam-climbing-progression", "cost-of-climbing-a-peak-in-nepal", "nepal-97-free-climbing-peaks", "glacier-travel-and-crevasse-safety-nepal-peaks", "eight-thousand-metre-peaks-in-nepal"],
    tags: ["7000m peaks", "himlung", "baruntse", "putha hiunchuli", "tilicho peak", "expedition"],
    meta: {
      title: "First 7,000 m Peak in Nepal: Four Mountains Compared",
      description: "Himlung, Putha Hiunchuli, Baruntse or Tilicho Peak? Grades, camps, days, permit fees and wind compared, and how to know if you are ready for 7,000 m.",
      keywords: "first 7000m peak Nepal, Himlung Himal expedition, Baruntse climbing, Putha Hiunchuli, Tilicho Peak, easiest 7000m peak, 7000m peak before Everest",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "food-experiences-in-kathmandu",
    title: "Food Experiences in Kathmandu: Cooking Classes, Momos and Newari Feasts",
    cluster: GUIDES,
    date: "2027-08-10",
    hero: {
      image: trekImage("secret-food-tour-in-kathmandu", "03-newari-khaja-set"),
      alt: "A plate of Newari food: beaten rice, spiced potato, beans, egg and dried fish.",
    },
    excerpt:
      "Beyond dal bhat there's a whole city of food: lentil pancakes in Ason, buffalo momos on a stool, a Newar feast on a leaf plate and yoghurt set in clay. What to eat, where to learn to cook it, how to eat street food without regret.",
    intro: [
      { p: "Most visitors eat in Thamel, where the pizza is perfectly decent. Walk fifteen minutes south and there's another city, where families have fried the same lentil pancakes on the same corner for generations and nobody has thought to put up a sign." },
      { p: "Here's how to spend a day, or an hour, eating your way into Kathmandu." },
    ],
    sections: [
      {
        h2: "What to Eat First",
        blocks: [
          table(
            ["Dish", "What it is", "Worth knowing"],
            [
              ["Momo", "Steamed dumplings with buffalo, chicken or vegetables, and a tomato and sesame sauce", "Order <em>jhol</em> momo to have them in soup"],
              ["Bara (wo)", "A thick, crisp black-lentil pancake, plain or with egg", "Naturally gluten-free. Ideal breakfast"],
              ["Chatamari", "A thin rice-flour crêpe with minced meat or egg on top", "Often called Newari pizza, which undersells it"],
              ["Choila", "Grilled buffalo, chopped and dressed with mustard oil, chilli and fenugreek", "Spicy. Good with beer"],
              ["Samay baji", "A festival plate: beaten rice, choila, soybeans, potato, egg, ginger, pickle", "The best single introduction to Newari food"],
              ["Yomari", "A steamed rice-flour parcel filled with dark molasses", "Mostly winter, around the December full moon"],
              ["Juju dhau", "Thick sweet yoghurt set in a clay bowl", "From Bhaktapur. Its name means king of curds"],
              ["Sel roti", "A ring of sweet fried rice dough", "Everywhere at Dashain and Tihar"],
            ],
          ),
        ],
      },
      {
        h2: "Newari Food Is the Heart of It",
        blocks: [
          { p: "The Newars are the valley's original people, and they have a cuisine the way France has one: dozens of dishes, each with its season, its ceremony and its right place on the plate. A formal feast, a <em>bhoj</em>, is eaten sitting in rows on straw mats, from a plate of stitched leaves, served in a fixed order that everybody knows." },
          { p: "You can taste a version at a Newari kitchen in Patan, Kirtipur or the back lanes near Indra Chowk. Look for low stools, a clay pot of <em>thwon</em>, the cloudy rice beer, and a menu with no English." },
          fig(
            trekImage("secret-food-tour-in-kathmandu", "02-wo-newari-lentil-pancakes"),
            "Round black-lentil pancakes cooking on a griddle.",
            "Bara, called wo in Newari: lentil pancakes, cooked while you wait. Archive photograph.",
          ),
        ],
      },
      {
        h2: "A Walk Through Ason",
        blocks: [
          { p: "Ason is where six old trade routes met, and it's still the city's larder. Come between seven and ten in the morning, when farmers sell greens from baskets on the ground and the spice shops are opening their sacks. Buy a paper twist of dried lapsi candy, sour and salty, made from a fruit that grows only in these hills." },
          { p: "Finding the good places alone takes a week. The [[trek:secret-food-tour-in-kathmandu|Secret Food Tour]] does it in three to four hours: eight or nine family stalls between Ason and Indra Chowk, most without a sign, with a guide who orders in Newari. Don't plan dinner." },
          fig(
            DASHAIN.asanBazaar,
            "The crowded market square of Ason with vegetables, shops and a small temple.",
            "Ason bazaar in the old city, busy since long before there were guidebooks. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Learn to Cook It",
        blocks: [
          { p: "A cooking class is the most useful souvenir you can take home, and it fits a wet afternoon or a free morning before a flight. There are three kinds." },
          {
            ul: [
              "<strong>A momo class</strong> of two hours. You make the dough, the filling and the pleats, and eat the ugly ones.",
              "<strong>A market and dal bhat class</strong> of about four hours. You shop first, then learn lentils, two vegetables, a pickle and rice.",
              "<strong>A meal in a family kitchen,</strong> in Patan, Bhaktapur or Kirtipur. Less polished, and usually the best.",
            ],
          },
          { p: "Ask how many people share a stove, whether you do the cooking or watch, and whether there's a vegetarian version. Tell us what you'd like and we'll arrange one that's running on your dates, as small schools open and close." },
        ],
      },
      {
        h2: "Eating Street Food Without Regret",
        blocks: [
          {
            ul: [
              "<strong>Eat where there's a queue,</strong> and where you can see it cooked in front of you.",
              "<strong>Hot is safe, wet is not.</strong> Avoid raw salad, cut fruit, chutney that has stood in the sun, and ice.",
              "<strong>Go easy on the first two days.</strong> Let your stomach arrive.",
              "<strong>Be careful the day before a trek.</strong> A stomach upset is a miserable way to start walking, and it makes altitude harder. Eat at a place you trust.",
              "<strong>Carry hand gel</strong> and rehydration salts.",
              "<strong>Filtered water only,</strong> and that includes the glass on the table.",
            ],
          },
          { p: "If it goes wrong anyway, our guide to [[post:stomach-illness-on-a-nepal-trek-medication-and-recovery|stomach illness]] tells you what to do." },
        ],
      },
      {
        h2: "Vegetarian, Vegan and Gluten-Free",
        blocks: [
          { p: "Vegetarians do very well. Dal bhat is vegetarian unless you ask for meat, and there's always a vegetable momo. Say <em>ma sakahari hun</em>, I'm vegetarian." },
          { p: "Vegans need to ask about <em>ghiu</em>, clarified butter, which goes on rice and lentils, and about yoghurt in curries. For gluten-free eating, bara, chatamari, beaten rice and dal bhat are safe in principle. Momo and noodles are wheat, and soy sauce turns up in fried dishes." },
        ],
      },
      {
        h2: "Beyond the City Centre",
        blocks: [
          {
            ul: [
              "<strong>Patan:</strong> elegant courtyards, and very good Newari kitchens behind the Durbar Square. Easy to combine with the [[trek:patan-day-tour|Patan day tour]].",
              "<strong>Bhaktapur:</strong> juju dhau from the shop that made it, eaten on the steps of Nyatapola.",
              "<strong>Kirtipur:</strong> the hill town where Kathmandu goes for Newari food on Saturdays. See our [[post:kirtipur-travel-guide|Kirtipur guide]].",
              "<strong>Boudhanath:</strong> Tibetan food. Try <em>thukpa</em>, noodle soup, and butter tea once.",
            ],
          },
          { p: "If you're here at a festival, the food changes with it. Our [[post:dashain-food-guide-what-to-eat|Dashain food guide]] and [[post:tihar-food-guide-sel-roti-and-sweets|Tihar food guide]] cover autumn. For a food day around your trek, write to us through the <a href=\"/contact\">contact page</a>." },
        ],
      },
    ],
    faqs: [
      faq("What food is Kathmandu famous for?", "Momos and Newari food: bara, chatamari, choila, samay baji and, from nearby Bhaktapur, juju dhau. Dal bhat is the everyday meal across Nepal."),
      faq("Is street food in Kathmandu safe?", "Often, if it's cooked in front of you and served hot at a busy stall. Avoid raw salads, cut fruit, ice and unfiltered water, and be cautious just before a trek."),
      faq("What is in a momo?", "Minced buffalo, chicken or vegetables with onion, ginger and coriander, wrapped in thin wheat dough and steamed. It comes with a tomato, chilli and sesame sauce."),
      faq("Can I take a cooking class in Kathmandu?", "Yes. Momo classes last about two hours, and dal bhat classes with a market visit about four. Book a day or two ahead in the main season."),
      faq("Is Kathmandu good for vegetarians?", "Very. Dal bhat, vegetable momos, bara and Newari vegetable dishes are easy to find. Vegans should ask about ghee and yoghurt."),
      faq("What is samay baji?", "A Newari plate of beaten rice, spiced grilled meat, black soybeans, potato, egg, ginger and pickle. It's served at festivals and in Newari restaurants every day."),
      faq("How long is the Kathmandu food tour?", "About three to four hours on foot, with eight or nine tasting stops around Ason and Indra Chowk. It replaces a meal."),
      faq("Do Nepalis eat beef?", "Cows are sacred to Hindus and killing one is illegal in Nepal. The dark meat in momos and choila is buffalo, called buff."),
    ],
    relatedTreks: ["secret-food-tour-in-kathmandu", "patan-day-tour", "bhaktapur-day-tour", "kathmandu-day-tour", "nepal-cultural-tour"],
    tripsNote: "City tours with plenty to eat along the way.",
    relatedPosts: ["kirtipur-travel-guide", "food-on-the-trail-in-nepal", "dashain-food-guide-what-to-eat", "patan-travel-guide", "arriving-in-kathmandu-first-48-hours", "stomach-illness-on-a-nepal-trek-medication-and-recovery"],
    tags: ["food", "kathmandu", "momo", "newari food", "cooking class"],
    meta: {
      title: "Kathmandu Food Guide: Momos, Newari Feasts, Classes",
      description: "What to eat in Kathmandu and where: momos, bara, choila and samay baji, cooking classes, the Ason market, and how to eat street food without getting ill.",
      keywords: "Kathmandu food experience, Kathmandu food tour, Newari food, momo cooking class Kathmandu, street food Kathmandu, samay baji, what to eat in Nepal",
    },
  },
];
