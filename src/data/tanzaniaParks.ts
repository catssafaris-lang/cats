// Tanzania national parks and conservation areas: original C.A.T.S copy.
// Images: ImageKit only, visually checked against the named place. Parks without a verified photo use a text card.
import type { KenyaPark } from './kenyaParks';

export type TanzaniaPark = KenyaPark;

const IK = 'https://ik.imagekit.io/axd1riwnv/';

export const tanzaniaParks: TanzaniaPark[] = [
  {
    slug: 'serengeti', name: 'Serengeti National Park', kind: 'park', region: 'Northern Tanzania, bordering the Masai Mara',
    fromNairobi: 'About 7–8 hours by road from Arusha, or a scheduled flight to an airstrip in the park',
    image: IK + 'Serengeti-National-Park-Western-part.jpg', imageAlt: 'Cheetah watching wildebeest and zebra herds on the Serengeti plains',
    summary: "Tanzania's best-known park, about 14,750 km² of open plains, kopjes and riverine woodland, and the southern part of the Serengeti–Mara ecosystem. The migration herds spend most of the year here: they usually return to the southern plains around December, calve there from about January to March, move west and north mid-year, and reach the Mara River area around July to October. Timing changes with the rains.",
    lookOutFor: ['Lion, leopard and cheetah', 'Wildebeest and zebra herds (location depends on the season)', 'Elephant, buffalo, giraffe and hippo', 'Spotted hyena and many raptors'],
    bestFor: 'Big cats, the Great Migration, classic open plains',
    match: ['serengeti'], listing: { label: 'Tanzania safaris', href: '/tanzania-safaris' },
  },
  {
    slug: 'ngorongoro', name: 'Ngorongoro Conservation Area & Crater', kind: 'park', region: 'Arusha Region, between Lake Manyara and the Serengeti',
    fromNairobi: 'About 3–4 hours by road from Arusha',
    image: IK + 'Ngorongoro-crater3.jpg', imageAlt: 'Wildebeest grazing on the green floor of the Ngorongoro Crater',
    summary: 'A huge volcanic caldera about 600 m deep, with grassland, swamps, the soda Lake Magadi and the Lerai forest on its floor. It is managed by the Ngorongoro Conservation Area Authority rather than Tanzania National Parks, and Maasai communities live in the wider conservation area. Game drives on the crater floor are time-limited, and the area also includes Olduvai Gorge and the Ndutu plains.',
    lookOutFor: ['Lion and spotted hyena', 'A small population of black rhino', 'Elephant bulls, buffalo, wildebeest and zebra', 'Flamingos on Lake Magadi when water levels suit'],
    bestFor: 'A full day of concentrated game viewing, rhino',
    match: ['ngorongoro'], listing: { label: 'Tanzania safaris', href: '/tanzania-safaris' },
  },
  {
    slug: 'tarangire', name: 'Tarangire National Park', kind: 'park', region: 'Manyara Region, south-west of Arusha',
    fromNairobi: 'About 2–2.5 hours by road from Arusha',
    summary: 'Known for its giant baobab trees and the Tarangire River, which draws large numbers of animals in the dry season. It is often the first stop on a northern circuit safari.',
    lookOutFor: ['Large elephant herds, especially about June–October', 'Lion and leopard', 'Giraffe, buffalo, zebra and wildebeest in the dry season', 'More than 500 bird species'],
    bestFor: 'Elephants and baobab landscapes',
    match: ['tarangire'], listing: { label: 'Tanzania safaris', href: '/tanzania-safaris' },
  },
  {
    slug: 'lake-manyara', name: 'Lake Manyara National Park', kind: 'park', region: 'At the foot of the Rift Valley escarpment, near Mto wa Mbu',
    fromNairobi: 'About 2 hours by road from Arusha',
    summary: 'A compact park between the Rift Valley wall and a shallow alkaline lake, with groundwater forest, open grassland and hot springs. Lions are occasionally seen resting in trees here, though this is never guaranteed.',
    lookOutFor: ['Olive baboons and blue monkeys', 'Elephant, giraffe and buffalo', 'Flamingos and pelicans when lake levels suit', 'Hippo at the hippo pool'],
    bestFor: 'A half-day or full-day stop on the way to Ngorongoro',
    match: ['manyara'], listing: { label: 'Tanzania safaris', href: '/tanzania-safaris' },
  },
  {
    slug: 'arusha-national-park', name: 'Arusha National Park', kind: 'park', region: 'Between Arusha town and Mount Meru',
    fromNairobi: 'About 45 minutes by road from Arusha',
    summary: 'A small, varied park covering the Momella Lakes, Ngurdoto Crater and the slopes of Mount Meru. Walking safaris with an armed ranger and canoeing on the lakes are possible here.',
    lookOutFor: ['Black-and-white colobus monkeys', 'Giraffe, buffalo and zebra', 'Flamingos on the Momella Lakes', 'Views of Mount Meru and, on clear days, Kilimanjaro'],
    bestFor: 'Arrival or departure days, walking and canoeing',
    match: ['arusha national', 'arusha area parks'], listing: { label: 'Tanzania safaris', href: '/tanzania-safaris' },
  },
  {
    slug: 'kilimanjaro', name: 'Mount Kilimanjaro National Park', kind: 'park', region: 'Kilimanjaro Region, near Moshi',
    fromNairobi: 'About 1.5–2 hours by road from Arusha to Moshi',
    summary: "Africa's highest mountain at 5,895 m. Climbers pass through rainforest, heath and alpine desert to the glaciers near the summit. Most climbs take 6 to 8 days depending on the route, and good acclimatisation is the key to reaching the top safely.",
    lookOutFor: ['Blue monkeys and colobus in the forest zone', 'Giant groundsels and lobelias', 'Sunrise from Uhuru Peak', 'Glaciers and the crater rim'],
    bestFor: 'Trekking and climbing',
    match: ['kilimanjaro national', 'marangu', 'machame'], listing: { label: 'Mountain Climbing', href: '/mountain-climbing' },
  },
  {
    slug: 'lake-natron', name: 'Lake Natron', kind: 'park', region: 'Northern Tanzania, near the Kenya border',
    fromNairobi: 'About 4–5 hours by road from Arusha, partly on rough tracks',
    summary: 'A remote soda lake below the active volcano Ol Doinyo Lengai. It is the main breeding site for lesser flamingos in East Africa. The area is a game-controlled area rather than a national park, with walks to waterfalls and the lake shore.',
    lookOutFor: ['Lesser flamingos (numbers vary with the season)', 'Ol Doinyo Lengai volcano', 'Engare Sero waterfall walk', 'Maasai cultural landscape'],
    bestFor: 'Adventurous travellers and photographers',
    match: ['natron'],
  },
  {
    slug: 'lake-eyasi', name: 'Lake Eyasi', kind: 'park', region: 'South-west of the Ngorongoro highlands',
    fromNairobi: 'About 4 hours by road from Arusha',
    summary: 'A seasonal soda lake in the Rift Valley, visited mainly for cultural encounters with the Hadzabe and Datoga communities, arranged respectfully through local guides.',
    lookOutFor: ['Cultural visits with local communities', 'Lakeshore birdlife', 'Rift Valley scenery', 'Onion farms and baobab country'],
    bestFor: 'Culture, combined with Ngorongoro',
    match: ['eyasi'],
  },
  {
    slug: 'nyerere', name: 'Nyerere National Park', kind: 'park', region: 'Southern Tanzania, on the Rufiji River',
    fromNairobi: 'Usually reached by light aircraft from Dar es Salaam or Zanzibar',
    summary: "Created in 2019 from the northern part of the former Selous Game Reserve, it is one of Africa's largest protected areas. Boat safaris on the Rufiji River and its lakes are a highlight alongside game drives.",
    lookOutFor: ['African wild dog', 'Lion, elephant and buffalo', 'Hippo and Nile crocodile from the boat', 'Rich birdlife along the river'],
    bestFor: 'Boat safaris and a remote southern safari',
    match: ['nyerere', 'selous'],
  },
  {
    slug: 'ruaha', name: 'Ruaha National Park', kind: 'park', region: 'Iringa Region, central-southern Tanzania',
    fromNairobi: 'Usually reached by light aircraft from Dar es Salaam or Arusha',
    summary: 'A large, wild park along the Great Ruaha River, with baobab-studded hills and very few vehicles. It sits where East and Southern African species overlap.',
    lookOutFor: ['Lion and leopard', 'Greater and lesser kudu, sable and roan antelope', 'Elephant herds along the river', 'Wild dog in some seasons'],
    bestFor: 'Experienced safari travellers wanting space',
    match: ['ruaha'],
  },
  {
    slug: 'mikumi', name: 'Mikumi National Park', kind: 'park', region: 'Morogoro Region, west of Dar es Salaam',
    fromNairobi: 'About 4–5 hours by road from Dar es Salaam',
    summary: 'Open floodplains on the Mkata River, crossed by the main Dar es Salaam–Iringa highway. It is the most accessible park by road from Dar es Salaam and is often visited on short safaris from Zanzibar.',
    lookOutFor: ['Lion and elephant', 'Giraffe, zebra and buffalo', 'Hippo pools', 'Eland and wildebeest on the plains'],
    bestFor: 'Short safaris from Dar es Salaam or Zanzibar',
    match: ['mikumi'],
  },
  {
    slug: 'gombe-mahale', name: 'Gombe Stream & Mahale Mountains', kind: 'park', region: 'Western Tanzania, on Lake Tanganyika',
    fromNairobi: 'Reached by flight to Kigoma, then by boat (Gombe) or by charter flight and boat (Mahale)',
    summary: "Two forested parks on the shore of Lake Tanganyika, known for habituated wild chimpanzees. Gombe is where Jane Goodall began her chimpanzee research in 1960. Treks follow park rules on group size and viewing time.",
    lookOutFor: ['Wild chimpanzees (habituated groups)', 'Red colobus and other primates', 'Forest birds', 'Lake Tanganyika beaches'],
    bestFor: 'Chimpanzee trekking',
    match: ['gombe', 'mahale'],
  },
];

export const homepageTanzaniaParkSlugs = ['serengeti', 'ngorongoro', 'tarangire', 'lake-manyara'];
