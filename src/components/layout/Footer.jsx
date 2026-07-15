import React from 'react';
import { Link } from 'react-router-dom';
import {
  Code2,
  Search,
  Zap,
  Smartphone,
  CheckCircle2,
  ArrowUpRight
} from 'lucide-react';

const TRUST_BADGES = [
  {
    icon: Code2,
    title: 'Clean Code',
    desc: 'Scalable, modern & modular architecture'
  },
  {
    icon: Search,
    title: 'SEO Friendly',
    desc: 'Semantic tags & high discoverability'
  },
  {
    icon: Zap,
    title: 'Fast Loading',
    desc: 'Optimized assets & near-instant render'
  },
  {
    icon: Smartphone,
    title: 'Fully Responsive',
    desc: 'Fluid layout across all screen sizes'
  },
  {
    icon: CheckCircle2,
    title: 'Pixel Perfect',
    desc: 'Meticulous attention to UI/UX detail'
  }
];

// Crisp inline SVGs for social icons to ensure reliable rendering across all platforms
const SocialIconGitHub = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const SocialIconLinkedIn = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const SocialIconInstagram = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const SocialIconTwitterX = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const SOCIAL_LINKS = [
  { name: 'GitHub', icon: SocialIconGitHub, url: 'https://github.com/sudhirbaghel963-ai' },
  { name: 'LinkedIn', icon: SocialIconLinkedIn, url: 'https://www.linkedin.com/in/sudhir-baghel-29dc2005' },
  { name: 'Instagram', icon: SocialIconInstagram, url: 'https://www.instagram.com/sudhir__292005' },
  { name: 'Twitter / X', icon: SocialIconTwitterX, url: 'https://twitter.com/SudhirB292005' }
];

const QUICK_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Me', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Blog & Articles', path: '/blog' },
  { name: 'Contact', path: '/contact' }
];

export const Footer = () => {
  return (
    <footer className="footer-global">
      <div className="container-custom">
        {/* Top Grid Section */}
        <div className="footer-top-grid">
          {/* Brand & Tagline */}
          <div className="footer-brand-bio">
            <Link to="/" className="footer-brand-title font-display">
              <span>Sudhir Baghel</span>
              <span className="text-gold">.</span>
            </Link>
            <p className="text-body" style={{ fontSize: '0.9375rem', marginBottom: '16px' }}>
              Building fast, reliable, enterprise-grade software for Indian businesses — powered by modern AI-assisted engineering.
            </p>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Email: </span>
                <a href="mailto:sudhirbaghel963@gmail.com" className="link-gold">sudhirbaghel963@gmail.com</a>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Phone: </span>
                <a href="tel:+919096364294" className="link-gold">+91 9096364294</a>
              </div>
              <div style={{ marginTop: '4px' }}>
                <a
                  href="https://epic-studioco.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-gold font-display"
                  style={{ fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  <span>Visit EpicStudio →</span>
                </a>
              </div>
            </div>
            <div className="footer-socials">
              {SOCIAL_LINKS.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon-btn"
                    aria-label={social.name}
                  >
                    <IconComponent />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 className="footer-heading">Navigation</h4>
            <div className="footer-quick-links">
              {QUICK_LINKS.map((link) => (
                <Link key={link.name} to={link.path} className="footer-link">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Let's Collaborate Callout */}
          <div>
            <h4 className="footer-heading">Let&apos;s Connect</h4>
            <p className="text-body" style={{ fontSize: '0.9375rem', marginBottom: '16px' }}>
              Have a project in mind, or looking for a dedicated full-stack developer and UI designer?
            </p>
            <Link to="/contact" className="btn-pill-gold" style={{ width: 'fit-content' }}>
              <span>Start a Project</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {/* Trust Badges Row (4-5 badges) */}
        <div className="trust-badges-row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          {TRUST_BADGES.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <div key={index} className="trust-badge-item">
                <div className="trust-badge-icon">
                  <Icon size={20} />
                </div>
                <div className="trust-badge-text">
                  <span className="trust-badge-title">{badge.title}</span>
                  <span className="trust-badge-desc">{badge.desc}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Copyright & Legal Bottom Row */}
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sudhir Baghel. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '24px' }}>
            <span style={{ color: 'var(--text-muted)' }}>Privacy Policy</span>
            <span style={{ color: 'var(--text-muted)' }}>Terms of Service</span>
            <span style={{ color: 'var(--text-muted)' }}>Design System v1.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
