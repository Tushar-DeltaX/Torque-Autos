import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { to: '/', label: 'HOME' },
  { to: '/models', label: 'MODELS' },
  { to: '/configurator', label: 'CONFIGURATOR' },
  { to: '/telemetry', label: 'TELEMETRY' },
  { to: '/services', label: 'SERVICES' },
  { to: '/showrooms', label: 'SHOWROOMS' },
  { to: '/contact', label: 'CONTACT' },
];

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    lenis.on('scroll', ({ scroll }: { scroll: number }) => {
      setScrolled(scroll > 42);
    });

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onMove = (e: MouseEvent) => {
      if (!cursorRef.current) return;
      cursorRef.current.classList.add('is-visible');
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.45,
        ease: 'power2.out',
      });
    };
    window.addEventListener('mousemove', onMove);

    return () => {
      window.removeEventListener('mousemove', onMove);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Scroll to top smoothly and refresh triggers on route change
  useEffect(() => {
    setMenuOpen(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="page-shell">
      <div className="grain-overlay" aria-hidden="true" />
      <div ref={cursorRef} className="cursor-glow" aria-hidden="true" />

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header-top-row">
          <Link to="/" className="brand-mark">
            PORSCHE
          </Link>
          <button
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="route-stage" key={pathname}>
        {children}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-brand-name">PORSCHE · TORQUEAUTOS</span>
            <span className="footer-copy">
              Bespoke multi-page showroom experience · Sakura Blush 911 GT3 RS Concept
            </span>
          </div>
          <div className="footer-links">
            <Link to="/models" className="footer-link">Models</Link>
            <Link to="/configurator" className="footer-link">Configurator</Link>
            <Link to="/telemetry" className="footer-link">Telemetry</Link>
            <Link to="/showrooms" className="footer-link">Showrooms</Link>
            <Link to="/contact" className="footer-link">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
