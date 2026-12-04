// Kenya parks, reserves and conservancies: original C.A.T.S copy.
// Images: ImageKit only, visually checked against the named place. Parks without a verified photo use a text card.

export interface KenyaPark {
  slug: string;
  name: string;
  kind: 'park' | 'conservancy';
  region: string;
  fromNairobi: string;
  image?: string;
  imageAlt?: string;
  summary: string;
  lookOutFor: string[];
  bestFor: string;
  match: string[]; // keywords matched against package parks/titles
  listing?: { label: string; href: string };
}

const IK = 'https://ik.imagekit.io/axd1riwnv/';

export const kenyaParks: KenyaPark[] = [
  {
    slug: 'masai-mara', name: 'Masai Mara National Reserve', kind: 'park', region: 'Narok County, south-west Kenya',
    fromNairobi: 'About 5–6 hours by road, or a short scheduled flight from Wilson Airport',
    image: IK + '2%20migration.jpg', imageAlt: 'Wildebeest crossing the Mara River in the Masai Mara',
    summary: "Kenya's best-known reserve: open rolling grassland, acacia woodland and the Mara and Talek rivers. It is the northern part of the Serengeti–Mara ecosystem, and the Great Migration herds are usually here from about July to October, when river crossings may be seen. Big cats are commonly encountered all year.",
    lookOutFor: ['Lion, leopard and cheetah', 'Wildebeest and zebra (seasonal Great Migration, about July–October)', 'Elephant, buffalo, giraffe and topi', 'Hippo and Nile crocodile in the Mara River'],
    bestFor: 'First safaris, big cats, the Great Migration season',
    match: ['masai mara', 'maasai mara', 'mara'], listing: { label: 'Masai Mara safaris', href: '/kenya-safaris/masai-mara' },
  },
  {
    slug: 'nairobi-national-park', name: 'Nairobi National Park', kind: 'park', region: 'Nairobi, about 7 km from the city centre',
    fromNairobi: 'About 30–60 minutes from most Nairobi hotels, depending on traffic',
    image: IK + 'Nairobi%20National%20Park/Nairobi-National-Park.jpg', imageAlt: 'Zebras in Nairobi National Park with the city skyline behind',
    summary: "Kenya's first national park (1946) and one of very few wildlife parks bordering a capital city. Open plains, forest and riverine bush hold a strong rhino population. The park has no wild elephants, so it is not a Big Five park, but it is an excellent half-day or full-day safari, including on arrival or departure days.",
    lookOutFor: ['Black and white rhino', 'Lion, buffalo, giraffe and zebra', 'Hippo at the hippo pools', 'More than 400 recorded bird species'],
    bestFor: 'Half-day and day trips, layovers, families with limited time',
    match: ['nairobi national park'], listing: { label: 'Nairobi National Park safari', href: '/nairobi-excursions-day-trips/nairobi-national-park-safari' },
  },
  {
    slug: 'amboseli', name: 'Amboseli National Park', kind: 'park', region: 'Kajiado County, near the Tanzania border',
    fromNairobi: 'About 4–5 hours by road',
    image: IK + 'Amboseli-Kenya-the-shoulder-of-Kilimanjaro-scaled.jpg', imageAlt: 'Elephant family crossing a track in Amboseli National Park',
    summary: 'A compact park of dry lake bed, open plains and spring-fed swamps, with Mount Kilimanjaro (in Tanzania) rising to the south on clear mornings and evenings. The swamps draw large elephant families throughout the year. Observation Hill gives a wide view over the swamps.',
    lookOutFor: ['Large elephant families', 'Buffalo, wildebeest, zebra and hippo in the swamps', 'Lion and spotted hyena', 'Waterbirds and pelicans'],
    bestFor: 'Elephants and Kilimanjaro views, photography',
    match: ['amboseli'], listing: { label: 'Amboseli safaris', href: '/kenya-safaris/amboseli' },
  },
  {
    slug: 'tsavo-east', name: 'Tsavo East National Park', kind: 'park', region: 'Taita-Taveta, Kitui and Tana River counties',
    fromNairobi: 'About 5–6 hours by road, or about 2 hours from the coast',
    image: IK + 'Elephants-at-Tsavo-East-National-Park-Kenya-scaled.webp', imageAlt: 'Red-dust elephants in Tsavo East National Park',
    summary: "Together with Tsavo West, one of the largest protected areas in Kenya. Tsavo East is flat, open and dry, crossed by the Galana River and edged by the Yatta Plateau, one of the world's longest lava flows. Elephants here are often coated in the park's red soil. It is the closest big park to Mombasa and Diani.",
    lookOutFor: ['"Red" elephants', 'Lion, buffalo and fringe-eared oryx', 'Lesser kudu and gerenuk', 'Lugard Falls on the Galana River'],
    bestFor: 'Safaris from the coast, wide-open landscapes',
    match: ['tsavo east'], listing: { label: 'Safaris from Diani', href: '/kenya-safaris/safaris-from-diani' },
  },
  {
    slug: 'tsavo-west', name: 'Tsavo West National Park', kind: 'park', region: 'Taita-Taveta County',
    fromNairobi: 'About 4–5 hours by road',
    image: IK + 'Water-Hole-Tsavo-West.jpg', imageAlt: 'Buffalo and other wildlife at a waterhole in Tsavo West National Park',
    summary: 'More hilly and volcanic than Tsavo East, with lava flows, rocky outcrops and the crystal-clear Mzima Springs, fed by underground water from the Chyulu Hills. On clear days Kilimanjaro can be seen to the west. Ngulia Rhino Sanctuary protects black rhino within the park.',
    lookOutFor: ['Hippo and crocodile at Mzima Springs', 'Elephant, buffalo and lion', 'Shetani lava flow and Chaimu crater', 'Klipspringer on rocky hills'],
    bestFor: 'Scenery, combining with Amboseli and Tsavo East',
    match: ['tsavo west'], listing: { label: 'Nairobi to Diani safaris', href: '/kenya-safaris/nairobi-to-diani' },
  },
  {
    slug: 'samburu', name: 'Samburu National Reserve', kind: 'park', region: 'Samburu County, northern Kenya',
    fromNairobi: 'About 6 hours by road',
    image: IK + 'Samburu-National-Park.jpg', imageAlt: "Elephants crossing the Ewaso Ng'iro River in Samburu",
    summary: "A semi-arid reserve along the Ewaso Ng'iro River, next to Buffalo Springs and Shaba reserves. It is known for the 'Samburu Special Five', northern species rarely seen in southern Kenya, and for elephants coming down to the river in the dry months.",
    lookOutFor: ["Grevy's zebra and reticulated giraffe", 'Beisa oryx, gerenuk and Somali ostrich', 'Elephants at the river', 'Leopard and lion'],
    bestFor: 'Repeat visitors, rare northern species',
    match: ['samburu'], listing: { label: 'Extended Kenya safaris', href: '/kenya-safaris/extended-safaris' },
  },
  {
    slug: 'lake-nakuru', name: 'Lake Nakuru National Park', kind: 'park', region: 'Nakuru County, Great Rift Valley',
    fromNairobi: 'About 3 hours by road',
    image: IK + 'flamingos-lake-nakuru-national-park-kenya_50501081321_o.jpg', imageAlt: 'Flamingos on Lake Nakuru',
    summary: 'A fenced Rift Valley park around a soda lake, and an important rhino sanctuary. Flamingo numbers rise and fall with the lake level, so they vary from month to month. Baboon Cliff gives a fine view over the lake, and the woodland holds Rothschild\'s giraffe.',
    lookOutFor: ['Black and white rhino', 'Flamingos and pelicans (numbers vary)', "Rothschild's giraffe", 'Lion and leopard in the acacia woodland'],
    bestFor: 'Rhino viewing, an easy stop on the way to the Masai Mara',
    match: ['nakuru'], listing: { label: 'Kenya safaris from Nairobi', href: '/kenya-safaris/short-safaris' },
  },
  {
    slug: 'lake-naivasha', name: 'Lake Naivasha', kind: 'park', region: 'Nakuru County, Great Rift Valley',
    fromNairobi: 'About 2 hours by road',
    image: IK + 'Crescent-Island-Lake-Naivasha.jpg', imageAlt: 'Hippos and waterbirds at Lake Naivasha',
    summary: 'A freshwater Rift Valley lake fringed by papyrus and yellow-barked acacia. Boat rides bring you close to hippos and fish eagles, and on Crescent Island you can walk with a guide among giraffe, zebra and antelope, as there are no large predators.',
    lookOutFor: ['Hippo from the boat', 'African fish eagle', 'Giraffe, zebra and waterbuck on Crescent Island', 'Pelicans, cormorants and kingfishers'],
    bestFor: 'Day trips, boat rides, walking safaris for families',
    match: ['naivasha', 'crescent island'], listing: { label: 'Nairobi excursions & day trips', href: '/nairobi-excursions-day-trips' },
  },
  {
    slug: 'hells-gate', name: "Hell's Gate National Park", kind: 'park', region: 'Nakuru County, near Lake Naivasha',
    fromNairobi: 'About 2 hours by road',
    image: IK + 'Hells-Gate-kenya.jpg', imageAlt: "Zebras below the cliffs of Hell's Gate National Park",
    summary: "One of the few Kenyan parks where you may cycle or walk among plains wildlife, as there are few large predators. Towering cliffs, Fischer's Tower and a narrow gorge shaped by water and volcanic activity give it a dramatic feel. The gorge is not entered during heavy rain.",
    lookOutFor: ['Zebra, giraffe, buffalo and gazelle', "Fischer's Tower and Central Tower", 'Raptors nesting on the cliffs', 'Geothermal steam vents nearby'],
    bestFor: 'Active day trips: cycling and walking',
    match: ["hell's gate", 'hells gate'], listing: { label: 'Nairobi excursions & day trips', href: '/nairobi-excursions-day-trips' },
  },
  {
    slug: 'aberdare', name: 'Aberdare National Park', kind: 'park', region: 'Central Kenya highlands',
    fromNairobi: 'About 3 hours by road',
    image: IK + 'aberdare-Waterfalls.jpg.webp', imageAlt: 'Waterfall in the Aberdare forest',
    summary: 'High mountain forest, bamboo and open moorland with waterfalls such as Karuru and Chania. Animals are often watched at night from waterhole lodges. It is cooler and wetter than the savannah parks, so warm clothing helps.',
    lookOutFor: ['Elephant and buffalo at floodlit waterholes', 'Black-and-white colobus monkey', 'Giant forest hog', 'Waterfalls and moorland scenery'],
    bestFor: 'Forest scenery, cooler climate, a different kind of safari',
    match: ['aberdare'],
  },
  {
    slug: 'mount-kenya', name: 'Mount Kenya National Park', kind: 'park', region: 'Central Kenya',
    fromNairobi: 'About 3–4 hours by road to the trailheads',
    summary: "Africa's second-highest mountain (Batian, 5,199 m) and a UNESCO World Heritage Site. Trekkers usually aim for Point Lenana (4,985 m), which needs no technical climbing. The forest and alpine zones hold giant lobelias and groundsels found only on East Africa's high mountains.",
    lookOutFor: ['Giant lobelia and groundsel', 'Rock hyrax near the high huts', 'Glacial tarns and valleys', 'Forest birds on the lower slopes'],
    bestFor: 'Trekking and mountain climbing',
    match: ['mount kenya', 'mt kenya'], listing: { label: 'Mountain climbing', href: '/mountain-climbing' },
  },
  {
    slug: 'meru', name: 'Meru National Park', kind: 'park', region: 'Meru County, east of Mount Kenya',
    fromNairobi: 'About 5–6 hours by road',
    summary: "A lush, river-crossed park with doum palms and long grass, made famous by Joy and George Adamson's work with Elsa the lioness ('Born Free'). It sees far fewer vehicles than the southern parks and has a fenced rhino sanctuary.",
    lookOutFor: ['Rhino in the sanctuary', 'Elephant, buffalo and lion', 'Reticulated giraffe and Grevy\'s zebra', 'Riverine birds'],
    bestFor: 'Quiet, uncrowded game drives',
    match: ['meru national park', 'meru-national', '4-day-meru'],
  },
  {
    slug: 'lake-bogoria', name: 'Lake Bogoria National Reserve', kind: 'park', region: 'Baringo County, Great Rift Valley',
    fromNairobi: 'About 5 hours by road',
    summary: 'A narrow soda lake known for hot springs and steaming geysers along its shore. Flamingos gather here in some seasons, and the surrounding bush is home to greater kudu.',
    lookOutFor: ['Hot springs and geysers', 'Flamingos (seasonal)', 'Greater kudu', 'Rift Valley escarpment views'],
    bestFor: 'Geology, photography, combining with Lake Baringo',
    match: ['bogoria'],
  },
  {
    slug: 'shimba-hills', name: 'Shimba Hills National Reserve', kind: 'park', region: 'Kwale County, south coast',
    fromNairobi: 'About 1 hour from Diani Beach',
    summary: "Coastal rainforest and grassland on a plateau above Diani. It is the only place in Kenya with sable antelope. A guided forest walk leads to Sheldrick Falls. An easy half-day or day trip from the beach.",
    lookOutFor: ['Sable antelope', 'Elephant', 'Sheldrick Falls', 'Forest birds and butterflies'],
    bestFor: 'Day trips from Diani Beach',
    match: ['shimba'], listing: { label: 'Diani beach excursions', href: '/kenya-safaris/safaris-from-diani' },
  },
  {
    slug: 'kisite-mpunguti', name: 'Kisite-Mpunguti Marine Park & Reserve', kind: 'park', region: 'Off Shimoni, south coast',
    fromNairobi: 'About 1.5 hours from Diani Beach to Shimoni',
    image: IK + 'mombasa-kisite-park-private-boat-tour-with-diving-and-lunch-1497437.webp', imageAlt: 'Dolphins in Kisite-Mpunguti Marine Park',
    summary: 'A protected marine area of coral reefs and small islands near Wasini Island. Boat trips offer snorkelling over the reef, and dolphins are often seen, although sightings cannot be guaranteed.',
    lookOutFor: ['Bottlenose and humpback dolphins', 'Reef fish and coral', 'Sea turtles', 'Whales in season (about July–October)'],
    bestFor: 'Snorkelling and marine day trips from Diani',
    match: ['kisite', 'wasini'], listing: { label: 'Diani beach excursions', href: '/kenya-safaris/safaris-from-diani' },
  },
  {
    slug: 'watamu', name: 'Watamu Marine National Park', kind: 'park', region: 'Kilifi County, north coast',
    fromNairobi: 'About 2 hours north of Mombasa',
    summary: 'Shallow coral gardens and turtle habitat off Watamu, part of the Malindi–Watamu biosphere reserve. Mida Creek, a tidal mangrove inlet nearby, is excellent for waders and other coastal birds.',
    lookOutFor: ['Green and hawksbill turtles', 'Coral gardens by glass-bottom boat', 'Mida Creek waders', 'Mangrove forest'],
    bestFor: 'Beach holidays on the north coast',
    match: ['watamu'],
  },
  {
    slug: 'arabuko-sokoke', name: 'Arabuko Sokoke Forest Reserve', kind: 'park', region: 'Kilifi County, near Watamu',
    fromNairobi: 'Next to Watamu and Gede',
    summary: 'The largest remaining block of coastal dry forest in East Africa, home to several rare species found in very few other places. Best visited on a guided walk early in the morning.',
    lookOutFor: ['Golden-rumped elephant shrew', 'Sokoke scops owl', "Clarke's weaver", 'Butterflies and forest birds'],
    bestFor: 'Birders and nature walks on the coast',
    match: ['arabuko', 'sokoke'],
  },
  {
    slug: 'kakamega', name: 'Kakamega Forest', kind: 'park', region: 'Kakamega County, western Kenya',
    fromNairobi: 'About 7–8 hours by road',
    summary: "Kenya's only remnant of the Guineo-Congolian rainforest that once stretched across central Africa. It is a rewarding stop for birders and primate lovers, best explored on foot with a local guide.",
    lookOutFor: ['Black-and-white colobus and red-tailed monkey', 'Great blue turaco', 'More than 300 bird species', 'Butterflies and tall forest trees'],
    bestFor: 'Birding and forest walks in western Kenya',
    match: ['kakamega'],
  },
  // Conservancies
  {
    slug: 'ol-pejeta', name: 'Ol Pejeta Conservancy', kind: 'conservancy', region: 'Laikipia, below Mount Kenya',
    fromNairobi: 'About 3–4 hours by road',
    image: IK + 'white-rhinos-ol-pejeta-conservancy-kenya_28689032410_o.jpg', imageAlt: 'White rhinos grazing at Ol Pejeta Conservancy',
    summary: 'A large private conservancy on the Laikipia Plateau and a leading rhino sanctuary, protecting black rhino, southern white rhino and the last two northern white rhinos, Najin and Fatu. Activities beyond game drives can include visits to the rhino enclosure and rhino-tracking with rangers.',
    lookOutFor: ['Black and southern white rhino', 'Lion, elephant and buffalo', "Grevy's zebra and Jackson's hartebeest", 'Mount Kenya views on clear days'],
    bestFor: 'Rhino conservation, combining with Samburu or Lake Nakuru',
    match: ['ol pejeta'],
  },
  {
    slug: 'lewa', name: 'Lewa Wildlife Conservancy', kind: 'conservancy', region: 'Meru County, northern Kenya',
    fromNairobi: 'About 4–5 hours by road, or by scheduled flight',
    summary: 'A pioneering rhino conservancy and part of the Mount Kenya UNESCO World Heritage Site. Low guest numbers allow guided walks, horse riding and night drives alongside game drives.',
    lookOutFor: ['Black and white rhino', "Grevy's zebra", 'Reticulated giraffe', 'Elephant and lion'],
    bestFor: 'Exclusive, low-density safaris',
    match: ['lewa'],
  },
  {
    slug: 'mara-north', name: 'Mara North Conservancy', kind: 'conservancy', region: 'North-west of the Masai Mara Reserve',
    fromNairobi: 'About 5–6 hours by road, or by flight to a nearby airstrip',
    summary: 'Land leased from Maasai landowners and managed for wildlife, bordering the Masai Mara Reserve. Camp numbers are limited, which keeps sightings quiet.',
    lookOutFor: ['Big cats', 'Elephant and buffalo', 'Migration herds in season', 'Night drives (where permitted)'],
    bestFor: 'Quieter game drives close to the reserve',
    match: ['mara north'],
  },
  {
    slug: 'olare-motorogi', name: 'Olare Motorogi Conservancy', kind: 'conservancy', region: 'North of the Masai Mara Reserve',
    fromNairobi: 'About 5–6 hours by road, or by flight to a nearby airstrip',
    summary: 'A small, tightly managed conservancy with very few camps per acre. It is known for strong big-cat sightings and calm, unhurried game viewing.',
    lookOutFor: ['Lion prides and cheetah', 'Leopard in riverine thickets', 'Elephant and giraffe', 'Walking safaris with Maasai guides'],
    bestFor: 'Luxury and photographic safaris',
    match: ['olare', 'motorogi'],
  },
  {
    slug: 'naboisho', name: 'Mara Naboisho Conservancy', kind: 'conservancy', region: 'North-east of the Masai Mara Reserve',
    fromNairobi: 'About 5–6 hours by road',
    summary: 'A community conservancy owned by hundreds of Maasai landowners. Its rules allow walking safaris and night drives, which are not permitted inside the national reserve.',
    lookOutFor: ['Lion and other big cats', 'Elephant and giraffe', 'Nocturnal animals on night drives', 'Guided bush walks'],
    bestFor: 'Walking safaris and community conservation',
    match: ['naboisho'],
  },
  {
    slug: 'ol-kinyei', name: 'Ol Kinyei Conservancy', kind: 'conservancy', region: 'East of the Masai Mara Reserve',
    fromNairobi: 'About 4–5 hours by road',
    summary: 'One of the first community conservancies in the Mara region, with a varied landscape of hills, plains and riverine forest, and very few vehicles.',
    lookOutFor: ['Big cats', 'Elephant and buffalo', 'Plains game', 'Walking and night activities'],
    bestFor: 'Small, quiet camps',
    match: ['ol kinyei', 'kinyei'],
  },
  {
    slug: 'mara-triangle', name: 'Mara Triangle', kind: 'conservancy', region: 'Western section of the Masai Mara Reserve',
    fromNairobi: 'About 6 hours by road, or by flight',
    summary: 'Not a private conservancy, but the western part of the Masai Mara National Reserve, managed by the not-for-profit Mara Conservancy. It borders the Mara River and the Serengeti and has fewer vehicles than the eastern side.',
    lookOutFor: ['Mara River crossings (about July–October)', 'Lion and cheetah', 'Hippo and crocodile', 'Oloololo Escarpment views'],
    bestFor: 'Migration season, river crossings',
    match: ['mara triangle'],
  },
  {
    slug: 'mara-siana', name: 'Mara Siana Conservancy', kind: 'conservancy', region: 'East of the Masai Mara Reserve',
    fromNairobi: 'About 4–5 hours by road',
    summary: 'A community conservancy close to the Sekenani area of the reserve, combining its own game drives with easy access to the main reserve.',
    lookOutFor: ['Plains game', 'Big cats', 'Elephant', 'Maasai cultural visits'],
    bestFor: 'Combining conservancy and reserve game drives',
    match: ['siana'],
  },
  {
    slug: 'lemek', name: 'Lemek Conservancy', kind: 'conservancy', region: 'North of the Masai Mara Reserve',
    fromNairobi: 'About 5 hours by road',
    image: IK + 'puesta-de-sol-masai-mara-lemek-2.jpg.webp', imageAlt: 'Sunset over Lemek Conservancy, northern Mara',
    summary: 'A community conservancy north of the reserve, with open plains and wooded hills. It is often quieter than the main reserve.',
    lookOutFor: ['Plains game and migration herds in season', 'Big cats', 'Birdlife', 'Sunsets over the plains'],
    bestFor: 'Quieter Mara stays',
    match: ['lemek'],
  },
];

export const homepageParkSlugs = ['masai-mara', 'amboseli', 'nairobi-national-park', 'tsavo-east', 'samburu', 'lake-nakuru', 'lake-naivasha', 'ol-pejeta'];
