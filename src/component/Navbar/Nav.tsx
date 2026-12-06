import { useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import './nav.css';
import { usePathname } from 'next/navigation';
import type { NavigationItems } from '@/data/data';

function Nav({navs}: {navs: NavigationItems}) {
  const pathName = usePathname();
  const navListRef = useRef<HTMLUListElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const [indicatorReady, setIndicatorReady] = useState(false);

  useLayoutEffect(() => {
    const navList = navListRef.current;
    if (!navList) return;

    const updateIndicator = () => {
      const activeLink = navList.querySelector<HTMLAnchorElement>(
        '.nav-item > .dropdown > .navlink.active, .nav-item > .navlink.active',
      );
      if (!activeLink) {
        setIndicator((current) => ({ ...current, width: 0 }));
        return;
      }

      const listRect = navList.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      const borderLeft = Number.parseFloat(
        window.getComputedStyle(navList).borderLeftWidth,
      );

      setIndicator({
        left: linkRect.left - listRect.left - (borderLeft || 0),
        width: linkRect.width,
      });
    };

    updateIndicator();
    const firstFrame = window.requestAnimationFrame(() => {
      setIndicatorReady(true);
    });
    window.addEventListener('resize', updateIndicator);

    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.removeEventListener('resize', updateIndicator);
    };
  }, [pathName]);

  return (
    <nav id={'navbar'} className={'navbar'}>
      <ul ref={navListRef}>
        <li
          className={`nav-active-indicator ${indicatorReady ? 'ready' : ''}`}
          role="presentation"
          aria-hidden="true"
          style={{
            width: `${indicator.width}px`,
            transform: `translateX(${indicator.left}px)`,
          }}
        />
        {navs.map((nav) => (
          <li key={nav.id} className="nav-item">
            {nav.children ? (
              <div className="dropdown">
                <Link
                  href={nav.link}
                  className={`dropbtn navlink ${
                    pathName === nav.link || pathName.startsWith(`${nav.link}/`)
                      ? 'active'
                      : ''
                  }`}
                  aria-current={
                    pathName === nav.link || pathName.startsWith(`${nav.link}/`)
                      ? 'page'
                      : undefined
                  }
                >
                  {nav.name}
                  <i className="bi bi-chevron-down" aria-hidden="true" />
                </Link>
                <ul className="dropdown-content">
                  {nav.children.map((child) => (
                    <li key={child.id}>
                      <Link
                        href={child.link}
                        className={pathName === child.link ? 'active' : ''}
                        aria-current={pathName === child.link ? 'page' : undefined}
                      >
                        {child.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <Link
                href={nav.link}
                className={`navlink ${pathName === nav.link ? 'active' : ''}`}
                aria-current={pathName === nav.link ? 'page' : undefined}
              >
                {nav.name}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
