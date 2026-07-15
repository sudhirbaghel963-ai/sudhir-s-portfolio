import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home, User } from 'lucide-react';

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
            <span>About</span>
          </span>
        </nav>

        {/* Headline & Eyebrow */}
        <span className="section-eyebrow font-display">My Journey &amp; Vision</span>
        <h1 className="page-header-title font-display">
          About Sudhir Baghel
        </h1>
        <p className="page-header-subtitle text-body">
          Full-Stack Developer, AI/ML Specialist, and Co-Founder of EpicStudio — transforming ambitious ideas into high-velocity digital realities across India.
        </p>
      </div>
    </section>
  );
};
