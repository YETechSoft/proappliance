import Image from 'next/image';
import Link from 'next/link';
import BookOnline from '@/component/BookOnline/BookOnline';
import BrandsRepair from '@/sections/BrandsRepair/BrandsRepair';
import './brands.css';

const pageUrl = 'https://www.proapplianceexpress.com/brands';

export const metadata = {
  alternates: { canonical: pageUrl },
  title: 'Brands We Repair | Pro Appliance Express - Boston, MA',
  description:
    'Pro Appliance Express repairs all major appliance brands including Samsung, LG, Whirlpool, GE, Bosch, Maytag, and more. Serving Boston and surrounding areas.',
  keywords: [
    'Appliance brands we repair',
    'Samsung appliance repair',
    'LG appliance service',
    'Whirlpool repair Boston',
    'GE appliance technician',
    'Bosch repair Boston',
    'Maytag appliance fix',
    'Appliance repair all brands',
    'Pro Appliance Express brands',
    'Boston appliance brand repair',
  ],
  openGraph: {
    title: 'Brands We Repair | Pro Appliance Express',
    description:
      'We service a wide range of top appliance brands. Find out if your appliance brand is covered by our expert technicians in Boston.',
    url: pageUrl,
    type: 'website',
    siteName: 'Pro Appliance Express',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Appliance Brands - Pro Appliance Express',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brands We Repair | Pro Appliance Express',
    description:
      'Explore the top appliance brands we repair in Boston, including Samsung, LG, GE, Whirlpool, Bosch and more.',
    images: ['/og-image.jpg'],
  },
};

export default function Brands() {
  return (
    <main id="main" className="brands-page">
      <div className="brands-page-hero">
        <div className="container">
          <nav className="brands-page-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <i className="bi bi-chevron-right" aria-hidden="true" />
            <span aria-current="page">Brands</span>
          </nav>

          <div className="brands-page-intro">
            <h1>Appliance Brands We Repair</h1>
            <Image
              className="brands-page-photo"
              src="/assets/img/repair-dishwashers.jpg"
              alt="A technician inspecting an open dishwasher"
              width={2000}
              height={1333}
              sizes="(min-width: 1400px) 625px, (min-width: 992px) 46vw, (min-width: 768px) 720px, 100vw"
              priority
            />
            <div className="brands-page-summary">
              <p>
                Our technicians repair appliances from many of the brands
                found in Boston-area homes, including Samsung, LG, Whirlpool,
                GE, Bosch, and more.
              </p>
              <div className="brands-page-actions">
                <BookOnline />
                <Link className="brands-page-services-link" href="/services">
                  Explore our services
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BrandsRepair />
    </main>
  );
}
