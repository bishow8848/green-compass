import type { BlogContent } from "./build";
import { DASHAIN, trekImage } from "./images";
import { source } from "./news-a";
import { DOT_FEES, GUIDES, faq, fig, table } from "./y2027-kit";

/** 2027 series, 12 October to 2 November: high passes, winter birds, hill towns, Annapurna's climbing peaks. */
export const y2027P11: BlogContent[] = [
  // ──────────────────────────────────────────────────────────────────
  {
    slug: "nepal-high-passes-compared",
    title: "Nepal's Great 5,000 m Passes Compared: Thorong La, Larke La, Cho La and More",
    cluster: GUIDES,
    date: "2027-10-12",
    hero: {
      image: trekImage("manaslu-circuit-trek", "03-larkya-glacier-lake-and-himalayan-panorama-near-larke-pass-m"),
      alt: "Snow-covered boulders and high ridges on the way to the Larke Pass.",
    },
    excerpt:
      "Nine trekking passes above 5,000 m, side by side: how high, how steep, how long the day is, and what usually shuts them. With advice on which to try first, how to read the weather, and what to do when the answer is no.",
    intro: [
      { p: "For many trekkers the pass is the trek. You get up in the dark, climb by headlamp, and stand between two valleys with prayer flags snapping in the wind. Then you walk down into a different country." },
      { p: "Height is the number everyone quotes, and it tells you the least. How far you climb, what's underfoot and how you'd get out if it snows matter more. Here are the main ones, compared on those terms." },
    ],
    sections: [
      {
        h2: "The Passes Side by Side",
        blocks: [
          table(
            ["Pass", "Height", "Trek", "Climb that day", "What makes it hard"],
            [
              ["Thorong La", "5,416 m", "Annapurna Circuit", "About 950 m up, 1,600 m down", "Altitude, wind and a very long descent"],
              ["Larke La", "5,106 m", "Manaslu Circuit", "About 650 m up, 1,500 m down", "8 to 10 hours, loose ground at the top"],
              ["Cho La", "5,420 m", "Everest and Gokyo", "About 600 to 700 m up", "A short glacier and steep rock steps"],
              ["Renjo La", "5,360 m", "Gokyo and Three Passes", "About 560 m up", "Steep, but on a built path"],
              ["Kongma La", "5,535 m", "Three Passes", "About 1,150 m up from Dingboche", "Boulders, then a moraine-covered glacier"],
              ["Kang La", "5,320 m", "Nar Phu Valley", "About 1,200 m up, 1,650 m down", "The biggest up and down of all"],
              ["French Pass", "5,360 m", "Dhaulagiri Circuit", "About 600 m up", "Glacier travel, tents, no way out"],
              ["Dhampus Pass", "5,290 m", "Dhaulagiri Circuit", "Short climb, huge descent", "Wind and soft snow after a night at 5,050 m"],
              ["Jeng La", "5,090 m", "Upper Dolpo", "About 700 m up", "Not steep, but days from anywhere"],
            ],
            "Climbs are rounded, and depend on where your group sleeps the night before.",
          ),
        ],
      },
      {
        h2: "Thorong La: The One Everybody Knows",
        blocks: [
          { p: "Thorong La is the high point of the [[trek:annapurna-circuit-trek|Annapurna Circuit]] and the busiest pass in Nepal. The path is wide and clear, and in good weather it's a walk, not a climb. What you feel is the height. There's roughly half the oxygen you have at sea level." },
          { p: "The wind is the clock. By late morning it can be hard to stand on top, so groups leave between four and five. Then come 1,600 m of descent to Muktinath, which is what people's knees remember. Our [[post:thorong-la-pass-crossing-guide|Thorong La guide]] walks through the day hour by hour." },
        ],
      },
      {
        h2: "Larke La: Lower, and Harder",
        blocks: [
          { p: "At 5,106 m, Larke La is the lowest pass here but one, and still a harder day than Thorong La. You start from a basic lodge at Dharmasala where nobody sleeps well. The crossing takes eight to ten hours, and the first part of the descent is steep, loose and often icy." },
          { p: "The reward is the view down to Bimthang, with glaciers falling on three sides. It's the crux of the [[trek:manaslu-circuit-trek|Manaslu Circuit]], and there's more in our [[post:larke-la-pass-crossing-guide|Larke La guide]]." },
          fig(
            trekImage("manaslu-circuit-trek", "02-dharmasala-larke-phedi-before-larke-pass-larkya-la-manaslu-c"),
            "A path climbing a bare high valley near Dharmasala, with snow peaks above.",
            "The valley near Dharmasala, 4,460 m, the last stop before Larke La. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Cho La, Renjo La and Kongma La: The Everest Three",
        blocks: [
          { p: "Three passes link the valleys around Everest, and the [[trek:everest-three-pass-trek|Three Passes trek]] crosses all of them. They're quite different from each other." },
          {
            ul: [
              "<strong>Kongma La, 5,535 m,</strong> is the highest, and usually the emptiest. It's a long day of boulders, ending with an hour across the rubble of the Khumbu glacier just when you're tired.",
              "<strong>Cho La, 5,420 m,</strong> is the only one with ice to walk on. The glacier is short and gentle, but you want microspikes. The rock on the Gokyo side is steep and loose, and icy before the sun reaches it.",
              "<strong>Renjo La, 5,360 m,</strong> is the kindest, on stone steps for much of the way. It has the best view too: Everest, Lhotse and Makalu above the blue lake at Gokyo.",
            ],
          },
          { p: "If one crossing is enough, the [[trek:everest-base-camp-trek-with-gokyo-lakes-and-cho-la-pass|Base Camp trek with Gokyo and Cho La]] joins the two great valleys." },
          fig(
            trekImage("everest-three-pass-trek", "04-glacier-near-gokyo"),
            "A rubble-covered glacier near Gokyo.",
            "The glacier beside Gokyo, all stones on top and ice underneath. Archive photograph.",
          ),
        ],
      },
      {
        h2: "The Quiet Ones: Kang La, French Pass and Dolpo",
        blocks: [
          { p: "Kang La leads out of the [[trek:nar-phu-valley-trek|Nar Phu valley]] to Ngawal, above Manang. It isn't technical, but you climb about 1,200 m and drop 1,650 m in one day. From the top, the whole Annapurna wall stands across the valley." },
          { p: "French Pass and Dhampus Pass belong to the [[trek:dhaulagiri-circuit-trek|Dhaulagiri Circuit]]. You reach them after days on and beside ice, sleep between them at 5,050 m, and can't easily turn back. They're for people who've crossed other passes first." },
          { p: "The passes of [[trek:upper-dolpo-trek|Upper Dolpo]] are broad, brown and gentle. What's hard is that there are several, over more than three weeks, and the nearest road is a very long way off." },
        ],
      },
      {
        h2: "What Shuts a Pass",
        blocks: [
          {
            ul: [
              "<strong>Fresh snow.</strong> Thirty centimetres hides the path and can load the slopes above it. After a storm we wait for the snow to settle and for a track to be made.",
              "<strong>Wind.</strong> The forecast can be blue sky and the pass still closed. Above 50 or 60 km/h it isn't safe with a pack.",
              "<strong>Season.</strong> The best windows are October to mid-November and mid-April to late May. From mid-December to March every pass here can shut for days, and some lodges below them close altogether.",
              "<strong>You.</strong> A bad headache or sickness the night before means you don't go up. That's the rule for guides and guests alike.",
            ],
          },
          { p: "Heavy snow in October is less rare than the brochures suggest. Keep at least one spare day in the plan, and two for a trek with several passes." },
        ],
      },
      {
        h2: "If the Answer Is No",
        blocks: [
          { p: "Ask about the way out before you book, because it differs so much." },
          {
            ul: [
              "<strong>Thorong La:</strong> walk back to Manang and take a jeep down. One or two days.",
              "<strong>Everest passes:</strong> go round by the valley. You lose the crossing, not the trek.",
              "<strong>Larke La:</strong> five or six days back down the gorge you came up.",
              "<strong>Dhaulagiri:</strong> back over the glacier you came by, or a helicopter.",
            ],
          },
          { p: "A guide who turns a group round has done the job well. Nobody should be made to feel they've lost something." },
        ],
      },
      {
        h2: "Which Pass First?",
        blocks: [
          { p: "For a first 5,000 m pass, choose Thorong La with proper rest days, or Renjo La at the end of a Gokyo trek. For a second, Larke La or Cho La. Leave Kongma La, Kang La and Dhaulagiri until you know how your body behaves up there." },
          { p: "Whichever it is, the work is done in the week before: slow days, a rest day around 3,500 m and another above 4,000 m, and honest answers to your guide each evening. Then write to us through the <a href=\"/contact\">contact page</a> with your dates, and we'll tell you which pass suits them." },
        ],
      },
    ],
    faqs: [
      faq("What is the highest trekking pass in Nepal?", "Among the regular lodge treks it's Kongma La at 5,535 m, on the Everest Three Passes route. Cho La (5,420 m) and Thorong La (5,416 m) come next. Some expedition routes cross higher cols, but they need climbing equipment."),
      faq("Is Thorong La harder than Larke La?", "Most people find Larke La harder, although it's 300 m lower. The day is longer, the lodge before it is more basic and the descent is steeper and looser. Thorong La is higher and windier, on a much better path."),
      faq("Do I need crampons for these passes?", "Not usually. Microspikes and poles are enough for Cho La's small glacier and for ice on Larke La. On the Dhaulagiri Circuit we carry crampons and a rope. After fresh snow your guide will decide."),
      faq("What time do you start on a pass day?", "Usually between 4 and 5 a.m. You want to be over the top before late morning, when the wind rises, and to have daylight for the descent."),
      faq("Can beginners cross Thorong La?", "Yes, if they're fit, walk regularly and take the altitude slowly. It needs no climbing skill. What stops people is going up too fast, so keep the rest day in Manang."),
      faq("When do the passes close for winter?", "There's no official date. Snow usually makes them unreliable from mid-December to March. In some years they stay open into January, and in others an October storm shuts them for several days."),
      faq("How cold is it on top of a 5,000 m pass?", "In October and April expect −10 to −15 °C before dawn, and less with wind. By late November and in early spring it can be −20 °C. A warm hat, proper gloves and a down jacket within reach are essential."),
      faq("What happens if the pass is closed on my day?", "We wait if there are spare days, or take the way back or round. Your guide decides, with news from both sides of the pass. That's why we suggest one or two buffer days before your flight home."),
    ],
    relatedTreks: ["annapurna-circuit-trek", "manaslu-circuit-trek", "everest-three-pass-trek", "everest-base-camp-trek-with-gokyo-lakes-and-cho-la-pass", "nar-phu-valley-trek", "dhaulagiri-circuit-trek"],
    tripsNote: "Every trek here crosses at least one pass above 5,000 m, with rest days planned around it.",
    relatedPosts: ["thorong-la-pass-crossing-guide", "larke-la-pass-crossing-guide", "altitude-sickness-in-nepal-prevention-and-treatment", "kanchenjunga-vs-makalu-vs-dhaulagiri-trek", "how-to-train-for-a-nepal-trek"],
    tags: ["high passes", "thorong la", "larke la", "cho la", "nepal trekking"],
    meta: {
      title: "Nepal's 5,000 m Passes: Thorong La, Larke La, Cho La Compared",
      description: "The highest trekking passes in Nepal compared: height, climb, length of day and what shuts each one. Which to try first, and what to do if it snows.",
      keywords: "highest trekking passes in nepal, thorong la vs larke la, cho la pass difficulty, kongma la, renjo la, kang la pass",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "winter-birds-of-nepal-koshi-tappu-chitwan",
    title: "Winter Birds of Nepal: Koshi Tappu, Chitwan and the Migrants",
    cluster: GUIDES,
    date: "2027-10-19",
    hero: {
      image: trekImage("koshi-tappu-wildlife-reserve-tour", "03-harvest-thieves-plum-headed-parakeets"),
      alt: "Plum-headed parakeets feeding on ripe grain.",
    },
    excerpt:
      "Every autumn, ducks, geese, waders and eagles come down from Central Asia and Tibet to spend the winter in Nepal's warm lowlands. When they arrive, where to watch them, what the yearly count says, and how to plan two or three good days.",
    intro: [
      { p: "While trekkers look up at the snow, another crowd is arriving over it. From October, water birds leave the freezing lakes of Siberia, Mongolia and the Tibetan plateau and cross the Himalaya to winter on Nepal's rivers and lakes. Some of them fly higher than most climbers ever go." },
      { p: "They stay until February or March. So does the best weather in the lowlands, and that makes winter the season for birds, even if you've never owned binoculars." },
    ],
    sections: [
      {
        h2: "When to Come",
        blocks: [
          table(
            ["Month", "What's happening", "Worth knowing"],
            [
              ["October", "First ducks and waders arrive", "Rivers still high, grass tall"],
              ["November", "Numbers build quickly", "Clear air and mild days"],
              ["December to January", "The peak, with the yearly waterbird count in January", "Fog on many mornings; boats start late"],
              ["February", "Still full, and resident birds begin to call", "The best all-round month"],
              ["March", "Migrants leave, summer visitors come in", "Warm, and good for forest birds"],
            ],
          ),
          { p: "If you can choose freely, take the last ten days of November or the middle of February. You'll have plenty of birds, and far less fog than in the weeks around New Year." },
        ],
      },
      {
        h2: "Koshi Tappu: The Great Wetland",
        blocks: [
          { p: "Koshi Tappu lies in the far south-east, where the Koshi river spreads out over sand and grass before it enters India. The reserve is small, 175 square kilometres, and has recorded more than 500 species. For ducks and waders there's nowhere better in Nepal, and it was the country's first Ramsar wetland." },
          { p: "You watch from the embankment, on foot along the river channels, and from a boat drifting without an engine. Look for ruddy shelduck, bar-headed goose, northern pintail and several kinds of stork and ibis. Birds of prey follow the ducks. The reserve is also home to around 500 arna, the wild water buffalo, whose last natural herd in Nepal lives here. You may see river dolphins near the barrage." },
          { p: "There are no tigers or rhinos here, so you can walk without the caution Chitwan demands. Our [[trek:koshi-tappu-wildlife-reserve-tour|Koshi Tappu tour]] takes three days, with a flight to Biratnagar each way." },
          fig(
            trekImage("koshi-tappu-wildlife-reserve-tour", "04-asiatic-water-buffalow-1"),
            "Wild water buffalo at Koshi Tappu Wildlife Reserve.",
            "Arna, the wild water buffalo of Koshi Tappu. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Chitwan: Forest, Grass and River Together",
        blocks: [
          { p: "Chitwan has the longest list in the country, with more than 500 species, because it has every lowland habitat side by side. In one morning you can see kingfishers and storks on the Rapti, giant hornbills in the sal forest, and larks and buntings in the grass." },
          { p: "The Bis Hazari lakes, a chain of old river bends outside the park, are the best place for winter ducks. The prize is the Bengal florican, one of the rarest birds in the world, which lives in the short grassland. Very few visitors see it, and a good guide will say so." },
          { p: "The [[trek:bird-watching-in-chitwan-national-park|bird watching trip in Chitwan]] is three days with a naturalist who knows calls as well as shapes. After the tall grass is cut in late January, it gets much easier to see everything, rhinos included." },
          fig(
            trekImage("bird-watching-in-chitwan-national-park", "03-rapti-river-chitwan"),
            "Sunset over the Rapti river and the forest edge at Chitwan.",
            "The Rapti at Chitwan. In winter it fills with ducks and storks, and crocodiles lie on its banks in the sun. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Pokhara's Lakes: Birds With Mountains Behind",
        blocks: [
          { p: "You don't have to go to the plains. The Pokhara valley has nine lakes and around 480 recorded species. On a clear winter morning you can watch coots and cormorants with the whole Annapurna range reflected behind them." },
          { p: "Our [[trek:bird-watching-in-pokhara-lakes|two-day Pokhara trip]] covers the marsh at Pame, the forest of Rani Ban and the quieter lakes, Begnas and Rupa. It's the easiest of the three to add to a trek, and in two good winter days a keen group can list well over a hundred species." },
          fig(
            trekImage("bird-watching-in-pokhara-lakes", "01-rupa-and-begnash-lake"),
            "Two lakes among wooded hills, seen from the ridge between Begnas and Rupa.",
            "Begnas and Rupa, the quiet lakes east of Pokhara. Archive photograph.",
          ),
        ],
      },
      {
        h2: "What the Yearly Count Says",
        blocks: [
          { p: "Each January volunteers across Asia count water birds on the same few weekends. In Nepal's 2026 count they found 90,688 birds of 89 species, down from 96,565 birds of 94 species a year before. At Koshi the fall was much sharper, from about 10,000 birds to about 6,000. The reasons given were fishing, disturbance, farm chemicals and shrinking wetlands." },
          { p: `The numbers come from reports in ${source("https://kathmandupost.com/province-no-5/2026/02/02/water-bird-numbers-fall-sharply-across-nepal", "The Kathmandu Post")} and ${source("https://ekantipur.com/news/2026/02/01/en/waterfowl-decline-across-the-country-13-52.html", "eKantipur")}. They're a reason to come, and to come with local guides. Money from quiet visitors is one of the better arguments a wetland has.` },
        ],
      },
      {
        h2: "Birds Worth the Trip",
        blocks: [
          {
            ul: [
              "<strong>Bar-headed goose:</strong> known for crossing the Himalaya, and easy to recognise by two dark stripes on a white head.",
              "<strong>Ruddy shelduck:</strong> bright orange, and very noisy. In Nepal it's called chakhewa, and the pair is a symbol of faithful love.",
              "<strong>Demoiselle crane:</strong> passes over the Kali Gandaki valley in long lines in early October. It doesn't stay, so you need luck.",
              "<strong>Sarus crane:</strong> the tallest flying bird in the world. It lives all year around Lumbini.",
              "<strong>Great hornbill:</strong> you hear its wings before you see it, in the forests of Chitwan.",
              "<strong>Spiny babbler:</strong> small, brown and shy, and found nowhere but Nepal. Look on scrubby hillsides around Kathmandu and Pokhara.",
            ],
          },
        ],
      },
      {
        h2: "What to Bring, and How to Behave",
        blocks: [
          {
            ul: [
              "Binoculars. If you're buying, 8×42 is the usual choice: bright, and steady in the hand.",
              "Dull clothes in layers. A lowland January morning can be 7 °C, and the afternoon 23 °C.",
              "A lens of 300 mm or longer if you want photographs. Without one, enjoy looking.",
              "Patience. Fog often holds until ten in late December and January, and boats don't go out in it.",
            ],
          },
          { p: "Keep your distance from resting flocks. A duck that has to fly ten times a day burns the fat it needs for the journey home. Don't ask a boatman to go closer, and don't play recorded calls." },
        ],
      },
      {
        h2: "Putting a Trip Together",
        blocks: [
          { p: "For birds alone, join Koshi Tappu and Chitwan in seven or eight days, and you'll see both the wetland and the forest. For a first visit to Nepal, three days in Chitwan combine birds with rhinos and gharials. After a trek, choose Pokhara." },
          { p: "Our [[post:bird-watching-in-nepal-guide|bird watching guide]] covers the hill forests and the rest of the year. If you keep a list, send us the species you're missing through the <a href=\"/contact\">contact page</a>, and we'll plan the days around them." },
        ],
      },
    ],
    faqs: [
      faq("When is the best time for bird watching in Nepal?", "For migrants and water birds, November to February. For numbers without much fog, late November or mid-February are the best choices. March and April are better for forest birds in the hills."),
      faq("How many bird species are there in Nepal?", "Around 900 have been recorded, about eight per cent of all the species in the world. Chitwan and Koshi Tappu have each recorded more than 500."),
      faq("Is Koshi Tappu or Chitwan better for birds?", "Koshi Tappu is better for ducks, waders and big flocks in winter. Chitwan has more variety, with forest and grassland birds, and you can see rhinos as well. Keen birders should do both."),
      faq("How do I get to Koshi Tappu?", "Fly from Kathmandu to Biratnagar, about 45 minutes, and drive one and a half to two hours to the reserve. By road from Kathmandu it's a full day. Winter fog can delay the flights, so keep half a day in hand."),
      faq("Do I need to be an experienced birder?", "No. A naturalist guide finds the birds and tells you what they are. Many people who come for the rhinos in Chitwan go home talking about the kingfishers and hornbills."),
      faq("Can I see bar-headed geese in Nepal?", "Yes, mainly at Koshi Tappu and on the big lowland rivers from November to February. They breed on the high lakes of Tibet and Central Asia and cross the Himalaya twice a year."),
      faq("Will I see tigers at Koshi Tappu?", "No, there are no resident tigers there. Come for the birds, the wild buffalo and the river. For tigers, Bardia and Chitwan are the parks to visit."),
      faq("Are Nepal's winter birds declining?", "The yearly count suggests so. The January 2026 count found 90,688 water birds, about six per cent fewer than in 2025, with a larger fall at Koshi. One count can be affected by weather, but people who watch the wetlands are worried."),
    ],
    relatedTreks: ["koshi-tappu-wildlife-reserve-tour", "bird-watching-in-chitwan-national-park", "bird-watching-in-pokhara-lakes", "chitwan-national-park-tour-3-days"],
    tripsNote: "Two or three days each, with a naturalist guide. November to February is the time to come.",
    relatedPosts: ["bird-watching-in-nepal-guide", "chitwan-national-park-guide", "bardia-national-park-guide", "jungle-safari-in-nepal-guide", "nepal-in-winter-without-trekking"],
    tags: ["bird watching", "koshi tappu", "chitwan", "winter", "wildlife"],
    meta: {
      title: "Winter Birds of Nepal: Koshi Tappu, Chitwan and When to Go",
      description: "Koshi Tappu bird watching season and beyond: when winter migrants arrive in Nepal, the best wetlands, the latest count, and how to plan two or three days.",
      keywords: "koshi tappu bird watching season, winter birds nepal, chitwan bird watching, migratory birds nepal, pokhara lakes birds",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "bandipur-gorkha-tansen-hill-towns-nepal",
    title: "Bandipur, Gorkha and Tansen: Nepal's Old Hill Towns",
    cluster: GUIDES,
    date: "2027-10-26",
    hero: {
      image: trekImage("himalayan-village-tour", "05-bandipur-nepal-wlv-1852"),
      alt: "The old bazaar street of Bandipur, lined with brick and timber houses.",
    },
    excerpt:
      "Between Kathmandu, Pokhara and Lumbini stand three old towns on ridges that most buses drive straight past. A car-free Newar bazaar, the palace where modern Nepal began, and a merchant town with a palace on the river. What each is like, and how to link them.",
    intro: [
      { p: "Most visitors see Nepal's middle hills through a bus window. That's a pity, because the old trade routes ran along the ridges, and the towns they built are still up there: brick streets, carved windows and a line of snow peaks to the north." },
      { p: "Three of them are easy to reach, and each has a character of its own. They're also cheap, calm and wonderful in the clear weeks after Dashain." },
    ],
    sections: [
      {
        h2: "The Three Towns at a Glance",
        blocks: [
          table(
            ["", "Bandipur", "Gorkha", "Tansen"],
            [
              ["Height", "About 1,030 m", "About 1,100 m; the palace is 250 m higher", "About 1,350 m"],
              ["Known for", "A car-free Newar bazaar", "The palace of the first Shah kings", "Dhaka cloth, metalwork and Rani Mahal"],
              ["Mountain view", "Annapurna to Ganesh Himal", "Manaslu, very close", "Dhaulagiri to the Annapurnas, from Srinagar hill"],
              ["From Kathmandu", "5 to 7 hours", "5 to 6 hours", "A full day"],
              ["From Pokhara", "2.5 to 3 hours", "3.5 to 4 hours", "4 to 6 hours"],
              ["Best for", "A slow night or two", "History, and a climb with a view", "Travellers with time, going to Lumbini"],
              ["Foreign visitors", "Some", "Few", "Very few"],
            ],
            "Drive times are for a private car and change with roadworks.",
          ),
        ],
      },
      {
        h2: "Bandipur: The Street With No Cars",
        blocks: [
          { p: "Bandipur was a trading post on the road between India and Tibet, built by Newar merchants from the Kathmandu valley. In the 1970s the new highway was laid along the valley floor, the trade went down to it, and the town above was left almost as it was. That accident saved it." },
          { p: "Today the paved bazaar is closed to traffic. Old merchants' houses hold small hotels and cafés, children play where the mule trains stood, and in the evening people sit on their doorsteps. Walk ten minutes to Tundikhel, the open field at the edge of the ridge, for the mountains. Climb half an hour to Thani Mai temple for sunrise." },
          { p: `If you have a second day, walk down to Siddha Gufa, one of the largest caves in Nepal, or out to the Magar village of Ramkot. Since June 2024 a ${source("https://www.spotlightnepal.com/2024/06/15/bandipur-cable-car-opens-public", "cable car")} has also climbed from near the highway, in about seven minutes.` },
          fig(
            trekImage("himalayan-village-tour", "03-view-over-landscape-at-sundown-bandipur-nepal-01-13559858824"),
            "The sun going down behind the hills beyond the houses of Bandipur.",
            "Evening from the ridge at Bandipur. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Gorkha: Where Nepal Began",
        blocks: [
          { p: "In 1723 a boy was born in a fortified palace on this ridge who would conquer the kingdoms around him and make them one country. Prithvi Narayan Shah's palace, Gorkha Durbar, still stands above the town, part fort, part home and part temple. The Gurkha soldiers take their name from here." },
          { p: "You climb to it by a long stone stairway of more than a thousand steps, or drive partway and walk the rest. On a clear morning, Manaslu and Himalchuli stand very close behind it. The palace was badly damaged in the 2015 earthquake, and the repair has taken many years, so ask what's open. Leather isn't allowed inside, and photography is restricted near the Kalika temple." },
          { p: "Down in the bazaar, the lower palace holds the Gorkha Museum. You can do it all in half a day, but the light is best early, so sleep in the town. Manakamana, with its cable car, is on the way; our [[post:gorkha-and-manakamana-during-dashain|Gorkha and Manakamana guide]] covers both." },
          fig(DASHAIN.gorkhaDurbar, "Gorkha Durbar, the brick palace on the ridge above Gorkha town.", "Gorkha Durbar, home of the kings who united Nepal. Archive photograph."),
        ],
      },
      {
        h2: "Tansen: The Town Nobody Tells You About",
        blocks: [
          { p: "Tansen is the old capital of the kingdom of Palpa, on the road between Pokhara and Lumbini. Its steep brick lanes are too narrow for cars. The shops sell brass and Dhaka cloth, the patterned cotton of the Nepali cap, for which Palpa is famous. You can visit small workshops and watch it woven." },
          { p: "Above the town, twenty or thirty minutes on foot, is Srinagar hill, with pines and a very wide view of the Himalaya. In winter the valley below often fills with cloud in the morning, and the locals call it the white lake." },
          { p: `The great walk is to Rani Mahal, a palace on a rock beside the Kali Gandaki. A Rana general, Khadga Shamsher, built it in the 1890s in memory of his young wife. It stood empty for most of the century after. Take a full day on foot, down through forest and rice fields and back up again, or go part of the way by jeep. There's a good account in ${source("https://kathmandupost.com/travel/2020/02/29/ranimahal-the-jewel-of-the-west", "The Kathmandu Post")}.` },
        ],
      },
      {
        h2: "How to Link Them",
        blocks: [
          {
            ul: [
              "<strong>One night to spare:</strong> stop in Bandipur between Kathmandu and Pokhara. It turns a dull transfer into the part of the trip people remember.",
              "<strong>Three days:</strong> Kathmandu, Gorkha for a night, Bandipur for a night, Pokhara.",
              "<strong>Five or six days:</strong> the same, then Pokhara to Tansen, a day for Rani Mahal, and on to Lumbini. From there you can fly back to Kathmandu.",
            ],
          },
          { p: "The road south of Tansen, towards Butwal, is prone to landslides and a tunnel is being built to avoid the worst part. Ask us about the current state before you fix flights. In the monsoon, leave that section out." },
        ],
      },
      {
        h2: "Which of Our Trips Go There",
        blocks: [
          { p: "Bandipur is on our regular routes. The [[trek:himalayan-village-tour|Himalayan Village Tour]] combines it with Ghalegaun and Sirubari in six days, and the [[trek:nepal-cultural-tour|Nepal Cultural Tour]] visits it after the cities of the Kathmandu valley." },
          { p: "Gorkha and Tansen aren't on a fixed itinerary, so we'd arrange them for you privately with a car and a guide. They fit easily into a drive between Kathmandu and Pokhara, or between Pokhara and Lumbini." },
        ],
      },
      {
        h2: "Where to Sleep, What to Eat",
        blocks: [
          { p: "Bandipur has the best choice, from family guesthouses to restored merchant houses with carved balconies. Book ahead for October, November and Saturday nights, when people come up from Kathmandu. Gorkha and Tansen have simple, clean hotels." },
          { p: "In all three, look for Newari food: beaten rice with spiced potato and egg, buffalo if you eat it, and yoghurt in a clay bowl. Tansen has its own version of chukauni, a cold potato and yoghurt salad that's worth the drive." },
          { p: "Go in October to December or February to April. Nights are cool, around 8 °C in December, and there's little heating, so bring a warm layer. Then write to us through the <a href=\"/contact\">contact page</a> with your dates, and we'll fit a hill town into them." },
        ],
      },
    ],
    faqs: [
      faq("Is Bandipur worth visiting?", "Yes, especially as a night's stop between Kathmandu and Pokhara. The car-free bazaar, the old houses and the mountain view make it one of the most pleasant small towns in Nepal. One full day is enough to see it, and two is better."),
      faq("How do I get to Bandipur?", "Tourist buses between Kathmandu and Pokhara stop at Dumre, on the highway, where local jeeps climb the last 8 km. A cable car from near Dumre also runs up to the ridge. A private car takes you to the edge of the bazaar."),
      faq("What is Gorkha famous for?", "It's where Nepal's unification began. King Prithvi Narayan Shah was born in the palace here in 1723. The Gurkha regiments are named after the town, and Manaslu can be seen from the ridge."),
      faq("Was Gorkha Durbar destroyed in the earthquake?", "It was badly damaged in 2015, and the epicentre was in Gorkha district. Repairs have gone on for years and the site can be visited, though parts may be closed while work continues."),
      faq("Is Tansen the same as Palpa?", "Nearly. Tansen is the town and Palpa is its district. Nepalis often use Palpa for both, and bus signs may say either."),
      faq("How long is the walk to Rani Mahal?", "Plan a full day from Tansen, down to the Kali Gandaki and back up. It's a proper hill walk with a long climb at the end. A jeep can shorten it when the road is dry."),
      faq("Can I combine Tansen with Lumbini?", "Yes, it's the natural stop between Pokhara and Lumbini. From Tansen to Lumbini takes about three hours when the road is clear. Check conditions first, because the section above Butwal is often under repair."),
      faq("Which hill town has the best mountain views?", "Gorkha is closest to a big peak, with Manaslu and Himalchuli filling the north. Srinagar hill above Tansen has the widest panorama. Bandipur's view is the easiest to enjoy, from a field beside the bazaar."),
    ],
    relatedTreks: ["himalayan-village-tour", "nepal-cultural-tour", "kathmandu-pokhara-tour", "best-of-nepal-tour", "lumbini-tour"],
    tripsNote: "The Village and Cultural tours stay in Bandipur. We can add Gorkha or Tansen as private stops.",
    relatedPosts: ["gorkha-and-manakamana-during-dashain", "kathmandu-to-pokhara-flight-bus-or-car", "nepal-cultural-tour-itineraries", "lumbini-travel-guide", "village-homestays-in-nepal"],
    tags: ["bandipur", "gorkha", "tansen", "hill towns", "culture"],
    meta: {
      title: "Bandipur, Gorkha and Tansen: Nepal's Old Hill Towns",
      description: "Bandipur, Gorkha and Tansen compared: what each hill town is like, how to get there from Kathmandu and Pokhara, and how to link them in one to six days.",
      keywords: "bandipur gorkha tansen, bandipur nepal, gorkha durbar, tansen palpa, rani mahal, nepal hill towns",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "annapurna-region-peak-climbing-compared",
    title: "Climbing in the Annapurna Region: Pisang, Chulu and Tharpu Chuli Compared",
    cluster: GUIDES,
    date: "2027-11-02",
    hero: {
      image: trekImage("chulu-east-peak-climbing", "00-chulu-east-peak"),
      alt: "The snow summit of Chulu East above the Manang valley.",
    },
    excerpt:
      "Everyone knows Island Peak and Mera. The Annapurna region has its own set of 6,000 m climbs, quieter, steeper and mostly in the dry valley of Manang. Heights, grades, camps, permits and the experience you need for each.",
    intro: [
      { p: "Ask about a first Himalayan peak and you'll be told Island or Mera. Both are fine climbs, and both are in the Everest region with a lot of other people. Around Annapurna there's another list, with far fewer names in the summit books." },
      { p: "These peaks ask a little more of you. None is a walk, and one is a serious alpine climb. In return you get a trek through Manang, a crossing of Thorong La, and a good chance of having your mountain to yourselves." },
    ],
    sections: [
      {
        h2: "The Peaks Compared",
        blocks: [
          table(
            ["", "Pisang Peak", "Chulu West", "Chulu East", "Tharpu Chuli", "Singu Chuli"],
            [
              ["Height", "6,091 m", "6,419 m", "6,584 m", "5,663 m", "6,501 m"],
              ["Grade", "PD+", "PD+", "AD−", "PD+", "D"],
              ["Steepest part", "45–50° on the last 300 m", "40–45°", "45–50° ridge, with a cornice", "40–45°", "50–60° ice"],
              ["Base camp", "4,380 m", "4,700 m", "4,900 m", "4,300 m", "4,300 m"],
              ["High camp", "5,400 m", "5,300 m", "5,530 m", "5,000 m", "5,300 m"],
              ["Trip days", "18", "19", "19", "24, both peaks", "24, both peaks"],
              ["Where", "Manang", "Manang", "Manang", "Annapurna Sanctuary", "Annapurna Sanctuary"],
            ],
            "Alpine grades: PD is fairly difficult to start, AD is harder and more exposed, D is difficult.",
          ),
        ],
      },
      {
        h2: "Pisang Peak: The Pyramid Above the Trail",
        blocks: [
          { p: "Pisang is the clean triangle you see from the Annapurna Circuit, above the village of the same name. The climb is direct. A long slope leads to a high camp at 5,400 m, and from there you go up rock and snow to a final 300 m at 45 to 50 degrees, on a fixed rope." },
          { p: `It suits people who've used crampons and a jumar before and would like something steeper than Island Peak. The slope can hold dangerous snow after a storm, and in November 1994 ${source("https://publications.americanalpineclub.org/articles/12199525202", "an avalanche here killed eleven people")}. So we watch the snow carefully, and there's a reserve day on the [[trek:pisang-peak-climbing|Pisang Peak trip]].` },
          fig(
            trekImage("pisang-peak-climbing", "00-chorten-pisang-peak-high-route-trail-between-ghyaru-ngawal-4"),
            "Prayer flags and an old stone wall beside the high trail near Ghyaru, with Pisang Peak behind.",
            "Pisang Peak from the high trail between Ghyaru and Ngawal. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Chulu West and Chulu East: Bigger and Snowier",
        blocks: [
          { p: "The Chulus stand north of Manang, facing the Annapurnas across the valley. [[trek:chulu-west-peak-climbing|Chulu West]] is a proper glacier climb, with crevasses, roped travel and slopes of 40 to 45 degrees. It's an excellent second peak after Mera or Island." },
          { p: "[[trek:chulu-east-peak-climbing|Chulu East]] is higher and a step harder. The way to the top follows a narrow ridge at 45 to 50 degrees, with a cornice hanging over one side, and there you need to be calm and tidy with your feet. High camp is at 5,530 m, so a slow approach through Ngawal matters as much as skill." },
          { p: "A third summit, Chulu Far East at 6,059 m, is easier and also on the permit list. Ask us if you'd like a lower first climb in the same valley." },
          fig(
            trekImage("chulu-west-peak-climbing", "00-chulu-west-peak-base-camp"),
            "A stony high valley with tents, below snow peaks, at Chulu West base camp.",
            "The base camp of Chulu West, at 4,700 m. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Tharpu Chuli and Singu Chuli: Inside the Sanctuary",
        blocks: [
          { p: "These two are in another world, the ring of giants around Annapurna Base Camp. Tharpu Chuli, also called Tent Peak, is the lower one, with some of the best views of any small summit in Nepal. Annapurna I, Hiunchuli, Gangapurna and Machhapuchhre are all round you." },
          { p: "Singu Chuli, or Fluted Peak, is another matter. It's grade D, with ice at 50 to 60 degrees, and one of the hardest climbs ever sold under the name of trekking peak. We ask for real experience at AD level or above, and the [[trek:tharpu-chuli-and-singu-chuli-two-peaks-climbing|two-peak trip]] has an assessment day at base camp. If it isn't right for you, we'll say so, and Tharpu Chuli alone is a fine climb." },
        ],
      },
      {
        h2: "Why Climb Here Instead of Everest?",
        blocks: [
          {
            ul: [
              "<strong>Fewer people.</strong> On Pisang or Chulu you may share the mountain with one other team, or with nobody.",
              "<strong>Better acclimatisation built in.</strong> You drive to 1,860 m and walk up slowly, with no flight to Lukla to wait for.",
              "<strong>A whole trek included.</strong> All three Manang climbs go on over Thorong La to Muktinath, already acclimatised.",
              "<strong>Drier weather.</strong> Manang lies behind the Annapurnas and gets much less rain and snow than the southern side.",
            ],
          },
          { p: "The other side of it is that help is further away. There are no fixed lines waiting for you, so your own Sherpas fix them, and a rescue takes longer than in the Khumbu." },
        ],
      },
      {
        h2: "Permits and Fees",
        blocks: [
          { p: `Under the ${source(DOT_FEES, "Department of Tourism's fee table")} in force since September 2025, a foreign climber pays USD 350 in spring, and USD 175 in autumn, for a peak below 6,500 m. The next band, 6,501 to 6,999 m, is USD 500 and USD 250. Chulu East is above that line and Singu Chuli is right on it.` },
          { p: "Every team also pays the Annapurna conservation permit and a refundable garbage deposit. We handle all of it, and it's included in the trip price. Fees can change again before spring 2028, so we'll confirm the figure when you book. More in [[post:nma-peak-permits-and-fees|peak permits and fees]]." },
        ],
      },
      {
        h2: "When to Climb",
        blocks: [
          { p: "April and May, and October to mid-November. Spring has milder nights and more snow on the ridges, which often makes for easier climbing. Autumn has clearer skies and more bare ice, and it gets very cold at high camp by November." },
          { p: "If you're thinking of spring 2028, now is the time to start. Give yourself five to six months of training, and if you've never used a jumar, take a course or a couple of guided days at home first. Our guide to [[post:fixed-rope-and-jumar-skills-for-nepal-peaks|fixed rope skills]] shows what you should be able to do before you come." },
        ],
      },
      {
        h2: "Which One Is Yours?",
        blocks: [
          {
            ul: [
              "<strong>One peak already, wants steeper:</strong> Pisang.",
              "<strong>Wants real glacier climbing at a moderate grade:</strong> Chulu West.",
              "<strong>Confident on an exposed ridge:</strong> Chulu East.",
              "<strong>Loves the Sanctuary, less worried about 6,000 m:</strong> Tharpu Chuli.",
              "<strong>Experienced alpinist:</strong> Singu Chuli.",
              "<strong>No experience at all:</strong> start with [[trek:yala-peak-climbing|Yala Peak]] in Langtang and come back for these.",
            ],
          },
          { p: "Tell us what you've climbed, honestly and with dates, through the <a href=\"/contact\">contact page</a>. We'd rather give you the right mountain than the one with the best name." },
        ],
      },
    ],
    faqs: [
      faq("Which is the easiest climbing peak in the Annapurna region?", "Of the ones we run, Tharpu Chuli is the lowest and Pisang the shortest trip, both graded PD+. Neither is a beginner's walk. For a first peak with no experience, Yala Peak in Langtang is a better start."),
      faq("Is Pisang Peak harder than Island Peak?", "A little, yes. The final slope is longer, there's no lodge near high camp and you'll have fewer teams around. Climbers who enjoyed the headwall on Island Peak usually do well on it."),
      faq("What is the difference between Chulu West and Chulu East?", "Chulu West is 6,419 m and mainly a glacier climb at 40 to 45 degrees. Chulu East is 6,584 m, with a narrower, steeper ridge and a cornice near the top. East needs more experience."),
      faq("How much is the permit for Chulu West?", "USD 350 per foreign climber in spring and USD 175 in autumn, at the rates in force since September 2025. It's included in our trip price, along with the conservation area permit."),
      faq("Can I climb Chulu or Pisang as part of the Annapurna Circuit?", "Yes, that's how our trips work. You trek in through Pisang and Ngawal, climb the peak, and then cross Thorong La to Muktinath. It takes 18 or 19 days from arrival to departure."),
      faq("Do I need climbing experience for these peaks?", "Yes. You should be able to walk in crampons, use an ice axe, climb a fixed rope with a jumar and abseil. For Singu Chuli you also need experience of steep ice at AD level or above."),
      faq("Which is better, spring or autumn?", "Both work. Spring is milder and usually has better snow. Autumn is clearer and drier, but colder at high camp. The permit costs half as much in autumn."),
      faq("Are there fixed ropes on Pisang and Chulu?", "Only when a team puts them there. Our climbing Sherpas carry and fix the ropes for our own groups."),
    ],
    relatedTreks: ["pisang-peak-climbing", "chulu-west-peak-climbing", "chulu-east-peak-climbing", "tharpu-chuli-and-singu-chuli-two-peaks-climbing", "yala-peak-climbing"],
    tripsNote: "Four climbs around Annapurna, each with training, acclimatisation and reserve days.",
    relatedPosts: ["nma-peak-permits-and-fees", "peak-climbing-in-nepal-beginners-guide", "fixed-rope-and-jumar-skills-for-nepal-peaks", "peak-climbing-gear-list", "glacier-travel-and-crevasse-safety-nepal-peaks", "mera-peak-vs-island-peak"],
    tags: ["peak climbing", "annapurna", "pisang peak", "chulu", "tharpu chuli"],
    meta: {
      title: "Annapurna Region Peak Climbing: Pisang, Chulu, Tharpu Chuli",
      description: "Annapurna region peak climbing compared: Pisang, Chulu West, Chulu East, Tharpu Chuli and Singu Chuli by height, grade, days, permit fee and experience.",
      keywords: "annapurna region peak climbing, pisang peak, chulu west, chulu east, tharpu chuli, singu chuli",
    },
  },
];
