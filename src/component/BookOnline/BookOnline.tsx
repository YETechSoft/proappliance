'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import './bookonline.css';
import { trackAnalyticsEvent } from '@/lib/analytics';
import { getBookingPromotion } from '@/lib/promotion';

export default function BookOnline({ appliance }: { appliance?: string }) {
  const [promotion, setPromotion] = useState<{ enabled: boolean; discountAmount: number } | null>(null);

  useEffect(() => {
    void getBookingPromotion().then(setPromotion);
  }, []);

  const label = promotion?.enabled
    ? `Book Now & Save $${promotion.discountAmount}`
    : 'Book Now';

  return (
    <Link href={appliance ? `/book-online?appliance=${encodeURIComponent(appliance)}` : '/book-online'} className="book-online"
      onClick={() => trackAnalyticsEvent('begin_online_booking', {
        promotion: promotion?.enabled ? 'ONLINE_REPAIR_DISCOUNT' : 'NONE',
        discount_amount: promotion?.enabled ? promotion.discountAmount : 0,
      })}>
      <span>
        <i className="icon-spanner" aria-hidden="true" />
        {label}
      </span>
    </Link>
  );
}
