import Image from 'next/image';
import Link from 'next/link';
import BookOnline from '@/component/BookOnline/BookOnline';
import OurServices from '@/sections/OurServices/OurServices';
import { getBookingOptions } from '@/lib/booking-options';
import { BUSINESS_PHONE, BUSINESS_PHONE_LINK } from '@/lib/business';
import BookingPromo from '@/component/BookingPromo/BookingPromo';
import './services.css';

export const metadata = {
  title: 'Appliance Repair Services in Boston | Pro Appliance Express',
  description:
    'Professional appliance repair services for refrigerators, ovens, washers, dryers & more. Trusted technicians in Boston. Book your repair today!',
  alternates: { canonical: 'https://www.proapplianceexpress.com/services' },
  keywords: [
    'Appliance Repair Boston',
    'Washer repair',
    'Dryer repair',
    'Oven repair',
    'Refrigerator repair',
    'Home appliance service',
    'Same day appliance repair',
    'Pro Appliance Express',
    'Affordable appliance repair',
    'Licensed repair technicians',
  ],
  openGraph: {
    title: 'Appliance Repair Services in Boston | Pro Appliance Express',
    description:
      'Fast & reliable appliance repair services by Pro Appliance Express. Serving Boston with expert technicians and same-day service.',
    url: 'https://www.proapplianceexpress.com/services',
    type: 'website',
    siteName: 'Pro Appliance Express',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Pro Appliance Express - Appliance Repair Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Appliance Repair Services in Boston | Pro Appliance Express',
    description:
      'Expert repair for all home appliances in Boston. Book now with Pro Appliance Express.',
    images: ['/og-image.jpg'],
  },
};

export default async function Services() {
  const options = await getBookingOptions();
  return (
    <main id="main" className="services-page">
      <div className="services-page-hero">
        <div className="container">
          <nav className="services-page-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <i className="bi bi-chevron-right" aria-hidden="true" />
            <span aria-current="page">Services</span>
          </nav>

          <div className="services-page-intro">
            <h1>Appliance Repair Services</h1>
            <Image
              className="services-page-photo"
              src="/assets/img/repair-dishwashers.jpg"
              alt="A technician inspecting an open dishwasher"
              width={2000}
              height={1333}
              sizes="(min-width: 1400px) 625px, (min-width: 992px) 46vw, (min-width: 768px) 720px, 100vw"
              priority
            />
            <div className="services-page-summary">
              <p>We repair refrigerators, ovens, washers, dryers, and other household appliances in Boston and the surrounding area.</p>
              <BookingPromo />
              <div className="services-page-actions">
                <BookOnline />
                <a className="services-page-phone" href={BUSINESS_PHONE_LINK}>
                  <i className="bi bi-telephone" aria-hidden="true" />
                  {BUSINESS_PHONE}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <OurServices directory applianceTypes={options.applianceTypes} />
    </main>
  );
}
