import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

const title = 'Corporate & Group Travel in Kenya | Incentive Safaris & Transport';
const description = 'Corporate safaris, incentive trips, team day trips, conference transport and executive airport transfers in Kenya, planned by C.A.T.S in Nairobi. Group terms and how to request a proposal.';
const canonical = '/corporate-group-travel';

export const metadata: Metadata = {
  title, description, alternates: { canonical },
  keywords: ['corporate safari Kenya', 'incentive travel Kenya', 'group safari Kenya', 'team building day trip Nairobi', 'conference transport Nairobi', 'executive airport transfer Nairobi', 'corporate travel Kenya', 'group tours Kenya'],
  openGraph: { title, description, url: `https://www.catssafaris.com${canonical}`, type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

const services = [
  { t: 'Incentive & reward safaris', d: 'Multi-day safaris to the Masai Mara, Amboseli, Lake Naivasha or Ol Pejeta for teams and top performers, at the accommodation level that fits your budget.', href: '/kenya-safaris', l: 'Kenya safaris' },
  { t: 'Team day trips from Nairobi', d: 'Nairobi National Park game drives, Lake Naivasha and Hell\'s Gate, or a Giraffe Centre and Sheldrick visit for groups attending meetings in Nairobi.', href: '/nairobi-excursions-day-trips', l: 'Nairobi excursions & day trips' },
  { t: 'Conference & event transport', d: 'Vans, coasters and buses for delegates, weddings and events, arranged through our own team and contracted partners.', href: '/transport-solutions', l: 'Transport solutions' },
  { t: 'Executive airport transfers', d: 'Meet-and-greet transfers between JKIA, Wilson Airport, hotels and venues, including late-night arrivals.', href: '/blog/nairobi-airport-transfers-arrival-guide', l: 'Nairobi arrival guide' },
  { t: 'Long-term vehicle leasing', d: 'Corporate car hire and 3-, 6- and 12-month leasing options for organisations working in Kenya.', href: '/transport-solutions#enquiry', l: 'Request a transport quote' },
  { t: 'Group safaris & extensions', d: 'Pre- or post-conference safaris and Kenya–Tanzania extensions, private for your group or combined with our group joining departures.', href: '/group-tours', l: 'Group joining tours' },
];

const steps = [
  { t: 'Send your brief', d: 'Dates, number of travellers, arrival details, budget range and what you want the trip to achieve.' },
  { t: 'Receive a written proposal', d: 'Itinerary, vehicles, accommodation options, inclusions, exclusions and a per-person or per-group price.' },
  { t: 'Adjust and confirm', d: 'We refine the plan with you. The booking is confirmed once the deposit is received and written confirmation is issued.' },
  { t: 'Travel with support', d: 'Your group travels with experienced driver-guides and 24/7 support from our Nairobi team.' },
];

const checklist = ['Travel dates and flexibility', 'Number of travellers and any children (with ages)', 'Nationality / residency mix (park fees differ for citizens, residents and non-residents)', 'Arrival and departure flights', 'Preferred accommodation level (Economy, Comfort, Luxury or Superior Luxury)', 'Budget range per person or for the group', 'Dietary, accessibility or medical requirements', 'Invoicing details if the company is paying'];

const faqs = [
  { q: 'What group sizes can you arrange?', a: 'From small executive groups to large conference groups. Vehicle type and number depend on group size, luggage and route; we confirm the exact vehicles in your proposal.' },
  { q: 'Are all vehicles owned by C.A.T.S?', a: 'No. We operate more than 15 leased vehicles through trusted partners and work with contracted partners, who are bound by agreement once your booking is confirmed.' },
  { q: 'What are the payment terms for corporate and group bookings?', a: 'The deposit depends on trip length under our Booking Terms (20% for day trips, 30% for 2–3 days, 40% for 4–12 days, 50% for Kenya–Tanzania). For group and corporate bookings the balance is due 90 days before departure. Bookings made within 30 days of departure are paid in full.' },
  { q: 'Can you issue an invoice to our company?', a: 'Yes. Send us your company invoicing details with your enquiry and we will issue the quotation and invoice accordingly.' },
  { q: 'Can the safari be combined with a conference in Nairobi?', a: 'Yes. Short options such as a Nairobi National Park game drive fit around meeting days, and multi-day safaris can be added before or after the event.' },
  { q: 'Do group prices change by season?', a: 'Yes. Prices follow our Low, High and Peak seasons. Peak-season bookings are non-refundable, and Christmas, New Year and Easter dates may carry supplements confirmed at booking.' },
  { q: 'Can we have a private vehicle for our group?', a: 'Yes. Corporate groups normally travel privately. Smaller groups can also join our group joining departures where available.' },
  { q: 'How quickly will you reply?', a: 'We reply within 24 hours; public holidays may take a little longer. For urgent transport, WhatsApp us on +254 723 951 388.' },
];

export default function Page() {
  const ld = [
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.catssafaris.com' }, { '@type': 'ListItem', position: 2, name: 'Corporate & Group Travel', item: `https://www.catssafaris.com${canonical}` }] },
  ];
  const wa = `https://wa.me/254723951388?text=${encodeURIComponent('Hello C.A.T.S, I would like a proposal for corporate / group travel. Dates: … Group size: …')}`;
  return (
    <main className="bg-[var(--warm-ivory)] text-stone-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="relative flex min-h-[520px] items-end overflow-hidden text-white">
        <Image src="https://ik.imagekit.io/axd1riwnv/elephants-kilimanjaro-photo-safari-in-amboseli.jpg" alt="Elephants beneath Mount Kilimanjaro in Amboseli, a popular incentive safari destination" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-14 pt-44 sm:px-6">
          <nav className="mb-4 text-sm text-white/70"><Link prefetch={false} href="/" className="hover:text-white">Home</Link> / Corporate &amp; Group Travel</nav>
          <h1 className="font-playfair max-w-4xl text-4xl font-bold leading-tight md:text-6xl">Corporate &amp; Group Travel in Kenya</h1>
          <p className="mt-5 max-w-3xl text-lg text-white/85">Incentive safaris, team day trips, conference transport and executive transfers, planned by our team in Nairobi with clear written proposals.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="mailto:bookings@catssafaris.com?subject=Corporate%20%2F%20Group%20Travel%20Enquiry" className="rounded-full bg-[#856d3c] px-6 py-3 font-semibold hover:bg-[#6d5a33]">Request a Proposal</a>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/70 px-6 py-3 font-semibold hover:bg-white/10">WhatsApp Us</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-playfair mb-3 text-3xl font-bold text-[var(--forest-canopy)] md:text-4xl">What We Arrange</h2>
        <p className="mb-10 max-w-3xl text-lg leading-8">Our team leader brings more than 15 years of experience across safari, tourism, transport and travel operations. We combine our own planning with a network of trusted, contracted partners.</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.t} className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6">
              <h3 className="font-playfair mb-2 text-xl font-bold text-[var(--forest-canopy)]">{s.t}</h3>
              <p className="flex-1 leading-7">{s.d}</p>
              <Link prefetch={false} href={s.href} className="mt-4 text-sm font-semibold text-[#7a6435] underline underline-offset-4">{s.l}</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-2">
          <div>
            <h2 className="font-playfair mb-6 text-3xl font-bold text-[var(--forest-canopy)]">How It Works</h2>
            <ol className="space-y-5">
              {steps.map((s, i) => <li key={s.t} className="flex gap-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#4f5d56] font-bold text-white">{i + 1}</span><div><h3 className="font-semibold text-[var(--forest-canopy)]">{s.t}</h3><p className="leading-7 text-stone-700">{s.d}</p></div></li>)}
            </ol>
          </div>
          <div>
            <h2 className="font-playfair mb-6 text-3xl font-bold text-[var(--forest-canopy)]">What to Include in Your Enquiry</h2>
            <ul className="list-disc space-y-2 pl-5 leading-7">{checklist.map((c) => <li key={c}>{c}</li>)}</ul>
            <p className="mt-6 text-sm text-stone-600">Payments follow our <Link prefetch={false} href="/travel-info/booking-terms" className="font-semibold text-[#7a6435] underline">Booking Terms</Link>. For group and corporate bookings the balance is due 90 days before departure.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h2 className="font-playfair mb-8 text-3xl font-bold text-[var(--forest-canopy)] md:text-4xl">Corporate &amp; Group Travel FAQs</h2>
        <div className="space-y-6">{faqs.map((f) => <div key={f.q} className="border-b border-stone-200 pb-5"><h3 className="mb-2 text-lg font-semibold text-[var(--forest-canopy)]">{f.q}</h3><p className="leading-7 text-stone-700">{f.a}</p></div>)}</div>
      </section>

      <section className="bg-[var(--deep-jungle)] py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-playfair mb-4 text-3xl font-bold md:text-4xl">Plan Your Group Trip</h2>
          <p className="mb-8 text-white/80">Send your brief and we will reply within 24 hours with next steps.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="mailto:bookings@catssafaris.com?subject=Corporate%20%2F%20Group%20Travel%20Enquiry" className="rounded-full bg-[#856d3c] px-6 py-3 font-semibold hover:bg-[#6d5a33]">Email bookings@catssafaris.com</a>
            <Link prefetch={false} href="/transport-solutions#enquiry" className="rounded-full border border-white/70 px-6 py-3 font-semibold hover:bg-white/10">Transport Enquiry Form</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
