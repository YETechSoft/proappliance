import { areGoogleReviewsDisabled, getGoogleMapsUrl, getGoogleReviews } from '@/lib/google-reviews';
import ElfsightReviews from './ElfsightReviews';
import GoogleReviewsPanel from './GoogleReviewsPanel';
import './google-reviews.css';

const elfsightIdPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export default async function GoogleReviews() {
  const widgetId = process.env.ELFSIGHT_GOOGLE_REVIEWS_WIDGET_ID?.trim();

  if (!areGoogleReviewsDisabled() && widgetId && elfsightIdPattern.test(widgetId)) {
    return <ElfsightReviews widgetId={widgetId} mapsUrl={getGoogleMapsUrl()} />;
  }

  return <GoogleReviewsPanel {...await getGoogleReviews()} />;
}
