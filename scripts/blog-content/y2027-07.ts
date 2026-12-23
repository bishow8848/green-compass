import type { BlogContent } from "./build";
import { trekImage } from "./images";
import { GUIDES, SEASONAL, faq, fig, table } from "./y2027-kit";

/** 2027 series, 22 June to 13 July: climbing training, August festivals, September trails, Pokhara in the rain. */
export const y2027P07: BlogContent[] = [
  // ──────────────────────────────────────────────────────────────────
  {
    slug: "how-to-train-for-a-trekking-peak-in-nepal",
    title: "How to Train for a Trekking Peak: A 16-Week Plan for Island, Mera and Lobuche",
    cluster: GUIDES,
    date: "2027-06-22",
    hero: {
      image: trekImage("mera-and-island-peak-climbing", "00-chhukung-ri-148-imja-tse-imja-tsho-berge-2007-gje"),
      alt: "Island Peak and the glaciers around it, seen from Chhukung Ri.",
    },
    excerpt:
      "Summit day on a 6,000 m peak is ten to fifteen hours long, in the cold, on tired legs. This 16-week plan builds the endurance, leg strength and rope skills you need for Island Peak, Mera Peak or Lobuche East, and tells you how to know if you are ready.",
    intro: [
      { p: "Sixteen weeks from today is the second week of October, when the autumn climbing season reaches its best. If you have booked Island Peak, Mera Peak or Lobuche East for this autumn, start this week." },
      { p: "You don't have to be an athlete. You do have to be able to walk uphill slowly for a very long time, two weeks into a trip, and then concentrate on a rope. That is a specific kind of fitness, and it responds well to a simple plan." },
    ],
    sections: [
      {
        h2: "What You Are Training For",
        blocks: [
          table(
            ["", "Mera Peak, 6,476 m", "Island Peak, 6,189 m", "Lobuche East, 6,119 m"],
            [
              ["Summit day", "8 to 11 hours", "12 to 15 hours from base camp", "9 to 12 hours"],
              ["Main demand", "Endurance and altitude", "Endurance, then a steep rope section", "Hours on fixed rope"],
              ["Leg strength", "High", "High", "Very high"],
              ["Upper body", "Moderate", "Moderate, for the jumar", "High"],
              ["Rope skills", "Walking roped together", "Jumar and abseil", "Jumar and abseil, for longer"],
            ],
          ),
          { p: "Notice what isn't on the list: speed. Nobody runs up a Himalayan peak. The person who does best is usually the one who could go on at the same dull pace all day." },
        ],
      },
      {
        h2: "Where You Should Be Before Week 1",
        blocks: [
          {
            ul: [
              "You can walk three hours on hilly ground without needing the next day off.",
              "You have no injury that hurts going downstairs.",
              "You have had a medical check, especially if you are over 45 or take regular medicine.",
              "You can give four to five sessions a week, one of them long.",
            ],
          },
          { p: "If that isn't you yet, take our [[post:how-to-train-for-a-nepal-trek|12-week trekking plan]] first and climb in spring. There is no shame in it, and you'll enjoy the climb more." },
        ],
      },
      {
        h2: "The 16-Week Plan",
        blocks: [
          table(
            ["Weeks", "Long day (weekend)", "Two endurance sessions", "Two strength sessions"],
            [
              ["1 to 4: Base", "3 to 4 hours on hills, 5 kg pack", "45 to 60 minutes easy: run, cycle or brisk uphill walk", "Squats, lunges, step-ups, planks. Light weights, good form"],
              ["5 to 8: Build", "5 to 6 hours, 8 kg pack, 800 m of climbing", "One easy hour, one session of hill repeats", "Heavier step-ups with a pack, single-leg work, rowing or pull-downs"],
              ["9 to 12: Load", "6 to 8 hours, 10 to 12 kg, over 1,000 m of climbing", "One easy 75 minutes, one stair session of 45 minutes", "Step-ups with 12 to 15 kg, calf raises, grip and shoulder work"],
              ["13 to 14: Peak", "Back-to-back days: 7 hours, then 5", "One easy hour, one short stair session", "One session only, keeping weights moderate"],
              ["15 to 16: Taper", "3 hours, then nothing hard", "Two easy 40-minute sessions", "None. Stretch and sleep"],
            ],
            "Every fourth week, cut the total by a third to recover.",
          ),
          { p: "Most of the endurance work should be easy enough to talk in full sentences. That feels too slow, and it's what builds the engine you need at altitude. Keep the hard efforts to one session a week." },
        ],
      },
      {
        h2: "No Hills? Do This",
        blocks: [
          {
            ul: [
              "<strong>Stairs.</strong> A tall building, a stadium or a stair machine with a loaded pack. Forty-five minutes is worth more than two flat hours.",
              "<strong>A treadmill</strong> at 12 to 15 percent, slow, with a pack.",
              "<strong>Step-ups.</strong> A knee-high box, 500 to 1,000 steps with weight, twice a week. Boring and extremely effective.",
              "<strong>Carry water up and pour it out at the top.</strong> It saves your knees on the way down while you are building strength.",
            ],
          },
          { p: "In the last six weeks, practise going down with weight as well. Descending is where knees and concentration fail." },
        ],
      },
      {
        h2: "Rope Skills to Learn at Home",
        blocks: [
          { p: "We teach and check everything at base camp, but nobody learns well at 5,000 m with cold hands. A weekend course, or a few evenings with a climbing friend, changes your summit day." },
          {
            ol: [
              "<strong>Put on a harness and crampons</strong> in gloves, in the dark.",
              "<strong>Climb a fixed rope with a jumar</strong>, and move it past an anchor without ever being unclipped.",
              "<strong>Abseil</strong> with a figure-of-eight or belay device, with a safety backup.",
              "<strong>Walk in crampons</strong> on slopes of 30 to 45 degrees, facing out and facing in.",
              "<strong>Stop a slide</strong> with an ice axe.",
            ],
          },
          { p: "Our article on [[post:fixed-rope-and-jumar-skills-for-nepal-peaks|fixed rope and jumar skills]] breaks each one down. A staircase, a rope and a harness are enough to practise most of it." },
          fig(
            trekImage("island-peak-climbing", "04-chhukung-to-imja-tse-camp-24-nuptse-imja-tse-2007-gje"),
            "The valley between Chhukung and Island Peak base camp with high peaks around it.",
            "The walk from Chhukung to Island Peak base camp. By this point your training is done, and pace is everything. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Training Your Head and Your Kit",
        blocks: [
          {
            ul: [
              "<strong>Start one long day at three in the morning,</strong> by headtorch, with a breakfast you don't want.",
              "<strong>Go out in bad weather</strong> at least twice.",
              "<strong>Wear your climbing boots,</strong> if you own them, on several long walks. Blisters end more climbs than fitness does. If you're hiring boots in Kathmandu, break in your trekking boots instead.",
              "<strong>Practise eating and drinking on the move.</strong> 200 calories an hour, whether hungry or not.",
              "<strong>Do one day with your full summit pack:</strong> 6 to 8 kg with water, down jacket, harness and food.",
            ],
          },
        ],
      },
      {
        h2: "What Training Can't Do",
        blocks: [
          { p: "It can't acclimatise you. Fit people get altitude sickness as often as unfit ones, and sometimes worse, because they walk too fast on the first days. That part is taken care of by the itinerary: 18 days for [[trek:island-peak-climbing|Island Peak]], [[trek:mera-peak-climbing|Mera Peak]] or [[trek:lobuche-east-peak-climbing|Lobuche East]], with rest days and spare days built in. Read our guide to [[post:altitude-sickness-in-nepal-prevention-and-treatment|altitude sickness]] and be the slowest walker in the group for the first week." },
          { p: "Low-oxygen tents and masks have a place for some people. They are expensive, and they do not replace time on hills." },
        ],
      },
      {
        h2: "Are You Ready? A Test in Week 13",
        blocks: [
          { p: "Pick one hard day. If you can do the following and feel human the next morning, you're ready for Island Peak or Mera." },
          {
            ul: [
              "Climb 1,200 to 1,400 m in a day, with a 10 kg pack, in seven to eight hours including the descent.",
              "Walk for four hours the next day.",
              "Set up your harness, jumar and abseil device in gloves, without help, in under five minutes.",
            ],
          },
          { p: "For Lobuche East, add an hour of rope work at the end of the first day. If the test goes badly, talk to us early. There are gentler choices, such as [[trek:yala-peak-climbing|Yala Peak]], and changing plans in September is far easier than on the mountain. The <a href=\"/contact\">contact page</a> reaches our climbing team." },
        ],
      },
    ],
    faqs: [
      faq("How long does it take to train for Island Peak?", "About 16 weeks for someone who already walks regularly. If you're starting from little fitness, allow six months or more."),
      faq("How fit do you need to be for Mera Peak?", "Fit enough to walk uphill for eight to ten hours with a pack of about 8 kg, after two weeks of trekking. Mera asks for endurance more than technique."),
      faq("Do I need climbing experience before Island Peak?", "It isn't compulsory, but you should be comfortable with a harness, a jumar and an abseil before you arrive. A weekend course is enough for most fit people."),
      faq("Is running good training for peak climbing?", "It helps your general endurance. Walking uphill with weight is much closer to what you will do, so make that the centre of the plan."),
      faq("How heavy should my training pack be?", "Build from 5 kg to 10 or 12 kg over three months. On the mountain you'll carry 6 to 8 kg on summit day, and porters carry the rest on the approach."),
      faq("Can I train for a 6,000 m peak in a flat city?", "Yes. Use stairs, a steep treadmill and weighted step-ups, and travel to real hills for at least three or four long days in the second half of the plan."),
      faq("Does fitness prevent altitude sickness?", "No. Acclimatisation depends on time and a slow pace. Fitness does help you recover each night and cope with the length of summit day."),
      faq("Am I too old to climb a trekking peak?", "Age alone rarely decides it. Many people climb in their fifties and sixties. Have a medical check, allow a longer build-up and choose an itinerary with extra rest days."),
    ],
    relatedTreks: ["island-peak-climbing", "mera-peak-climbing", "lobuche-east-peak-climbing", "yala-peak-climbing", "mera-and-island-peak-climbing"],
    tripsNote: "The climbs this plan prepares you for.",
    relatedPosts: ["how-to-train-for-a-nepal-trek", "fixed-rope-and-jumar-skills-for-nepal-peaks", "mera-peak-vs-island-peak", "lobuche-east-vs-island-peak", "peak-climbing-gear-list", "glacier-travel-and-crevasse-safety-nepal-peaks"],
    tags: ["training", "island peak", "mera peak", "lobuche east", "fitness", "peak climbing"],
    meta: {
      title: "How to Train for Island Peak or Mera Peak: 16 Weeks",
      description: "A 16-week training plan for Island Peak, Mera Peak and Lobuche East: endurance, leg strength, pack weights, rope skills and a test to see if you are ready.",
      keywords: "how to train for Island Peak, Mera Peak training plan, Lobuche East fitness, trekking peak training, climbing fitness Nepal, 16 week training plan climbing",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "nepal-festivals-in-august-2027",
    title: "Nepal Festivals in August 2027: Janai Purnima, Gai Jatra and Yartung",
    cluster: SEASONAL,
    date: "2027-06-29",
    hero: {
      image: trekImage("gosainkunda-holy-tour", "00-gosaikunda-lake-langtang-national-park"),
      alt: "Gosaikunda lake among bare rocky slopes in Langtang National Park.",
    },
    excerpt:
      "August is wet, and it is one of the richest festival months of the year. Pilgrims climb to a sacred lake, Kathmandu parades in fancy dress to remember its dead, and horsemen race in Mustang, all within three days of each other. Dates, places and how to see them.",
    intro: [
      { p: "In 2027 the August full moon falls on <strong>Tuesday 17 August</strong>, and three festivals gather around it. One takes place at a lake at 4,380 m, one in the lanes of Kathmandu, and one on a dusty racecourse in Mustang. You can't be at all of them. You can easily choose the wrong one." },
      { p: "This guide covers all three, plus the smaller dates on either side." },
    ],
    sections: [
      {
        h2: "August 2027 at a Glance",
        blocks: [
          table(
            ["Date", "Festival", "Where", "What happens"],
            [
              ["About 6 August", "Nag Panchami", "Everywhere", "Pictures of snakes pasted above doors, and milk offered at shrines"],
              ["17 August", "Janai Purnima, also called Raksha Bandhan", "Gosaikunda, Pashupatinath, Patan", "Sacred threads renewed, ritual bathing"],
              ["18 August", "Gai Jatra", "Kathmandu, Patan, Bhaktapur", "Processions for those who died in the past year"],
              ["About 17 to 19 August", "Yartung", "Muktinath and Lo Manthang, Mustang", "Horse races, archery and singing"],
              ["About 25 August", "Krishna Janmashtami", "Krishna Mandir, Patan", "All-night prayers for Krishna's birthday"],
              ["3 September", "Teej", "Pashupatinath and all over Nepal", "Thousands of women in red, fasting and dancing"],
            ],
            "Festivals follow the lunar calendar. Dates marked about can move by a day; local committees confirm them.",
          ),
        ],
      },
      {
        h2: "Janai Purnima: The Pilgrimage to Gosaikunda",
        blocks: [
          { p: "On this day Hindu men of the higher castes change the <em>janai</em>, the sacred thread they wear across the chest, and people of every background have a yellow and red thread tied around the wrist for protection. Any priest at a temple will tie one for you. By custom it stays on until Laxmi Puja in October, when it's tied to a cow's tail." },
          { p: "The great gathering is at Gosaikunda, a lake said to have been made when Shiva struck the ground with his trident to find water. Thousands walk up for the full moon night, including many elderly people, and shamans in white dance and drum around the shore until dawn." },
          { p: "It's one of the most extraordinary nights in Nepal, and not a comfortable one. Expect rain, mud, packed lodges and a big jump in altitude. The danger is real: people climb from 2,000 to 4,380 m in a day or two, and some fall seriously ill. Go slowly. The six-day [[trek:gosainkunda-holy-tour|Gosaikunda pilgrimage]] breaks the climb at Chandanbari, and so does the [[trek:gosaikunda-lake-trek|Gosaikunda Lake trek]]. Book by early July." },
          { p: "In Kathmandu the same day is celebrated at Kumbheshwor temple in Patan, where a silver-covered lingam is placed in the middle of a pool that's said to be fed by the lake itself." },
          fig(
            trekImage("gosaikunda-lake-trek", "04-gosaikunda-august"),
            "Gosaikunda lake in August, with cloud over the surrounding slopes.",
            "Gosaikunda in August, when pilgrims come for the full moon. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Gai Jatra: The Festival That Laughs at Death",
        blocks: [
          { p: "The next morning, every Newar family that has lost someone in the past year sends a cow through the streets, or a small boy dressed as one. The cow leads the soul to heaven. Hundreds of these little processions walk the old route through the city, with music, and strangers hand them fruit and sweets." },
          { p: "The story behind it is a kind one. A king of Kathmandu, Pratap Malla, had lost a son, and his queen couldn't stop grieving. He asked every bereaved family to walk past the palace, so that she'd see she wasn't alone. Then he offered a reward to anyone who could make her laugh. People came in ridiculous costumes and mocked the powerful, and she did. The jokes, satire and cross-dressing have been part of the day ever since, and Kathmandu's LGBTQ+ community holds a well-known parade." },
          {
            ul: [
              "<strong>Kathmandu Durbar Square:</strong> from eight in the morning until noon, at its best around ten.",
              "<strong>Bhaktapur:</strong> the liveliest. Tall bamboo towers dressed in cloth are carried round the city, and young men dance the <em>ghintang-ghisi</em>, striking sticks together, from midday until night. It goes on for a week.",
              "<strong>Patan:</strong> follows a day later with its own version, Mataya, a long barefoot walk around the shrines.",
            ],
          },
          { p: "You're welcome to watch. Remember what it's about. A family following a boy in a paper crown may have buried his grandmother in June." },
        ],
      },
      {
        h2: "Yartung: Horse Races Behind the Rain",
        blocks: [
          { p: "In Mustang the same full moon marks the end of the working summer. Riders from every village in the Muktinath valley dress up, decorate their horses and race through Ranipauwa, snatching scarves off the ground at full gallop. There's archery, gambling, a lot of barley beer and dancing until late. Upper Mustang holds its own version at Lo Manthang." },
          { p: "Mustang lies in the rain shadow, so while Kathmandu is soaked you'll probably have sun. The hard part is the flight to Jomsom, which leaves from the cloudy side. Allow two spare days. Our article on [[post:how-to-get-to-muktinath|how to get to Muktinath]] compares the options, and the four-day [[trek:muktinath-pilgrimage-tour|Muktinath tour]] can be timed for it." },
          fig(
            trekImage("upper-mustang-photography-tour", "06-lo-manthang-upper-mustang-nepal"),
            "Bright green fields below bare brown mountains in Mustang.",
            "Fields in Mustang in summer. The valleys are green and mostly dry in August, while the hills stay bare. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Which One Should You See?",
        blocks: [
          {
            ul: [
              "<strong>First visit, limited time:</strong> Gai Jatra in Bhaktapur. Easy to reach, and unforgettable.",
              "<strong>Fit, patient and curious about faith:</strong> Gosaikunda.",
              "<strong>You want blue sky:</strong> Yartung.",
              "<strong>You have ten days:</strong> spend the full moon at Kumbheshwor in Patan, Gai Jatra in Kathmandu and Bhaktapur, then fly to Mustang once the crowds go home.",
            ],
          },
        ],
      },
      {
        h2: "Practical Notes for August",
        blocks: [
          {
            ul: [
              "<strong>Rain:</strong> mostly afternoons and nights. The processions go ahead regardless. Carry an umbrella and wear sandals.",
              "<strong>Roads:</strong> the road to Dhunche, the start for Gosaikunda, suffers landslides and was badly damaged in 2026. Ask about its state before you commit.",
              "<strong>Closures:</strong> offices close on Janai Purnima and in the Kathmandu Valley on Gai Jatra. Restaurants stay open.",
              "<strong>Photographs:</strong> welcome at Gai Jatra and Yartung. At Gosaikunda, don't photograph people bathing.",
            ],
          },
          { p: "Our guide to [[post:nepal-in-monsoon-without-trekking|Nepal in the monsoon without trekking]] helps with the rest of the trip, and [[post:indra-jatra-kathmandu-guide|Indra Jatra]] follows on 14 September if you can stay longer. Ask us through the <a href=\"/contact\">contact page</a> for a plan around any of these dates." },
        ],
      },
    ],
    faqs: [
      faq("What festivals are in Nepal in August 2027?", "Nag Panchami around the 6th, Janai Purnima on the 17th, Gai Jatra on the 18th, Yartung in Mustang around the 17th to 19th, and Krishna Janmashtami around the 25th."),
      faq("When is Gai Jatra in 2027?", "Wednesday 18 August 2027, the day after the full moon. In Bhaktapur the dancing continues for about a week."),
      faq("Can foreigners go to Gosaikunda for Janai Purnima?", "Yes. You need a Langtang National Park permit and should walk with a guide. Book a lodge early, go up over at least two days and be ready for rain and cold."),
      faq("How high is Gosaikunda?", "4,380 m. That is high enough for altitude sickness, so sleep at Chandanbari or Lauribina on the way up and turn back if you feel unwell."),
      faq("What is Yartung?", "A horse-racing and harvest festival in Mustang, held around the August full moon at Muktinath and in Lo Manthang. It marks the end of the summer's work in the fields and pastures."),
      faq("Is Gai Jatra suitable for children?", "Yes, it's one of the most child-friendly festivals in Nepal, full of costumes and music. Watch from a step or a café to stay out of the crush."),
      faq("Is August a bad time to visit Nepal?", "Not for festivals and culture. It is wet and mountain views are rare south of the range, but mornings are often dry, and Mustang is at its best."),
      faq("What is the yellow thread people wear on their wrist?", "It is a doro, tied by a priest on Janai Purnima for protection. Many people keep it on until Laxmi Puja during Tihar."),
    ],
    relatedTreks: ["gosainkunda-holy-tour", "gosaikunda-lake-trek", "bhaktapur-day-tour", "muktinath-pilgrimage-tour", "kathmandu-day-tour", "upper-mustang-trek"],
    tripsNote: "Trips that can be timed to the August festivals.",
    relatedPosts: ["nepal-festival-calendar", "indra-jatra-kathmandu-guide", "nepal-in-monsoon-without-trekking", "how-to-get-to-muktinath", "nepal-festivals-and-events-autumn-2027", "asar-15-rice-planting-festival-nepal"],
    tags: ["festivals", "janai purnima", "gai jatra", "yartung", "gosaikunda", "august"],
    meta: {
      title: "Nepal Festivals in August 2027: Dates and Where to Go",
      description: "Janai Purnima on 17 August, Gai Jatra on 18 August and Yartung in Mustang: what happens, where to go, how high Gosaikunda is and how to plan for rain.",
      keywords: "Nepal festivals August 2027, Janai Purnima 2027, Gai Jatra 2027, Yartung festival Mustang, Gosaikunda August, Kathmandu festival August",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "trekking-in-nepal-in-september",
    title: "Trekking in Nepal in September: When the Monsoon Ends and Where to Go First",
    cluster: SEASONAL,
    date: "2027-07-06",
    hero: {
      image: trekImage("annapurna-circuit-trek", "00-annapurna-range-between-ledar-and-thorong-phedi"),
      alt: "The Annapurna range seen across a bare high valley between Ledar and Thorong Phedi.",
    },
    excerpt:
      "September starts wet and ends golden. The rains leave some time in the last ten days, the hills are at their greenest and the autumn crowds haven't arrived. Week-by-week weather, which regions clear first, and how to time your start.",
    intro: [
      { p: "September is a gamble that gets better every day. On the 1st it is still the monsoon. By the 30th, in most years, it is autumn: washed air, green terraces, white peaks and a trail that October's crowds haven't found yet." },
      { p: "The question isn't whether to go, but when to start and in which direction. A trek that begins on 5 September and one that begins on 22 September are in different seasons." },
    ],
    sections: [
      {
        h2: "September Week by Week",
        blocks: [
          table(
            ["Dates", "Weather", "Where to be"],
            [
              ["1 to 10 September", "Rain most afternoons and nights, leeches below 3,000 m, views at dawn if at all", "Upper Mustang, Dolpo, Nar Phu"],
              ["11 to 20 September", "Longer dry spells, still showery, rivers high", "The dry side, or high in the Khumbu"],
              ["21 to 30 September", "Rain fades out. Clear mornings become clear days", "Almost anywhere, with a day to spare"],
            ],
            "The monsoon withdraws from Nepal around the last week of September on average. In a late year it holds into the first days of October.",
          ),
          { p: "It's warm. Expect 24 to 27 °C in Pokhara and Kathmandu, 14 to 18 °C at 3,000 m by day, and nights around -3 °C at 4,500 m. Snow on the main passes is unusual before October." },
        ],
      },
      {
        h2: "Which Regions Clear First",
        blocks: [
          { p: "The rain leaves from the north-west and goes out through the south-east. So Dolpo and Mustang are dry all month, Annapurna and Langtang improve in the third and fourth weeks, and the far east, Kanchenjunga and Makalu, is last. Height matters as well: above 4,000 m you're often over the cloud." },
        ],
      },
      {
        h2: "The Best Treks for September",
        blocks: [
          { h3: "Upper Mustang: any date" },
          { p: "The [[trek:upper-mustang-trek|Upper Mustang trek]] is at its best now. The barley and buckwheat are being harvested, buckwheat fields turn pink, and the skies are clear. Allow a spare day for the Jomsom flight." },
          { h3: "Annapurna Circuit: start after the 15th" },
          { p: "The lower valley is wet and hot, so drive as high as the road allows. By Manang you are in the drier zone behind the peaks, and you cross the Thorong La around the end of the month before the queues of October. The [[trek:annapurna-circuit-trek|Annapurna Circuit]] takes 12 days." },
          { h3: "Gokyo Lakes: start after the 18th" },
          { p: "The [[trek:gokyo-lake-trek|Gokyo Lakes trek]] rewards early birds. The lakes are full, the grass is still green around the yak pastures, and the lodges have space. Clouds may close in after noon, so climb Gokyo Ri at dawn." },
          fig(
            trekImage("gokyo-lake-trek", "00-machhermo-peaks-gokyo-lake-nepal-himalayas"),
            "A turquoise lake at Gokyo below a jagged line of snow peaks.",
            "A lake at Gokyo. In September you may have the shore almost to yourself. Archive photograph.",
          ),
          { h3: "Nar Phu and Dolpo: the whole month" },
          { p: "Both the [[trek:nar-phu-valley-trek|Nar Phu Valley]] and [[trek:shey-phoksundo-lake-trek|Phoksundo Lake]] sit behind the mountains. September gives them warm days, open passes and hardly anyone else. For Dolpo, aim for the second half, when flights are more dependable." },
          { h3: "Short treks: the last week" },
          { p: "Save Poon Hill, Mardi Himal and Annapurna Base Camp for the 24th onwards. A few days earlier and you'll share the forest with leeches and see mostly cloud." },
        ],
      },
      {
        h2: "Why Go Before October?",
        blocks: [
          {
            ul: [
              "<strong>Space.</strong> Lodges are half empty until about the 25th, and you can choose your room.",
              "<strong>Green.</strong> Rice is ripening from green to gold, waterfalls are running and wild flowers last into the middle of the month.",
              "<strong>Air.</strong> Rain has washed out every particle of dust. The first clear days of autumn are the sharpest of the year.",
              "<strong>Price.</strong> International fares are often lower than in October, and hotels haven't switched to peak rates.",
              "<strong>Festivals.</strong> Teej is on 3 September and [[post:indra-jatra-kathmandu-guide|Indra Jatra]] on the 14th.",
            ],
          },
        ],
      },
      {
        h2: "What Can Go Wrong",
        blocks: [
          {
            ul: [
              "<strong>Roads.</strong> Landslides are still common until the rain stops. Travel by day and allow a spare day.",
              "<strong>Late rain.</strong> Now and then a storm arrives at the end of the month or in early October, sometimes with heavy snow up high. Check the forecast before every pass.",
              "<strong>Flights.</strong> Lukla and Jomsom flights are unreliable until about the 20th.",
              "<strong>Trails under repair.</strong> Bridges and paths damaged in summer may not be fixed until the main season. A guide will know the detours.",
            ],
          },
          { p: "Pack as you would for October, and add a light rain jacket, dry bags and a pair of long socks for the leeches." },
        ],
      },
      {
        h2: "September and Dashain",
        blocks: [
          { p: "In 2027 Dashain begins on 30 September, with the main tika day on 9 October. From the last days of September buses and domestic flights fill with people going home, and some guides and porters take leave. If you can, finish your trek by 1 October or start it after the 11th. A trek in between is still possible, and quite special; it only needs earlier booking. See [[post:trekking-in-nepal-in-october|trekking in Nepal in October]]." },
          { p: "Our simplest advice: if your dates are open, fly in around 18 September. Do the city and Indra Jatra's last days first, and start walking on the 21st or 22nd. Tell us your window through the <a href=\"/contact\">contact page</a> and we'll suggest the direction." },
          fig(
            trekImage("nar-phu-valley-trek", "04-annapurna-massif-panorama"),
            "The Annapurna massif under a clear sky, seen from the north.",
            "The Annapurnas from the northern side, where September skies clear first. Archive photograph.",
          ),
        ],
      },
    ],
    faqs: [
      faq("Is September good for trekking in Nepal?", "The last ten days are very good, and the rain-shadow regions are good all month. The first half is still monsoon on the southern side."),
      faq("When does the monsoon end in Nepal?", "Around the last week of September on average. It can leave a week early or linger into the first days of October."),
      faq("Can I trek to Everest Base Camp in September?", "Yes, best from about the 18th. Expect greener trails and more cloud than in October, and add two spare days for flights."),
      faq("Are there leeches in September?", "Yes, below about 3,000 m on the southern side until the rain stops, usually by the last week. There are none in Mustang, Manang or Dolpo."),
      faq("How cold is it in September?", "Mild. Around 14 to 18 °C by day at 3,000 m, and a few degrees below zero at night above 4,500 m. It's warmer than October at every height."),
      faq("Is September cheaper than October?", "Often. Flights and hotels cost less until about the 25th, and lodges have space. Permits cost the same."),
      faq("Which trek is best for early September?", "Upper Mustang. It stays dry while the rest of the country is wet, and the harvest is under way."),
      faq("Will Dashain affect a September trek in 2027?", "Only at the very end. Dashain starts on 30 September in 2027. Transport gets busy from the last days of the month."),
    ],
    relatedTreks: ["upper-mustang-trek", "annapurna-circuit-trek", "gokyo-lake-trek", "nar-phu-valley-trek", "shey-phoksundo-lake-trek"],
    tripsNote: "Treks that open first as the monsoon ends.",
    relatedPosts: ["trekking-in-nepal-in-october", "best-time-to-visit-nepal-trekking-seasons", "monsoon-trekking-in-nepal-what-it-is-like", "upper-mustang-vs-nar-phu-vs-upper-dolpo", "indra-jatra-kathmandu-guide", "how-to-avoid-crowds-on-nepal-treks-in-peak-season"],
    tags: ["trekking in september", "autumn trekking", "monsoon", "upper mustang", "gokyo"],
    meta: {
      title: "Trekking in Nepal in September: Weather and Routes",
      description: "Does it still rain in September in Nepal? Week-by-week weather, which regions clear first, the best early-autumn treks and how Dashain 2027 affects you.",
      keywords: "trekking in Nepal in September, Nepal weather September, end of monsoon Nepal, Everest Base Camp September, Annapurna Circuit September, Upper Mustang September",
    },
  },

  // ──────────────────────────────────────────────────────────────────
  {
    slug: "things-to-do-in-pokhara-when-it-rains",
    title: "Pokhara in the Rain: What to Do When the Mountains Are Hidden",
    cluster: GUIDES,
    date: "2027-07-13",
    hero: {
      image: trekImage("pokhara-day-tour", "04-tal-barahi-temple-on-phewa-lake-2497"),
      alt: "Worshippers at the Tal Barahi temple, on its island in Phewa Lake.",
    },
    excerpt:
      "Pokhara is one of the wettest towns in Nepal, and for days at a time you wouldn't know there was a mountain nearby. Caves, waterfalls, museums, food and lake walks for a rainy day, and how to catch the clear hour that usually comes.",
    intro: [
      { p: "You came for Machhapuchhre and there is a grey wall where it should be. It happens to everyone, and between June and September it happens most days. Pokhara gets well over three metres of rain a year, more than twice as much as Kathmandu." },
      { p: "The good news is that a wet day here is a good day. The waterfalls are roaring, the cafés are dry, and the lake is at its best with cloud dragging across it." },
    ],
    sections: [
      {
        h2: "First, How Pokhara Rain Works",
        blocks: [
          { p: "It comes hard and leaves fast. In summer a typical day has a dry early morning, building cloud, a violent downpour or two in the afternoon and more overnight. In spring the storms are shorter and often bring hail. In October to February, rain is unusual and passes in a day." },
          { p: "So the most useful habit is simple: <strong>look out of the window at half past five.</strong> If you see stars or a peak, go. You may have an hour, and it might be the only one that week." },
        ],
      },
      {
        h2: "Better in the Rain",
        blocks: [
          { h3: "Devi's Fall and Gupteshwor Cave" },
          { p: "In the dry season Devi's Fall is a trickle. After a storm the whole river throws itself down a hole in the ground with a noise you feel in your chest. Across the road, steps lead down into Gupteshwor Cave, past a natural Shiva lingam, to a point where you can see the back of the same waterfall through a crack in the rock. In very high water the lower part is closed." },
          { h3: "Phewa Lake" },
          { p: "Take a covered boat with a boatman between showers and go to the little island temple of Tal Barahi. Mist hides the far shore, and the hills turn a green that looks painted. Wear the life jacket, and don't go out if there's thunder." },
          { h3: "Mahendra Cave and the Bat Cave" },
          { p: "Two limestone caves north of the city, about 20 minutes by taxi. The first is lit and easy. The second is dark, tight in places and home to thousands of bats. Bring a torch and shoes with grip." },
          fig(
            trekImage("pokhara-day-tour", "02-sun-set-over-phewa-lake"),
            "Evening light on Phewa Lake, with dark hills on the far side.",
            "Phewa Lake between showers. Evening is often the clearest part of a wet day. Archive photograph.",
          ),
        ],
      },
      {
        h2: "Museums Worth a Morning",
        blocks: [
          table(
            ["Museum", "What it is about", "Allow"],
            [
              ["International Mountain Museum", "Himalayan climbing, geology and mountain peoples, with real expedition gear", "2 to 3 hours"],
              ["Gurkha Memorial Museum", "The Nepali soldiers of the British and Indian armies", "1 to 1.5 hours"],
              ["Pokhara Regional Museum", "Village life, dress and customs of western Nepal", "1 hour"],
            ],
            "Opening days and fees change, and most close one day a week. Ask your hotel that morning.",
          ),
          { p: "If you only have time for one, choose the Mountain Museum. It's bigger and better than most people expect, and on a day without mountains it is the next best thing." },
        ],
      },
      {
        h2: "Food, Coffee and Learning Something",
        blocks: [
          {
            ul: [
              "<strong>Cook.</strong> Several small places around Lakeside teach momos and dal bhat in a morning. You eat what you make.",
              "<strong>Eat a Thakali thali.</strong> The people of the Kali Gandaki valley make the best dal bhat in Nepal, with buckwheat, dried meat and wild herbs. Look for a place full of Nepali families.",
              "<strong>Drink local coffee.</strong> It is grown on the hills around the lake.",
              "<strong>Try yoga or a sound bath.</strong> Pokhara has dozens of teachers. See our guide to [[post:meditation-and-yoga-in-pokhara-after-a-trek|meditation and yoga in Pokhara]].",
              "<strong>Get a massage.</strong> If you've just come off a trek, the rain is doing you a favour. Some studios around Lakeside employ trained blind therapists, and they are among the best.",
              "<strong>Buy a book.</strong> The second-hand shops on the main street are excellent.",
            ],
          },
        ],
      },
      {
        h2: "Walks for a Damp Day",
        blocks: [
          { p: "Between downpours, walk. The path along the north shore of Phewa Lake towards Pame is flat and quiet, with rice fields on one side and egrets on the other. The forest climb to the World Peace Pagoda takes about an hour; it's slippery and has leeches after rain, so take the road up if you'd rather stay clean." },
          { p: "Begnas Lake, half an hour east, is a calmer version of Phewa, with fish restaurants on the shore. For longer outings once it dries, see our [[post:day-hikes-from-pokhara|day hikes from Pokhara]]." },
          fig(
            trekImage("five-himalayan-viewpoints-tour-from-pokhara", "06-begnas-lake-2018-53"),
            "The calm water of Begnas Lake between low green hills.",
            "Begnas Lake, half an hour from Pokhara and far quieter than Phewa. Archive photograph.",
          ),
        ],
      },
      {
        h2: "What Stops and What Doesn't",
        blocks: [
          {
            ul: [
              "<strong>Paragliding, ultralights and the Zip Flyer</strong> stop for rain, wind and low cloud. If you've booked, keep your phone on: slots open at short notice.",
              "<strong>Quad bikes</strong> go out in light rain, and mud is part of the fun. The [[trek:atv-adventure-tour-in-pokhara|ATV tour]] needs old clothes.",
              "<strong>Rafting on the Seti</strong> depends on the river level. After a big storm the answer is no. See [[post:rafting-in-nepal-during-monsoon|rafting in the monsoon]].",
              "<strong>Sarangkot at sunrise</strong> is worth trying only if you can see stars at five.",
            ],
          },
        ],
      },
      {
        h2: "A Good Wet Day, Hour by Hour",
        blocks: [
          {
            ul: [
              "<strong>5:30</strong> Check the sky. If it's clear, taxi to Sarangkot.",
              "<strong>8:00</strong> Slow breakfast by the lake.",
              "<strong>9:30</strong> Devi's Fall and Gupteshwor Cave, before the buses.",
              "<strong>11:00</strong> International Mountain Museum.",
              "<strong>1:30</strong> Thakali lunch while it pours.",
              "<strong>3:30</strong> Massage or a cooking class.",
              "<strong>5:30</strong> Walk the lakeshore. The cloud often lifts for a few minutes around sunset.",
            ],
          },
          { p: "The [[trek:pokhara-day-tour|Pokhara day tour]] covers most of this with a car waiting at each stop, which matters when it's wet. If you have flexible days, the [[trek:pokhara-day-tour-with-sarangkot-sunrise|version with sunrise at Sarangkot]] can be moved to the first clear morning. Tell us when you'll be in town through the <a href=\"/contact\">contact page</a>." },
        ],
      },
    ],
    faqs: [
      faq("What can you do in Pokhara when it rains?", "Visit Devi's Fall and Gupteshwor Cave, the International Mountain Museum, take a cooking class or a massage, and walk the lakeshore between showers."),
      faq("Which months are the rainiest in Pokhara?", "June to September, with July the wettest. The city gets over three metres of rain a year, most of it in those four months."),
      faq("Can you see the mountains from Pokhara in the monsoon?", "Now and then, usually around dawn after a night of rain, and sometimes at sunset. Stay three nights or more to improve your chances."),
      faq("Is Devi's Fall worth visiting?", "In or after the monsoon, yes. It's powerful and loud. In spring it can be almost dry, and then the cave opposite is the better reason to go."),
      faq("Does paragliding run in the rain?", "No. Flights stop for rain, strong wind and low cloud. Operators move you to the next clear slot or refund you."),
      faq("Are the caves safe in wet weather?", "Mostly. The steps are slippery and the lowest section of Gupteshwor closes when the water is high. Wear shoes with grip and carry a torch."),
      faq("How many days should I spend in Pokhara in summer?", "At least three nights, so that you have several mornings to catch a clear sky."),
      faq("Is there anything for children to do in Pokhara in the rain?", "Yes: the caves, the Mountain Museum, a covered boat ride and a momo-making class all work well."),
    ],
    relatedTreks: ["pokhara-day-tour", "pokhara-day-tour-with-sarangkot-sunrise", "atv-adventure-tour-in-pokhara", "five-himalayan-viewpoints-tour-from-pokhara", "kathmandu-pokhara-tour"],
    tripsNote: "Days out around Pokhara that can bend around the weather.",
    relatedPosts: ["pokhara-travel-guide", "nepal-in-monsoon-without-trekking", "day-hikes-from-pokhara", "paragliding-ultralight-or-zip-flyer-pokhara", "meditation-and-yoga-in-pokhara-after-a-trek", "rafting-in-nepal-during-monsoon"],
    tags: ["pokhara", "rainy day", "monsoon", "caves", "museums"],
    meta: {
      title: "Things to Do in Pokhara When It Rains",
      description: "Rain in Pokhara? Caves, waterfalls at full power, the Mountain Museum, cooking classes and lake walks, plus how to catch a clear view of the mountains.",
      keywords: "things to do in Pokhara when it rains, Pokhara monsoon, Pokhara rainy day, Devi's Fall, Gupteshwor Cave, International Mountain Museum Pokhara",
    },
  },
];
