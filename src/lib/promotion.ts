export type BookingPromotion = { enabled: boolean; discountAmount: number };

export async function getBookingPromotion(): Promise<BookingPromotion | null> {
  try {
    const response = await fetch('/api/booking-promotion', { cache: 'no-store' });
    if (!response.ok) throw new Error('Promotion unavailable');
    const data = await response.json() as Partial<BookingPromotion>;
    return {
      enabled: data.enabled !== false,
      discountAmount: typeof data.discountAmount === 'number' ? data.discountAmount : 20,
    };
  } catch {
    return null;
  }
}
