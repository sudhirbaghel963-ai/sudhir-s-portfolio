import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home, Briefcase } from 'lucide-react';

export const PortfolioHeader = () => {
  return (
    <section aria-label="Portfolio Page Header" className="page-header-section container-custom">
      <div className="page-header-content">
        {/* Breadcrumb Navigation */}
        <nav aria-label="breadcrumb" className="breadcrumb-nav">
          <Link to="/" className="breadcrumb-link">
            <Home size={14} className="breadcrumb-icon" />
            <span>Home</span>
          </Link>
          <ChevronRight size={14} className="breadcrumb-separator" />
          <span className="breadcrumb-current">
            <Briefcase size={14} className="breadcrumb-icon" />
            <span>Portfolio</span>
          </span>
        </nav>

        {/* Headline & Eyebrow */}
        <span className="section-eyebrow font-display">Showcase of Excellence</span>
        <h1 className="page-header-title font-display">
          My Work
        </h1>
        <p className="page-header-subtitle text-body">
          Explore a curated collection of enterprise software, e-commerce platforms, and digital portals engineered for maximum performance, clean architecture, and rapid user conversion.
        </p>
      </div>
    </section>
  );
};
