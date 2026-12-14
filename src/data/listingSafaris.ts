import type { Safari } from './safaris';

// Server-side only: listing cards never display itineraries, inclusions,
// galleries etc., so drop them before sending data to the browser.
export function listingSafaris(list: Safari[]): Safari[] {
  return list.map((s) => ({
    ...s,
    itinerary: [],
    inclusions: [],
    exclusions: [],
    gallery: undefined,
    optionalActivities: undefined,
    travelTips: undefined,
    wildlifeHighlights: undefined,
  }));
}
