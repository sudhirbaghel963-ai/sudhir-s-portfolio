import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Sparkles, Palette, Type, Layers, CheckCircle, ArrowRight } from 'lucide-react';

const ROUTE_DESCRIPTIONS = {
  '/': {
    title: 'Home Foundation',
    subtitle: 'Global shell active with sticky navbar, ambient radial gold glow, and 5-badge footer.',
    badge: 'Design System & Shell v1.0'
  },
  '/about': {
    title: 'About Foundation Page',
    subtitle: 'Route established for developer biography, timeline, philosophy, and tech stack.',
    badge: 'Multi-Page Router Ready'
  },
  '/services': {
    title: 'Services & Offerings Shell',
    subtitle: 'Foundation layout ready for service cards, pricing tiers, and process steps.',
    badge: 'Layout Shell Active'
  },
  '/portfolio': {
    title: 'Portfolio Grid Foundation',
    subtitle: 'Shell prepared for interactive project showcases, case studies, and live demos.',
    badge: 'Component Token System'
  },
  '/blog': {
    title: 'Blog & Insights Shell',
    subtitle: 'Route configured for markdown/CMS articles, technical tutorials, and thoughts.',
    badge: 'Typography Scale Ready'
  },
  '/contact': {
    title: 'Contact & Inquiry Shell',
    subtitle: 'Foundation ready for interactive contact form, booking calendar, and social links.',
    badge: 'CTA Shell Active'
  }
};

export const FoundationPage = () => {
  const location = useLocation();
  const currentRouteInfo = ROUTE_DESCRIPTIONS[location.pathname] || ROUTE_DESCRIPTIONS['/'];

  return (
    <section className="foundation-section container-custom">
      <div className="foundation-header">
        <div className="foundation-badge">
          <Sparkles size={14} />
          <span>{currentRouteInfo.badge}</span>
        </div>
        <h1 className="text-hero" style={{ marginBottom: '16px' }}>
          {currentRouteInfo.title}
        </h1>
        <p className="text-body" style={{ fontSize: '1.125rem', maxWidth: '640px', margin: '0 auto' }}>
          {currentRouteInfo.subtitle}
        </p>
      </div>

      {/* Design System Foundation Showcase Grid */}
      <div className="foundation-grid cols-3" style={{ marginBottom: '40px' }}>
        {/* Color Tokens Showcase Card */}
        <div className="card-surface token-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Palette size={20} className="text-gold" />
            <h3 className="text-section" style={{ fontSize: '1.25rem' }}>Color Tokens</h3>
          </div>
          <p className="text-caption">
            Near-black base (<code style={{ color: '#E8B84B' }}>#0A0A0D</code>) with deep surface cards (<code style={{ color: '#E8B84B' }}>#15151B</code>) and hairline borders (<code style={{ color: '#E8B84B' }}>#2A2A33</code>).
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', marginTop: 'auto' }}>
            <div className="color-swatch" style={{ background: '#0A0A0D' }}>#0A0A0D</div>
            <div className="color-swatch" style={{ background: '#15151B' }}>#15151B</div>
            <div className="color-swatch" style={{ background: '#2A2A33', color: '#F5F3EF' }}>#2A2A33</div>
            <div className="color-swatch" style={{ background: 'linear-gradient(135deg, #E8B84B, #C99A3D)', color: '#0A0A0D' }}>Gold Accent</div>
          </div>
        </div>

        {/* Typography Scale Card */}
        <div className="card-surface token-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Type size={20} className="text-gold" />
            <h3 className="text-section" style={{ fontSize: '1.25rem' }}>Typography Scale</h3>
          </div>
          <p className="text-caption">
            Geometric bold display headings (<span className="font-display text-gold">Sora</span>) paired with clean, highly legible body copy (<span style={{ fontFamily: 'Inter' }}>Inter</span>).
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: 'auto', padding: '12px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span className="font-display font-bold" style={{ fontSize: '1.25rem' }}>Hero Display</span>
              <span className="text-caption" style={{ color: 'var(--text-muted)' }}>~56px clamp</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span className="font-display font-semibold" style={{ fontSize: '1rem' }}>Section Heading</span>
              <span className="text-caption" style={{ color: 'var(--text-muted)' }}>~36px clamp</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span className="text-body" style={{ fontSize: '0.875rem' }}>Body Copy (Inter)</span>
              <span className="text-caption" style={{ color: 'var(--text-muted)' }}>~16px / ~13px</span>
            </div>
          </div>
        </div>

        {/* Layout Shell & Effects Card */}
        <div className="card-surface token-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Layers size={20} className="text-gold" />
            <h3 className="text-section" style={{ fontSize: '1.25rem' }}>Layout & Effects</h3>
          </div>
          <p className="text-caption">
            16px card border radius, soft inner/outer shadows, and ambient radial gold blur backgrounds.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={16} className="text-gold" />
              <span className="text-caption" style={{ color: 'var(--text-primary)' }}>Sticky navbar with backdrop blur</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={16} className="text-gold" />
              <span className="text-caption" style={{ color: 'var(--text-primary)' }}>Responsive mobile hamburger drawer</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={16} className="text-gold" />
              <span className="text-caption" style={{ color: 'var(--text-primary)' }}>Footer with 5 trust badges</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Route Navigation Banner */}
      <div className="card-surface" style={{ padding: '32px', textAlign: 'center', background: 'linear-gradient(180deg, rgba(232, 184, 75, 0.04) 0%, rgba(21, 21, 27, 0.8) 100%)', borderColor: 'rgba(232, 184, 75, 0.2)' }}>
        <h3 className="text-section" style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
          Explore the Multi-Page Shell
        </h3>
        <p className="text-body" style={{ marginBottom: '24px', maxWidth: '520px', margin: '0 auto 24px' }}>
          Navigate across the foundational pages using the sticky navbar or the pills below. Each route shares the global layout shell and CSS variables.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
          {['/', '/about', '/services', '/portfolio', '/blog', '/contact'].map((route) => (
            <Link
              key={route}
              to={route}
              className={location.pathname === route ? 'btn-pill-gold' : 'btn-pill-outline'}
              style={{ padding: '8px 18px', fontSize: '0.875rem' }}
            >
              <span>{route === '/' ? 'Home Route' : route.replace('/', '').toUpperCase()}</span>
              {location.pathname === route && <ArrowRight size={14} />}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
