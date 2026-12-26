import Facebook from '@/component/Svg/Facebook';
import BookOnline from '@/component/BookOnline/BookOnline';
import Link from 'next/link';
import './contact.css';
import { BUSINESS_PHONE, BUSINESS_PHONE_LINK } from '@/lib/business';

const pageUrl = 'https://www.proapplianceexpress.com/contact';

export const metadata = {
  alternates: { canonical: pageUrl },
  title: 'Contact Us | Pro Appliance Express - Boston Appliance Repair',
  description:
    'Need to schedule an appliance repair? Contact Pro Appliance Express in Boston by phone or email, or book your service online.',
  keywords: [
    'Contact Pro Appliance Express',
    'Appliance repair contact',
    'Appliance repair Boston',
    'Schedule service',
    'Call appliance technician',
    'Boston home appliance repair',
    'Email appliance repair company',
    'Contact appliance service',
  ],
  openGraph: {
    title: 'Contact Us | Pro Appliance Express',
    description:
      'Reach out to Pro Appliance Express in Boston for expert appliance repair services. We’re here to help!',
    url: pageUrl,
    type: 'website',
    siteName: 'Pro Appliance Express',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Contact Pro Appliance Express',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us | Pro Appliance Express',
    description:
      'Get in touch with our appliance repair experts in Boston. Fast & friendly support from Pro Appliance Express.',
    images: ['/og-image.jpg'],
  },
};

export default function Contact() {
  return (
    <main id="main" className="contact-page">
      <div className="contact-page-hero">
        <div className="container">
          <nav className="contact-page-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <i className="bi bi-chevron-right" aria-hidden="true" />
            <span aria-current="page">Contact</span>
          </nav>

          <div className="contact-page-intro">
            <h1>Contact Pro Appliance Express</h1>
            <div className="contact-page-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5889.606779920423!2d-71.06379942416685!3d42.431919671186385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e373d76449ced1%3A0x24ea94bf57b95fef!2s75%20Wolcott%20St%2C%20Malden%2C%20MA%2002148!5e0!3m2!1saz!2sus!4v1743953391431!5m2!1saz!2sus"
                title="Map to Pro Appliance Express in Malden, Massachusetts"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="contact-page-summary">
              <p>
                Have a question about an appliance repair? Get in touch with
                our team and we’ll help you plan the next step.
              </p>
              <div className="contact-page-actions">
                <BookOnline />
                <a className="contact-page-phone" href={BUSINESS_PHONE_LINK}>
                  <i className="bi bi-telephone" aria-hidden="true" />
                  {BUSINESS_PHONE}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container contact-page-content">
        <section aria-labelledby="contact-options-heading">
          <header className="contact-page-heading">
            <p>Get in touch</p>
            <h2 id="contact-options-heading">We’re here to help</h2>
          </header>
          <ul className="contact-page-cards">
            <li className="contact-page-card">
              <span className="contact-page-icon" aria-hidden="true">
                <i className="bi bi-geo-alt" />
              </span>
              <h3>Visit us</h3>
              <a
                href="https://maps.google.com/?q=75+Wolcott+St,+Malden,+MA+02148"
                target="_blank"
                rel="noreferrer"
              >
                75 Wolcott St, Malden, MA 02148, United States
              </a>
            </li>
            <li className="contact-page-card">
              <span className="contact-page-icon" aria-hidden="true">
                <i className="bi bi-envelope-at" />
              </span>
              <h3>Email us</h3>
              <a href="mailto:proapplianceexpress@gmail.com">
                proapplianceexpress@gmail.com
              </a>
            </li>
            <li className="contact-page-card">
              <span className="contact-page-icon" aria-hidden="true">
                <i className="bi bi-telephone-inbound" />
              </span>
              <h3>Call us</h3>
              <a href={BUSINESS_PHONE_LINK}>{BUSINESS_PHONE}</a>
            </li>
          </ul>
        </section>

        <section className="contact-page-social" aria-label="Social media">
          <h2>Follow us</h2>
          <div className="contact-page-social-icons">
            <a href="#" aria-label="Facebook">
              <Facebook width="20px" height="20px" color="#006a9c" />
            </a>
            <a href="#" aria-label="Instagram">
              <i className="bi bi-instagram" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
