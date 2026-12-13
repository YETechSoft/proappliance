'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import type { Swiper as SwiperInstance } from 'swiper';
import GoogleReviewsPanel, { type GoogleReviewsData } from './GoogleReviewsPanel';
import { loadPlacesReviews } from './load-places-reviews';

const WIDGET_TIMEOUT = 5000;
const CAROUSEL_STYLES = `
  .es-carousel-arrow-control-container, .swiper-pagination { display: none !important; }
  .swiper-wrapper { transition-timing-function: linear; }
  .swiper-slide .es-review-container { box-sizing: border-box; height: 224px !important; min-height: 0 !important; }
  .swiper-slide .es-review-content-text {
    display: -webkit-box !important;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    overflow: hidden;
  }
`;

function findReviewRoot(root: HTMLElement | ShadowRoot): HTMLElement | ShadowRoot | undefined {
  for (const card of root.querySelectorAll('.es-review-container')) {
    if (card.getClientRects().length > 0) return root;
  }

  // Elfsight renders its review cards inside a shadow root.
  for (const element of root.querySelectorAll('*')) {
    if (!element.shadowRoot) continue;
    const reviewRoot = findReviewRoot(element.shadowRoot);
    if (reviewRoot) return reviewRoot;
  }
}

export default function ElfsightReviews({ widgetId, mapsUrl }: { widgetId: string; mapsUrl: string }) {
  const section = useRef<HTMLElement>(null);
  const widget = useRef<HTMLDivElement>(null);
  const fallbackRequest = useRef<Promise<GoogleReviewsData> | null>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [widgetFailed, setWidgetFailed] = useState(false);
  const [widgetReady, setWidgetReady] = useState(false);
  const [fallback, setFallback] = useState<GoogleReviewsData>();

  useEffect(() => {
    if (!section.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearViewport(true);
        observer.disconnect();
      }
    }, { rootMargin: '350px 0px' });

    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = widget.current;
    if (!nearViewport || widgetFailed || !element) return;

    let timer: number | undefined;
    let style: HTMLStyleElement | undefined;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const connectCarousel = () => {
      if (style) return true;
      const root = findReviewRoot(element);
      if (!root) return false;

      observer.disconnect();
      setWidgetReady(true);
      style = document.createElement('style');
      style.textContent = root instanceof ShadowRoot
        ? CAROUSEL_STYLES
        : `@scope (.google-reviews-widget) { ${CAROUSEL_STYLES} }`;
      root.append(style);

      const swiperElement = root.querySelector<HTMLElement & { swiper?: SwiperInstance }>('.swiper');
      const carousel = swiperElement?.swiper;
      if (swiperElement && carousel) {
        carousel.autoplay?.stop();
        timer = window.setInterval(() => {
          if (carousel.destroyed || carousel.animating || document.hidden || motion.matches) return;
          if (element.matches(':focus-within') || (root instanceof ShadowRoot && root.activeElement)) return;
          const bounds = swiperElement.getBoundingClientRect();
          if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
          const visibleSlides = carousel.params.slidesPerView;
          if (!carousel.params.loop && typeof visibleSlides === 'number' && carousel.slides.length > visibleSlides && carousel.loopCreate) {
            carousel.params.loop = true;
            carousel.originalParams.loop = true;
            carousel.loopCreate();
          }
          if (carousel.isEnd && !carousel.params.loop) carousel.slideTo(0, 0);
          else carousel.slideNext(8000);
        }, 100);
      }
      return true;
    };

    const observer = new ResizeObserver(connectCarousel);
    observer.observe(element);
    const timeout = window.setTimeout(() => {
      if (!style && !connectCarousel()) setWidgetFailed(true);
    }, WIDGET_TIMEOUT);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
      window.clearInterval(timer);
      style?.remove();
    };
  }, [nearViewport, widgetFailed]);

  useEffect(() => {
    if (!widgetFailed) return;

    let active = true;
    fallbackRequest.current ??= loadPlacesReviews();
    fallbackRequest.current.then(data => {
      if (active) setFallback(data);
    }).catch(() => {
      if (active) setFallback({ place: null, reviewsUrl: mapsUrl });
    });

    return () => { active = false; };
  }, [widgetFailed, mapsUrl]);

  if (fallback) return <GoogleReviewsPanel {...fallback} />;

  return (
    <section ref={section} className="google-reviews" aria-label="Customer reviews">
      <div className="container">
        {nearViewport && !widgetFailed && (
          <div ref={widget} className={`elfsight-app-${widgetId} google-reviews-widget`} />
        )}
        {!widgetReady && <a className="google-reviews-button" href={mapsUrl}>
          Read reviews on Google Maps <i className="bi bi-arrow-up-right" aria-hidden="true" />
        </a>}
      </div>
      {nearViewport && !widgetFailed && (
        <Script src="https://elfsightcdn.com/platform.js" strategy="afterInteractive" onError={() => setWidgetFailed(true)} />
      )}
    </section>
  );
}
