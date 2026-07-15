import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Handle navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky-navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container-custom">
        <nav className="nav-container" aria-label="Main navigation">
          {/* Logo on Left */}
          <Link to="/" className="nav-logo" aria-label="Home">
            <span>Sudhir Baghel</span>
            <span className="nav-logo-dot">.</span>
          </Link>

          {/* Nav Links Center-Right (Desktop) */}
          <div className="nav-links-desktop">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `nav-link-item nav-link ${isActive ? 'active' : ''}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Gold Pill CTA Button Far Right (Desktop) */}
          <div className="nav-cta-desktop">
            <Link to="/contact" className="btn-pill-gold">
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={18} />
            </Link>
          </div>

          {/* Hamburger Menu Toggle (Mobile < 992px) */}
          <button
            type="button"
            className="nav-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </div>

      {/* Mobile Drawer Menu (< 992px) */}
      <div
        className={`mobile-drawer-overlay ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      >
        <div
          className="mobile-drawer-content"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `mobile-nav-link ${isActive ? 'active' : ''}`
                }
              >
                <span>{link.name}</span>
                <span className="text-xs text-gold opacity-60">→</span>
              </NavLink>
            ))}
          </div>

          <div style={{ paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
            <Link
              to="/contact"
              className="btn-pill-gold"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
