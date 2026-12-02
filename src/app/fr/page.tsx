import type { Metadata } from 'next';
import LanguageLanding, { type LangContent } from '@/components/LanguageLanding';

const title = 'Safari au Kenya depuis Nairobi | Safaris privés et en groupe | C.A.T.S';
const description = 'Safaris au Kenya avec un organisateur local basé à Nairobi : Masai Mara, Amboseli, parc national de Nairobi et Kenya–Tanzanie. Circuits privés ou en groupe, prix par personne en USD.';
const languages = { en: '/', de: '/de', fr: '/fr', 'x-default': '/' };

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: '/fr', languages },
  keywords: ['safari Kenya', 'safari au Kenya', 'safari Kenya depuis Nairobi', 'safari Masai Mara', 'safari Amboseli', 'safari privé Kenya', 'safari Kenya Tanzanie', 'parc national de Nairobi', 'prix safari Kenya', 'circuit safari Kenya'],
  openGraph: { title, description, url: 'https://www.catssafaris.com/fr', type: 'website', locale: 'fr_FR' },
  twitter: { card: 'summary_large_image', title, description },
};

const c: LangContent = {
  lang: 'fr', path: '/fr',
  eyebrow: 'Collective African Tours & Safaris',
  h1: 'Safari au Kenya depuis Nairobi – en privé ou en groupe',
  lead: 'Des safaris authentiques au Kenya et en Afrique de l’Est, organisés localement à Nairobi : Masai Mara, Amboseli, parc national de Nairobi et circuits combinés Kenya–Tanzanie.',
  ctaPrimary: 'Voir les safaris', ctaWhatsApp: 'Nous écrire sur WhatsApp',
  whatsappText: 'Bonjour C.A.T.S, je souhaite organiser un safari au Kenya. Dates : … Nombre de personnes : …',
  trust: ['Organisé localement à Nairobi', 'Responsable d’équipe : plus de 15 ans d’expérience', 'Circuits privés et en groupe', 'Assistance 24 h/24, 7 j/7'],
  introTitle: 'Votre safari au Kenya avec C.A.T.S',
  intro: [
    'Collective African Tours & Safaris (C.A.T.S) est un spécialiste du safari basé à Nairobi, pour le Kenya, la Tanzanie, l’Ouganda et le Rwanda. Nous organisons des safaris dans les grandes réserves du Kenya : la Masai Mara, Amboseli face au Kilimandjaro et le parc national de Nairobi, aux portes de la capitale.',
    'Notre responsable d’équipe apporte plus de 15 ans d’expérience dans le safari, le tourisme, le transport et l’organisation de voyages. Nous travaillons avec un réseau de partenaires de confiance, dont plus de 15 véhicules de safari loués auprès de partenaires. Tous les prix sont indiqués par personne en dollars américains et varient selon la saison et la catégorie d’hébergement.',
  ],
  toursTitle: 'Safaris populaires',
  toursNote: 'Prix par personne en USD, selon la saison et l’hébergement. Les pages détaillées sont en anglais.',
  tours: [
    { slug: 'nairobi-national-park-half-day-private-tour', title: 'Parc national de Nairobi – demi-journée privée', text: 'Safari tôt le matin avec véhicule et guide privés. Prise en charge à votre hôtel ou à l’aéroport JKIA. Idéal pour un court séjour à Nairobi.' },
    { slug: '3-day-mara-encounter-masai-mara', title: 'Safari de 3 jours dans la Masai Mara', text: 'Le grand classique pour un premier safari : deux journées complètes de safari dans la Masai Mara, réputée pour ses lions, ses guépards et la Grande Migration (environ de juillet à octobre).' },
    { slug: '2-day-amboseli-express', title: 'Safari de 2 jours à Amboseli', text: 'De grands troupeaux d’éléphants devant le Kilimandjaro – un séjour court, idéal quand le temps est compté.' },
    { slug: '7-day-lake-naivasha-nakuru-masai-mara-safari', title: '7 jours : Naivasha, Nakuru et Masai Mara', text: 'Lacs de la vallée du Rift avec promenade en bateau, rhinocéros au lac Nakuru et longs safaris dans la Masai Mara, à un rythme détendu et adapté aux familles.' },
    { slug: '8-day-kenya-tanzania-safari', title: 'Safari de 8 jours Kenya et Tanzanie', text: 'Le Kenya et la Tanzanie en un seul voyage, avec passage de la frontière à Namanga. Les safaris combinés nécessitent un acompte de 50 %.' },
    { slug: '3-day-endless-mara-group-safari', title: '3 jours dans la Masai Mara – en groupe', text: 'Safari en groupe à prix réduit dans un véhicule partagé. Départ sous réserve de disponibilité, à partir de 7 participants.' },
  ],
  privateLabel: 'Circuit privé', groupLabel: 'Circuit en groupe',
  fromLabel: (p) => `à partir de ${p} USD par personne`,
  durationLabel: (n, u) => (u === 'hours' ? `${n} heures` : `${n} ${n === 1 ? 'jour' : 'jours'}`),
  viewLabel: 'Voir les détails', bookLabel: 'Demander ce safari',
  styleTitle: 'Circuit privé ou circuit en groupe ?',
  styles: [
    { title: 'Circuit privé', text: 'Le véhicule et le chauffeur-guide sont réservés à votre groupe. Vous choisissez la date de départ, le rythme et les arrêts photo – idéal pour les familles, les couples et les photographes.' },
    { title: 'Circuit en groupe', text: 'Vous partagez le véhicule de safari avec d’autres voyageurs sur un itinéraire fixe, ce qui réduit le prix par personne. Départ sous réserve de disponibilité, avec un minimum de 7 participants ; la confirmation finale dépend de la répartition entre citoyens, résidents et non-résidents.' },
  ],
  seasonsTitle: 'Saisons et périodes de voyage', seasonHead: ['Saison', 'Période'],
  seasons: [['Basse saison', '6 janvier – 30 avril'], ['Moyenne saison', '1er mai – 30 juin ; 1er novembre – 19 décembre'], ['Haute saison', '1er juillet – 31 octobre ; 20 décembre – 5 janvier ; Pâques']],
  termsTitle: 'Acompte et réservation',
  terms: ['Excursions d’une journée : acompte de 20 %', '2 à 3 jours : 30 % · 4 à 12 jours : 40 %', 'Safaris combinés Kenya–Tanzanie : 50 %', 'Réservation moins de 30 jours avant le départ : paiement intégral', 'Les réservations en haute saison ne sont pas remboursables', 'Noël, Nouvel An et Pâques : suppléments possibles, confirmés lors de la réservation'],
  termsLink: 'Conditions de réservation complètes (en anglais)',
  faqTitle: 'Questions fréquentes',
  faqs: [
    { q: 'Combien de jours faut-il pour un safari au Kenya ?', a: 'Nous recommandons au moins 3 jours pour la Masai Mara. Un premier safari classique combinant deux ou trois parcs dure de 5 à 7 jours. Une demi-journée suffit pour le parc national de Nairobi.' },
    { q: 'Quelle est la meilleure période pour un safari au Kenya ?', a: 'Le Kenya se visite toute l’année. De juillet à octobre, c’est la période la plus sèche et celle où la Grande Migration se trouve habituellement dans la Masai Mara ; les prix sont alors les plus élevés. Pendant la saison des pluies (environ avril et mai), les parcs sont verts et plus calmes.' },
    { q: 'Ai-je besoin d’un visa pour le Kenya ?', a: 'La plupart des voyageurs doivent obtenir une autorisation de voyage électronique (eTA) en ligne avant le départ. Vérifiez les conditions en vigueur sur le site officiel.' },
    { q: 'Les droits d’entrée dans les parcs sont-ils inclus ?', a: 'Chaque page de circuit indique clairement ce qui est inclus et exclu, y compris les droits d’entrée dans les parcs.' },
    { q: 'Existe-t-il des tarifs enfants ?', a: 'Oui. Les enfants de 3 à 10 ans bénéficient d’un tarif réduit sur la plupart des circuits ; à partir de 11 ans, le tarif adulte s’applique.' },
    { q: 'Dans quelle langue se déroule le safari ?', a: 'Nos chauffeurs-guides parlent anglais. Si vous souhaitez un guide francophone, précisez-le dans votre demande ; cela dépend de la disponibilité.' },
    { q: 'Sous quel délai recevrai-je une réponse ?', a: 'Nous répondons sous 24 heures, un peu plus les jours fériés. Pour les excursions d’une journée et le parc national de Nairobi, contactez-nous de préférence sur WhatsApp au +254 723 951 388.' },
  ],
  ctaTitle: 'Prêt pour votre safari ?',
  ctaText: 'Indiquez-nous vos dates, le nombre de voyageurs et vos envies : nous préparons votre safari au Kenya sur mesure.',
  emailLabel: 'E-mail',
  englishNote: 'Remarque : cette page est une présentation en français. Seuls le devis écrit, la confirmation de réservation et nos conditions de réservation en anglais font foi.',
};

export default function Page() { return <LanguageLanding c={c} />; }
