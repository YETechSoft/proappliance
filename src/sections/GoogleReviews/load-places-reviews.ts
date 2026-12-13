'use server';

import { getGoogleReviews } from '@/lib/google-reviews';

export async function loadPlacesReviews() {
  return getGoogleReviews();
}
