'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/books/', label: 'Books' },
  { href: '/academia/', label: 'Academia' },
  { href: '/magazines/', label: 'Magazines' },
  { href: '/newspapers/', label: 'Newspapers' },
  { href: '/culture/', label: 'Culture & Arts' },
  { href: '/videos/', label: 'Videos' },
  { href: '/about/', label: 'About Us' },
];

export default function Nav() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement | null>(null);
  const isHome = pathname === '/';

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    // Inner pages: always solid
    if (!isHome) {
      nav.classList.add('nav-scrolled');
      nav.classList.remove('nav-hidden');
      return;
    }

    // Home: transparent over hero, solid once past the hero. Never hides.
    nav.classList.remove('nav-scrolled');
    nav.classList.remove('nav-hidden');
    const solidThreshold = () => window.innerHeight * 0.75;

    const onScroll = () => {
      if (window.scrollY < solidThreshold()) {
        nav.classList.remove('nav-scrolled');
      } else {
        nav.classList.add('nav-scrolled');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  return (
    <nav ref={navRef}>
      <Link href="/" className="nav-logo">
        <img src="/logo.png" alt="The Kashmir Archive" style={{ height: 100 }} />
      </Link>

      <div className="nav-links">
        {LINKS.map((l) => {
          const active = l.href === '/' ? pathname === '/' : pathname.startsWith(l.href);
          return (
            <Link key={l.href} href={l.href} className={active ? 'active' : ''}>
              {l.label}
            </Link>
          );
        })}
      </div>

      <div className="nav-right">
        <Link className="nav-donate" href="/donate/">
          Donate
        </Link>
      </div>
    </nav>
  );
}
