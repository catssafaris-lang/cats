import type { Metadata } from 'next';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'Contact C.A.T.S Safaris',
  description: 'Contact Collective African Tours & Safaris (C.A.T.S) in Nairobi: safari bookings, Nairobi excursions and day trips, and general enquiries by email, phone or WhatsApp +254 723 951 388.',
  alternates: { canonical: '/contact' },
};


export default function ContactPage() {
  return <>
    <section className="bg-[var(--forest-canopy)] px-4 pb-20 pt-40 text-white sm:px-6 lg:px-8"><div className="mx-auto max-w-4xl text-center"><p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--golden-savannah)]">Let&apos;s plan together</p><h1 className="font-playfair mb-5 text-4xl font-bold md:text-6xl">Tell us where you want to go</h1><p className="text-lg leading-relaxed text-white/80">Share a few details and our team will reply with thoughtful ideas for your journey.</p></div></section>
    <section className="bg-[var(--warm-ivory)] px-4 py-16 sm:px-6 lg:px-8"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.45fr]"><div className="lg:pt-4"><h2 className="font-playfair mb-5 text-3xl font-bold text-[var(--forest-canopy)]">Get in touch</h2><p className="mb-8 leading-relaxed text-stone-700">We are based in Nairobi and plan journeys across East Africa. Reach us by email, phone or WhatsApp whenever you are ready.</p><div className="space-y-6 text-stone-700"><div><p className="text-xs font-semibold uppercase tracking-wider text-[var(--golden-savannah)]">General information</p><a href="mailto:info@catssafaris.com" className="mt-1 block hover:text-[var(--golden-savannah)]">info@catssafaris.com</a></div><div><p className="text-xs font-semibold uppercase tracking-wider text-[var(--golden-savannah)]">Safari bookings</p><a href="mailto:bookings@catssafaris.com" className="mt-1 block hover:text-[var(--golden-savannah)]">bookings@catssafaris.com</a></div><div><p className="text-xs font-semibold uppercase tracking-wider text-[var(--golden-savannah)]">Nairobi excursions &amp; day trips</p><a href="mailto:excursions@catssafaris.com" className="mt-1 block hover:text-[var(--golden-savannah)]">excursions@catssafaris.com</a></div><div><p className="text-xs font-semibold uppercase tracking-wider text-[var(--golden-savannah)]">Phone and WhatsApp</p><a href="tel:+254723951388" className="mt-1 block hover:text-[var(--golden-savannah)]">+254 723 951 388</a></div><div><p className="text-xs font-semibold uppercase tracking-wider text-[var(--golden-savannah)]">Based in</p><p className="mt-1">Nairobi, Kenya</p><p className="mt-1 text-sm text-stone-500">Website: <a href="https://www.catssafaris.com" className="hover:text-[var(--golden-savannah)]">www.catssafaris.com</a></p></div></div></div><ContactForm /></div></section>
  </>;
}
