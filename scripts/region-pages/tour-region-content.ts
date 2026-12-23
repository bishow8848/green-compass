/**
 * Guides for the tour and activity region pages that list two or more trips.
 *
 * Written in December 2026 from the trips' own pages, without prices: the
 * comparison table under the cards prints the live ones. Each page is about
 * choosing and booking a trip; the longer background reading stays in the blog
 * articles they link to, so the two do not compete for the same search.
 *
 * scripts/region-pages/seed-region-guides.mts copies them into empty region
 * rows; from then on they are edited in Admin → Regions.
 */
import type { RegionGuide } from "./region-guide";

export const TOUR_REGION_GUIDES: RegionGuide[] = [
  {
    category: "tours",
    slug: "helicopter-tours",
    h1: "Helicopter Tours in Nepal",
    title: "Nepal Helicopter Tours: Everest, Annapurna & Langtang",
    description: "Helicopter tours to Everest, Annapurna Base Camp, Langtang and Muktinath, plus one-way flights from Lukla, Namche and Gorakshep. Compare prices.",
    lead: "Day trips to the high Himalaya, and one-way flights that shorten an Everest trek.",
    body: `
<h2>Which helicopter tour should you choose?</h2>
<p>The <a href="/tours/everest-base-camp-helicopter-tour">Everest Base Camp helicopter tour</a> leaves Kathmandu at first light, lands on Kala Patthar (5,545 m) and stops for breakfast at the Everest View Hotel. It takes about four hours. From Pokhara, the <a href="/tours/annapurna-base-camp-helicopter-tour">Annapurna Base Camp tour</a> is a two-hour round trip that lands inside the Sanctuary at 4,130 m. The <a href="/tours/langtang-helicopter-tour-from-kathmandu">Langtang tour</a> is the quietest of the three.</p>
<p>For pilgrims, there are flights from Pokhara to <a href="/tours/muktinath-helicopter-tour-from-pokhara">Muktinath</a> (3,760 m), and to <a href="/tours/muktinath-damodar-kunda-helicopter-tour">Muktinath and Damodar Kunda</a> (4,890 m) in one morning.</p>
<h2>One-way flights for trekkers</h2>
<p>If you are walking to Everest Base Camp, a helicopter can replace the walk out. <a href="/tours/gorakshep-to-lukla-helicopter-flight">Gorakshep to Lukla</a> takes about 20 minutes and saves four days on foot. You can also fly straight to Kathmandu from <a href="/tours/gorakshep-to-kathmandu-helicopter-flight">Gorakshep</a>, <a href="/tours/namche-to-kathmandu-helicopter-flight">Namche</a> or <a href="/tours/lukla-to-kathmandu-helicopter-flight">Lukla</a>, which helps when the Lukla aeroplanes are grounded.</p>
<h2>Weather and weight</h2>
<p>Flights go early, because cloud builds by late morning. A helicopter cannot lift a full load at 5,000 m, so on the Everest flights passengers are shuttled to the highest landing two or three at a time. October to December and March to May have the clearest skies. Our <a href="/blog/helicopter-tours-in-nepal-guide">guide to helicopter tours</a> covers seats, safety and what to wear.</p>`,
    faqs: [
      { question: "Does the Everest helicopter tour land at base camp?", answer: "It lands on Kala Patthar (5,545 m), the ridge above base camp with the closest view of Everest, and stops at the Everest View Hotel on the way back." },
      { question: "How long is the Annapurna Base Camp helicopter tour?", answer: "About two hours from Pokhara and back, with 10 to 15 minutes on the ground at 4,130 m." },
      { question: "What is the best time for a helicopter tour in Nepal?", answer: "October to December and March to May. Flights leave early in the morning, when the air is clearest and calmest." },
    ],
  },
  {
    category: "tours",
    slug: "nepal-tour-packages",
    h1: "Multi-Day Nepal Tours: 3 to 8 Days",
    title: "Multi-Day Nepal Tours: 3 to 8 Day Itineraries",
    description: "Guided Nepal tours from 3 to 8 days: Kathmandu, Pokhara, Chitwan and Lumbini. Compare itineraries, what is included and prices.",
    lead: "Guided circuits from Kathmandu for travellers who would rather sightsee than trek.",
    body: `
<h2>How many days do you need?</h2>
<p><strong>Three days:</strong> the <a href="/tours/glimpse-of-nepal-tour">Glimpse of Nepal tour</a> stays in the Kathmandu valley, covers its UNESCO monuments properly and adds a night at Nagarkot (2,175 m) for sunrise over the Himalaya.</p>
<p><strong>Five days:</strong> the <a href="/tours/kathmandu-pokhara-tour">Kathmandu and Pokhara tour</a> pairs the old royal squares and stupas with lake and mountain views. For most first visits it is the right shape of trip.</p>
<p><strong>Seven days:</strong> the <a href="/tours/nepal-cultural-tour">Nepal Cultural Tour</a> gives as much time to living traditions as to monuments, including the bronze casters and thangka painters of Patan.</p>
<p><strong>Eight days:</strong> the <a href="/tours/best-of-nepal-tour">Best of Nepal tour</a> is the fullest circuit. It adds wildlife at Chitwan and the birthplace of the Buddha at Lumbini.</p>
<h2>What is included</h2>
<p>Transport, accommodation, guided visits and the entry fees on the itinerary are included. International airport transfers and hotel nights before or after the tour are not, but you can add them when you book. Nothing on these tours goes higher than Nagarkot, so altitude is not a concern.</p>
<h2>When to go</h2>
<p>October to April is best, with dry days and the clearest mountain views from October to December. If you only have a day, see our <a href="/tours/nepal-day-tours">day tours</a>.</p>`,
    faqs: [
      { question: "How many days are enough to visit Nepal?", answer: "Five days cover Kathmandu and Pokhara at a comfortable pace. With eight you can add Chitwan National Park and Lumbini. With three, it is better to stay in the Kathmandu valley." },
      { question: "Are these tours suitable for families and older travellers?", answer: "Yes. They are graded easy, travel mostly by road and stay below 2,200 m. There is some walking and there are steps at the monuments, and your guide sets the pace." },
    ],
  },
  {
    category: "tours",
    slug: "nepal-day-tours",
    h1: "Day Tours in Kathmandu and Pokhara",
    title: "Day Tours in Kathmandu & Pokhara: Sights & Sunrises",
    description: "One-day guided tours from Kathmandu and Pokhara: UNESCO sites, Bhaktapur, Patan, Nagarkot sunrise, Sarangkot and a food walk. Compare prices.",
    lead: "Guided days out for a free day before, between or after your trek.",
    body: `
<h2>Day tours from Kathmandu</h2>
<p>For a first day, the <a href="/tours/kathmandu-day-tour">Kathmandu day tour</a> covers Swayambhunath, Kathmandu Durbar Square, Pashupatinath and Boudhanath. With more energy, the <a href="/tours/seven-world-heritage-kathmandu-day-tour">Seven World Heritage tour</a> visits all seven UNESCO monument zones in one long day.</p>
<p>To slow down, choose one old city: <a href="/tours/bhaktapur-day-tour">Bhaktapur</a> is the best preserved, and <a href="/tours/patan-day-tour">Patan</a> is known for its craftsmen. The <a href="/tours/bungmati-khokana-village-tour">Bungamati and Khokana</a> and <a href="/tours/pharping-dakshinkali-tour">Pharping and Dakshinkali</a> tours go south, where few visitors do. The <a href="/tours/secret-food-tour-in-kathmandu">food tour</a> takes three to four hours in the lanes around Ason.</p>
<h3>Mountain views without a trek</h3>
<p>The <a href="/tours/nagarkot-sunrise-tour">Nagarkot sunrise tour</a> (2,175 m) starts before dawn. The <a href="/tours/chandragiri-cable-car-tour">Chandragiri cable car</a> (2,551 m) needs no early start, and the <a href="/tours/everest-mountain-flight">Everest mountain flight</a> passes the highest peaks in an hour.</p>
<h2>Day tours from Pokhara</h2>
<p>The <a href="/tours/pokhara-day-tour-with-sarangkot-sunrise">Sarangkot sunrise and city tour</a> is the one we suggest first. The <a href="/tours/five-himalayan-viewpoints-tour-from-pokhara">five viewpoints tour</a> shows the Annapurna range from five sides.</p>
<h2>What is included</h2>
<p>The sightseeing tours come with a government-licensed, English-speaking guide. Each tour's page lists its entry fees and transport.</p>`,
    faqs: [
      { question: "Which day tour is best for a first visit to Kathmandu?", answer: "The Kathmandu day tour, which visits Swayambhunath, Kathmandu Durbar Square, Pashupatinath and Boudhanath. Boudhanath comes last, at dusk, when the local Tibetan community walks around the stupa." },
      { question: "Can I see Mount Everest on a day trip?", answer: "Yes. The one-hour Everest mountain flight from Kathmandu gives the closest view. On a clear morning Everest can also be seen far to the east from Nagarkot and Chandragiri." },
    ],
  },
  {
    category: "tours",
    slug: "pilgrimage-tours",
    h1: "Pilgrimage Tours in Nepal",
    title: "Nepal Pilgrimage Tours: Muktinath, Lumbini & More",
    description: "Hindu and Buddhist pilgrimage tours in Nepal: Muktinath, Pashupatinath, Janakpur, Gosainkunda and Lumbini. Compare days, routes and prices.",
    lead: "Hindu and Buddhist journeys with time for darshan, puja and prayer.",
    body: `
<h2>Hindu pilgrimages</h2>
<p>The <a href="/tours/muktinath-pilgrimage-tour">Muktinath pilgrimage</a> takes four days by road and air, with a night at Jomsom to help you adjust before the temple at 3,760 m. There is time for the 108 water spouts, the two Mukti Kunda pools and the Jwala Mai shrine. The <a href="/tours/hindu-pilgrimage-tour">Hindu pilgrimage tour</a> takes eight days and joins Pashupatinath, Janakpur, Barahakshetra, Devghat and Muktinath in one journey.</p>
<p>The <a href="/tours/gosainkunda-holy-tour">Gosainkunda tour</a> is different: you walk. The sacred lakes lie at 4,380 m, two days on foot above Dhunche, and the altitude is real. The great festival there is Janai Purnima, in August.</p>
<h2>Buddhist pilgrimages</h2>
<p>The <a href="/tours/lumbini-tour">Lumbini tour</a> spends three days at the birthplace of the Buddha, with the Maya Devi Temple, the monastic zone and Tilaurakot, the palace site where he grew up. The <a href="/tours/buddhist-pilgrimage-tour-nepal">Buddhist pilgrimage tour</a> takes six days and adds Swayambhunath, Boudhanath and Namobuddha. For background, read our <a href="/blog/lumbini-travel-guide">Lumbini travel guide</a>.</p>
<h2>Shorter on time?</h2>
<p>A helicopter reaches <a href="/tours/muktinath-helicopter-tour-from-pokhara">Muktinath from Pokhara</a> and returns the same day.</p>`,
    faqs: [
      { question: "Can older travellers visit Muktinath?", answer: "Many do. Our four-day tour travels by road and air and spends a night at Jomsom (2,720 m) first. The temple stands at 3,760 m, so anyone with a heart or lung condition should ask their doctor before booking." },
      { question: "When is the best time for a pilgrimage in Nepal?", answer: "October to March for Lumbini, Janakpur and the Kathmandu valley. Muktinath is best in October and November or from March to May. Gosainkunda's main festival, Janai Purnima, falls in August." },
    ],
  },
  {
    category: "tours",
    slug: "nepal-village-tours",
    h1: "Village Tours and Homestays in Nepal",
    title: "Nepal Village Tours & Homestays: Ghalegaun & Sirubari",
    description: "Stay with Gurung and Magar families in Ghalegaun, Ghanpokhara and Sirubari. Village homestay tours of 3 to 6 days with a local guide.",
    lead: "Stay with local families in the hill villages below the Annapurna range.",
    body: `
<h2>What a village tour is like</h2>
<p>You sleep in a family's house, eat what they eat and spend the days walking between fields, workshops and viewpoints. The rooms are simple and clean, and the visit pays the village directly. These trips travel by road and involve only short walks, so they suit families and anyone who wants more than a tour-bus view of hill life.</p>
<h2>Which village?</h2>
<p><a href="/tours/sirubari-village-tour">Sirubari</a> is a Magar village in Syangja, two and a half hours from Pokhara, and has been an organised homestay village since 1997. The tour takes three days.</p>
<p><a href="/tours/ghalegaun-ghanpokhara-village-tour">Ghalegaun and Ghanpokhara</a> are Gurung villages an hour apart on a ridge in Lamjung at about 2,100 m, facing the whole Annapurna range. Families host guests in turn, and the income goes through a community fund. This tour takes four days.</p>
<p>The <a href="/tours/himalayan-village-tour">Himalayan Village Tour</a> takes six days and joins Ghalegaun, the restored Newar town of Bandipur and Sirubari, so that you see how different neighbouring communities can be.</p>
<h2>When to go</h2>
<p>October to April. Autumn brings the rice harvest and the clearest mountains, and winter nights on the ridges are cold, so bring a warm layer.</p>`,
    faqs: [
      { question: "What are the homestays like?", answer: "They are family homes with simple, clean rooms and home-cooked meals, usually dal bhat with vegetables from the garden. Do not expect hotel facilities; the point is to spend time with the family." },
      { question: "Do I need to be fit for a village tour?", answer: "No special fitness is needed. You travel by road, and the walks around and between the villages are short and can be adjusted to suit you." },
    ],
  },
  {
    category: "tours",
    slug: "adventure-activities",
    h1: "Adventure Day Trips from Pokhara and Kathmandu",
    title: "Pokhara Adventure Day Trips: Paragliding, Zipline & Rafting",
    description: "Paragliding, zipline, bungee, ultralight flights, ATV rides and river rafting from Pokhara and Kathmandu. Compare trips and prices.",
    lead: "Paragliding, ziplines, rafting and more, most of them a short drive from Lakeside.",
    body: `
<h2>In the air above Pokhara</h2>
<p>A tandem <a href="/tours/paragliding-in-pokhara">paragliding flight</a> from Sarangkot (1,592 m) lasts 25 to 35 minutes and needs no experience. The <a href="/tours/ultra-light-flight-in-pokhara">ultralight</a> is a two-seat open aircraft, with flights of 15, 30 or 60 minutes. The <a href="/tours/zipline-in-pokhara-zip-flyer">Zip Flyer</a> drops 600 m over 1.8 km and is over in about two minutes, and the <a href="/tours/bungee-jumping-in-pokhara">tower bungee</a> at Hemja is 70 m high.</p>
<h2>On the ground and on the water</h2>
<p>The <a href="/tours/atv-adventure-tour-in-pokhara">ATV tour</a> follows farm tracks and riverbeds around Hemja, with a practice loop first. <a href="/tours/seti-river-rafting-in-pokhara">Rafting on the Seti</a> is the gentlest option, with class II and III rapids and long calm stretches where you can swim.</p>
<p>The <a href="/tours/trishuli-river-rafting-1-day">Trishuli</a> runs beside the highway between Kathmandu and Pokhara, so a day's rafting fits into the transfer between the two cities. The <a href="/tours/trishuli-river-rafting-2-days">two-day trip</a> adds a night camping on a river beach.</p>
<h2>Bigger rivers and higher jumps</h2>
<p>For harder water, see <a href="/activities/rafting-in-nepal">multi-day rafting</a>. For the highest jumps, see <a href="/activities/bungee-jump-in-nepal">bungee jumping at Kushma and the Bhote Koshi</a>.</p>`,
    faqs: [
      { question: "Which adventure activity in Pokhara is best for beginners?", answer: "Tandem paragliding and rafting on the Seti. The pilot does the flying, the river is mostly calm with class II and III rapids, and neither needs previous experience." },
      { question: "What is the best time of year?", answer: "September to November and February to April. The air is clear for flying, and the rivers have settled after the monsoon." },
    ],
  },
  {
    category: "tours",
    slug: "wildlife-tours",
    h1: "Chitwan and Bardia Wildlife Tours",
    title: "Chitwan & Bardia Wildlife Tours from Kathmandu",
    description: "Chitwan in 3 days for rhinos, or Bardia in 5 days for a real chance of a tiger. Lodge, meals, park permits and naturalist guide included.",
    lead: "Lodge-based safaris from Kathmandu, with meals, park permits and a naturalist guide.",
    body: `
<h2>Chitwan or Bardia?</h2>
<p><strong>Choose <a href="/tours/chitwan-national-park-tour-3-days">Chitwan</a></strong> if you have three days and want to see rhinos. It was Nepal's first national park, is a UNESCO World Heritage Site, and holds around 700 greater one-horned rhinoceros. You take a jeep safari, a guided walk and a dugout canoe down the Rapti past basking crocodiles.</p>
<p><strong>Choose <a href="/tours/bardia-jungle-safari-tour-5-days">Bardia</a></strong> if you have five days and are hoping for a tiger. It is larger, wilder and far quieter. The tour gives you three full days inside the park, because seeing a tiger depends on patience: long hours at river crossings and watchtowers.</p>
<p>No one can promise a sighting in either park. More days and an early start are what improve your chances.</p>
<h2>What is included</h2>
<p>Both tours start and end in Kathmandu and include the lodge, all meals during your stay, park permits and activity fees, and a government-licensed naturalist.</p>
<h2>When to go</h2>
<p>October to March is comfortable. From about February the tall grass has been cut or burned and animals are easier to see, while April is hot. If you only have two or three days, see our <a href="/activities/jungle-safari-in-nepal">short jungle safaris</a>, or read more about <a href="/blog/chitwan-national-park-guide">Chitwan</a> and <a href="/blog/bardia-national-park-guide">Bardia</a>.</p>`,
    faqs: [
      { question: "Is Chitwan or Bardia better for seeing tigers?", answer: "Bardia. It has fewer visitors, and our five-day tour spends three full days in the park. In Chitwan you are much more likely to see rhinos than tigers." },
      { question: "How do you get to Chitwan and Bardia from Kathmandu?", answer: "By road to Chitwan. Bardia is in the far west of the country, so you fly to Nepalgunj and drive on to the park from there. Each tour's page gives the day-by-day transport." },
    ],
  },
  {
    category: "tours",
    slug: "photography-tour",
    h1: "Photography Tours in Nepal",
    title: "Nepal Photography Tours: Himalaya, Mustang & Kathmandu",
    description: "Photography tours timed for the light: Kathmandu in a day, Annapurna sunrises in 5 days, Nepal in 8 and Upper Mustang by jeep in 9.",
    lead: "Itineraries planned around sunrise and last light, with a guide used to working with photographers.",
    body: `
<h2>Four tours, by time and subject</h2>
<p><strong>One day:</strong> the <a href="/tours/kathmandu-photography-tour">Kathmandu tour</a> starts in the dark at Boudhanath for the butter lamps, moves to Pashupatinath while the sun is low, spends midday in Patan's shaded courtyards and ends in Bhaktapur as the brick turns copper.</p>
<p><strong>Five days:</strong> the <a href="/tours/annapurna-photography-tour">Annapurna tour</a> gives four mornings to sunrise on the mountains from different places, including Sarangkot and the Gurung village of Ghandruk.</p>
<p><strong>Eight days:</strong> the <a href="/tours/nepal-photography-tour">Nepal tour</a> mixes the temples of the Kathmandu valley with Himalayan sunrises from Nagarkot and Bandipur.</p>
<p><strong>Nine days:</strong> the <a href="/tours/upper-mustang-photography-tour">Upper Mustang tour</a> goes by jeep to Lo Manthang (3,840 m), through ochre cliffs, cave dwellings and whitewashed villages. Your equipment travels with you, and the vehicle stops where the light is good.</p>
<h2>When to go</h2>
<p>October to December has the clearest air for mountains. Mustang lies in the rain shadow and works from March to November, including the summer months when the rest of the country is under cloud. For festival pictures, see our notes on photographing <a href="/blog/photographing-dashain-in-nepal">Dashain</a> and <a href="/blog/photographing-tihar-in-nepal">Tihar</a>.</p>
<h2>Good to know</h2>
<p>Ask before photographing people, and never photograph a cremation closely. Drones need official permission in Nepal, so tell us early if you hope to bring one.</p>`,
    faqs: [
      { question: "Do I need a professional camera?", answer: "No. The tours are planned around light and access, which help with any camera, including a phone. Bring spare batteries, because cold mornings drain them quickly." },
      { question: "Which tour is best for mountain photography?", answer: "The five-day Annapurna tour, which spends four mornings on sunrise views of the range. For desert landscapes and old monasteries, choose Upper Mustang." },
    ],
  },
  {
    category: "tours",
    slug: "honeymoon-tour",
    h1: "Nepal Honeymoon Tours",
    title: "Nepal Honeymoon Tours: Kathmandu, Pokhara & Chitwan",
    description: "Private honeymoon tours of 6 and 7 days: Kathmandu, a lakeside stay in Pokhara and a Chitwan safari, in four-star or five-star hotels.",
    lead: "Private tours for two, with a lake, the Himalaya and a safari in one week.",
    body: `
<h2>Two ways to do it</h2>
<p>Both tours visit the same three places: the temples and old squares of Kathmandu, the lake and mountains of Pokhara, and the jungle of Chitwan National Park. Both are private, with your own guide and car. The difference is the pace and the hotels.</p>
<p>The <a href="/tours/nepal-honeymoon-tour">Nepal Honeymoon Tour</a> takes six days, with two nights at each stop and four-star hotels with a double bed guaranteed. Two flights replace the longest drives. In Pokhara there is a Sarangkot sunrise and a candle-lit dinner.</p>
<p>The <a href="/tours/luxury-nepal-honeymoon-tour">Luxury Honeymoon Tour</a> takes seven days in five-star rooms. It opens with a dawn mountain flight to Everest, spends three nights at a resort above Pokhara with a couple's spa treatment and a full free day, and makes the boat and the safari jeep private too.</p>
<h2>When to go</h2>
<p>October to April. October and November have the clearest mountain views, and December to February is quieter, with cool evenings and mild days in Pokhara and Chitwan.</p>
<h2>Making it yours</h2>
<p>Tell us your dates and what you enjoy. Couples often add a <a href="/tours/paragliding-in-pokhara">tandem paragliding flight</a>, an <a href="/tours/annapurna-base-camp-helicopter-tour">Annapurna Base Camp helicopter tour</a> or a short walk such as the <a href="/treks/poonhill-trek">Poon Hill trek</a>.</p>`,
    faqs: [
      { question: "Is Nepal a good place for a honeymoon?", answer: "Yes, if you like variety. In six or seven days you can see old temples, stay by a lake below the Himalaya and go on safari, without trekking or sleeping at high altitude." },
      { question: "What is the difference between the two honeymoon tours?", answer: "The standard tour takes six days in four-star hotels. The luxury tour takes seven days in five-star hotels, with a mountain flight to Everest, a spa treatment, a free day in Pokhara and a private boat and safari jeep." },
    ],
  },
  {
    category: "activities",
    slug: "jungle-safari-in-nepal",
    h1: "Short Jungle Safaris in Nepal",
    title: "Short Nepal Jungle Safaris: Chitwan, Bardia, Koshi Tappu",
    description: "Two- and three-day jungle safaris: Chitwan for rhinos, Bardia for tigers and Koshi Tappu for wild buffalo and birds. Compare trips and prices.",
    lead: "Two or three days in the jungle, to fit around a trek or a city stay.",
    body: `
<h2>Three parks, three reasons to go</h2>
<p>The <a href="/activities/1-night-2-days-chitwan-trip">two-day Chitwan trip</a> fits between Kathmandu and Pokhara, or into the last days before a flight home. You get a dawn canoe on the Rapti, a jungle walk, a jeep safari and an evening of Tharu culture. It is enough time to see rhino, deer, crocodiles and many birds, but not to look seriously for a tiger.</p>
<p>The <a href="/activities/2-night-3-days-bardia-tour">three-day Bardia trip</a> is the shortest version worth doing of Nepal's best park for tigers. It allows one full day and two half days, with a jeep safari, a river trip and a guided walk.</p>
<p><a href="/activities/koshi-tappu-wildlife-reserve-tour">Koshi Tappu</a>, in the far east, is a wetland with no tigers at all. People come for the last wild water buffalo in Nepal, for river dolphins and gharial, and for more than five hundred species of birds.</p>
<h2>When to go</h2>
<p>October to March, and November to March for Koshi Tappu, when the migratory birds are there. Mornings on the river are cold in January, so bring a warm layer.</p>
<h2>Longer trips</h2>
<p>If wildlife is the main reason for your visit, take our <a href="/tours/wildlife-tours">Chitwan and Bardia tours from Kathmandu</a>, which give you more time in the park. Our <a href="/blog/jungle-safari-in-nepal-guide">jungle safari guide</a> compares the parks in more depth.</p>`,
    faqs: [
      { question: "Is a two-day Chitwan safari enough?", answer: "It is enough for one jeep safari, a canoe trip and a jungle walk, and most visitors see rhinos. To look for a tiger, allow at least three days in Bardia, or five for a better chance." },
      { question: "Is it safe to walk in the jungle?", answer: "Walks are led by licensed park guides who know how the animals behave, and you are briefed before you set out. Follow the guide's instructions, stay together and wear dull colours." },
    ],
  },
  {
    category: "activities",
    slug: "rafting-in-nepal",
    h1: "Multi-Day Rafting Trips in Nepal",
    title: "Nepal Rafting Trips: Kali Gandaki, Marsyangdi, Bhote Koshi",
    description: "Two- to four-day rafting trips on the Bhote Koshi, Kali Gandaki and Marsyangdi, with rapids up to class IV+. Compare days, difficulty and prices.",
    lead: "Two to four days of white water, with nights on river beaches.",
    body: `
<h2>Choosing a river</h2>
<p><strong><a href="/activities/rafting-in-kali-gandaki-river">Kali Gandaki</a>, three days.</strong> Class III and IV water through a remote gorge with no road beside it, and two nights camping on white sand beaches. It is the best step up if you have already rafted an easier river such as the Trishuli.</p>
<p><strong><a href="/activities/rafting-in-bhote-koshi-river">Bhote Koshi</a>, two days.</strong> The steepest river rafted commercially in Nepal, about three hours from Kathmandu. Its class IV and IV+ rapids follow one another with little rest.</p>
<p><strong><a href="/activities/rafting-in-marsyangdi-river">Marsyangdi</a>, four days.</strong> Steep, technical and continuous, at class IV and IV+. This is a river for people with rafting experience, not for beginners, and swimming a rapid is a real possibility.</p>
<h2>When to go</h2>
<p>October to early December and March to May. Water is highest just after the monsoon, in September and early October, and drops through the winter. We do not recommend these rivers during the monsoon, from June to August.</p>
<h2>First time on a raft?</h2>
<p>Start with a <a href="/tours/trishuli-river-rafting-1-day">day on the Trishuli</a> or the gentle <a href="/tours/seti-river-rafting-in-pokhara">Seti near Pokhara</a>. Our <a href="/blog/rafting-in-nepal-rivers-compared">comparison of Nepal's rafting rivers</a> covers all of them side by side.</p>`,
    faqs: [
      { question: "Do I need experience to go rafting in Nepal?", answer: "Not for the Trishuli or the Seti. The Kali Gandaki is best once you have rafted an easier river, and for the Marsyangdi you should already have experience of class IV water." },
      { question: "Do I need to be able to swim?", answer: "You should be comfortable in water for the class IV rivers, where falling in is possible. Everyone wears a life jacket and helmet, and the guides explain what to do before the first rapid." },
    ],
  },
  {
    category: "activities",
    slug: "bungee-jump-in-nepal",
    h1: "Bungee Jumping in Nepal: Kushma and Bhote Koshi",
    title: "Bungee Jumping in Nepal: Kushma (228 m) & Bhote Koshi",
    description: "Jump 228 m at Kushma, two hours from Pokhara, or 160 m at the Bhote Koshi, three hours from Kathmandu. Compare both bungee trips and prices.",
    lead: "Two bridge jumps: one near Pokhara, one near Kathmandu.",
    body: `
<h2>Kushma or Bhote Koshi?</h2>
<p><strong><a href="/activities/bungee-jump-in-kushma">Kushma</a></strong> is the higher of the two. You jump 228 m from a suspension bridge over the Kali Gandaki gorge, about two hours west of Pokhara. The same site has a giant swing and a long zip line, so one day can cover all three.</p>
<p><strong><a href="/activities/bungee-jump-in-bhote-koshi">Bhote Koshi</a></strong> is Nepal's original jump: 160 m from a bridge built for the purpose, about three hours north-east of Kathmandu. It makes a full day out, and many people combine it with <a href="/activities/rafting-in-bhote-koshi-river">rafting on the same river</a>.</p>
<p>The choice usually depends on where you are staying. If you are in Pokhara and want something smaller first, the <a href="/tours/bungee-jumping-in-pokhara">70 m tower bungee</a> at Hemja is half an hour from Lakeside.</p>
<h2>Before you jump</h2>
<p>Operators weigh every jumper and set the cord to match. Tell the crew about any heart, back, eye or joint problem, high blood pressure, recent surgery or pregnancy: these usually mean you should not jump. Wear closed shoes and clothes that will not ride up, and empty your pockets.</p>
<h2>When to go</h2>
<p>Both sites run from September to June, with the driest, clearest days from October to April. Our article on <a href="/blog/bungee-and-zip-flyer-in-nepal">bungee and zip lines in Nepal</a> has more on what to expect.</p>`,
    faqs: [
      { question: "Which is the highest bungee jump in Nepal?", answer: "Kushma, at 228 m. The Bhote Koshi jump is 160 m and the tower at Hemja in Pokhara is 70 m." },
      { question: "Who should not bungee jump?", answer: "Anyone who is pregnant, or who has a heart condition, high blood pressure, epilepsy, a back or eye problem or recent surgery. The operator also sets age and weight limits, so ask us before booking if you are unsure." },
    ],
  },
  {
    category: "activities",
    slug: "paragliding-in-nepal",
    h1: "Paragliding in Nepal: Cross-Country and Parahawking",
    title: "Cross-Country Paragliding & Parahawking in Pokhara",
    description: "Longer tandem flights from Sarangkot: cross-country paragliding for one to three hours, and parahawking beside a trained bird. Compare prices.",
    lead: "Two special tandem flights from Sarangkot, above Phewa Lake and Pokhara.",
    body: `
<h2>Beyond the standard tandem flight</h2>
<p>Most visitors take the 25 to 35 minute <a href="/tours/paragliding-in-pokhara">standard tandem flight</a>, which is the right choice for a first time in the air. The two flights on this page are for people who want something more. Both are tandem flights with a licensed pilot, so you still need no experience.</p>
<p><a href="/activities/cross-country-paragliding-in-pokhara"><strong>Cross-country paragliding</strong></a> lasts one to three hours. The pilot works the warm rising air along the ridge from Sarangkot, climbs as high as 3,000 m and lands wherever the day allows, sometimes 30 km or more from the start. Dress warmly: it is much colder up there than beside the lake.</p>
<p><a href="/activities/parahawking-in-pokhara"><strong>Parahawking</strong></a> means flying beside a trained bird of prey, which finds the rising air and leads the wing into it, then lands on your gloved hand for food. It began as a project to draw attention to Nepal's disappearing vultures.</p>
<h2>When to fly</h2>
<p>October to April for cross-country flights and November to March for parahawking. The best conditions usually come from mid-morning, once the sun has warmed the hillsides. Wind and cloud decide whether a flight goes, so plan it early in your stay and keep a spare day.</p>`,
    faqs: [
      { question: "Do I need experience for a cross-country paragliding flight?", answer: "No. You fly in tandem with a licensed pilot. You need to be able to run a few steps for take-off and be comfortable in the air for an hour or more; if you get motion sickness, choose the shorter standard flight." },
      { question: "How long is a cross-country flight?", answer: "Between one and three hours, depending on the conditions on the day. A standard tandem flight lasts 25 to 35 minutes." },
    ],
  },
  {
    category: "activities",
    slug: "bird-watching-in-nepal",
    h1: "Bird Watching Tours in Nepal",
    title: "Bird Watching Tours in Nepal: Chitwan, Pokhara, Phulchowki",
    description: "Guided birding trips of 1 to 3 days: Chitwan's grassland and forest, Pokhara's lakes and Phulchowki above Kathmandu. Compare trips and prices.",
    lead: "Guided birding from lowland jungle to cloud forest, in one to three days.",
    body: `
<h2>Where to go</h2>
<p><strong><a href="/activities/bird-watching-in-chitwan-national-park">Chitwan National Park</a>, three days.</strong> More than six hundred species have been recorded here, about two-thirds of Nepal's list. With a specialist guide you cover riverine forest, sal forest, tall grassland and oxbow lakes, looking for birds such as the Bengal florican and the giant hornbill.</p>
<p><strong><a href="/activities/bird-watching-in-pokhara-lakes">Pokhara's lakes</a>, two days.</strong> This is the most comfortable birding in the country. You explore Phewa, Begnas and Rupa lakes by boat and on foot, then the marshes at Pame and the forest ridges above, with around 480 species recorded in the valley.</p>
<p><strong><a href="/activities/bird-watching-in-kathmandu-valley">Phulchowki</a>, one day.</strong> The highest hill on the Kathmandu valley rim (2,782 m) has a road that climbs from subtropical forest to oak and rhododendron. About three hundred species have been recorded on this one hill, a short drive from the city.</p>
<h2>When to go</h2>
<p>November to April in Chitwan and Pokhara, when winter visitors are present and the vegetation is lower. Phulchowki is best from February to April and from October to December.</p>
<h2>For serious birders</h2>
<p><a href="/activities/koshi-tappu-wildlife-reserve-tour">Koshi Tappu</a>, on the eastern plains, is the finest wetland for birds in Nepal. Our <a href="/blog/bird-watching-in-nepal-guide">bird watching guide</a> lists what to look for in each place.</p>`,
    faqs: [
      { question: "What is the best place for bird watching in Nepal?", answer: "Chitwan for the widest range of species and Koshi Tappu for wetland and migratory birds. If you only have a day in Kathmandu, go to Phulchowki." },
      { question: "Do I need to bring binoculars?", answer: "Bring your own if you can, ideally 8x42 or similar. Tell us before the trip if you do not have a pair, and we will say whether the guide can lend you one." },
    ],
  },
];
