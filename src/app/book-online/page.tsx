import type { Metadata } from 'next';
import BookingForm from './BookingForm';
import { getBookingOptions } from '@/lib/booking-options';
import './booking.css';

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.proapplianceexpress.com/book-online' },
  title: 'Book Online | Pro Appliance Express',
  description: 'Request appliance repair, installation, or maintenance in Boston and nearby areas. Choose your appliance and contact Pro Appliance Express to arrange service.',
};

export default async function BookingPage({ searchParams }: {
  searchParams: Promise<{ appliance?: string | string[] }>;
}) {
  const params = await searchParams;
  const appliance = typeof params.appliance === 'string' ? params.appliance : '';
  const options = await getBookingOptions();
  return (
    <div className="booking-page">
      <main className="booking-main">
        <h1 className="booking-title">Let’s get your appliance working.</h1>
        <BookingForm key={appliance} initialAppliance={appliance} options={options} />
      </main>
    </div>
  );
}
