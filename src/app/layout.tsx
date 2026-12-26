import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.css';

import type { Metadata } from 'next';
import Script from 'next/script';
import Header from '@/component/Header/Header';
import './globals.css';
import Footer from '@/component/Footer/Footer';
import {navs, services} from "@/data/data";
import {toApplianceKey} from "@/lib/booking";
import {getBookingOptions} from "@/lib/booking-options";
import { BUSINESS_ID, serializeJsonLd } from '@/lib/schema';

const GOOGLE_TAG_MANAGER_ID = 'GTM-WH6T54VF';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.proapplianceexpress.com'),
  title: 'Pro Appliance Express',
  description:
    'Best Appliance Repair Services in Boston MA | Pro Appliance Express',
};

export default async function RootLayout({children,}: Readonly<{ children: React.ReactNode; }>) {
  const {applianceTypes} = await getBookingOptions();
  const detailsBySlug = new Map(services.map(service => [service.slug, service]));
  const serviceChildren = applianceTypes.map(({ name }, index) => {
    const slug = toApplianceKey(name);
    const detail = detailsBySlug.get(slug);
    return {
      id: index + 1,
      slug,
      name: detail?.name ?? `${name} Repair`,
      link: detail ? `/services/${detail.slug}` : `/book-online?appliance=${encodeURIComponent(slug)}`,
      active: false
    }
  })

  const navigation = navs.map(nav =>
      nav.link === '/services' ? {...nav, children: serviceChildren} : nav);

  return (
    <html lang="en">
      <head>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GOOGLE_TAG_MANAGER_ID}');`}
        </Script>
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <meta name="theme-color" content="#ffffff" />
        {/* SEO Meta Tags */}
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Pro Appliance Express" />
        <meta
          name="keywords"
          content="Appliance Repair, Boston, Washer, Dryer, Fridge, Pro Appliance Express"
        />
        {/* Open Graph Tags */}
        <meta
          property="og:title"
          content="Pro Appliance Express | Appliance Repair in Boston"
        />
        <meta
          property="og:description"
          content="Get professional appliance repair services in Boston. Same day service available!"
        />
        <meta property="og:image" content="/og-image.jpg" />
        <meta property="og:url" content="https://www.proapplianceexpress.com/" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Pro Appliance Express | Appliance Repair in Boston"
        />
        <meta
          name="twitter:description"
          content="Fast and reliable appliance repair service in Boston MA."
        />
        <meta name="twitter:image" content="/og-image.jpg" />
        <meta name="google-site-verification" content="F0JQhRprJdQ3_WImyw5QjbDxDRMCB5aKFAfLeqyComA" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              '@id': BUSINESS_ID,
              name: 'Pro Appliance Express',
              image: 'https://www.proapplianceexpress.com/logo.png',
              url: 'https://www.proapplianceexpress.com/',
              telephone: '+1-978-932-8806',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '75 Wolcott St',
                addressLocality: 'Malden',
                addressRegion: 'MA',
                postalCode: '02148',
                addressCountry: 'US',
              },
              priceRange: '$$',
              openingHours: ['Mo-Su 08:00-20:00'],
              description:
                'Pro Appliance Express provides residential and commercial appliance repair in Malden, Boston, Medford, Somerville, Cambridge, Everett, Woburn, and nearby communities. Services include refrigerator, freezer, washer, dryer, dishwasher, oven, stove, microwave, and garbage disposal repair.',
              areaServed: {
                '@type': 'Place',
                address: {
                  '@type': 'PostalAddress',
                  addressRegion: 'MA',
                  addressCountry: 'US',
                },
              },
            }),
          }}
        ></script>
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GOOGLE_TAG_MANAGER_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
        <Header navs={navigation} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
