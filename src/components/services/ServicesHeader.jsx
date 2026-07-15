import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home, Layers } from 'lucide-react';

export const ServicesHeader = () => {
  return (
    <section aria-label="Services Page Header" className="page-header-section container-custom">
      <div className="page-header-content">
        {/* Breadcrumb Navigation */}
        <nav aria-label="breadcrumb" className="breadcrumb-nav">
          <Link to="/" className="breadcrumb-link">
            <Home size={14} className="breadcrumb-icon" />
            <span>Home</span>
          </Link>
          <ChevronRight size={14} className="breadcrumb-separator" />
          <span className="breadcrumb-current">
            <Layers size={14} className="breadcrumb-icon" />
            <span>Services</span>
          </span>
        </nav>

        {/* Headline & Eyebrow */}
        <span className="section-eyebrow font-display">Specialized Offerings</span>
        <h1 className="page-header-title font-display">
          What I Do
        </h1>
        <p className="page-header-subtitle text-body">
          End-to-end digital engineering services tailored for modern enterprises and high-growth Indian businesses—delivered with unmatched speed, pristine code quality, and measurable ROI.
        </p>
      </div>
    </section>
  );
};
