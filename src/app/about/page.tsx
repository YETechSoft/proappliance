import Image from 'next/image';
import Link from 'next/link';
import BookOnline from '@/component/BookOnline/BookOnline';
import './about.css';
import { BUSINESS_PHONE, BUSINESS_PHONE_LINK } from '@/lib/business';

const pageUrl = 'https://www.proapplianceexpress.com/about';

export const metadata = {
  alternates: { canonical: pageUrl },
  title: 'About Us | Pro Appliance Express',
  description:
    'Learn more about Pro Appliance Express and our trusted appliance repair services in Boston MA.',
  keywords: [
    'appliance repair',
    'boston appliance service',
    'Pro Appliance Express',
    'home appliance repair',
    'trusted repair service',
  ],
  openGraph: {
    title: 'About Us | Pro Appliance Express',
    description:
      'Discover who we are at Pro Appliance Express — offering expert home appliance repairs across Boston MA.',
    url: pageUrl,
    siteName: 'Pro Appliance Express',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Pro Appliance Express Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us | Pro Appliance Express',
    description:
      'Learn more about our professional appliance repair team in Boston.',
    images: ['/og-image.jpg'],
    creator: '@ProApplianceExpress',
  },
};

export default function About() {
  return (
    <main id="main" className="about-page">
      <div className="about-page-hero">
        <div className="container">
          <nav className="about-page-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <i className="bi bi-chevron-right" aria-hidden="true" />
            <span aria-current="page">About us</span>
          </nav>

          <div className="about-page-intro">
            <h1>About Pro Appliance Express</h1>
            <Image
              className="about-page-photo"
              src="/assets/img/about-one-img-2.jpg"
              alt="An appliance technician inspecting an open dishwasher"
              width={600}
              height={750}
              sizes="(min-width: 1400px) 620px, (min-width: 992px) 45vw, (min-width: 768px) 720px, 100vw"
              priority
            />
            <div className="about-page-summary">
              <p className="about-page-lead">
                We’re a team of experienced appliance repair technicians serving Boston and the surrounding area.
              </p>
              <p>
                From refrigerators and ovens to dishwashers, washers, and dryers,
                we diagnose and repair the appliances you depend on at home or at work.
              </p>
              <div className="about-page-actions">
                <BookOnline />
                <Link className="about-page-link" href="/services">
                  Explore our services
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="about-page-content">
          <section aria-labelledby="about-expect">
            <h2 id="about-expect">What you can expect from us</h2>
            <ul className="about-page-values">
              <li>
                <i className="bi bi-tools" aria-hidden="true" />
                <h3>Experienced technicians</h3>
                <p>We use our experience and diagnostic tools to find the problem and get your appliance working again.</p>
              </li>
              <li>
                <i className="bi bi-calendar-check" aria-hidden="true" />
                <h3>Flexible scheduling</h3>
                <p>We offer appointment options that work around your schedule, whether you need a simple fix or a more involved repair.</p>
              </li>
              <li>
                <i className="bi bi-shield-check" aria-hidden="true" />
                <h3>Service we stand behind</h3>
                <p>We value honest communication and professional service, and we back our work with a satisfaction guarantee.</p>
              </li>
            </ul>
          </section>

          <section className="about-page-contact">
            <h2>Need an appliance repaired?</h2>
            <a className="about-page-link" href={BUSINESS_PHONE_LINK}>
              <i className="bi bi-telephone" aria-hidden="true" />
              {BUSINESS_PHONE}
            </a>
          </section>
        </div>
      </div>
    </main>
  );
}
