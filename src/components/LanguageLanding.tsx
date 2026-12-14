import Image from 'next/image';
import Link from 'next/link';
import { safaris } from '@/data/safaris';
import CardBookButton from '@/components/CardBookButton';
import { isGroupTour } from '@/data/tourStyles';

export interface LangContent {
  lang: 'de' | 'fr';
  path: string;
  eyebrow: string;
  h1: string;
  lead: string;
  ctaPrimary: string;
  ctaWhatsApp: string;
  whatsappText: string;
  trust: string[];
  introTitle: string;
  intro: string[];
  toursTitle: string;
  toursNote: string;
  tours: { slug: string; title: string; text: string }[];
  privateLabel: string;
  groupLabel: string;
  fromLabel: (price: string) => string;
  durationLabel: (n: number, unit: string) => string;
  viewLabel: string;
  bookLabel: string;
  styleTitle: string;
  styles: { title: string; text: string }[];
  seasonsTitle: string;
  seasonHead: [string, string];
  seasons: [string, string][];
  termsTitle: string;
  terms: string[];
  termsLink: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaText: string;
  emailLabel: string;
  englishNote: string;
}

const HERO = 'https://ik.imagekit.io/axd1riwnv/Africa-Kenya-Masai-Mara-Cheetah-on-termite-mound.jpg';

export default function LanguageLanding({ c }: { c: LangContent }) {
  const wa = `https://wa.me/254723951388?text=${encodeURIComponent(c.whatsappText)}`;
  const tours = c.tours.map((t) => ({ ...t, s: safaris.find((s) => s.slug === t.slug) })).filter((t) => t.s);
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: c.lang, mainEntity: c.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  return (
    <main lang={c.lang} className="bg-[var(--warm-ivory)] text-stone-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <section className="relative flex min-h-[560px] items-end overflow-hidden text-white">
        <Image src={HERO} alt={c.h1} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-14 pt-44 sm:px-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--golden-savannah)]">{c.eyebrow}</p>
          <h1 className="font-playfair max-w-4xl text-4xl font-bold leading-tight md:text-6xl">{c.h1}</h1>
          <p className="mt-5 max-w-3xl text-lg text-white/85">{c.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#safaris" className="rounded-full bg-[#856d3c] px-6 py-3 font-semibold text-white hover:bg-[#6d5a33]">{c.ctaPrimary}</a>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/70 px-6 py-3 font-semibold text-white hover:bg-white/10">{c.ctaWhatsApp}</a>
          </div>
        </div>
      </section>

      <section className="border-b border-stone-200 bg-white">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-6 text-center text-sm font-semibold text-[var(--forest-canopy)] sm:px-6 md:grid-cols-4">
          {c.trust.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h2 className="font-playfair mb-6 text-3xl font-bold text-[var(--forest-canopy)] md:text-4xl">{c.introTitle}</h2>
        {c.intro.map((p) => <p key={p.slice(0, 20)} className="mb-5 text-lg leading-8">{p}</p>)}
      </section>

      <section id="safaris" className="mx-auto max-w-6xl scroll-mt-32 px-4 pb-16 sm:px-6">
        <h2 className="font-playfair mb-2 text-3xl font-bold text-[var(--forest-canopy)] md:text-4xl">{c.toursTitle}</h2>
        <p className="mb-8 text-stone-600">{c.toursNote}</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tours.map(({ slug, title, text, s }) => {
            const isGroup = isGroupTour(s!);
            return (
              <article key={slug} className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
                <div className="relative h-48 w-full"><Image src={s!.image} alt={title} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" /></div>
                <div className="flex flex-1 flex-col p-5">
                  <span className={`mb-2 inline-block w-fit rounded-full px-3 py-1 text-xs font-semibold text-white ${isGroup ? 'bg-[#4f5d56]' : 'bg-[#856d3c]'}`}>{isGroup ? c.groupLabel : c.privateLabel}</span>
                  <h3 className="font-playfair text-xl font-bold text-[var(--forest-canopy)]">{title}</h3>
                  <p className="mt-1 text-sm text-stone-500">{c.durationLabel(s!.duration, s!.durationUnit)}</p>
                  <p className="mt-3 flex-1 text-sm leading-6">{text}</p>
                  <p className="mt-4 font-semibold text-[var(--forest-canopy)]">{c.fromLabel(s!.priceFrom.toLocaleString('en-US'))}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link prefetch={false} href={`/safari/${slug}`} className="rounded-lg border border-[var(--forest-canopy)] px-4 py-2 text-xs font-semibold text-[var(--forest-canopy)] hover:bg-[var(--forest-canopy)] hover:text-white">{c.viewLabel}</Link>
                    <CardBookButton slug={slug} title={s!.title} type={s!.type} label={c.bookLabel} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-playfair mb-8 text-3xl font-bold text-[var(--forest-canopy)] md:text-4xl">{c.styleTitle}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {c.styles.map((s) => <div key={s.title} className="rounded-2xl bg-[var(--warm-ivory)] p-6"><h3 className="font-playfair mb-2 text-xl font-bold text-[var(--forest-canopy)]">{s.title}</h3><p className="leading-7">{s.text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
        <div>
          <h2 className="font-playfair mb-5 text-2xl font-bold text-[var(--forest-canopy)] md:text-3xl">{c.seasonsTitle}</h2>
          <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-[#4f5d56] text-left text-white"><tr><th className="px-4 py-3">{c.seasonHead[0]}</th><th className="px-4 py-3">{c.seasonHead[1]}</th></tr></thead>
              <tbody>{c.seasons.map(([a, b]) => <tr key={a} className="border-t border-stone-200"><td className="px-4 py-3 font-semibold">{a}</td><td className="px-4 py-3">{b}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
        <div>
          <h2 className="font-playfair mb-5 text-2xl font-bold text-[var(--forest-canopy)] md:text-3xl">{c.termsTitle}</h2>
          <ul className="list-disc space-y-2 pl-5 leading-7">{c.terms.map((t) => <li key={t}>{t}</li>)}</ul>
          <Link prefetch={false} href="/travel-info/booking-terms" className="mt-5 inline-block font-semibold text-[#7a6435] underline underline-offset-4">{c.termsLink}</Link>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="font-playfair mb-8 text-3xl font-bold text-[var(--forest-canopy)] md:text-4xl">{c.faqTitle}</h2>
          <div className="space-y-6">
            {c.faqs.map((f) => <div key={f.q} className="border-b border-stone-200 pb-5"><h3 className="mb-2 text-lg font-semibold text-[var(--forest-canopy)]">{f.q}</h3><p className="leading-7 text-stone-700">{f.a}</p></div>)}
          </div>
        </div>
      </section>

      <section className="bg-[var(--deep-jungle)] py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-playfair mb-4 text-3xl font-bold md:text-4xl">{c.ctaTitle}</h2>
          <p className="mb-8 text-white/80">{c.ctaText}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#856d3c] px-6 py-3 font-semibold hover:bg-[#6d5a33]">{c.ctaWhatsApp}</a>
            <a href="mailto:info@catssafaris.com" className="rounded-full border border-white/70 px-6 py-3 font-semibold hover:bg-white/10">{c.emailLabel}: info@catssafaris.com</a>
          </div>
          <p className="mt-8 text-xs text-white/60">{c.englishNote}</p>
        </div>
      </section>
    </main>
  );
}
