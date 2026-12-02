import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Safari Booking Terms & Conditions',
  description: 'C.A.T.S Safaris booking terms: deposits from 20% (day trips) to 50% (Kenya–Tanzania), payment schedule, how to pay, refund and cancellation table, inclusions, insurance and festive supplements.',
  alternates: { canonical: '/travel-info/booking-terms' },
}

export default function BookingTermsPage() {
  return <main className="bg-[var(--warm-ivory)] text-[var(--forest-canopy)]">
    <section className="bg-[var(--forest-canopy)] pt-40 pb-20 px-6"><div className="mx-auto max-w-5xl">
      <p className="text-[var(--golden-savannah)] uppercase tracking-[0.22em] text-sm">Travel information</p>
      <h1 className="font-playfair mt-4 text-5xl md:text-6xl text-white">Booking Terms & Conditions</h1>
      <p className="mt-6 max-w-3xl text-lg text-white/80">Clear terms for thoughtfully planned Kenya, Tanzania, Uganda and Rwanda safari holidays.</p>
    </div></section>
    <section className="mx-auto max-w-5xl px-6 py-16 space-y-10 leading-8">
      <p>These terms apply to safari bookings made with Collective African Tours & Safaris (C.A.T.S). Your booking is confirmed once we issue written confirmation and receive the required deposit. Please read them alongside your itinerary and supplier information before travelling.</p>
      <article>
        <h2 className="font-playfair text-3xl">Payment schedule</h2>
        <p className="mt-3">Your booking is confirmed once we issue written confirmation and receive the payment below. Quoted prices are in USD and valid for 30 days unless stated otherwise.</p>
        <div className="mt-6 overflow-x-auto rounded-xl border border-[var(--golden-savannah)]/40">
          <table className="w-full text-left text-base">
            <thead className="bg-[var(--forest-canopy)] text-white"><tr><th className="px-5 py-4 font-semibold">Type of safari / booking</th><th className="px-5 py-4 font-semibold">Deposit required</th><th className="px-5 py-4 font-semibold">Balance due</th></tr></thead>
            <tbody>
              <tr className="bg-white border-t border-black/5"><td className="px-5 py-4">1-day safaris & Nairobi day trips</td><td className="px-5 py-4 font-semibold">20% deposit</td><td className="px-5 py-4">Balance due 60 days before departure (or in full at confirmation if booking within 60 days)</td></tr>
              <tr className="bg-[var(--savannah-dust)] border-t border-black/5"><td className="px-5 py-4">2–3 day safaris</td><td className="px-5 py-4 font-semibold">30% deposit</td><td className="px-5 py-4">Balance due 60 days before departure (or in full at confirmation if booking within 60 days)</td></tr>
              <tr className="bg-white border-t border-black/5"><td className="px-5 py-4">4–12 day safaris</td><td className="px-5 py-4 font-semibold">40% deposit</td><td className="px-5 py-4">Balance due 60 days before departure (or in full at confirmation if booking within 60 days)</td></tr>
              <tr className="bg-[var(--savannah-dust)] border-t border-black/5"><td className="px-5 py-4">Combined Kenya–Tanzania safaris</td><td className="px-5 py-4 font-semibold">50% deposit</td><td className="px-5 py-4">Balance due 60 days before departure (or in full at confirmation if booking within 60 days)</td></tr>
              <tr className="bg-white border-t border-black/5"><td className="px-5 py-4">Last-minute bookings (1–5 days before start)</td><td className="px-5 py-4 font-semibold">100% full payment</td><td className="px-5 py-4">At confirmation</td></tr>
              <tr className="bg-[var(--savannah-dust)] border-t border-black/5"><td className="px-5 py-4">Christmas, New Year (16 Dec – 2 Jan) &amp; Easter</td><td className="px-5 py-4 font-semibold">As above</td><td className="px-5 py-4">Supplements / extra costs confirmed with you upon booking, before payment</td></tr>
              <tr className="bg-white border-t border-black/5"><td className="px-5 py-4">Group bookings</td><td className="px-5 py-4 font-semibold">As per your group proposal</td><td className="px-5 py-4">As per your group proposal</td></tr>
            </tbody>
          </table>
        </div>
      </article>
      <article>
        <h2 className="font-playfair text-3xl">How to pay</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {['M-Pesa', 'Bank transfer', 'Wise', 'Credit card'].map((m) => (
            <div key={m} className="rounded-xl bg-[var(--savannah-dust)] px-5 py-5 text-center font-semibold">{m}</div>
          ))}
        </div>
        <p className="mt-4">Any bank, card or transfer charges are the traveller&rsquo;s responsibility. Payment details are sent only in your written booking confirmation from a catssafaris.com email address. If you receive payment instructions from any other source, please confirm with us on +254 723 951 388 before paying.</p>
      </article>
      <article>
        <h2 className="font-playfair text-3xl">Refund &amp; cancellation policy</h2>
        <p className="mt-3">Cancellation requests must be made in writing to info@catssafaris.com. Refunds are calculated from the date we receive your written notice.</p>
        <div className="mt-6 overflow-x-auto rounded-xl border border-[var(--golden-savannah)]/40">
          <table className="w-full text-left text-base">
            <thead className="bg-[var(--forest-canopy)] text-white"><tr><th className="px-5 py-4 font-semibold">Notice before departure</th><th className="px-5 py-4 font-semibold">Refund</th></tr></thead>
            <tbody>
              <tr className="bg-white border-t border-black/5"><td className="px-5 py-4">More than 60 days</td><td className="px-5 py-4">Payments refunded, less reasonable administration and unrecoverable supplier charges</td></tr>
              <tr className="bg-[var(--savannah-dust)] border-t border-black/5"><td className="px-5 py-4">30 to 60 days</td><td className="px-5 py-4">50% of the safari price refunded</td></tr>
              <tr className="bg-white border-t border-black/5"><td className="px-5 py-4">Fewer than 30 days</td><td className="px-5 py-4">No refund</td></tr>
              <tr className="bg-[var(--savannah-dust)] border-t border-black/5"><td className="px-5 py-4">Permits, flights and supplier deposits</td><td className="px-5 py-4">Non-refundable at all times</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4">We will try to accommodate date or itinerary changes, but they depend on availability and may incur supplier charges or revised prices. Group bookings may carry separate payment schedules and cancellation conditions; the agreed group proposal takes precedence.</p>
      </article>
      <article className="bg-[var(--savannah-dust)] p-7">
        <h2 className="font-playfair text-3xl">What&rsquo;s included</h2>
        <p className="mt-4">Your itinerary confirms what is included, typically:</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2 list-disc pl-5">
          <li>Accommodation as listed, based on two people sharing</li><li>Meals as stated in the itinerary</li><li>Safari transport and driver-guide services</li><li>Game drives as per itinerary</li><li>Listed park and reserve entrance fees</li><li>Pickup and drop-off as stated</li>
        </ul>
        <p className="mt-4">Unless specifically listed, international flights, visas, travel insurance, drinks, gratuities, personal purchases, optional activities and excess baggage are excluded. Single rooms are available at a supplement.</p>
      </article>
      <article><h2 className="font-playfair text-3xl">Insurance, health & traveller responsibility</h2><p className="mt-3">Comprehensive travel insurance, including medical treatment, emergency evacuation, cancellation and baggage cover, is strongly recommended. C.A.T.S does not provide medical or evacuation cover and is not liable for such costs. Travellers are responsible for passports, visas, vaccinations, medication and meeting entry requirements. Parents or guardians remain responsible for minors. Some parks and lodges allow children under five without a park fee or at reduced rates, while child rates commonly apply from ages 5–12; rules, rooms and activity minimum ages vary by property and country.</p></article>
      <article><h2 className="font-playfair text-3xl">Force majeure & liability</h2><p className="mt-3">Safari travel involves changing weather, wildlife, roads and operational conditions. C.A.T.S may alter an itinerary where necessary for safety or practical reasons. We are not responsible for events outside our reasonable control, including natural events, political disruption, disease outbreaks, strikes, border restrictions, flight delays, lost baggage, supplier failures or wildlife sightings that cannot be guaranteed. Liability, where legally permitted, is limited to the value of services supplied by C.A.T.S; nothing excludes liability that cannot lawfully be excluded.</p></article>
      <article><h2 className="font-playfair text-3xl">Concerns & governing law</h2><p className="mt-3">Please raise any issue with your safari guide or our office promptly so we can seek a practical solution during your trip. If unresolved, email a written complaint with supporting details to info@catssafaris.com within 30 days of return. These terms are governed by the laws of Kenya, and Kenyan courts have jurisdiction, subject to applicable consumer law.</p></article>
      <div className="border-t border-[var(--golden-savannah)] pt-8 flex flex-wrap gap-4"><Link href="/contact" className="rounded-full bg-[var(--golden-savannah)] px-6 py-3 font-semibold">Plan with C.A.T.S Safaris</Link><a href="mailto:info@catssafaris.com" className="py-3 font-semibold underline">info@catssafaris.com</a></div>
    </section>
  </main>
}
