import { Suspense } from 'react';
import type { Metadata } from 'next';
import HeroHome from '@/sections/HeroHome/HeroHome';
import OurServices from '@/sections/OurServices/OurServices';
import './page.css';
import AboutUs from '@/sections/AboutUs/AboutUs';
import GoogleReviews from '@/sections/GoogleReviews/GoogleReviews';
import BrandsCarousel from '@/sections/BrandsRepair/BrandsCarousel';
import ServiceRequest from '@/sections/ServiceRequest/ServiceRequest';
import Pricing from '@/sections/Pricing/Pricing';
import {getBookingOptions} from "@/lib/booking-options";

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.proapplianceexpress.com/' },
};

export default async function Home() {
    const {applianceTypes} = await getBookingOptions();
  return (
    <main id={'main'}>
      <HeroHome />
      <OurServices applianceTypes={applianceTypes} />
      <AboutUs />
      <Suspense fallback={null}>
        <GoogleReviews />
      </Suspense>
      <div className="pricing-wrapper">
        <Pricing />
      </div>
      <div className="request-wrapper" id="home-service-request">
        <ServiceRequest />
      </div>
      <BrandsCarousel />
    </main>
  );
}
