import Image from 'next/image';
import './herohome.css';
import BookOnline from '@/component/BookOnline/BookOnline';

export default function HeroHome() {
  return (
    <div className="herohome">
      <Image
        className="herohome-image"
        src="/assets/img/slider/main-slider-bg.jpg"
        alt=""
        width={1920}
        height={914}
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 992px) 1px, 100vw"
      />
      <div className="container">
        <div className="row">
          <div className="col-xl-7 col-lg-8 col-md-9">
            <div className="herohome-content">
              <h1 className="hero-title">
                Swift Solutions for Appliance Repair
              </h1>
              <p className="hero-text">
                Trust Pro Appliance Express for All Your Repair Needs
              </p>
              <div className="hero-btnbox">
                <a className="hero-phone" href="tel:+19789328806">
                  <span>+1 (978) 932-8806</span>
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
