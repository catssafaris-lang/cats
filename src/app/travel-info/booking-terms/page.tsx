import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Safari Booking Terms & Conditions, Payment & Cancellation Policy',
  description: 'C.A.T.S Safaris booking terms: deposits by safari type, payment schedule, safari seasons, cancellation and credit-note tables, peak-season rule, refunds, amendments, insurance and liability for Kenya, Tanzania, Uganda and Rwanda safaris.',
  alternates: { canonical: '/travel-info/booking-terms' },
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return <div className="mt-6 overflow-x-auto rounded-xl border border-[var(--golden-savannah)]/40">
    <table className="w-full text-left text-base">
      <thead className="bg-[var(--forest-canopy)] text-white"><tr>{head.map((h) => <th key={h} className="px-5 py-4 font-semibold align-bottom">{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i} className={`${i % 2 ? 'bg-[var(--savannah-dust)]' : 'bg-white'} border-t border-black/5`}>{r.map((c, j) => <td key={j} className={`px-5 py-4 align-top ${j === 0 ? 'font-medium' : ''}`}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
}

function Section({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) {
  return <article id={id} className="scroll-mt-40 border-t border-[var(--golden-savannah)]/40 pt-10">
    <p className="text-[var(--golden-savannah)] uppercase tracking-[0.2em] text-sm font-semibold">Section {n}</p>
    <h2 className="font-playfair text-3xl mt-1">{title}</h2>
    <div className="mt-4 space-y-4">{children}</div>
  </article>
}

function List({ items }: { items: ReactNode[] }) {
  return <ul className="list-disc pl-6 space-y-1">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>
}

const Warn = ({ children }: { children: ReactNode }) => <div className="rounded-xl border-l-4 border-[#856d3c] bg-[#856d3c]/10 px-6 py-5 font-semibold">{children}</div>

const toc = [
  ['reservations', 'Reservations & booking confirmation'],
  ['prices', 'Prices, quotations & payment methods'],
  ['schedule', 'Payment schedule'],
  ['inclusions', 'Inclusions & exclusions'],
  ['seasons', 'Safari seasons & peak-season rule'],
  ['cancellation', 'Cancellation by the client'],
  ['credit', 'Credit notes & future travel'],
  ['amendments', 'Amendments & rescheduling'],
  ['no-show', 'Late arrival, missed services & no-show'],
  ['suppliers', 'Supplier changes & service disruptions'],
  ['cats-changes', 'Changes or cancellation by C.A.T.S'],
  ['force-majeure', 'Force majeure'],
  ['refunds', 'Refund processing'],
  ['insurance', 'Travel insurance, health & responsibilities'],
  ['liability', 'Liability & responsibility'],
  ['complaints', 'Concerns, complaints & assistance'],
  ['law', 'Governing law & acceptance'],
]

export default function BookingTermsPage() {
  return <main className="bg-[var(--warm-ivory)] text-[var(--forest-canopy)]">
    <section className="bg-[var(--forest-canopy)] pt-40 pb-20 px-6"><div className="mx-auto max-w-5xl">
      <p className="text-[var(--golden-savannah)] uppercase tracking-[0.22em] text-sm">C.A.T.S Safaris · Travel information</p>
      <h1 className="font-playfair mt-4 text-4xl md:text-6xl text-white">Booking Terms &amp; Conditions, Payment Policy &amp; Cancellation Rules</h1>
      <p className="mt-6 max-w-3xl text-lg text-white/80">Clear terms for thoughtfully planned Kenya, Tanzania, Uganda and Rwanda safari holidays.</p>
    </div></section>

    <section className="mx-auto max-w-5xl px-6 py-16 space-y-10 leading-8">
      <div className="space-y-4">
        <p>At Collective African Tours &amp; Safaris (C.A.T.S), we believe every traveller should understand the booking conditions before committing to a safari. These terms explain how reservations are confirmed, when payments are due, what is included in your package, and how cancellations, amendments, refunds and travel disruptions are handled.</p>
        <p>These terms apply to safari bookings arranged by C.A.T.S across Kenya, Tanzania, Uganda and Rwanda. They must be read together with your written quotation, invoice, confirmed itinerary and any specific conditions communicated for your booking.</p>
        <p className="font-semibold">By paying a deposit or full payment, you confirm that you have read, understood and accepted these terms.</p>
      </div>

      <div className="rounded-2xl bg-[var(--forest-canopy)] text-white p-7 md:p-9">
        <h2 className="font-playfair text-2xl md:text-3xl text-[var(--golden-savannah)]">Key points at a glance</h2>
        <ul className="mt-5 grid gap-3 md:grid-cols-2 text-white/90">
          <li>&bull; Deposit from 20% (day trips) to 50% (Kenya–Tanzania); 40% for standard 4–12 day safaris.</li>
          <li>&bull; Deposit due within 5 calendar days of booking confirmation.</li>
          <li>&bull; Balance due 60–120 days before departure, depending on booking category.</li>
          <li>&bull; Bookings within 30 days of departure are paid in full.</li>
          <li>&bull; Non-peak cancellations 15+ days out: 25% of the safari price kept as a 12-month credit note.</li>
          <li>&bull; Peak-season bookings and no-shows are strictly non-refundable.</li>
          <li>&bull; Christmas, New Year &amp; Easter supplements are confirmed upon booking, before payment.</li>
          <li>&bull; Eligible refunds processed within 14–21 business days.</li>
        </ul>
      </div>

      <nav aria-label="Contents" className="rounded-2xl bg-[var(--savannah-dust)] p-7">
        <h2 className="font-playfair text-2xl">Contents</h2>
        <ol className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-2 list-decimal pl-6">
          {toc.map(([id, t]) => <li key={id}><a href={`#${id}`} className="underline decoration-[var(--golden-savannah)] underline-offset-4 hover:text-[#856d3c]">{t}</a></li>)}
        </ol>
      </nav>

      <Section id="reservations" n={1} title="Reservations and Booking Confirmation">
        <p>A deposit of the total quoted safari price is required to secure a booking, subject to availability. The deposit depends on the type of safari:</p>
        <Table head={['Type of safari / booking', 'Deposit required']} rows={[
          ['1-day safaris & Nairobi day trips', <b key="a">20%</b>],
          ['2–3 day safaris', <b key="b">30%</b>],
          ['4–12 day safaris (standard safari)', <b key="c">40%</b>],
          ['Combined Kenya–Tanzania safaris', <b key="d">50%</b>],
          ['Bookings made within 30 days of departure, including last-minute bookings 1–5 days before start', <b key="e">100% full payment</b>],
          ['Group and corporate bookings', 'As per your group proposal'],
        ]} />
        <p>Your reservation is confirmed when C.A.T.S has received the required deposit and issued written booking confirmation. A quotation, availability enquiry or payment instruction alone does not constitute a confirmed reservation.</p>
        <p>Bookings are processed subject to availability. Accommodation, transport, flights, train tickets, park permits, activities and other services are not secured until the relevant provider has confirmed the reservation.</p>
        <p>Where a provider requires immediate payment, advance ticketing or a separate deposit, the applicable payment deadline will be communicated before confirmation of the affected service.</p>
        <h3 className="font-playfair text-2xl pt-2">Deposit allocation</h3>
        <p>The standard 40% deposit is allocated as follows:</p>
        <Table head={['Deposit component', 'Share of total safari price', 'What it covers']} rows={[
          ['Non-refundable component', '15%', 'Booking administration, reservation coordination and related booking commitments'],
          ['Future-travel credit component', '25%', 'Available as a credit note only for eligible cancellations of non-peak-season bookings (see Sections 6 and 7)'],
        ]} />
        <p>The 25% credit component is not a cash refund. It is subject to the credit-note conditions in Section 7. Where a different deposit level applies, the non-refundable and credit components are stated in your booking confirmation.</p>
        <Warn>Peak-season exception: the deposit-credit arrangement does not apply to peak-season cancellations. All peak-season bookings are strictly non-refundable, and no credit note is issued.</Warn>
      </Section>

      <Section id="prices" n={2} title="Prices, Quotations and Payment Methods">
        <p>All quoted prices are in US dollars (USD) unless the quotation expressly states otherwise. Prices are per person based on the stated room configuration and occupancy, unless otherwise specified.</p>
        <p>Quotations are valid for 30 days, unless a different validity period is stated. A quotation does not guarantee availability or lock in a price until the booking is confirmed.</p>
        <p>Before confirmation, prices can change because of revised accommodation rates, exchange-rate movements affecting supplier costs, government-imposed taxes or park fees, transport costs, or other mandatory charges. Any revised price will be communicated before the booking is confirmed.</p>
        <p>C.A.T.S accepts the payment methods specified in the payment instructions issued for the booking. These can include:</p>
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-5">
          {['Bank transfer', 'M-Pesa', 'PayPal', 'Wise', 'Credit / debit card'].map((m) => <div key={m} className="rounded-xl bg-[var(--savannah-dust)] px-4 py-4 text-center font-semibold">{m}</div>)}
        </div>
        <p>Availability of each method depends on the transaction and the instructions provided. Bank transfer charges, payment-provider fees, card processing fees and other applicable transaction costs are the traveller&rsquo;s responsibility. Any applicable charges will be communicated as part of the payment instructions.</p>
        <Warn>For your security, pay only using details sent from a catssafaris.com email address. If you receive payment instructions from any other source, confirm with us on +254 723 951 388 before paying.</Warn>
      </Section>

      <Section id="schedule" n={3} title="Payment Schedule">
        <p>The deposit is due within <b>5 calendar days</b> of booking confirmation, unless a different written deadline applies. The remaining balance is due according to the booking category:</p>
        <Table head={['Booking category', 'Final balance deadline']} rows={[
          ['Standard safari', '60 days before departure'],
          ['Luxury safari', '90 days before departure'],
          ['Peak-season safari', '120 days before departure'],
          ['Group and corporate booking', '90 days before departure'],
          ['Booking made within 30 days of departure', 'Full payment at the time of booking'],
        ]} />
        <p>Where more than one category applies, the earliest applicable deadline stated in your quotation or booking confirmation governs.</p>
        <p>For bookings made within 30 days of departure, full payment is required at the time of booking, unless C.A.T.S confirms a different arrangement in writing. Where the applicable final-payment deadline has already passed, the payment deadline communicated in the booking confirmation applies.</p>
        <p>Failure to pay by the stated deadline can result in suspension or cancellation of the reservation. Any applicable cancellation charges and supplier commitments remain payable where they are supported by the confirmed booking conditions and enforceable under applicable law.</p>
        <p className="font-semibold">A booking is not guaranteed until the required payment has been received and the reservation has been confirmed in writing.</p>
      </Section>

      <Section id="inclusions" n={4} title="Safari Package Inclusions and Exclusions">
        <p>The confirmed itinerary is the definitive record of what is included in your safari package.</p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 border border-black/5">
            <h3 className="font-playfair text-2xl">Typically included (as per itinerary)</h3>
            <div className="mt-3"><List items={['Accommodation as specified in the confirmed itinerary', 'Meals as stated, including full-board meals where specified', 'Ground transportation in the agreed safari vehicle', 'Services of the assigned driver-guide', 'Game drives listed in the itinerary', 'Park and conservancy entry fees expressly included in the quotation', 'Airport, hotel or other transfers expressly listed in the itinerary', 'Drinking water and other services expressly listed in the package']} /></div>
          </div>
          <div className="rounded-2xl bg-[var(--savannah-dust)] p-6">
            <h3 className="font-playfair text-2xl">Excluded unless included in writing</h3>
            <div className="mt-3"><List items={['International and domestic flights', 'Visa, travel-authorisation and passport fees', 'Travel insurance', 'Tips and gratuities', 'Personal expenses, laundry, telephone calls and minibar charges', 'Alcoholic and premium beverages', 'Optional activities not listed as included', 'Excess baggage charges', 'Additional accommodation, transport or services arising from missed connections, late arrival or client-requested changes', 'Any item not expressly identified as included in the confirmed itinerary']} /></div>
          </div>
        </div>
        <p>Where a specific service is described as included, that written commitment takes precedence over a general list of typical inclusions.</p>
        <h3 className="font-playfair text-2xl pt-2">Accommodation and room arrangements</h3>
        <p>Accommodation is provided according to the category, property and room configuration stated in the confirmed itinerary. Single supplements apply where relevant. Child rates, room-sharing rules, minimum ages and activity restrictions vary by property and destination and are confirmed according to the applicable supplier conditions.</p>
      </Section>

      <Section id="seasons" n={5} title="Safari Seasons">
        <p>C.A.T.S uses the following standard seasonal calendar for these terms:</p>
        <Table head={['Season', 'Dates']} rows={[
          ['Peak season', '1 July – 31 October; 20 December – 5 January; Easter holiday period'],
          ['High season', '1 May – 30 June; 1 November – 19 December'],
          ['Low season', '6 January – 30 April'],
        ]} />
        <p>Where the dates of Easter vary by year, the applicable Easter holiday period will be identified in the quotation or booking confirmation. Christmas, New Year and Easter safaris are also subject to supplements / extra costs, confirmed with you upon booking before payment.</p>
        <p>Individual destinations, accommodation providers, events and service providers can apply different seasonal calendars. Where a provider&rsquo;s dates or conditions differ from the standard calendar, the applicable dates and conditions will be disclosed in writing before the affected service is confirmed.</p>
        <h3 className="font-playfair text-2xl pt-2">Mandatory peak-season cancellation rule</h3>
        <Warn>ALL PEAK-SEASON BOOKINGS ARE STRICTLY NON-REFUNDABLE. NO CREDIT NOTE IS ISSUED FOR A PEAK-SEASON CANCELLATION.</Warn>
        <p>This rule applies to the entire peak-season booking, regardless of whether the client has paid the deposit only or has paid the full amount. It also applies where the client cancels, changes their travel plans, fails to arrive or chooses not to use booked services.</p>
        <p>The 25% credit-note component available under eligible non-peak bookings does not apply to peak-season bookings. The standard non-peak cancellation schedule does not override this rule.</p>
        <p className="font-semibold">Please confirm your travel dates, traveller details and room arrangements before making a peak-season payment.</p>
      </Section>

      <Section id="cancellation" n={6} title="Cancellation by the Client">
        <p>Cancellation requests must be submitted in writing to C.A.T.S at info@catssafaris.com. The cancellation date is the date the written request is received by C.A.T.S.</p>
        <p>The applicable cancellation conditions depend on the season, amount paid, time remaining before departure and any specific conditions disclosed for the services booked.</p>
        <h3 className="font-playfair text-2xl pt-2">A. Non-peak bookings where only the 40% deposit has been paid</h3>
        <p>For eligible high- and low-season bookings, the following standard deposit conditions apply:</p>
        <Table head={['Cancellation timing', 'Non-refundable component', 'Credit note', 'Cash refund']} rows={[
          ['More than 60 days before departure', '15% of total safari price', '25% of total safari price', 'No cash refund of the deposit'],
          ['60–30 days before departure', '15% of total safari price', '25% of total safari price', 'No cash refund of the deposit'],
          ['29–15 days before departure', '15% of total safari price', '25% of total safari price', 'No cash refund of the deposit'],
          ['14 days or fewer before departure', 'All amounts paid are non-refundable', 'None', 'None'],
          ['No-show', 'All amounts paid are non-refundable', 'None', 'None'],
        ]} />
        <p>The credit note is available only for eligible non-peak cancellations made at least 15 days before departure. It is subject to Section 7 and cannot be exchanged for cash, except where required by applicable law.</p>
        <p>Where a separately disclosed and accepted booking condition or enforceable supplier commitment creates an additional cancellation charge, that charge remains payable in accordance with the applicable terms and law. C.A.T.S will identify the basis of any additional charge.</p>
        <h3 className="font-playfair text-2xl pt-2">B. Non-peak bookings where the safari has been paid in full</h3>
        <p>For eligible high- and low-season bookings, the following standard cancellation schedule applies to the total safari price:</p>
        <Table head={['Written cancellation received', 'Cancellation charge', 'Remaining amount before any applicable deductions']} rows={[
          ['More than 60 days before departure', '40% of total safari price', '60%'],
          ['60–30 days before departure', '50% of total safari price', '50%'],
          ['29–15 days before departure', '75% of total safari price', '25%'],
          ['14 days or fewer before departure', '100% of total safari price', '0%'],
          ['No-show', '100% of total safari price', '0%'],
        ]} />
        <p>The cancellation charge is deducted from the total safari price paid. Any remaining amount is handled according to the applicable booking conditions and recoverable supplier costs. Where a refund or credit is due, C.A.T.S will confirm the amount and treatment in writing.</p>
        <h3 className="font-playfair text-2xl pt-2">C. Peak-season cancellations</h3>
        <p>The standard non-peak cancellation tables do not apply to peak-season bookings. All payments made for a peak-season booking are non-refundable. No credit note, cash refund or transfer of the cancelled booking value to another trip is provided.</p>
        <p>This rule applies whether the client has paid the deposit only or the full amount, and whether cancellation occurs well in advance or close to departure. Any rights that cannot lawfully be excluded remain unaffected.</p>
        <h3 className="font-playfair text-2xl pt-2">D. Specially restricted services</h3>
        <p>Flights, train tickets, park permits, gorilla or other special permits, balloon safaris, promotional fares, special offers, and services with specific supplier cancellation rules are subject to the conditions disclosed for those services before confirmation.</p>
        <p>Where those conditions differ from the standard cancellation schedule, the specific condition applies to the affected service. C.A.T.S will communicate the applicable condition before the client commits to that service.</p>
      </Section>

      <Section id="credit" n={7} title="Credit Notes and Future Travel">
        <p>Credit notes are available only for eligible non-peak cancellations under Section 6. They are not available for peak-season cancellations or no-shows.</p>
        <Table head={['Rule', 'Condition']} rows={[
          ['Validity', 'A credit note expires 12 months after its issue date'],
          ['Eligible travel', 'Can be used for a confirmed C.A.T.S safari during high or low season'],
          ['Peak-season travel', 'Cannot be used for peak-season travel'],
          ['Booking requirement', 'The new booking must be made and confirmed within the credit’s validity period, subject to availability'],
          ['Price difference', 'If the replacement safari costs more, the client pays the difference'],
          ['Lower-priced replacement', 'A lower replacement price does not generate a cash refund of the unused difference'],
          ['Transferability', 'Issued to the named client and non-transferable unless C.A.T.S approves otherwise in writing'],
          ['Cash redemption', 'Cannot be exchanged for cash, except where required by applicable law'],
          ['Expiry', 'Unused credit expires at the end of its stated validity period, subject to applicable law'],
        ]} />
        <p>A credit note does not guarantee availability for specific dates, accommodation, transport or activities. The new itinerary must be confirmed in writing.</p>
      </Section>

      <Section id="amendments" n={8} title="Amendments and Rescheduling">
        <p>Requests to change travel dates, destinations, accommodation, traveller details, room configurations or activities must be submitted in writing.</p>
        <p>Amendments are subject to availability and the relevant provider&rsquo;s conditions. Additional costs can include supplier amendment or rebooking fees, changes in seasonal rates, transport or accommodation price differences, and costs already incurred for the original arrangements.</p>
        <p>Itinerary amendments involving additional destinations or accommodation upgrades must be requested at least 30 days before departure, unless C.A.T.S agrees to a different arrangement in writing. Approval depends on availability and the time needed to secure the revised services.</p>
        <p>If replacement dates fall in a higher-priced season or involve more expensive services, the client must pay the difference. A lower rate does not automatically entitle the client to a refund of the difference. Changing travel dates does not automatically cancel the original reservations or remove existing supplier obligations.</p>
        <p>Peak-season bookings remain non-refundable even when the client requests a change of dates. Any replacement booking is subject to written approval and the applicable payment terms. A peak-season payment cannot be converted into a credit note.</p>
        <p>C.A.T.S will confirm approved amendments and any additional charges in writing before revised arrangements are treated as confirmed.</p>
      </Section>

      <Section id="no-show" n={9} title="Late Arrival, Missed Services and No-Show">
        <p>A no-show occurs when a traveller fails to arrive at the agreed meeting point, accommodation or departure location at the scheduled time without an approved change arranged with C.A.T.S.</p>
        <Warn>All no-shows are non-refundable, and no credit note is issued.</Warn>
        <p>Late arrival can result in missed transfers, game drives, park entry slots, accommodation check-ins, flights, train departures and other booked services. C.A.T.S cannot guarantee replacement services or recover the cost of missed services.</p>
        <p>Replacement transport, accommodation, tickets or activities are payable by the client. Unused services resulting from late arrival, a no-show or a decision to leave the safari early are not refundable unless the relevant provider authorises a refund or applicable law requires one.</p>
        <p>Please contact C.A.T.S as soon as possible on WhatsApp +254 723 951 388 if a delay or unexpected event affects a scheduled pickup or activity.</p>
      </Section>

      <Section id="suppliers" n={10} title="Supplier Changes and Service Disruptions">
        <p>Accommodation providers, airlines, rail operators, park authorities, activity operators and other third parties control their respective services and operating conditions.</p>
        <p>If a confirmed service becomes unavailable, C.A.T.S will arrange a suitable alternative where practicable. The alternative will be selected with regard to availability, safety, the confirmed itinerary and the circumstances causing the change.</p>
        <p>Any material change to the itinerary or price will be communicated to the client. Additional charges arising from a revised arrangement will be explained before the client accepts the change.</p>
        <p>Wildlife sightings, animal movements, migration events, weather, road conditions and other natural conditions cannot be guaranteed. No particular animal sighting, migration crossing or weather condition is promised unless expressly stated as a guaranteed service in writing.</p>
      </Section>

      <Section id="cats-changes" n={11} title="Changes or Cancellation by C.A.T.S">
        <p>C.A.T.S reserves the right to adjust an itinerary when necessary because of safety concerns, severe weather, road conditions, park closures, supplier availability or other operational circumstances.</p>
        <p>Where a change is required, C.A.T.S will provide a suitable alternative of equal or greater value where practicable. If an equivalent alternative is unavailable, C.A.T.S will explain the available options before proceeding, subject to the circumstances and applicable law.</p>
        <p>If C.A.T.S cancels the entire safari and does not provide an alternative accepted by the client, the client will receive a <b>full refund</b> of payments made to C.A.T.S for the cancelled safari, or may choose to reschedule at no additional cost for the same services, subject to availability and written agreement.</p>
        <p>This section does not apply where the client cancels the booking or where the cancellation results from the client&rsquo;s failure to meet payment, documentation or other booking obligations. Peak-season bookings remain subject to the non-refundable rule for client-initiated cancellations; this does not remove any legal remedy applicable to a cancellation by C.A.T.S.</p>
      </Section>

      <Section id="force-majeure" n={12} title="Force Majeure and Events Beyond Reasonable Control">
        <p>Force majeure refers to exceptional circumstances beyond the reasonable control of the affected party that prevent or materially disrupt the delivery of services. Examples include natural disasters, extreme weather, government restrictions, border closures, public health emergencies, political unrest, civil disturbances and comparable events.</p>
        <p>Where such an event affects a safari, C.A.T.S will communicate relevant information and work to identify practical alternatives, including rescheduling or recovering funds from suppliers.</p>
        <p>The financial outcome depends on services already delivered, supplier cancellation conditions, costs already committed, amounts recovered and applicable law. Amounts that C.A.T.S recovers for undelivered services will be handled in accordance with the applicable booking terms and legal obligations. Amounts retained by providers and costs that cannot be recovered are not automatically refundable by C.A.T.S unless required by law or expressly agreed in writing.</p>
        <p>Force majeure does not create an automatic entitlement to a cash refund or credit note. The peak-season non-refundable rule remains applicable to client-initiated peak-season cancellations, subject to rights that cannot lawfully be excluded.</p>
      </Section>

      <Section id="refunds" n={13} title="Refund Processing">
        <p>Eligible refunds will be processed within <b>14–21 business days</b> after cancellation approval, confirmation of the amount due and receipt of the necessary payment details and recoverable funds.</p>
        <p>Where repayment depends on a third-party provider, processing takes place once the relevant funds have been recovered and are available for repayment. C.A.T.S will inform the client of material delays.</p>
        <p>Refunds will normally be made using the original payment method where practicable. Bank transfer charges, payment processing fees and currency conversion differences are the client&rsquo;s responsibility to the extent permitted by law and the applicable payment terms. These charges are not refundable where they have already been incurred and cannot be recovered.</p>
        <p>Refunds are not payable for amounts designated as non-refundable under the confirmed booking conditions, except where required by applicable law. Peak-season bookings and no-shows do not qualify for a refund or credit note when cancelled by the client.</p>
      </Section>

      <Section id="insurance" n={14} title="Travel Insurance, Health and Traveller Responsibilities">
        <p>Comprehensive travel insurance is strongly recommended for every traveller. Cover should include trip cancellation and interruption, medical treatment, emergency evacuation, travel delays, missed connections, lost or delayed baggage and other relevant risks.</p>
        <p>C.A.T.S does not provide personal travel insurance or guarantee that a traveller&rsquo;s insurance will cover a particular event. Travellers are responsible for arranging suitable cover and checking the policy terms before departure.</p>
        <p>Each traveller is responsible for ensuring they have valid passports, visas, permits, vaccinations, medication and health documentation where required, and that they meet the entry requirements for every destination.</p>
        <p>Clients must provide accurate booking information, disclose relevant mobility or access requirements, follow guide and park safety instructions, and arrive at agreed pickup points on time. Parents or guardians remain responsible for accompanying minors and ensuring compliance with age-related rules.</p>
        <p>Child rates, park fees, room arrangements and minimum ages for activities vary by property and destination. The applicable rules will be confirmed according to the services booked.</p>
        <p>Unless expressly included in the itinerary, personal expenses, optional activities, visa fees, travel insurance, gratuities and incidental costs are payable by the traveller. Costs arising from a traveller&rsquo;s failure to meet entry requirements or follow agreed arrangements remain the traveller&rsquo;s responsibility, subject to applicable law.</p>
      </Section>

      <Section id="liability" n={15} title="Liability and Responsibility">
        <p>C.A.T.S takes reasonable care when arranging the services described in the confirmed itinerary. Certain services are delivered by independent third-party providers, including accommodation establishments, airlines, rail operators, activity operators, transport providers and park authorities.</p>
        <p>C.A.T.S is not responsible for an independent provider&rsquo;s acts or omissions to the extent that applicable law permits such responsibility to be excluded. This does not exclude responsibilities that applicable law places on C.A.T.S itself.</p>
        <p>To the extent permitted by law, C.A.T.S is not liable for loss, delay, damage or additional expense caused by circumstances beyond its reasonable control, including road closures, severe weather, government action, park closures, wildlife conditions, third-party service disruptions or a traveller&rsquo;s failure to comply with instructions or travel requirements.</p>
        <p>Safari participation involves inherent risks associated with wildlife, remote environments, uneven terrain, changing weather and travel conditions. Travellers must follow instructions provided by professional guides, accommodation staff and relevant authorities.</p>
        <p>To the extent permitted by law, C.A.T.S&rsquo; liability for a claim arising from a booking will not exceed the value of the affected services supplied by C.A.T.S, except where applicable law requires otherwise.</p>
        <p>Nothing in these terms excludes or limits liability for fraud, wilful misconduct, death or personal injury where exclusion is prohibited, or any other liability that cannot lawfully be excluded or limited.</p>
      </Section>

      <Section id="complaints" n={16} title="Concerns, Complaints and Assistance">
        <p>If a concern arises during the safari, please inform your guide or contact C.A.T.S promptly so the issue can be investigated and addressed while the trip is in progress.</p>
        <p>If the issue remains unresolved, a written complaint with relevant details and supporting documents must be emailed to <a href="mailto:info@catssafaris.com" className="underline">info@catssafaris.com</a> within <b>14 days</b> of the client&rsquo;s return.</p>
        <p>C.A.T.S aims to acknowledge and respond to complaints within 48 hours. Complex matters requiring investigation or information from third-party providers will be addressed as promptly as reasonably possible.</p>
      </Section>

      <Section id="law" n={17} title="Governing Law and Acceptance of Terms">
        <p>These terms are governed by the laws of Kenya, subject to any mandatory consumer-protection rules or other applicable law. Kenyan courts have jurisdiction over disputes arising from these terms, subject to applicable law.</p>
        <p>The quotation, invoice, confirmed itinerary and any booking-specific conditions disclosed by C.A.T.S form part of the booking agreement. Where a specific condition applies to a service, it must be communicated before the affected service is confirmed.</p>
        <p>If any provision of these terms is found to be unenforceable, the remaining provisions continue to apply to the extent permitted by law.</p>
        <p className="font-semibold">By paying the deposit or full amount, the client confirms acceptance of these terms, including the payment schedule, cancellation charges, credit-note conditions, peak-season non-refundable rule, force majeure provisions, liability limitations and travel-insurance recommendation.</p>
      </Section>

      <div className="rounded-2xl bg-[var(--forest-canopy)] text-white p-8 md:p-10">
        <p className="font-playfair text-2xl text-[var(--golden-savannah)]">Collective African Tours &amp; Safaris (C.A.T.S)</p>
        <p className="mt-1 italic text-white/80">Authentic journeys. Responsible travel. Unforgettable wildlife.</p>
        <div className="mt-5 grid gap-2 sm:grid-cols-3 text-white/90">
          <p>Website: <a href="https://www.catssafaris.com" className="underline">www.catssafaris.com</a></p>
          <p>Email: <a href="mailto:info@catssafaris.com" className="underline">info@catssafaris.com</a></p>
          <p>WhatsApp: <a href="https://wa.me/254723951388" className="underline">+254 723 951 388</a></p>
        </div>
        <p className="mt-5 text-sm text-white/70">These terms are reviewed periodically. The version provided to and accepted by the client at the time of booking governs the reservation, subject to applicable law.</p>
        <div className="mt-6 flex flex-wrap gap-4"><Link prefetch={false} href="/contact" className="rounded-full bg-[#856d3c] text-white px-6 py-3 font-semibold">Plan with C.A.T.S Safaris</Link></div>
      </div>
    </section>
  </main>
}
