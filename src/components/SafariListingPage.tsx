// Server wrapper: strips package details that listing cards never display
// (itineraries, inclusions, galleries...) before data is sent to the browser.
// Rendering is unchanged; only the hidden page payload gets smaller.
import SafariListingPageClient from './SafariListingPageClient';
import { listingSafaris } from '@/data/listingSafaris';
import type { ComponentProps } from 'react';

export type { SafariGroup, FAQItem, RelatedDestination } from './SafariListingPageClient';

type Props = ComponentProps<typeof SafariListingPageClient>;

export default function SafariListingPage(props: Props) {
  const groups = (props as { groups?: { safaris: Props['safaris'] }[] }).groups;
  const slim = {
    ...props,
    safaris: listingSafaris(props.safaris),
    ...(groups ? { groups: groups.map((g) => ({ ...g, safaris: listingSafaris(g.safaris) })) } : {}),
  } as Props;
  return <SafariListingPageClient {...slim} />;
}
