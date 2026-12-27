import Image from 'next/image';
import './herohome.css';
import BookOnline from '@/component/BookOnline/BookOnline';
import { BUSINESS_PHONE, BUSINESS_PHONE_LINK } from '@/lib/business';
import BookingPromo from '@/component/BookingPromo/BookingPromo';

export default function HeroHome() {
  return (
    <div className="herohome">
      <Image
        className="herohome-image"
        src="/assets/img/slider/main-slider-bg.webp"
        alt=""
        width={1920}
        height={914}
        priority
        fetchPriority="high"
        sizes="100vw"
      />
      <div className="container">
        <div className="row">
          <div className="col-xl-7 col-lg-8 col-md-9">
            <div className="herohome-content">
              <BookingPromo />
              <h1 className="hero-title">
                Swift Solutions for Appliance Repair
              </h1>
              <p className="hero-text">
                Trust Pro Appliance Express for All Your Repair Needs
              </p>
              <div className="hero-btnbox">
                <a className="hero-phone" href={BUSINESS_PHONE_LINK}>
                  <span>{BUSINESS_PHONE}</span>
                </a>
                <BookOnline />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
