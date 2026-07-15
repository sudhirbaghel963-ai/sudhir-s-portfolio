import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home, User, MapPin } from 'lucide-react';

export const AboutHeader = () => {
  return (
    <section aria-label="About Page Header" className="page-header-section container-custom">
      <div className="page-header-content">
        {/* Breadcrumb Navigation */}
        <nav aria-label="breadcrumb" className="breadcrumb-nav">
          <Link to="/" className="breadcrumb-link">
            <Home size={14} className="breadcrumb-icon" />
            <span>Home</span>
          </Link>
          <ChevronRight size={14} className="breadcrumb-separator" />
          <span className="breadcrumb-current">
            <User size={14} className="breadcrumb-icon" />
            <span>About Profile</span>
          </span>
        </nav>

        {/* Headline & Eyebrow */}
        <span className="section-eyebrow font-display">Personal Profile &amp; Engineering Vision</span>
        <h1 className="page-header-title font-display">
          Sudhir Ramkumar Baghel
        </h1>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px', marginTop: '4px', marginBottom: '16px' }}>
          <span style={{ color: '#E8B84B', fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
            Full-Stack Developer &amp; AI/ML Engineer
          </span>
          <span style={{ color: '#52525E' }}>•</span>
          <span style={{ color: '#E4E4E8', fontWeight: 600, fontSize: '0.95rem' }}>
            Founder of EpicStudio
          </span>
          <span style={{ color: '#52525E' }}>•</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#A3A3AD', fontSize: '0.9rem' }}>
            <MapPin size={15} style={{ color: '#E8B84B' }} />
            <span>Nagpur, Maharashtra, India</span>
          </span>
        </div>
        <p className="page-header-subtitle text-body">
          Architecting resilient, scalable digital solutions using state-of-the-art frameworks, cloud databases, and AI-assisted engineering workflows that handle enterprise scale.
        </p>
      </div>
    </section>
  );
};
