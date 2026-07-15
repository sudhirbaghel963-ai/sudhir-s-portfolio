import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home, Mail } from 'lucide-react';

export const ContactHeader = () => {
  return (
    <section aria-label="Contact Page Header" className="page-header-section container-custom">
      <div className="page-header-content">
        {/* Breadcrumb Navigation */}
        <nav aria-label="breadcrumb" className="breadcrumb-nav">
          <Link to="/" className="breadcrumb-link">
            <Home size={14} className="breadcrumb-icon" />
            <span>Home</span>
          </Link>
          <ChevronRight size={14} className="breadcrumb-separator" />
          <span className="breadcrumb-current">
            <Mail size={14} className="breadcrumb-icon" />
            <span>Contact</span>
          </span>
        </nav>

        {/* Headline & Eyebrow */}
        <span className="section-eyebrow font-display">Get In Touch</span>
        <h1 className="page-header-title font-display">
          Let&apos;s Build Something Together
        </h1>
        <p className="page-header-subtitle text-body">
          Have an ambitious project in mind, need a custom enterprise solution, or want to explore AI-assisted development? Fill out the form below or reach out directly—let&apos;s turn your vision into reality.
        </p>
      </div>
    </section>
  );
};
