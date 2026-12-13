import { z } from 'zod';

const httpsUrl = z.string().url().startsWith('https://');
const localizedText = z.object({ text: z.string() });

const placeSchema = z.object({
  rating: z.number().min(1).max(5).optional(),
  userRatingCount: z.number().int().nonnegative().optional(),
  googleMapsUri: httpsUrl.optional(),
  googleMapsLinks: z.object({
    reviewsUri: httpsUrl.optional(),
    writeAReviewUri: httpsUrl.optional(),
  }).optional(),
  attributions: z.array(z.object({
    provider: z.string(),
    providerUri: httpsUrl.optional(),
  })).default([]),
  reviews: z.array(z.object({
    name: z.string(),
    rating: z.number().min(1).max(5),
    originalText: localizedText.optional(),
    relativePublishTimeDescription: z.string().optional(),
    googleMapsUri: httpsUrl,
    authorAttribution: z.object({
      displayName: z.string(),
      uri: httpsUrl.optional(),
      photoUri: httpsUrl.optional(),
    }),
  })).default([]),
});

export function getGoogleMapsUrl(placeId = process.env.GOOGLE_PLACES_ID?.trim()) {
  const mapsLink = new URL('https://www.google.com/maps/search/');
  mapsLink.searchParams.set('api', '1');
  mapsLink.searchParams.set('query', 'Pro Appliance Express, 75 Wolcott St, Malden, MA');
  if (placeId) mapsLink.searchParams.set('query_place_id', placeId);
  return mapsLink.href;
}

export function areGoogleReviewsDisabled() {
  return process.env.GOOGLE_REVIEWS_DISABLED === 'true';
}

export async function getGoogleReviews() {
  const placeId = process.env.GOOGLE_PLACES_ID?.trim();
  const key = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const fallback = { place: null, reviewsUrl: getGoogleMapsUrl(placeId) };
  if (areGoogleReviewsDisabled() || !placeId || !key) return fallback;

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=en`,
      {
        cache: 'no-store',
        signal: AbortSignal.timeout(2500),
        headers: {
          'X-Goog-Api-Key': key,
          'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,googleMapsLinks.reviewsUri,googleMapsLinks.writeAReviewUri,reviews,attributions',
        },
      },
    );
    if (!response.ok) return fallback;

    const data = await response.json();
    const parsed = placeSchema.safeParse(data);
    if (!parsed.success) return fallback;

    const place = parsed.data;
    return {
      place,
      reviewsUrl: place.googleMapsLinks?.reviewsUri ?? place.googleMapsUri ?? fallback.reviewsUrl,
    };
  } catch {
    return fallback;
  }
}
