'use client';

import { useEffect, useState } from 'react';
import './header.css';
import Nav from '@/component/Navbar/Nav';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import NavMobile from '../NavMobile/NavMobile';
import Image from 'next/image';
import BookOnline from '../BookOnline/BookOnline';
import type {NavigationItems} from "@/data/data";
import { BUSINESS_PHONE, BUSINESS_PHONE_LINK } from '@/lib/business';

const Header = ({navs}: {navs:NavigationItems}) => {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => setOpenMenu((isOpen) => !isOpen);

  const handleScroll = () => {
    if (window.scrollY > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <header
        id={'header'}
        className={`header d-flex align-items-center fixed-top ${
          isScrolled ? 'scrolled' : ''
        }`}
      >
        <div className="container-fluid d-flex align-items-center justify-content-between">
          <Link href="/" className="logo d-flex align-items-center">
            <Image
              src="/pro-logo.png"
              alt="Pro Appliance Express"
              width={365}
              height={240}
              priority
            />
          </Link>
          <Nav navs={navs} />
          <div className="header-actions">
            <a className="header-phone" href={BUSINESS_PHONE_LINK}>
              <i className="bi bi-telephone-fill" aria-hidden="true" />
              <span>{BUSINESS_PHONE}</span>
            </a>
            <BookOnline />
          </div>
          <div className="mobile-menu">
            <button
              className="mobile-menu-button"
              type="button"
              aria-label={openMenu ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={openMenu}
              onClick={toggleMenu}
            >
              <span className="icon-dots-menu-1" />
              <span className="icon-dots-menu-2" />
            </button>
          </div>
          <NavMobile
            navs={navs}
            onClose={() => {
              setOpenMenu(false);
            }}
            open={openMenu}
          />
        </div>
      </header>
      {pathname !== '/book-online' && (
        <nav className="mobile-booking-bar" aria-label="Book a repair or call us">
          <BookOnline />
          <a className="mobile-booking-call" href={BUSINESS_PHONE_LINK}>
            <i className="bi bi-telephone-fill" aria-hidden="true" />
            <span>Call Now</span>
          </a>
        </nav>
      )}
    </>
  );
};

export default Header;
