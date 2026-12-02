import type { Metadata } from 'next';
import LanguageLanding, { type LangContent } from '@/components/LanguageLanding';

const title = 'Kenia Safari ab Nairobi | Private & Gruppen-Safaris | C.A.T.S';
const description = 'Kenia Safaris mit einem lokalen Veranstalter aus Nairobi: Masai Mara, Amboseli, Nairobi Nationalpark und Kenia–Tansania. Private Touren und Gruppenreisen, Preise pro Person in USD.';
const languages = { en: '/', de: '/de', fr: '/fr', 'x-default': '/' };

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: '/de', languages },
  keywords: ['Kenia Safari', 'Safari Kenia', 'Kenia Safari ab Nairobi', 'Masai Mara Safari', 'Amboseli Safari', 'Kenia Privatsafari', 'Kenia Tansania Safari', 'Nairobi Nationalpark Tour', 'Safari Kenia Preise', 'Kenia Rundreise Safari'],
  openGraph: { title, description, url: 'https://www.catssafaris.com/de', type: 'website', locale: 'de_DE' },
  twitter: { card: 'summary_large_image', title, description },
};

const c: LangContent = {
  lang: 'de', path: '/de',
  eyebrow: 'Collective African Tours & Safaris',
  h1: 'Kenia Safari ab Nairobi – privat oder in der Gruppe',
  lead: 'Authentische Safaris in Kenia und Ostafrika, lokal organisiert in Nairobi: Masai Mara, Amboseli, Nairobi Nationalpark und kombinierte Kenia–Tansania-Reisen.',
  ctaPrimary: 'Safaris ansehen', ctaWhatsApp: 'Per WhatsApp anfragen',
  whatsappText: 'Hallo C.A.T.S, ich interessiere mich für eine Safari in Kenia. Reisedaten: … Anzahl Personen: …',
  trust: ['Lokal organisiert in Nairobi', 'Teamleiter mit über 15 Jahren Safari-Erfahrung', 'Private Touren & Gruppenreisen', 'Support rund um die Uhr'],
  introTitle: 'Ihre Kenia Safari mit C.A.T.S',
  intro: [
    'Collective African Tours & Safaris (C.A.T.S) ist ein in Nairobi ansässiger Safari-Spezialist für Kenia, Tansania, Uganda und Ruanda. Wir planen Safaris in die bekanntesten Schutzgebiete Kenias – von der Masai Mara über Amboseli mit Blick auf den Kilimandscharo bis zum Nairobi Nationalpark direkt vor den Toren der Hauptstadt.',
    'Unser Teamleiter bringt mehr als 15 Jahre Erfahrung in Safari, Tourismus, Transport und Reiseorganisation mit. Wir arbeiten mit einem Netzwerk vertrauenswürdiger Partner zusammen, darunter mehr als 15 geleaste Safarifahrzeuge über Partnerunternehmen. Alle Preise werden pro Person in US-Dollar angegeben und richten sich nach Saison und Unterkunftskategorie.',
  ],
  toursTitle: 'Beliebte Safaris',
  toursNote: 'Preise pro Person in USD, abhängig von Saison und Unterkunft. Die Detailseiten sind auf Englisch.',
  tours: [
    { slug: 'nairobi-national-park-half-day-private-tour', title: 'Nairobi Nationalpark – private Halbtagestour', text: 'Pirschfahrt am frühen Morgen mit eigenem Fahrzeug und Guide. Abholung im Hotel oder am Flughafen JKIA. Ideal bei kurzem Aufenthalt in Nairobi.' },
    { slug: '3-day-mara-encounter-masai-mara', title: '3 Tage Masai Mara Safari', text: 'Der Klassiker für die erste Safari: zwei volle Tage Pirschfahrten in der Masai Mara, bekannt für Löwen, Geparden und die Große Migration (etwa Juli–Oktober).' },
    { slug: '2-day-amboseli-express', title: '2 Tage Amboseli Safari', text: 'Große Elefantenherden vor der Kulisse des Kilimandscharo – kompakt und ideal, wenn wenig Zeit bleibt.' },
    { slug: '7-day-lake-naivasha-nakuru-masai-mara-safari', title: '7 Tage Naivasha, Nakuru & Masai Mara', text: 'Rift-Valley-Seen mit Bootsfahrt, Nashörner am Lake Nakuru und ausgiebige Pirschfahrten in der Masai Mara – in entspanntem, familienfreundlichem Tempo.' },
    { slug: '8-day-kenya-tanzania-safari', title: '8 Tage Kenia & Tansania Safari', text: 'Kenia und Tansania auf einer Reise, mit Grenzübertritt über Namanga. Für kombinierte Safaris gilt eine Anzahlung von 50 %.' },
    { slug: '3-day-endless-mara-group-safari', title: '3 Tage Masai Mara – Gruppenreise', text: 'Günstigere Gruppen-Safari im geteilten Fahrzeug. Durchführung je nach Verfügbarkeit, ab 7 Teilnehmenden.' },
  ],
  privateLabel: 'Private Tour', groupLabel: 'Gruppenreise',
  fromLabel: (p) => `ab USD ${p} pro Person`,
  durationLabel: (n, u) => (u === 'hours' ? `${n} Stunden` : `${n} ${n === 1 ? 'Tag' : 'Tage'}`),
  viewLabel: 'Details ansehen', bookLabel: 'Safari anfragen',
  styleTitle: 'Private Tour oder Gruppenreise?',
  styles: [
    { title: 'Private Tour', text: 'Fahrzeug und Fahrer-Guide sind nur für Sie reserviert. Sie wählen Starttermin, Tempo und Fotostopps selbst – ideal für Familien, Paare und Fotografen.' },
    { title: 'Gruppenreise', text: 'Sie teilen das Safarifahrzeug mit anderen Reisenden auf einer festen Route. Das senkt den Preis pro Person. Durchführung je nach Verfügbarkeit, mindestens 7 Teilnehmende; die endgültige Bestätigung hängt von der Zusammensetzung (Staatsbürger, Einwohner, Nicht-Einwohner) ab.' },
  ],
  seasonsTitle: 'Reisezeiten & Saisons', seasonHead: ['Saison', 'Zeitraum'],
  seasons: [['Nebensaison', '6. Januar – 30. April'], ['Hauptsaison', '1. Mai – 30. Juni; 1. November – 19. Dezember'], ['Hochsaison', '1. Juli – 31. Oktober; 20. Dezember – 5. Januar; Ostern']],
  termsTitle: 'Anzahlung & Buchung',
  terms: ['Tagesausflüge: 20 % Anzahlung', '2–3 Tage: 30 % · 4–12 Tage: 40 %', 'Kombinierte Kenia–Tansania-Safaris: 50 %', 'Buchungen innerhalb von 30 Tagen vor Abreise: volle Zahlung', 'Buchungen in der Hochsaison sind nicht erstattungsfähig', 'Weihnachten, Neujahr und Ostern: Zuschläge möglich, Bestätigung bei Buchung'],
  termsLink: 'Vollständige Buchungsbedingungen (Englisch)',
  faqTitle: 'Häufige Fragen',
  faqs: [
    { q: 'Wie viele Tage brauche ich für eine Kenia Safari?', a: 'Für die Masai Mara empfehlen wir mindestens 3 Tage. Eine klassische erste Safari mit zwei bis drei Parks dauert 5 bis 7 Tage. Für den Nairobi Nationalpark genügt ein halber Tag.' },
    { q: 'Wann ist die beste Reisezeit für Kenia?', a: 'Kenia ist ganzjährig bereisbar. Juli bis Oktober ist die trockenste Zeit und die übliche Zeit der Großen Migration in der Masai Mara; die Preise sind dann am höchsten. In der Regenzeit (etwa April und Mai) sind die Parks grün und ruhiger.' },
    { q: 'Brauche ich ein Visum für Kenia?', a: 'Die meisten Reisenden benötigen eine elektronische Reisegenehmigung (eTA), die vor der Reise online beantragt wird. Bitte prüfen Sie die aktuellen Bestimmungen auf der offiziellen Website.' },
    { q: 'Sind Parkgebühren im Preis enthalten?', a: 'Auf jeder Paketseite ist angegeben, welche Leistungen enthalten und welche ausgeschlossen sind, einschließlich der Parkgebühren.' },
    { q: 'Gibt es Kinderpreise?', a: 'Ja. Kinder von 3 bis 10 Jahren zahlen in den meisten Paketen einen ermäßigten Preis; ab 11 Jahren gilt der Erwachsenenpreis.' },
    { q: 'In welcher Sprache wird die Safari geführt?', a: 'Unsere Fahrer-Guides sprechen Englisch. Bitte fragen Sie bei der Anfrage nach, falls Sie einen deutschsprachigen Guide wünschen; dies ist nur nach Verfügbarkeit möglich.' },
    { q: 'Wie schnell erhalte ich eine Antwort?', a: 'Wir antworten innerhalb von 24 Stunden, an Feiertagen kann es etwas länger dauern. Für Tagesausflüge und den Nairobi Nationalpark erreichen Sie uns am schnellsten per WhatsApp unter +254 723 951 388.' },
  ],
  ctaTitle: 'Bereit für Ihre Safari?',
  ctaText: 'Teilen Sie uns Reisezeitraum, Anzahl der Reisenden und Ihre Wünsche mit – wir planen Ihre Kenia Safari persönlich.',
  emailLabel: 'E-Mail',
  englishNote: 'Hinweis: Diese Seite ist eine Übersicht auf Deutsch. Verbindlich sind das schriftliche Angebot, die Buchungsbestätigung und unsere Buchungsbedingungen in englischer Sprache.',
};

export default function Page() { return <LanguageLanding c={c} />; }
