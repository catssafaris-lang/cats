import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { safaris } from '@/data/safaris';
import type { KenyaPark } from '@/data/kenyaParks';
import { tanzaniaParks } from '@/data/tanzaniaParks';

export const metadata: Metadata = {
  title: { absolute: "Tanzania National Parks Guide: Serengeti, Ngorongoro & More | C.A.T.S Safaris" },
  description: "A practical guide to Tanzania's national parks: Serengeti, Ngorongoro Crater, Tarangire, Lake Manyara, Arusha, Kilimanjaro, Nyerere, Ruaha and more, with travel times and matching C.A.T.S safaris.",
  alternates: { canonical: '/tanzania-parks' },
  openGraph: {
    title: "Tanzania National Parks Guide",
    description: "Which Tanzania park suits you? Wildlife to look out for, travel times and matching safari packages.",
    url: 'https://www.catssafaris.com/tanzania-parks',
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
  { q: 'Which national park in Tanzania is best for a first safari?', a: 'Most first-time visitors choose the northern circuit: Tarangire, Lake Manyara or the Ngorongoro Crater, and the Serengeti. Together they give a good mix of elephants, big cats, open plains and crater scenery within reasonable driving distances of Arusha.' },
  { q: 'What is the northern circuit?', a: 'It is the classic route from Arusha through Tarangire, Lake Manyara, the Ngorongoro Conservation Area and the Serengeti. It can be done in about 5 to 10 days depending on how long you stay in each area.' },
  { q: 'When is the Great Migration in the Serengeti?', a: 'The herds usually return to the southern Serengeti around December and calve there from about January to March. They move through the central and western Serengeti in the middle of the year and are around the Mara River from about July to October. Timing changes with the rains, so movements cannot be guaranteed.' },
  { q: 'Is the Ngorongoro Crater a national park?', a: 'No. It is part of the Ngorongoro Conservation Area, managed by the Ngorongoro Conservation Area Authority. Maasai communities live in the wider area, and game drives on the crater floor are limited in time.' },
  { q: 'Can I see rhinos in Tanzania?', a: 'A small population of black rhino lives in the Ngorongoro Crater, and they are sometimes seen from a distance. Sightings depend on luck and are never guaranteed.' },
  { q: 'Can I combine Kenya and Tanzania parks on one safari?', a: 'Yes. A common route links the Masai Mara or Amboseli in Kenya with Tarangire, Ngorongoro and the Serengeti, crossing the border at Namanga or Isebania. Our Kenya-Tanzania safari pages show sample routes.' },
  { q: 'How many days do I need for a Tanzania safari?', a: 'Three days allows Tarangire or Lake Manyara and the Ngorongoro Crater. Five to seven days adds the Serengeti. Southern parks such as Nyerere and Ruaha usually need at least three nights because of flight times.' },
  { q: 'Do I need a visa to visit Tanzania?', a: 'Most visitors need a visa, which can usually be applied for online. Requirements depend on your nationality, so please check our Tanzania visa page and official sources before travelling.' },
  { q: 'Are park fees included in C.A.T.S Tanzania safari prices?', a: 'Each package page states whether park and conservation area fees are included. Tanzanian park and crater fees are set by the authorities and can change; any change is confirmed in your quotation.' },
  { q: 'Which park is best for elephants in Tanzania?', a: 'Tarangire is known for large elephant herds, especially in the dry season from about June to October, when animals gather along the Tarangire River.' },
  { q: 'Where can I see chimpanzees in Tanzania?', a: 'Gombe Stream and Mahale Mountains national parks on Lake Tanganyika have habituated wild chimpanzees. Both are remote and are usually reached by flights and boat transfers.' },
  { q: 'Can I climb Mount Kilimanjaro with C.A.T.S?', a: 'Yes. See our Mountain Climbing page for Kilimanjaro routes. Most climbs take 6 to 8 days, and longer routes give more time to acclimatise.' },
  { q: 'What is the best time to visit Tanzania\u2019s parks?', a: 'The long dry season (about June to October) and January to February are the easiest months for game viewing. The long rains (about April to May) bring green landscapes and fewer visitors; some camps close in that period. Our seasons and prices are set out in the Booking Terms.' },
  { q: 'Do Tanzania safaris use 4x4 vehicles?', a: 'Yes. Northern circuit safaris normally use 4x4 Land Cruisers with pop-up roofs, which are needed for the Ngorongoro Crater roads. Each package lists the vehicle used.' },
  { q: 'Is Zanzibar included in your Kenya-Tanzania safaris?', a: 'No. Our Kenya-Tanzania safaris focus on the parks. Zanzibar beach stays can be arranged separately; ask us when you enquire.' },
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
        <p className="mt-1 text-sm text-[var(--misty-sage)]">Getting there: {p.fromNairobi}</p>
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

export default function TanzaniaParksPage() {
  const north = tanzaniaParks.filter((p) => ['serengeti', 'ngorongoro', 'tarangire', 'lake-manyara', 'arusha-national-park', 'kilimanjaro', 'lake-natron', 'lake-eyasi'].includes(p.slug));
  const south = tanzaniaParks.filter((p) => !north.includes(p));
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.catssafaris.com/' },
        { '@type': 'ListItem', position: 2, name: 'Tanzania Parks', item: 'https://www.catssafaris.com/tanzania-parks' },
      ] },
      { '@type': 'ItemList', name: "Tanzania's national parks and conservation areas", itemListElement: tanzaniaParks.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `https://www.catssafaris.com/tanzania-parks#${p.slug}` })) },
      { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
  return (
    <main className="bg-[#f7f4ed]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="relative h-[70vh] min-h-[460px] w-full overflow-hidden">
        <Image src="https://ik.imagekit.io/axd1riwnv/Ngorongoro-crater3.jpg" alt="Wildebeest on the floor of the Ngorongoro Crater, Tanzania" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
        <div className="relative z-10 flex h-full items-center">
          <div className="w-full px-5 sm:px-12 lg:px-20">
            <nav aria-label="Breadcrumb" className="mb-4 text-sm text-white/70"><Link prefetch={false} href="/" className="hover:text-white">Home</Link> / <span className="text-white">Tanzania Parks</span></nav>
            <h1 className="max-w-5xl font-playfair text-4xl font-bold leading-tight text-white sm:text-6xl">Tanzania&apos;s National Parks &amp; Conservation Areas</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85 sm:text-xl">From the Serengeti plains and the Ngorongoro Crater to the wild south and the chimpanzee forests of Lake Tanganyika: what each area is known for, how to get there, and which C.A.T.S safaris go there.</p>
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
            <h2 className="font-playfair text-3xl font-bold text-[var(--driftwood)]">Northern circuit, southern wilderness and western forests</h2>
            <p>Most Tanzania safaris start in Arusha and follow the northern circuit through Tarangire, Lake Manyara, the Ngorongoro Conservation Area and the <Link prefetch={false} href="/tanzania-safaris" className="font-semibold text-[var(--sunset-bronze)] hover:underline">Serengeti</Link>. These parks can be reached by road and combine well with Kenya&apos;s Masai Mara and Amboseli on a <Link prefetch={false} href="/kenya-tanzania-safaris" className="font-semibold text-[var(--sunset-bronze)] hover:underline">Kenya-Tanzania safari</Link>.</p>
            <p>National parks are managed by Tanzania National Parks (TANAPA). The Ngorongoro Crater is part of the Ngorongoro Conservation Area, which has its own authority. The southern parks, Nyerere and Ruaha, and the western chimpanzee parks are usually reached by light aircraft.</p>
            <p>Wildlife moves freely and sightings depend on season, weather and luck. The notes below describe what is commonly encountered, not what is guaranteed.</p>
          </div>
          <aside className="rounded-2xl bg-[#2d3530] p-6 text-white">
            <p className="font-playfair text-xl font-bold">Jump to</p>
            <ul className="mt-3 grid grid-cols-1 gap-1.5 text-sm">
              {tanzaniaParks.map((p) => <li key={p.slug}><a href={`#${p.slug}`} className="text-white/80 hover:text-[#d4b97a]">{p.name}</a></li>)}
            </ul>
          </aside>
        </div>
      </section>

      <section id="parks" className="scroll-mt-32 mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <h2 className="font-playfair text-3xl font-bold text-[var(--driftwood)] sm:text-4xl">Northern Tanzania</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {north.map((p) => <ParkCard key={p.slug} p={p} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-playfair text-3xl font-bold text-[var(--driftwood)] sm:text-4xl">Southern &amp; Western Tanzania</h2>
        <p className="mt-3 max-w-3xl text-gray-700">Larger, quieter parks that are usually combined with flights from Dar es Salaam, Arusha or Zanzibar. Ask us about routes and seasonal camp openings.</p>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {south.map((p) => <ParkCard key={p.slug} p={p} />)}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-playfair text-3xl font-bold text-[var(--driftwood)] sm:text-4xl">Tanzania Parks: Frequently Asked Questions</h2>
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
          <p className="mt-4 text-white/80">Tell us your dates, interests and budget, and we will suggest a route with sensible driving times. We reply within 24 hours.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link prefetch={false} href="/contact" className="rounded-lg bg-[#856d3c] px-8 py-3.5 font-semibold text-white transition hover:bg-[#6f5a31]">Plan Your Safari</Link>
            <Link prefetch={false} href="/tanzania-safaris" className="rounded-lg border-2 border-white/60 px-8 py-3.5 font-semibold text-white transition hover:bg-white/15">View Tanzania Safaris</Link>
            <Link prefetch={false} href="/kenya-parks" className="rounded-lg border-2 border-white/60 px-8 py-3.5 font-semibold text-white transition hover:bg-white/15">Kenya Parks Guide</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
