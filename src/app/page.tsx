import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { safaris } from '@/data/safaris';
import HomeClient from './HomeClient';
import TourStyleTabs from '@/components/TourStyleTabs';
import { kenyaParks, homepageParkSlugs } from '@/data/kenyaParks';
import { tanzaniaParks, homepageTanzaniaParkSlugs } from '@/data/tanzaniaParks';
import { privateNairobiTours, groupNairobiTours, groupCoastTours, festiveNairobiTours, toCard } from '@/data/tourStyles';

export const metadata: Metadata = {
  title: { absolute: 'Kenya Safaris, Nairobi National Park Tours & Day Trips from Nairobi | C.A.T.S Safaris' },
  description: 'Book Kenya safari packages, private Nairobi National Park tours, day trips from Nairobi, Masai Mara and Amboseli safaris, Kenya–Tanzania safaris and Diani beach holidays. Reply within 24 hours.',
  alternates: { canonical: '/', languages: { en: '/', de: '/de', fr: '/fr', 'x-default': '/' } },
};

const heroSlides = [
  { primary: true, image: 'https://ik.imagekit.io/axd1riwnv/Africa-Kenya-Masai-Mara-Cheetah-on-termite-mound.jpg', alt: 'Cheetah on a termite mound in the Masai Mara, Kenya', tag: 'Kenya \u2022 Tanzania \u2022 East Africa', heading: 'Discover Kenya and East Africa Through Authentic Safari Experiences', description: 'Explore Kenya, Tanzania and beyond with locally organised private safaris, group adventures, wildlife experiences and personalised travel arrangements.', cta: { label: 'Explore Safaris', href: '/kenya-safaris' }, secondary: { label: 'Plan Your Safari', href: '/contact' } },
  { image: 'https://images.pexels.com/photos/14896671/pexels-photo-14896671.jpeg?auto=compress&cs=tinysrgb&w=1920', alt: 'Giraffe in Nairobi National Park', tag: 'Day Trip \u2022 8 Hours', heading: 'Nairobi National Park', description: 'Experience an urban safari in the only national park within a capital city. Spot lions, rhinos, and giraffes just minutes from downtown Nairobi.', cta: { label: 'Explore Day Trips', href: '/nairobi-excursions-day-trips' }, secondary: { label: 'Book This Safari', href: '/safari/nairobi-national-park-half-day-private-tour' } },
  { image: 'https://ik.imagekit.io/axd1riwnv/2%20migration.jpg', alt: 'Wildebeest crossing Mara River during the Great Migration', tag: '3 Days \u2022 Masai Mara', heading: '3 Day Masai Mara', description: 'Witness the Great Wildebeest Migration, Big Five wildlife, and legendary Mara sunsets in one unforgettable safari.', cta: { label: 'View Masai Mara Safaris', href: '/kenya-safaris/masai-mara' }, secondary: { label: 'Book This Safari', href: '/safari/3-day-mara-encounter-masai-mara' } },
  { image: 'https://ik.imagekit.io/axd1riwnv/Amboseli-Kenya-the-shoulder-of-Kilimanjaro-scaled.jpg', alt: 'Elephants beneath Kilimanjaro in Amboseli', tag: '3 Days \u2022 Amboseli', heading: '3 Day Amboseli', description: 'Walk among the largest elephant herds in Africa with the snow-capped peak of Mount Kilimanjaro painting the horizon.', cta: { label: 'Explore Amboseli', href: '/kenya-safaris/amboseli' }, secondary: { label: 'Book This Safari', href: '/safari/3-day-amboseli-classic' } },
  { image: 'https://images.pexels.com/photos/27722327/pexels-photo-27722327.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', alt: 'Diani Beach Kenya coast', tag: 'Beach Extensions', heading: 'Beach Safari Extensions', description: 'Combine thrilling Big Five game drives with the powdery white sands of Diani Beach, Watamu, and Zanzibar.', cta: { label: 'View Beach Packages', href: '/kenya-safaris/kenya-and-diani' }, secondary: { label: 'Book This Safari', href: '/safari/7-day-kenya-safari-and-diani-beach' } },
];

const exploreDestinations = [
  { title: 'Kenya Safaris', desc: 'Masai Mara, Amboseli, Tsavo & more iconic parks', image: 'https://ik.imagekit.io/axd1riwnv/2%20migration.jpg', href: '/kenya-safaris' },
  { title: 'Tanzania Safaris', desc: 'Serengeti, Ngorongoro & Tarangire adventures', image: 'https://ik.imagekit.io/axd1riwnv/Serengeti-National-Park-Western-part.jpg', href: '/tanzania-safaris' },
  { title: 'Beach Holidays', desc: 'Diani, Zanzibar & coastal paradise escapes', image: 'https://images.pexels.com/photos/27722327/pexels-photo-27722327.jpeg?auto=compress&cs=tinysrgb&w=800', href: '/kenya-safaris/kenya-and-diani' },
  { title: 'Mountain Climbing', desc: 'Kilimanjaro & Mt. Kenya summit adventures', image: 'https://ik.imagekit.io/axd1riwnv/Kenya_SouthEastChyuluHills_GreatPlainsOlDonyo_WildlifeGiraffeKilimanjaro1-1-2-750x450.jpg', href: '/mountain-climbing' },
];

const safariCategories = [
  { title: 'NAIROBI EXCURSIONS', image: 'https://ik.imagekit.io/axd1riwnv/Nairobi%20National%20Park/Nairobi-National-Park.jpg', description: 'C.A.T.S Safaris offers you full and half-day excursions & trips from Nairobi.', href: '/kenya-safaris/nairobi-excursions', cta: 'View Nairobi Excursions & Daytrips' },
  { title: 'KENYA SAFARI FROM NAIROBI', image: 'https://ik.imagekit.io/axd1riwnv/4-days-tsavo-eastamboseli-salt-lick-reserve-kenya_Ma8DJ.jpeg', description: 'Explore our multi-day Kenya safari adventures ranging from 2 \u2013 12 days from Nairobi.', href: '/kenya-safaris/short-safaris', cta: 'View Kenya Safaris from Nairobi' },
  { title: 'NAIROBI TO DIANI BEACH SAFARIS', image: 'https://ik.imagekit.io/axd1riwnv/5-days-amboseli-lake-nakuru-an17368567244.webp', description: "Enjoy a Kenya wildlife safari then finish up your holiday at Kenya's Diani Beach.", href: '/kenya-safaris/nairobi-to-diani', cta: 'View Nairobi to Diani Beach Safaris' },
  { title: 'DIANI BEACH KENYA SAFARIS', image: 'https://images.pexels.com/photos/27722327/pexels-photo-27722327.jpeg?auto=compress&cs=tinysrgb&w=800', description: "Explore our Kenya safaris from beach resorts of Diani \u2013 voted Africa's leading beach destination.", href: '/kenya-safaris/kenya-and-diani', cta: 'View Kenya Safaris from Diani Beach' },
  { title: 'AMBOSELI KENYA SAFARIS', image: 'https://ik.imagekit.io/axd1riwnv/10-reasons-to-visit-amboseli-national-park-1.jpg', description: 'Explore Amboseli \u2013 famous for large herds of elephants and scenic views of Mount Kilimanjaro.', href: '/kenya-safaris/amboseli', cta: 'View Amboseli Kenya Safaris' },
  { title: 'KENYA FLIGHT SAFARIS', image: 'https://ik.imagekit.io/axd1riwnv/161Kenya_Day3m.jpg', description: 'Book Kenya flight Safaris and explore Masai Mara, Amboseli, Samburu & Lewa Conservancy.', href: '/kenya-flight-safaris', cta: 'View Kenya Flight Safaris' },
  { title: 'MASAI MARA KENYA SAFARIS', image: 'https://ik.imagekit.io/axd1riwnv/2%20migration.jpg', description: 'Masai Mara is home of the Great Wildebeest Migration, Big Five of Africa, Big cats, Masai culture etc.', href: '/kenya-safaris/masai-mara', cta: 'View Masai Mara Kenya Safaris' },
  { title: 'KENYA BEACH TO NAIROBI SAFARIS', image: 'https://ik.imagekit.io/axd1riwnv/4-days-Amboseli-Taita-hills-and-Tsavo-east-safari.jpg', description: 'Book Exciting African safaris starting from/to the beautiful Diani beach resorts.', href: '/kenya-safaris/beach-to-nairobi', cta: 'View Safaris from Kenya Beach' },
  { title: 'KENYA-TANZANIA SAFARIS', image: 'https://ik.imagekit.io/axd1riwnv/Serengeti-National-Park-Western-part.jpg', description: 'Experience wildlife parks, private conservancies, beaches and mountains of Kenya & Tanzania.', href: '/kenya-tanzania-safaris', cta: 'View Combined Kenya & Tanzania Safaris' },
  { title: 'KENYA SAFARI & DIANI BEACH', image: 'https://ik.imagekit.io/axd1riwnv/Boat-safari-Lake-Naivasha-hippo-28229-scaled.jpg', description: 'Experience the best of both worlds \u2013 a thrilling Kenya safari and a dream Diani beach vacation.', href: '/kenya-safaris/safaris-from-diani', cta: 'View Kenya Safari + Diani Tours' },
  { title: 'KENYA SHORT GROUP SAFARIS', image: 'https://ik.imagekit.io/axd1riwnv/4-days-masai-mara-and-lake-nakuru-park-group-joining-landcruiser_Urf4r.jpeg', description: 'Join our exciting Kenya short Group safari Tours from Nairobi in 4x4 safari jeeps.', href: '/kenya-safaris/group-tours-nairobi', cta: 'View Kenya Group Joining Safaris' },
  { title: 'TANZANIA SAFARI HOLIDAYS', image: 'https://ik.imagekit.io/axd1riwnv/Ngorongoro-crater3.jpg', description: 'Exciting 4x4 Tanzania safaris from Arusha town. Explore Serengeti, Ngorongoro, Manyara & Tarangire.', href: '/tanzania-safaris', cta: 'View Tanzania Safari Tours' },
  { title: 'ZANZIBAR BEACH HOLIDAYS', image: 'https://images.pexels.com/photos/34231432/pexels-photo-34231432.jpeg?auto=compress&cs=tinysrgb&w=800', description: "Pre/post your African safari holiday in Kenya & Tanzania, enjoy a beach holiday at Africa's leading beach destination \u2013 Zanzibar!", href: '/kenya-safaris/zanzibar', cta: 'View Zanzibar Beach Vacations' },
  { title: 'MOUNTAIN CLIMBING ADVENTURES', image: 'https://ik.imagekit.io/axd1riwnv/Kenya_SouthEastChyuluHills_GreatPlainsOlDonyo_WildlifeGiraffeKilimanjaro1-1-2-750x450.jpg', description: 'Best Africa mountain climbing adventure tour. Climb Mount Kenya and Mount Kilimanjaro (Roof of Africa).', href: '/mountain-climbing', cta: 'View Mountain Climbing Tours' },
  { title: 'EAST AFRICA BEACH HOLIDAYS', image: 'https://images.pexels.com/photos/13418220/pexels-photo-13418220.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Best family-friendly beach holidays on the sandy beaches of Mombasa, Diani, Malindi, Watamu, Lamu & Zanzibar.', href: '/kenya-safaris/kenya-and-diani', cta: 'View Memorable Beach Holidays' },
  { title: 'KENYA-UGANDA GORILLA SAFARIS', image: 'https://images.pexels.com/photos/38294718/pexels-photo-38294718.jpeg?auto=compress&cs=tinysrgb&w=800', description: "Combine Kenya wildlife safaris with mountain gorilla trekking in Uganda's Bwindi Impenetrable Forest.", href: '/kenya-uganda-safaris', cta: 'View Kenya-Uganda Safaris' },
  { title: 'KENYA-RWANDA GORILLA SAFARIS', image: 'https://images.pexels.com/photos/38294705/pexels-photo-38294705.jpeg?auto=compress&cs=tinysrgb&w=800', description: "Explore Kenya's Big Five parks, then trek to see mountain gorillas and golden monkeys in Rwanda.", href: '/kenya-rwanda-safaris', cta: 'View Kenya-Rwanda Safaris' },
  { title: 'KENYA EXTENDED SAFARIS', image: 'https://ik.imagekit.io/axd1riwnv/Samburu-National-Park.jpg', description: "Explore Kenya's finest parks on our 7\u201312 day extended safaris \u2013 Samburu, Mara, Amboseli, Tsavo & more.", href: '/kenya-safaris/extended-safaris', cta: 'View Extended Kenya Safaris' },
  { title: 'DIANI BEACH EXCURSIONS', image: 'https://ik.imagekit.io/axd1riwnv/flamingos-lake-nakuru-national-park-kenya_50501081321_o.jpg', description: 'Day trips and short excursions from Diani Beach \u2013 Shimba Hills, Wasini Island, Tsavo East & more.', href: '/kenya-safaris/diani-excursions', cta: 'View Diani Beach Excursions' },
  { title: 'AFRICA SAFARI EXPERIENCES', image: 'https://ik.imagekit.io/axd1riwnv/Africa-Kenya-Masai-Mara-Cheetah-on-termite-mound.jpg', description: 'You came to Africa to live an experience \u2013 to see the Big 5, Big cats, wildebeest migration & so much more!', href: '/holiday-experiences', cta: 'Explore Africa Safari Experiences' },
];

const curatedExperiences = [
  { title: 'Masai Mara Hot Air Balloon Safari', desc: 'Experience the exceptional perspective as you rise above the earth on a hot air balloon safari. The Masai Mara unfolds beneath you \u2014 vast herds of wildebeest, golden grasslands, and a champagne bush breakfast awaiting your landing.', image: 'https://ik.imagekit.io/axd1riwnv/BANNER-MASAI-MARA-2026-1024x576.png', href: '/holiday-experiences' },
  { title: 'Great Wildebeest Migration', desc: 'Embark on a journey to witness the largest herding mass of wildlife on the planet. Millions of wildebeest, zebra, and gazelle thunder across the Mara River in dramatic crossings.', image: 'https://ik.imagekit.io/axd1riwnv/experiences-great-migration-safaris-1600x670-Wildebeest-jumping-into-Mara-River-Great-Migration-Kenya-Tanzania-65138518_xxl.jpg', href: '/kenya-safaris/masai-mara' },
  { title: 'Masai Village Cultural Visit', desc: "Get to know the oldest tribes of East Africa \u2014 the Maasai and Samburu people. Known for their vibrant beadwork, warrior dances, and centuries-old traditions.", image: 'https://ik.imagekit.io/axd1riwnv/10-reasons-to-visit-amboseli-national-park-1.jpg', href: '/holiday-experiences' },
  { title: 'Safari Sundowners', desc: "Celebrate Africa's famous 'Happy Hour' with a sundowner. After a full day of wildlife tracking, settle into a scenic viewpoint as the African sun dips below the horizon.", image: 'https://ik.imagekit.io/axd1riwnv/Amboseli-Kenya-the-shoulder-of-Kilimanjaro-scaled.jpg', href: '/holiday-experiences' },
  { title: 'Night Game Drives', desc: 'Explore the African wilds after dark, when up to 70 percent of animal species become active. Spot aardvarks, bush babies, hunting leopards under a canopy of stars.', image: 'https://ik.imagekit.io/axd1riwnv/4-days-Amboseli-Taita-hills-and-Tsavo-east-safari.jpg', href: '/holiday-experiences' },
  { title: 'East Africa Beach Holidays', desc: "Explore Kenya's 563 km of coastline featuring crystalline sand beaches like Diani, Malindi, Watamu, Lamu, and Zanzibar \u2014 the perfect post-safari paradise.", image: 'https://images.pexels.com/photos/13418220/pexels-photo-13418220.jpeg?auto=compress&cs=tinysrgb&w=800', href: '/kenya-safaris/kenya-and-diani' },
];

const trustPoints = [
  { title: 'Locally Organised in Nairobi, Kenya', desc: 'Safaris planned and run by a Kenyan team with a network of trusted partners.', icon: 'M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z', href: '' },
  { title: 'Team Leader Guiding Safaris Since 2010', desc: 'More than 15 years across safari, tourism, transport and travel operations.', icon: 'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z', href: '/about' },
  { title: 'Private or Group Joining Tours', desc: 'Your own vehicle and timings, or a shared departure (minimum 7 travellers).', icon: 'M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z', href: '' },
  { title: '15+ Leased Vehicles Through Trusted Partners', desc: 'Contracted partners bound by agreement on booking confirmation.', icon: 'M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12', href: '/transport-solutions' },
  { title: 'Clear Deposits & Written Booking Terms', desc: 'Deposit from 20% (day trips) to 50% (Kenya\u2013Tanzania); seasons and refunds set out in writing.', icon: 'M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z', href: '/travel-info/booking-terms' },
  { title: '24/7 Support \u00b7 Reply Within 24 Hours', desc: 'WhatsApp +254 723 951 388 for the fastest help with day trips and Nairobi National Park.', icon: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z', href: '/contact' },
];

const whyChoose = [
  { title: '100% Customizable', desc: 'Every safari is tailored to your preferences, schedule, and budget.' },
  { title: 'Local Experts', desc: "Our guides are born and raised in Kenya \u2013 the wildlife parks are their second home." },
  { title: 'Transparent Quotations', desc: 'Every quotation lists what is included and excluded, with deposits, payment dates and cancellation terms set out in writing.' },
  { title: 'Memorable Experiences', desc: 'Create unforgettable memories with thoughtfully planned adventures.' },
  { title: 'Personalized Support', desc: 'Dedicated assistance at every step, from booking to safari completion.' },
  { title: '15+ Years of East African Tourism & Safari Experience', desc: 'Our team leader brings more than 15 years of experience across safari, tourism, transport and travel operations.' },
];

const homeFaqs = [
  { q: 'How do I book a safari with C.A.T.S?', a: "Simply contact us via our website form, email info@catssafaris.com, or WhatsApp +254 723 951 388. We'll send you a personalised quote within 24 hours. A deposit secures your safari (20% day trips, 30% for 2–3 days, 40% for 4–12 days, 50% Kenya–Tanzania), with the balance due 60 days before departure for standard safaris (90 days for luxury and group, 120 days for peak season; full payment for bookings within 30 days). See our booking terms for details." },
  { q: 'What is the best time to visit Kenya for a safari?', a: "Kenya is a year-round destination. Dry seasons (June\u2013October and January\u2013February) offer the best game viewing. The Great Migration peaks July\u2013October. Our Low Season (6 January\u201330 April) has the best-value rates, and the long rains (usually April\u2013May) bring lush green landscapes. Peak Season is 1 July\u201331 October, 20 December\u20135 January and Easter." },
  { q: 'What vehicles do you use for game drives?', a: "Game drives use 4x4 Toyota Land Cruisers and safari vans with pop-up roofs, drawn from 15+ leased vehicles through trusted partners and contracted partners bound by agreement on booking confirmation. Vehicle type, seating and luggage space depend on the package and group size, and your vehicle is confirmed in writing when you book." },
  { q: 'What is included in your safari packages?', a: "Inclusions are listed on every package page and confirmed in your itinerary. Multi-day safaris typically include accommodation and meals as stated, park fees where listed, transport in a safari vehicle with a driver-guide, game drives and drinking water. International flights, visas, travel insurance, tips and personal expenses are excluded unless stated in writing." },
  { q: 'Can you accommodate dietary requirements?', a: "Absolutely. All our partner lodges cater to vegetarian, vegan, gluten-free, halal, kosher, and other dietary needs. Just let us know when booking." },
];

function getFeaturedPackages() {
  const slugs = ['3-day-mara-encounter-masai-mara', 'nairobi-national-park-half-day-private-tour', '4-day-amboseli-tsavo-beast-to-beach', '5-days-masai-mara-amboseli-unlimited-wildlife', '5-day-zanzibar-beach-holiday', '6-day-mount-kilimanjaro-marangu-route'];
  return slugs.map(s => safaris.find(sf => sf.slug === s)).filter(Boolean);
}

export default function HomePage() {
  const featured = getFeaturedPackages();
  return (
    <main>
      <HomeClient slides={heroSlides} />

      {/* TRUST STRIP */}
      <section aria-label="Why travellers book with C.A.T.S" className="border-b border-[var(--savannah-dust)] bg-[#2d3530] py-8 text-white">
        <ul className="mx-auto grid max-w-7xl gap-x-6 gap-y-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {trustPoints.map((t) => (
            <li key={t.title} className="flex items-start gap-3">
              <svg className="mt-0.5 h-6 w-6 flex-shrink-0 text-[#d4b97a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d={t.icon} /></svg>
              <div>
                <p className="text-sm font-semibold">{t.href ? <Link prefetch={false} href={t.href} className="underline decoration-[#d4b97a]/60 underline-offset-4 hover:text-[#d4b97a]">{t.title}</Link> : t.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-white/70">{t.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* TOUR STYLE TABS: PRIVATE / GROUP / FESTIVE */}
      <TourStyleTabs tabs={[
        { key: 'private', label: 'Private Tours', href: '/private-tours', cta: 'View All Private Tours', blurb: 'Your own 4x4 vehicle and driver-guide, flexible timings and hotel or JKIA pickup — from Nairobi National Park to the Masai Mara.', tours: ['nairobi-national-park-half-day-private-tour','amboseli-national-park-day-trip','lake-naivasha-crescent-island-hells-gate-park-day-trip','3-day-mara-encounter-masai-mara','3-day-amboseli-classic','5-days-masai-mara-amboseli-unlimited-wildlife'].map((s) => privateNairobiTours().find((t) => t.slug === s)).filter((t): t is NonNullable<typeof t> => Boolean(t)).map(toCard) },
        { key: 'group', label: 'Group Joining Tours', href: '/group-tours', cta: 'View All Group Tours', blurb: 'Share the vehicle and the cost. Budget-friendly group safaris from Nairobi and the Kenya coast — ideal for solo travellers and couples.', tours: [...groupNairobiTours(), ...groupCoastTours()].slice(0, 6).map(toCard) },
        { key: 'festive', label: 'Festive Season 2026/27', href: '/festive-season-safaris', cta: 'View Christmas & New Year Safaris', blurb: 'Christmas and New Year from Nairobi: holiday game drives, Boxing Day day trips and short festive safaris. Peak dates 20 Dec – 5 Jan fill early. Festive supplements / extra costs apply and are confirmed upon booking.', tours: festiveNairobiTours().filter((t) => t.durationUnit === 'hours' || t.duration <= 3).slice(0, 6).map(toCard) },
      ]} />

      {/* EXPLORE EAST AFRICA */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--sunset-bronze)]">Destination</p>
          <h2 className="mt-2 font-playfair text-3xl font-bold text-[var(--driftwood)] sm:text-4xl">Explore East Africa</h2>
          <p className="mt-3 max-w-2xl text-[var(--misty-sage)]">From the iconic Masai Mara to the pristine beaches of Zanzibar, discover the best of Kenya and Tanzania.</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {exploreDestinations.map(d => (
              <Link prefetch={false} key={d.title} href={d.href} className="group relative block h-72 overflow-hidden rounded-2xl shadow-md transition hover:-translate-y-2 hover:shadow-xl">
                <Image src={d.image} alt={d.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-80 transition group-hover:opacity-90" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-playfair text-xl font-bold text-white">{d.title}</h3>
                  <p className="mt-1 text-sm text-white/70">{d.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--golden-savannah)]">View Packages <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M9 5l7 7-7 7" /></svg></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* KENYA PARKS */}
      <section className="py-16 md:py-20 bg-[#f7f4ed]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--sunset-bronze)]">Kenya Parks Guide</p>
              <h2 className="mt-2 font-playfair text-3xl font-bold text-[var(--driftwood)] sm:text-4xl">Kenya&apos;s National Parks, Reserves &amp; Conservancies</h2>
              <p className="mt-3 max-w-2xl text-[var(--misty-sage)]">What each park is known for, how far it is from Nairobi and which safaris go there.</p>
            </div>
            <Link prefetch={false} href="/kenya-parks" className="inline-flex flex-shrink-0 items-center gap-2 rounded-lg bg-[#856d3c] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#6f5a31]">View All Kenya Parks</Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homepageParkSlugs.map((slug) => kenyaParks.find((p) => p.slug === slug)).filter((p): p is NonNullable<typeof p> => Boolean(p && p.image)).map((p) => (
              <Link prefetch={false} key={p.slug} href={`/kenya-parks#${p.slug}`} className="group relative block h-64 overflow-hidden rounded-2xl shadow-md transition hover:-translate-y-1 hover:shadow-xl">
                <Image src={p.image as string} alt={p.imageAlt || p.name} fill loading="lazy" className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-playfair text-lg font-bold text-white">{p.name}</h3>
                  <p className="mt-1 text-xs text-white/75">{p.bestFor}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TANZANIA PARKS */}
      <section className="pb-16 md:pb-20 bg-[#f7f4ed]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--sunset-bronze)]">Tanzania Parks Guide</p>
              <h2 className="mt-2 font-playfair text-3xl font-bold text-[var(--driftwood)] sm:text-4xl">Tanzania&apos;s National Parks &amp; Conservation Areas</h2>
              <p className="mt-3 max-w-2xl text-[var(--misty-sage)]">Serengeti, Ngorongoro, Tarangire and more: what each park is known for and which safaris go there.</p>
            </div>
            <Link prefetch={false} href="/tanzania-parks" className="inline-flex flex-shrink-0 items-center gap-2 rounded-lg bg-[#856d3c] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#6f5a31]">View All Tanzania Parks</Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homepageTanzaniaParkSlugs.map((slug) => tanzaniaParks.find((p) => p.slug === slug)).filter((p): p is NonNullable<typeof p> => Boolean(p)).map((p) => (
              <Link prefetch={false} key={p.slug} href={`/tanzania-parks#${p.slug}`} className="group relative block h-64 overflow-hidden rounded-2xl bg-[#2d3530] shadow-md transition hover:-translate-y-1 hover:shadow-xl">
                {p.image ? (
                  <>
                    <Image src={p.image} alt={p.imageAlt || p.name} fill loading="lazy" className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  </>
                ) : (
                  <svg className="absolute left-5 top-5 h-10 w-10 text-[#d4b97a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M3 20l6-12 4 7 3-4 5 9H3z" /></svg>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-playfair text-lg font-bold text-white">{p.name}</h3>
                  <p className="mt-1 text-xs text-white/75">{p.bestFor}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 18-CARD SAFARI CATALOGUE */}
      <section className="py-16 md:py-24 bg-[var(--warm-ivory)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-playfair text-3xl font-bold text-[var(--driftwood)] sm:text-4xl">Our Africa Safaris in Kenya, Tanzania &amp; Zanzibar</h2>
          <p className="mt-3 text-[var(--misty-sage)]">Check out our many East Africa safari tours:</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {safariCategories.map(cat => (
              <div key={cat.title} className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--savannah-dust)] bg-white shadow-sm transition-all hover:shadow-lg hover:border-[var(--sunset-bronze)]/40">
                <Link prefetch={false} href={cat.href} className="relative block h-48 overflow-hidden"><Image src={cat.image} alt={cat.title} fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" /></Link>
                <div className="flex flex-1 flex-col p-5 text-center">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-[var(--driftwood)]">{cat.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--misty-sage)]">{cat.description}</p>
                  <Link prefetch={false} href={cat.href} className="mt-4 block rounded-lg bg-[var(--sunset-bronze)] py-3 px-4 text-[13px] font-semibold text-white transition hover:bg-[#8c7544]">{cat.cta}</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none"><div className="w-[80%] max-w-[500px] aspect-square opacity-[0.03]"><Image src="/cats-logo.png" alt="" fill className="object-contain" sizes="500px" /></div></div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--sunset-bronze)]">Why Choose Collective African Tours &amp; Safaris</p>
            <h2 className="mt-2 font-playfair text-3xl font-bold text-[var(--driftwood)] sm:text-4xl">Your Trusted Safari Partner</h2>
            <p className="mx-auto mt-3 max-w-2xl text-[var(--misty-sage)]">We offer expert guides, personalized itineraries, reliable service, and great value.</p>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map(item => (
              <div key={item.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-600"><svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg></div>
                <h3 className="mt-5 text-lg font-bold text-[var(--driftwood)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--misty-sage)]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GUIDES & VEHICLES */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative h-[400px] overflow-hidden rounded-2xl shadow-lg"><Image src="https://ik.imagekit.io/axd1riwnv/4-days-masai-mara-and-lake-nakuru-park-group-joining-landcruiser_Urf4r.jpeg" alt="C.A.T.S 4x4 Land Cruiser on game drive" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" /></div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--sunset-bronze)]">Your Safari Team</p>
              <h2 className="mt-2 font-playfair text-3xl font-bold text-[var(--driftwood)] sm:text-4xl">We Offer The Very Best Guides &amp; Safari Vehicles</h2>
              <p className="mt-6 text-base leading-relaxed text-[var(--misty-sage)]">Every C.A.T.S safari is led by an <strong className="text-[var(--driftwood)]">experienced local driver-guide</strong> &mdash; born and raised in Kenya and fluent in wildlife behaviour and park routes.</p>
              <p className="mt-4 text-base leading-relaxed text-[var(--misty-sage)]">You&apos;ll travel in <strong className="text-[var(--driftwood)]">4x4 Toyota Land Cruisers or safari vans</strong> with pop-up roofs for game viewing, from 15+ leased vehicles through trusted partners. Your vehicle type and seating are confirmed in writing when you book.</p>
              <Link prefetch={false} href="/transport-solutions" className="mt-6 inline-flex items-center gap-2 font-semibold text-[var(--sunset-bronze)] hover:underline">View Our Fleet &amp; Transport Solutions <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M9 5l7 7-7 7" /></svg></Link>
            </div>
          </div>
        </div>
      </section>

      {/* MEET DAVID */}
      <section className="py-20 bg-[var(--deep-jungle)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--golden-savannah)]">The Heart of C.A.T.S</p>
              <h2 className="mt-3 font-playfair text-3xl font-bold text-white sm:text-4xl md:text-5xl">Meet David &mdash; Your Safari Architect</h2>
              <p className="mt-6 text-lg leading-relaxed text-white/85">David has spent over 15 years guiding travellers through the wild heart of East Africa. Growing up in Kenya, he watched the Masai Mara transform visitors from curious tourists into passionate advocates for African wildlife.</p>
              <p className="mt-4 text-base leading-relaxed text-white/70">Today, David leads a network of trusted local partners spanning Kenya, Tanzania, Uganda, and Rwanda. He personally reviews every itinerary, hand-selects guides and lodges, and is available on WhatsApp for every guest.</p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link prefetch={false} href="/contact" className="rounded-lg bg-[var(--sunset-bronze)] px-8 py-3.5 text-center font-semibold text-white transition hover:bg-[#8c7544]">Chat With David</Link>
                <a href="https://wa.me/254723951388" target="_blank" rel="noopener noreferrer" className="rounded-lg border-2 border-white/30 px-8 py-3.5 text-center font-semibold text-white transition hover:bg-white/10">WhatsApp David</a>
              </div>
            </div>
            <div className="relative h-[350px] overflow-hidden rounded-2xl shadow-xl lg:col-span-2 lg:h-[450px]"><Image src="https://ik.imagekit.io/axd1riwnv/experiences-great-migration-safaris-1600x670-Wildebeest-jumping-into-Mara-River-Great-Migration-Kenya-Tanzania-65138518_xxl.jpg" alt="Great Migration" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" /></div>
          </div>
        </div>
      </section>

      {/* TRAVEL PREP */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--sunset-bronze)]">Prepare for Your Safari</p>
          <h2 className="mt-2 font-playfair text-3xl font-bold text-[var(--driftwood)] sm:text-4xl">Essential Travel Resources</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Kenya eVisa / ETA', desc: 'How to apply for your Kenya electronic travel authorisation.', href: '/travel-info/kenya-visa', img: 'https://ik.imagekit.io/axd1riwnv/Nairobi%20National%20Park/Nairobi-National-Park.jpg' },
              { title: 'Tanzania eVisa', desc: 'Everything about obtaining your Tanzania tourist visa online.', href: '/travel-info/tanzania-visa', img: 'https://ik.imagekit.io/axd1riwnv/Serengeti-National-Park-Western-part.jpg' },
              { title: 'Kenya Safari Lodges', desc: 'Browse handpicked lodges across all major Kenya national parks.', href: '/travel-info/kenya-lodges', img: 'https://ik.imagekit.io/axd1riwnv/4-days-Amboseli-Taita-hills-and-Tsavo-east-safari.jpg' },
              { title: 'Tanzania Safari Lodges', desc: 'Discover lodges in Serengeti, Ngorongoro, and Tarangire.', href: '/travel-info/tanzania-lodges', img: 'https://ik.imagekit.io/axd1riwnv/Ngorongoro-crater3.jpg' },
              { title: 'What to Pack', desc: 'Complete packing list for an East Africa safari.', href: '/travel-info/what-to-pack', img: 'https://ik.imagekit.io/axd1riwnv/Amboseli-Kenya-the-shoulder-of-Kilimanjaro-scaled.jpg' },
              { title: 'Safari FAQs', desc: 'Answers to common questions about booking, safety, and logistics.', href: '/faqs', img: 'https://ik.imagekit.io/axd1riwnv/2%20migration.jpg' },
            ].map(r => (
              <Link prefetch={false} key={r.title} href={r.href} className="group flex items-center gap-5 rounded-xl border border-[var(--savannah-dust)] bg-[var(--warm-ivory)] p-5 transition hover:shadow-md hover:border-[var(--sunset-bronze)]/40">
                <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg"><Image src={r.img} alt={r.title} fill className="object-cover transition-transform duration-300 group-hover:scale-110" sizes="80px" /></div>
                <div><h3 className="font-semibold text-[var(--driftwood)] group-hover:text-[var(--sunset-bronze)] transition">{r.title}</h3><p className="mt-1 text-sm text-[var(--misty-sage)]">{r.desc}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[var(--warm-ivory)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--sunset-bronze)]">Questions &amp; Answers</p>
          <h2 className="mt-2 font-playfair text-3xl font-bold text-[var(--driftwood)] sm:text-4xl">Frequently Asked Questions</h2>
          <p className="mt-3 max-w-2xl text-[var(--misty-sage)]">Find quick answers to common questions about our safari experiences, accommodations, and logistics.</p>
          <div className="mt-12 flex flex-col gap-16 lg:flex-row">
            <div className="lg:w-80 flex-shrink-0">
              <div className="rounded-2xl bg-[#f5f0e3] p-8">
                <h3 className="font-playfair text-xl font-bold text-[var(--driftwood)]">Still have questions?</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--misty-sage)]">Can&apos;t find the answer you&apos;re looking for? Check out our full FAQ page or contact our friendly team.</p>
                <Link prefetch={false} href="/faqs" className="mt-6 inline-block rounded-lg bg-[var(--logo-sage)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--forest-canopy)]">View All FAQs</Link>
              </div>
            </div>
            <div className="flex-1">
              <div className="rounded-2xl border border-[var(--savannah-dust)] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] md:p-10">
                {homeFaqs.map((faq, i) => (
                  <details key={i} className="group border-b border-[var(--savannah-dust)] last:border-0">
                    <summary className="flex cursor-pointer items-center justify-between py-5 font-semibold text-[var(--driftwood)] hover:text-[var(--sunset-bronze)] transition [&::-webkit-details-marker]:hidden"><span>{faq.q}</span><svg className="h-5 w-5 flex-shrink-0 text-[var(--sunset-bronze)] transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M19 9l-7 7-7-7" /></svg></summary>
                    <div className="pb-5 text-sm leading-relaxed text-[var(--misty-sage)]">{faq.a}</div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CTA BANNER */}
      <section className="relative py-24 sm:py-32">
        <Image src="https://ik.imagekit.io/axd1riwnv/BANNER-MASAI-MARA-2026-1024x576.png" alt="Golden sunset over the Masai Mara savannah" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-playfair text-3xl font-bold text-white sm:text-4xl md:text-5xl">Your Dream Safari Starts With a Single Message</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85">Tell us where you want to go, how long you want to stay, and what you want to see. We&apos;ll design a tailor-made itinerary &mdash; no obligation, no booking fees, just expert guidance from a team that knows East Africa inside and out.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link prefetch={false} href="/contact" className="rounded-lg bg-[var(--sunset-bronze)] px-10 py-4 text-lg font-semibold text-white transition hover:bg-[#8c7544] hover:shadow-xl">Get a Free Safari Quote</Link>
            <a href="https://wa.me/254723951388" target="_blank" rel="noopener noreferrer" className="rounded-lg border-2 border-white bg-white/10 px-10 py-4 text-lg font-semibold text-white backdrop-blur-sm transition hover:bg-white/25">WhatsApp Us</a>
          </div>
          <p className="mt-6 text-sm text-white/60">Email: info@catssafaris.com &nbsp;|&nbsp; Phone: +254 723 951 388</p>
        </div>
      </section>

      {/* SEO CONTENT */}
      <section className="py-16 sm:py-20 bg-[var(--warm-ivory)]">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-playfair text-2xl font-bold text-[var(--driftwood)] sm:text-3xl">Kenya Safari Holidays &amp; East Africa Tour Packages &mdash; Expert-Led Wildlife Experiences</h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--misty-sage)]">
            <p>Collective African Tours &amp; Safaris (C.A.T.S) is one of East Africa&apos;s most experienced safari operators, offering tailor-made <Link prefetch={false} href="/kenya-safaris" className="font-semibold text-[var(--sunset-bronze)] hover:underline">Kenya safari packages</Link>, <Link prefetch={false} href="/tanzania-safaris" className="font-semibold text-[var(--sunset-bronze)] hover:underline">Tanzania wildlife tours</Link>, <Link prefetch={false} href="/kenya-uganda-safaris" className="font-semibold text-[var(--sunset-bronze)] hover:underline">Uganda gorilla trekking safaris</Link>, and <Link prefetch={false} href="/kenya-rwanda-safaris" className="font-semibold text-[var(--sunset-bronze)] hover:underline">Rwanda primate expeditions</Link>. Based in Nairobi with a network of trusted partners across four countries, we design every journey around your interests &mdash; from affordable <Link prefetch={false} href="/kenya-safaris/group-tours-nairobi" className="font-semibold text-[var(--sunset-bronze)] hover:underline">group tours</Link> to exclusive <Link prefetch={false} href="/kenya-flight-safaris" className="font-semibold text-[var(--sunset-bronze)] hover:underline">fly-in luxury safaris</Link>.</p>
            <p>Our Kenya safari holidays cover the country&apos;s most iconic national parks and reserves: the <Link prefetch={false} href="/kenya-safaris/masai-mara" className="font-semibold text-[var(--sunset-bronze)] hover:underline">Masai Mara</Link> (home to the annual Great Migration and unrivalled Big Five game drives), <Link prefetch={false} href="/kenya-safaris/amboseli" className="font-semibold text-[var(--sunset-bronze)] hover:underline">Amboseli National Park</Link> (famed for its elephant herds and Kilimanjaro views), Tsavo East and West (Kenya&apos;s largest wilderness area), Lake Nakuru (flamingos and rhinos), Samburu (rare Northern Five species), and <Link prefetch={false} href="/kenya-safaris/nairobi-excursions" className="font-semibold text-[var(--sunset-bronze)] hover:underline">Nairobi National Park</Link> &mdash; the only place on earth where you can photograph a black rhino against a city skyline.</p>
            <p>Beyond Kenya, we operate cross-border <Link prefetch={false} href="/kenya-tanzania-safaris" className="font-semibold text-[var(--sunset-bronze)] hover:underline">Kenya-Tanzania safari packages</Link> combining the Masai Mara with Tanzania&apos;s Serengeti National Park, Ngorongoro Crater, Tarangire, and Lake Manyara. Bush-and-beach combos pair thrilling game drives with the white-sand shores of <Link prefetch={false} href="/kenya-safaris/kenya-and-diani" className="font-semibold text-[var(--sunset-bronze)] hover:underline">Diani Beach</Link>, Watamu, and <Link prefetch={false} href="/kenya-safaris/zanzibar" className="font-semibold text-[var(--sunset-bronze)] hover:underline">Zanzibar</Link>.</p>
            <p>C.A.T.S safaris are led by experienced local driver-guides in 4x4 Land Cruisers or safari vans with pop-up roofs, with accommodation from Economy to Superior Luxury. Park fees, meals and transfers are included as listed on each package page. We also offer <Link prefetch={false} href="/flights" className="font-semibold text-[var(--sunset-bronze)] hover:underline">domestic flight safaris</Link>, SGR train bookings, <Link prefetch={false} href="/mountain-climbing" className="font-semibold text-[var(--sunset-bronze)] hover:underline">mountain climbing expeditions</Link> on Mount Kilimanjaro and Mount Kenya, and specialised <Link prefetch={false} href="/holiday-experiences" className="font-semibold text-[var(--sunset-bronze)] hover:underline">bird-watching safaris</Link> across 60+ Important Bird Areas.</p>
          </div>
        </div>
      </section>

      {/* CURATED EXPERIENCES */}
      <section className="py-24 relative overflow-hidden bg-[#1a1f1c]">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[var(--sunset-bronze)]/5 blur-[120px]" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[var(--logo-sage)]/5 blur-[120px]" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-white backdrop-blur-sm">Curated Adventures</span>
            <h2 className="mt-5 font-playfair text-3xl font-bold text-white sm:text-4xl md:text-5xl">Unforgettable Safari <em>Experiences</em></h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/60">Experience the raw beauty of Africa through our handcrafted adventures that blend luxury with the authentic soul of the wilderness.</p>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {curatedExperiences.map(exp => (
              <Link prefetch={false} key={exp.title} href={exp.href} className="group relative block h-80 overflow-hidden rounded-2xl">
                <Image src={exp.image} alt={exp.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="absolute inset-0 bg-black/40 transition group-hover:bg-black/50" />
                <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                  <div className="h-0.5 w-0 bg-[var(--sunset-bronze)] transition-all duration-500 group-hover:w-16 mb-4" />
                  <h3 className="font-playfair text-xl font-bold text-white">{exp.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70 line-clamp-2">{exp.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/60">Explore Curations <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 border border-white/20 backdrop-blur-md"><svg className="h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M9 5l7 7-7 7" /></svg></span></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link prefetch={false} href="/holiday-experiences" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20">Explore all East Africa curations <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M9 5l7 7-7 7" /></svg></Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-playfair text-3xl font-bold text-[var(--driftwood)] sm:text-4xl md:text-5xl">Ready for Your African Adventure?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-[var(--misty-sage)]">Let us help you plan the safari of your dreams. Our expert travel advisors are ready to create a personalized itinerary just for you.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link prefetch={false} href="/contact" className="rounded-lg bg-[var(--sunset-bronze)] px-10 py-4 text-lg font-semibold text-white transition hover:bg-[#8c7544] hover:shadow-lg">Get a Free Quote</Link>
            <a href="tel:+254723951388" className="rounded-lg border-2 border-[var(--logo-sage)] px-10 py-4 text-lg font-semibold text-[var(--logo-sage)] transition hover:bg-[var(--logo-sage)] hover:text-white">Call +254 723 951 388</a>
          </div>
        </div>
      </section>
    </main>
  );
}
