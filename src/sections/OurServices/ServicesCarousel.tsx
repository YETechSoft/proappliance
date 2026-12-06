'use client';

import { Children, useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import type { Swiper as SwiperInstance } from 'swiper';
import { A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

export default function ServicesCarousel({ children, directory }: {
  children: ReactNode;
  directory: boolean;
}) {
  const trackId = useId();
  const swiperRef = useRef<SwiperInstance | null>(null);
  const pausedForFocus = useRef(false);
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const total = Children.count(children);

  // Loop needs at least one more slide than the number shown.
  const maxVisible = Math.max(1, total - 1);

  function move(direction: 'previous' | 'next') {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed) return;

    const speed = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : swiper.params.speed;
    if (direction === 'previous') {
      swiper.slidePrev(speed);
    } else {
      swiper.slideNext(speed);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;

    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? 'previous' : 'next');
    }
  }

  return (
    <>
      <div className="service-catalog-toolbar">
        <p className="service-catalog-count" aria-live={isPlaying && !showAll ? 'off' : 'polite'} aria-atomic="true">
          {showAll || total <= 1
            ? `${total} ${total === 1 ? 'service' : 'services'}`
            : `${activeIndex + 1} of ${total}`}
        </p>
        {directory && (
          <button
            type="button"
            className="service-catalog-view"
            onClick={() => setShowAll(!showAll)}
            aria-controls={trackId}
          >
            <i className={`bi bi-${showAll ? 'collection' : 'grid'}`} aria-hidden="true" />
            {showAll ? 'Show slider' : 'Show all'}
          </button>
        )}
      </div>
      {showAll ? (
        <ul id={trackId} className="service-catalog-grid" aria-label="All appliance services">
          {Children.map(children, card => <li className="service-catalog-item">{card}</li>)}
        </ul>
      ) : (
        <div
          id={trackId}
          className="service-catalog-slider"
          role="region"
          aria-label="Appliance services carousel"
          tabIndex={total > 1 ? 0 : undefined}
          onKeyDown={handleKeyDown}
          onFocus={event => {
            const swiper = swiperRef.current;
            if (swiper?.autoplay.running && event.target.matches(':focus-visible')) {
              swiper.autoplay.stop();
              pausedForFocus.current = true;
              setIsPlaying(false);
            }
          }}
          onBlur={event => {
            const swiper = swiperRef.current;
            if (!swiper || !pausedForFocus.current || event.currentTarget.contains(event.relatedTarget)) return;

            pausedForFocus.current = false;
            if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
              swiper.autoplay.start();
              setIsPlaying(true);
            }
          }}
        >
          <Swiper
            modules={[A11y, Autoplay]}
            a11y={{ slideRole: 'listitem' }}
            autoplay={total > 1 && { delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            speed={650}
            grabCursor={total > 1}
            wrapperTag="ul"
            loop={total > 1}
            initialSlide={Math.min(activeIndex, maxVisible)}
            slidesPerView={Math.min(1.22, maxVisible)}
            spaceBetween={14}
            breakpoints={{
              576: { slidesPerView: Math.min(2, maxVisible), spaceBetween: 16 },
              992: { slidesPerView: Math.min(3, maxVisible), spaceBetween: 18 },
              1200: { slidesPerView: Math.min(4, maxVisible), spaceBetween: 22 },
            }}
            watchSlidesProgress
            onSwiper={swiper => {
              swiperRef.current = swiper;
              pausedForFocus.current = false;
              if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) swiper.autoplay.stop();
              setIsPlaying(swiper.autoplay.running);
            }}
            onRealIndexChange={swiper => setActiveIndex(swiper.realIndex)}
          >
            {Children.map(children, card => (
              <SwiperSlide tag="li" className="service-catalog-item">{card}</SwiperSlide>
            ))}
          </Swiper>
          {total > 1 && (
            <>
              <button
                type="button"
                className="service-catalog-arrow service-catalog-arrow-prev"
                aria-label="Previous services"
                onClick={() => move('previous')}
              >
                <i className="bi bi-chevron-left" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="service-catalog-arrow service-catalog-arrow-next"
                aria-label="Next services"
                onClick={() => move('next')}
              >
                <i className="bi bi-chevron-right" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
