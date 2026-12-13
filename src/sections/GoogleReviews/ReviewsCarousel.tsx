'use client';

import { Children, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Swiper as SwiperInstance } from 'swiper';
import { A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

// Start autoplay only after checking visibility and the visitor's motion settings.
const autoplayOptions = { enabled: false, delay: 0, disableOnInteraction: false };

export default function ReviewsCarousel({ children }: { children: ReactNode }) {
  const count = Children.count(children);
  const maxVisible = Math.max(1, count - 1);
  const region = useRef<HTMLDivElement>(null);
  const [swiper, setSwiper] = useState<SwiperInstance>();
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(motion.matches);
    updateMotion();
    motion.addEventListener('change', updateMotion);
    return () => motion.removeEventListener('change', updateMotion);
  }, []);

  useEffect(() => {
    if (!region.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(region.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!swiper || swiper.destroyed) return;
    if (count > 1 && visible && !reducedMotion && !focused) {
      swiper.wrapperEl.setAttribute('aria-live', 'off');
      swiper.autoplay.start();
    } else {
      swiper.autoplay.stop();
      swiper.wrapperEl.setAttribute('aria-live', 'polite');
    }
  }, [count, focused, reducedMotion, swiper, visible]);

  return (
    <div ref={region} className="google-reviews-carousel" role="region" aria-roledescription="carousel"
      aria-label="Google reviews carousel"
      tabIndex={count > 1 ? 0 : undefined}
      onKeyDown={event => {
        if (event.target !== event.currentTarget || !swiper || swiper.destroyed) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          if (event.key === 'ArrowRight') swiper.slideNext();
          else swiper.slidePrev();
        }
      }}
    >
      <div
        onFocus={() => setFocused(true)}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}
      >
        <Swiper
          className="google-reviews-cards"
          modules={[A11y, Autoplay]}
          onSwiper={setSwiper}
          autoplay={autoplayOptions}
          loop={count > 1}
          speed={reducedMotion ? 0 : 8000}
          watchOverflow
          wrapperTag="ul"
          a11y={{ slideRole: 'listitem' }}
          spaceBetween={18}
          slidesPerView={1}
          breakpoints={{ 640: { slidesPerView: Math.min(maxVisible, 2) }, 992: { slidesPerView: Math.min(maxVisible, 3) } }}
        >
          {Children.map(children, card => <SwiperSlide tag="li">{card}</SwiperSlide>)}
        </Swiper>
      </div>
    </div>
  );
}
