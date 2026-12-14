import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { safaris } from '@/data/safaris';
import { kenyaParks, type KenyaPark } from '@/data/kenyaParks';

export const metadata: Metadata = {
  title: { absolute: "Kenya National Parks, Reserves & Conservancies Guide | C.A.T.S Safaris" },
  description: "A practical guide to Kenya's national parks, reserves and private conservancies: Masai Mara, Amboseli, Nairobi National Park, Tsavo, Samburu, Lake Nakuru, Ol Pejeta and more, with travel times and safaris from Nairobi.",
  alternates: { canonical: '/kenya-parks' },
  openGraph: {
    title: "Kenya National Parks, Reserves & Conservancies Guide",
    description: "Which Kenya park suits you? Wildlife to look out for, travel times from Nairobi and matching safari packages.",
    url: 'https://www.catssafaris.com/kenya-parks',
    siteName: 'C.A.T.S Safaris',
    type: 'article',
  },
};

function packagesFor(p: KenyaPark) {
  return safaris.filter((s) => {
    const hay = (s.parks || []).join(' ').toLowerCase() + ' ' + s.title.toLowerCase() + ' ' + s.slug;
    return p.match.some((m) => hay.includes(m));
  });
}

const faqs = [
  { q: 'Which is the best national park in Kenya for a first safari?', a: 'For most first-time visitors the Masai Mara is the strongest choice for big cats and open savannah, often combined with Lake Nakuru or Lake Naivasha on the way. Amboseli is the best park for elephants with Kilimanjaro views. If you only have a few hours, Nairobi National Park is the easiest option.' },
  { q: 'What is the difference between a national park, a national reserve and a conservancy?', a: 'National parks are managed by Kenya Wildlife Service (KWS). National reserves, such as the Masai Mara and Samburu, are managed by county governments. Conservancies are community or private land leased for wildlife, with their own rules, limited vehicle numbers and activities such as walking safaris and night drives where permitted.' },
  { q: 'Can I see the Big Five in Kenya?', a: 'Lion, leopard, elephant, buffalo and rhino all live in Kenya, and the Masai Mara, Lake Nakuru (no elephants), Ol Pejeta and Lewa are among the places where several may be encountered. Wildlife is wild and sightings depend on season, conditions and luck, so no sighting can be guaranteed.' },
  { q: 'Does Nairobi National Park have elephants?', a: 'No. Nairobi National Park has no wild elephants. It is well known for rhino, lion, giraffe, buffalo and more than 400 bird species. The Sheldrick Wildlife Trust elephant orphanage is on the park edge as a separate visit.' },
  { q: 'When is the Great Migration in the Masai Mara?', a: 'The migration herds are usually in the Masai Mara from about July to October. Timing changes with rainfall each year, and river crossings happen on the animals\u2019 schedule, so they cannot be guaranteed on any given day.' },
  { q: 'How many days do I need for a Kenya safari?', a: 'Three days covers one park such as the Masai Mara or Amboseli. Five to seven days lets you combine two or three areas, for example Lake Nakuru and the Masai Mara, or Amboseli and Tsavo. Eight days or more allows a northern circuit through Samburu and Ol Pejeta.' },
  { q: 'Which parks are closest to Nairobi?', a: 'Nairobi National Park is on the city edge. Lake Naivasha and Hell\u2019s Gate are about 2 hours away, Lake Nakuru about 3 hours, and the Aberdares and Ol Pejeta about 3\u20134 hours. Travel times depend on traffic and road conditions.' },
  { q: 'Which Kenya parks can I visit from Diani Beach or Mombasa?', a: 'Tsavo East is the closest large park to the coast. Shimba Hills National Reserve is about an hour from Diani, and Kisite-Mpunguti Marine Park is reached by boat from Shimoni. Tsavo West and Amboseli are possible on longer trips.' },
  { q: 'Are park entry fees included in C.A.T.S safari prices?', a: 'Each package page states whether park and conservancy fees are included. Fees are set by Kenya Wildlife Service, the county governments and the conservancies, and can change. Any change is confirmed in your quotation.' },
  { q: 'Is it better to stay in the Masai Mara Reserve or a conservancy?', a: 'The reserve gives direct access to the main migration areas and the Mara River. Conservancies have fewer vehicles and allow activities such as walking safaris and night drives, usually at a higher price. Many travellers combine both.' },
  { q: 'Can I walk or cycle in a Kenyan national park?', a: 'Yes, in some places. Hell\u2019s Gate allows cycling and walking, Crescent Island at Lake Naivasha offers guided walks, and conservancies such as Naboisho and Lewa offer guided bush walks. Walks in big-game areas are always led by an armed ranger or qualified guide.' },
  { q: 'Where can I see rhinos in Kenya?', a: 'Rhinos are commonly encountered in Nairobi National Park, Lake Nakuru, Ol Pejeta and Lewa. Tsavo West has the Ngulia Rhino Sanctuary and Meru has a rhino sanctuary. Sightings are never guaranteed.' },
  { q: 'What is the best time of year to visit Kenya\u2019s parks?', a: 'The long dry season (about June to October) and January to February are the easiest months for game viewing. The rains (about April\u2013May and November) bring green landscapes, fewer visitors and lower prices. Our seasons and prices are set out in the Booking Terms.' },
  { q: 'Do I need a 4x4 vehicle for Kenya\u2019s parks?', a: 'A 4x4 Land Cruiser is recommended for the Masai Mara, Samburu and the Aberdares, especially in the rains. Safari vans with pop-up roofs work well on many routes. Each package lists the vehicle used.' },
  { q: 'Can C.A.T.S combine several parks in one private safari?', a: 'Yes. Tell us the parks you would like to see, your dates and your budget, and we will suggest a route that follows sensible driving distances, for example Nairobi \u2192 Lake Nakuru \u2192 Masai Mara, or Nairobi \u2192 Amboseli \u2192 Tsavo \u2192 the coast.' },
];

function ParkCard({ p }: { p: KenyaPark }) {
  const pkgs = packagesFor(p);
  return (
    <article id={p.slug} className="scroll-mt-40 overflow-hidden rounded-2xl border border-[var(--savannah-dust)] bg-white shadow-sm">
      {p.image ? (
        <div className="relative h-60 w-full sm:h-72">
          <Image src={p.image} alt={p.imageAlt || p.name} fill loading="lazy" className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <h3 className="absolute bottom-4 left-5 right-5 font-playfair text-2xl font-bold text-white">{p.name}</h3>
        </div>
      ) : (
        <div className="flex items-end gap-3 bg-[#2d3530] px-5 py-6">
          <svg className="h-8 w-8 flex-shrink-0 text-[#d4b97a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M3 20l6-12 4 7 3-4 5 9H3z" /></svg>
          <h3 className="font-playfair text-2xl font-bold text-white">{p.name}</h3>
        </div>
      )}
      <div className="p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--sunset-bronze)]">{p.region}</p>
        <p className="mt-1 text-sm text-[var(--misty-sage)]">From Nairobi: {p.fromNairobi}</p>
        <p className="mt-4 leading-relaxed text-gray-700">{p.summary}</p>
        <p className="mt-4 text-sm font-semibold text-[var(--driftwood)]">Look out for (depending on season)</p>
        <ul className="mt-2 grid gap-1.5 text-sm text-gray-700 sm:grid-cols-2">
          {p.lookOutFor.map((w) => (
            <li key={w} className="flex items-start gap-2"><span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--sunset-bronze)]" />{w}</li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-gray-700"><span className="font-semibold text-[var(--driftwood)]">Best for:</span> {p.bestFor}</p>
        {pkgs.length > 0 && (
          <div className="mt-5 border-t border-[var(--savannah-dust)] pt-4">
            <p className="text-sm font-semibold text-[var(--driftwood)]">C.A.T.S safaris that visit {p.name} ({pkgs.length})</p>
            <ul className="mt-2 space-y-1 text-sm">
              {pkgs.slice(0, 3).map((s) => (
                <li key={s.slug}><Link prefetch={false} href={`/safari/${s.slug}`} className="text-[var(--sunset-bronze)] hover:underline">{s.title}</Link></li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-5 flex flex-wrap gap-3">
          {p.listing && <Link prefetch={false} href={p.listing.href} className="rounded-lg bg-[#856d3c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#6f5a31]">View {p.listing.label}</Link>}
          <Link prefetch={false} href="/contact" className="rounded-lg border border-[#4f5d56] px-5 py-2.5 text-sm font-semibold text-[#4f5d56] transition hover:bg-[#4f5d56] hover:text-white">Plan a Safari Here</Link>
        </div>
      </div>
    </article>
  );
}

export default function KenyaParksPage() {
  const parks = kenyaParks.filter((p) => p.kind === 'park');
  const conservancies = kenyaParks.filter((p) => p.kind === 'conservancy');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.catssafaris.com/' },
        { '@type': 'ListItem', position: 2, name: 'Kenya Parks', item: 'https://www.catssafaris.com/kenya-parks' },
      ] },
      { '@type': 'ItemList', name: "Kenya's national parks, reserves and conservancies", itemListElement: kenyaParks.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `https://www.catssafaris.com/kenya-parks#${p.slug}` })) },
      { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
  return (
    <main className="bg-[#f7f4ed]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="relative h-[70vh] min-h-[460px] w-full overflow-hidden">
        <Image src="https://ik.imagekit.io/axd1riwnv/Amboseli-Kenya-the-shoulder-of-Kilimanjaro-scaled.jpg" alt="Elephants in Amboseli National Park, Kenya" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
        <div className="relative z-10 flex h-full items-center">
          <div className="w-full px-5 sm:px-12 lg:px-20">
            <nav aria-label="Breadcrumb" className="mb-4 text-sm text-white/70"><Link prefetch={false} href="/" className="hover:text-white">Home</Link> / <span className="text-white">Kenya Parks</span></nav>
            <h1 className="max-w-5xl font-playfair text-4xl font-bold leading-tight text-white sm:text-6xl">Kenya&apos;s National Parks, Reserves &amp; Conservancies</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85 sm:text-xl">From the Masai Mara grasslands to the coral reefs of the coast: what each area is known for, how far it is from Nairobi, and which C.A.T.S safaris go there.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#parks" className="rounded-lg bg-[#856d3c] px-7 py-3.5 font-semibold text-white transition hover:bg-[#6f5a31]">Explore the Parks</a>
              <Link prefetch={false} href="/contact" className="rounded-lg border-2 border-white/60 bg-white/15 px-7 py-3.5 font-semibold text-white backdrop-blur-sm transition hover:bg-white/25">Plan Your Safari</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4 text-gray-700 leading-relaxed">
            <h2 className="font-playfair text-3xl font-bold text-[var(--driftwood)]">A park for every kind of traveller</h2>
            <p>Kenya has more than 50 national parks and reserves, plus a growing network of community and private conservancies. They range from open savannah and Rift Valley lakes to mountain forest, semi-desert and marine parks on the Indian Ocean coast.</p>
            <p>National parks are run by Kenya Wildlife Service. National reserves, including the <Link prefetch={false} href="/kenya-safaris/masai-mara" className="font-semibold text-[var(--sunset-bronze)] hover:underline">Masai Mara</Link> and Samburu, are run by county governments. Conservancies are land leased from local communities or owners, with fewer vehicles and extra activities such as walking safaris and night drives where permitted.</p>
            <p>Wildlife moves freely and sightings depend on season, weather and luck. The notes below describe what is commonly encountered, not what is guaranteed.</p>
          </div>
          <aside className="rounded-2xl bg-[#2d3530] p-6 text-white">
            <p className="font-playfair text-xl font-bold">Jump to</p>
            <ul className="mt-3 grid grid-cols-1 gap-1.5 text-sm">
              {kenyaParks.map((p) => <li key={p.slug}><a href={`#${p.slug}`} className="text-white/80 hover:text-[#d4b97a]">{p.name}</a></li>)}
            </ul>
          </aside>
        </div>
      </section>

      <section id="parks" className="scroll-mt-32 mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <h2 className="font-playfair text-3xl font-bold text-[var(--driftwood)] sm:text-4xl">National Parks &amp; Reserves</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {parks.map((p) => <ParkCard key={p.slug} p={p} />)}
        </div>
      </section>

      <section className="mt-12 bg-[#2d3530] py-14 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-playfair text-3xl font-bold sm:text-4xl">Ol Pejeta and Kenya&apos;s rhino conservation</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-white/85">
            <p>Poaching in the 1970s and 1980s reduced Kenya&apos;s black rhinos to a few hundred animals. Since then, fenced sanctuaries, armed ranger teams and translocations between parks have allowed numbers to recover steadily.</p>
            <p>Ol Pejeta Conservancy on the Laikipia Plateau is one of the leading rhino sanctuaries in East Africa. It also cares for Najin and Fatu, the last two northern white rhinos, both female, which are the focus of a scientific effort to save the subspecies. Lake Nakuru, Nairobi National Park, Lewa and the Ngulia sanctuary in Tsavo West are other places where rhinos are commonly encountered.</p>
          </div>
          <Link prefetch={false} href="/safari/3-day-ol-pejeta-conservancy-safari" className="mt-6 inline-block rounded-lg bg-[#856d3c] px-6 py-3 font-semibold text-white transition hover:bg-[#6f5a31]">View the 3-Day Ol Pejeta Safari</Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-playfair text-3xl font-bold text-[var(--driftwood)] sm:text-4xl">Kenya&apos;s Private &amp; Community Wildlife Conservancies</h2>
        <p className="mt-3 max-w-3xl text-gray-700">Most conservancies lie next to the Masai Mara Reserve or in Laikipia and northern Kenya. Lease fees paid by camps go to local landowners, giving communities a direct income from wildlife.</p>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {conservancies.map((p) => <ParkCard key={p.slug} p={p} />)}
        </div>
        <div className="mt-12 rounded-2xl border border-[var(--savannah-dust)] bg-white p-6 sm:p-8">
          <h3 className="font-playfair text-2xl font-bold text-[var(--driftwood)]">Conservancy or national reserve?</h3>
          <ul className="mt-4 grid gap-3 text-gray-700 sm:grid-cols-2">
            <li><span className="font-semibold text-[var(--driftwood)]">Fewer vehicles:</span> camps and vehicle numbers are limited, so sightings are quieter.</li>
            <li><span className="font-semibold text-[var(--driftwood)]">More activities:</span> walking safaris and night drives where the conservancy permits them.</li>
            <li><span className="font-semibold text-[var(--driftwood)]">Higher cost:</span> conservancy fees and smaller camps usually mean a higher price.</li>
            <li><span className="font-semibold text-[var(--driftwood)]">Reserve access:</span> the main reserve gives direct access to the Mara River crossing points in migration season.</li>
          </ul>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-playfair text-3xl font-bold text-[var(--driftwood)] sm:text-4xl">Kenya Parks: Frequently Asked Questions</h2>
          <div className="mt-8 divide-y divide-[var(--savannah-dust)]">
            {faqs.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="cursor-pointer list-none font-semibold text-[var(--driftwood)] flex justify-between gap-4">{f.q}<span className="text-[var(--sunset-bronze)] transition group-open:rotate-45">+</span></summary>
                <p className="mt-3 leading-relaxed text-gray-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#2d3530] py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-playfair text-3xl font-bold sm:text-4xl">Not sure which park suits you?</h2>
          <p className="mt-4 text-white/80">Tell us your dates, interests and budget, and we will suggest a route with sensible driving times. We reply within 24 hours; for day trips and Nairobi National Park, WhatsApp is fastest.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link prefetch={false} href="/contact" className="rounded-lg bg-[#856d3c] px-8 py-3.5 font-semibold text-white transition hover:bg-[#6f5a31]">Plan Your Safari</Link>
            <Link prefetch={false} href="/kenya-safaris" className="rounded-lg border-2 border-white/60 px-8 py-3.5 font-semibold text-white transition hover:bg-white/15">View Kenya Safaris</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
