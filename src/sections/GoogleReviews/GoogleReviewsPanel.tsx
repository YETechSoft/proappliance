import Image from 'next/image';
import type { getGoogleReviews } from '@/lib/google-reviews';
import ReviewsCarousel from './ReviewsCarousel';

export type GoogleReviewsData = Awaited<ReturnType<typeof getGoogleReviews>>;

export default function GoogleReviewsPanel({ place, reviewsUrl }: GoogleReviewsData) {
  const reviews = place?.reviews.filter(review => review.rating >= 4) ?? [];
  const rating = place?.rating;
  const reviewCount = place?.userRatingCount;
  const hasRating = rating != null && reviewCount != null;
  const writeReviewUrl = place?.googleMapsLinks?.writeAReviewUri;

  return (
    <section className="google-reviews" aria-labelledby="google-reviews-title">
      <div className="container">
        <h2 id="google-reviews-title" className="google-reviews-title">What Our Customers Say</h2>
        <header className="google-reviews-header">
          <div>
            <p className="google-reviews-label">Google reviews</p>
            {hasRating ? (
              <div className="google-reviews-rating">
                <strong aria-label={`${rating.toFixed(1)} out of 5 stars`}>{rating.toFixed(1)}</strong>
                <span className="google-review-stars google-rating-stars" aria-hidden="true">
                  <span>★★★★★</span>
                  <span style={{ width: `${rating * 20}%` }}>★★★★★</span>
                </span>
                <a className="google-reviews-count" href={reviewsUrl} aria-label={`Read ${reviewCount.toLocaleString('en-US')} reviews on Google Maps`}>
                  ({reviewCount.toLocaleString('en-US')})
                </a>
              </div>
            ) : (
              <p>See what customers say about Pro Appliance Express.</p>
            )}
            {(hasRating || reviews.length > 0) && (
              <div className="google-reviews-attribution">
                <span translate="no">Google Maps</span>
                {reviews.length > 0 && <span>Showing 4- and 5-star reviews, sorted by relevance</span>}
                {place?.attributions.map(({ provider, providerUri }) => (
                  providerUri ? <a key={provider} href={providerUri}>{provider}</a> : <span key={provider}>{provider}</span>
                ))}
              </div>
            )}
          </div>
          <a className="google-reviews-button" href={writeReviewUrl ?? reviewsUrl}>
            {writeReviewUrl ? 'Review us on Google' : 'Read reviews on Google Maps'}
          </a>
        </header>

        {reviews.length > 0 && (
          <ReviewsCarousel>
            {reviews.map((review) => (
              <article className="google-review-card" key={review.name}>
                <div className="google-review-author">
                  {review.authorAttribution.photoUri && (
                    <Image
                      unoptimized
                      src={review.authorAttribution.photoUri}
                      alt=""
                      width={40}
                      height={40}
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div>
                    {review.authorAttribution.uri ? (
                      <a href={review.authorAttribution.uri}>{review.authorAttribution.displayName}</a>
                    ) : (
                      <strong>{review.authorAttribution.displayName}</strong>
                    )}
                    {review.relativePublishTimeDescription && (
                      <span>{review.relativePublishTimeDescription}</span>
                    )}
                  </div>
                </div>
                <div className="google-review-stars" aria-label={`${review.rating} out of 5 stars`} role="img">
                  {Array.from({ length: 5 }, (_, index) => (
                    <i key={index} className={index < review.rating ? 'bi bi-star-fill' : 'bi bi-star'} aria-hidden="true" />
                  ))}
                </div>
                {review.originalText?.text.trim() && <blockquote>{review.originalText.text}</blockquote>}
                <a className="google-review-source" href={review.googleMapsUri}>Read on Google Maps</a>
              </article>
            ))}
          </ReviewsCarousel>
        )}

      </div>
    </section>
  );
}
