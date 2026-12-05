import type { Metadata } from 'next';
import Link from 'next/link';
import BookingForm from './BookingForm';
import { getBookingOptions } from '@/lib/booking-options';
import './booking.css';

export const metadata: Metadata = {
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
        <div className="booking-intro">
          <Link href="/" className="booking-back">← Back to home</Link>
          <h1>Let’s get your appliance working.</h1>
          <p>Appliance service in Boston and nearby areas. Send your request and our team will contact you to confirm the details and arrange a visit.</p>
        </div>
        <BookingForm key={appliance} initialAppliance={appliance} options={options} />
      </main>
    </div>
  );
}
