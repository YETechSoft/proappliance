 'use client';

import { useEffect, useState } from 'react';
import { getBookingPromotion } from '@/lib/promotion';
import './bookingpromo.css';

export default function BookingPromo() {
  const [promotion, setPromotion] = useState<{ enabled: boolean; discountAmount: number } | null>(null);

  useEffect(() => {
    void getBookingPromotion().then(setPromotion);
  }, []);

  if (!promotion || !promotion.enabled) return null;

  return (
    <div className="booking-promo" role="note">
      <span className="booking-promo-icon" aria-hidden="true">$</span>
      <span><strong>Book Online &amp; Save ${promotion.discountAmount}</strong><small>Valid on completed repairs only. Diagnostic fee excluded.</small></span>
    </div>
  );
}
