'use client';

import { useQuoteModal } from '@/context/QuoteModalContext';

interface Props {
  slug: string;
  title: string;
  type?: string[];
  highlights?: string[];
  className?: string;
  label?: string;
}

export default function CardBookButton({ slug, title, type = [], highlights = [], className, label = 'Book This Safari' }: Props) {
  const { openModal } = useQuoteModal();
  const isDayTrip = type.includes('day-trip');
  const isNNP = slug.includes('nairobi-national-park');
  const isExcursion = isDayTrip && type.includes('nairobi-departure');
  return (
    <button
      type="button"
      onClick={() => openModal(title, `https://www.catssafaris.com/safari/${slug}`, { isDayTrip, isNNP, isExcursion, highlights: isDayTrip ? highlights : [] })}
      className={className || 'rounded-lg bg-[#856d3c] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#6d5a33]'}
    >
      {label}
    </button>
  );
}
