import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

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

export const ContactSplitSection = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    projectType: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success'

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.projectType) {
      newErrors.projectType = 'Please select a project type.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please enter a message with at least 10 characters.';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    // Simulate async submission
    setTimeout(() => {
      setStatus('success');
      setFormData({ fullName: '', email: '', projectType: '', message: '' });
    }, 1000);
  };

  const handleReset = () => {
    setStatus('idle');
    setErrors({});
  };

  return (
    <section aria-label="Contact Form and Info Grid" className="contact-split-section container-custom">
      <div className="contact-split-grid">
        {/* Left Column: Contact Form Card */}
        <div className="contact-form-card card-surface">
          {status === 'success' ? (
            <div className="form-success-banner" role="status" aria-live="polite">
              <div className="success-icon-circle">
                <CheckCircle2 size={40} className="success-check-icon" />
              </div>
              <h3 className="success-title font-display">Message Sent Successfully!</h3>
              <p className="success-desc text-body">
                Thank you for reaching out. Your project details have been received safely. I will review your requirements and respond directly to your inbox within <strong>24 hours</strong>.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="btn-pill-gold reset-form-btn font-display"
              >
                <span>Send Another Message</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="contact-form">
              <div className="form-header">
                <span className="form-eyebrow font-display">Let&apos;s Start a Conversation</span>
                <h2 className="form-heading font-display">Tell Me About Your Project</h2>
              </div>

              {/* Name & Email Row */}
              <div className="form-row-2col">
                <div className="form-group">
                  <label htmlFor="fullName" className="form-label font-display">
                    Your Name <span className="req-asterisk">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g. Rahul Sharma"
                    className={`form-input ${errors.fullName ? 'input-error' : ''}`}
                    aria-invalid={errors.fullName ? 'true' : 'false'}
                  />
                  {errors.fullName && (
                    <span className="error-text" role="alert">
                      <AlertCircle size={14} /> {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label font-display">
                    Email Address <span className="req-asterisk">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="e.g. rahul@company.com"
                    className={`form-input ${errors.email ? 'input-error' : ''}`}
                    aria-invalid={errors.email ? 'true' : 'false'}
                  />
                  {errors.email && (
                    <span className="error-text" role="alert">
                      <AlertCircle size={14} /> {errors.email}
                    </span>
                  )}
                </div>
              </div>

              {/* Project Type Dropdown */}
              <div className="form-group">
                <label htmlFor="projectType" className="form-label font-display">
                  Project Type <span className="req-asterisk">*</span>
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleInputChange}
                  className={`form-select ${errors.projectType ? 'input-error' : ''}`}
                  aria-invalid={errors.projectType ? 'true' : 'false'}
                >
                  <option value="" disabled>Select the nature of your project...</option>
                  <option value="Web Development">Full-Stack Web Development (React / Node)</option>
                  <option value="E-commerce Solutions">Custom E-commerce Platform / Store</option>
                  <option value="Enterprise Software">Enterprise ERP / GST Billing Software</option>
                  <option value="UI/UX Design">UI/UX Design &amp; Interactive Prototyping</option>
                  <option value="AI-Assisted Development">AI Engineering &amp; RAG Integration</option>
                  <option value="Consultation / Other">Technical Consultation / Other</option>
                </select>
                {errors.projectType && (
                  <span className="error-text" role="alert">
                    <AlertCircle size={14} /> {errors.projectType}
                  </span>
                )}
              </div>

              {/* Message Textarea */}
              <div className="form-group">
                <label htmlFor="message" className="form-label font-display">
                  Project Details &amp; Message <span className="req-asterisk">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Describe your goals, desired timeline, budget expectations, or specific functional requirements..."
                  className={`form-textarea ${errors.message ? 'input-error' : ''}`}
                  aria-invalid={errors.message ? 'true' : 'false'}
                ></textarea>
                {errors.message && (
                  <span className="error-text" role="alert">
                    <AlertCircle size={14} /> {errors.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <div className="form-submit-row">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-pill-gold form-submit-btn font-display"
                >
                  <span>{status === 'submitting' ? 'Sending Message...' : 'Send Message'}</span>
                  <Send size={18} className={status === 'submitting' ? 'spin-anim' : ''} />
                </button>
                <span className="form-privacy-hint text-body">
                  Your information is strictly confidential and will never be shared.
                </span>
              </div>
            </form>
          )}
        </div>

        {/* Right Column: Contact Info & Social Card */}
        <div className="contact-info-card card-surface">
          <div className="info-card-top">
            <span className="info-eyebrow font-display">Contact Information</span>
            <h3 className="info-heading font-display">Direct Channels</h3>
            <p className="info-intro text-body">
              Prefer speaking directly or want to send an immediate inquiry? Use any of the channels below to reach me right away.
            </p>
          </div>

          {/* Contact Details Items */}
          <div className="info-details-list">
            <div className="info-detail-item">
              <div className="info-icon-circle">
                <Mail size={20} />
              </div>
              <div>
                <span className="detail-label font-display">Email Address</span>
                <a href="mailto:sudhirbaghel963@gmail.com" className="detail-value link-gold">
                  sudhirbaghel963@gmail.com
                </a>
              </div>
            </div>

            <div className="info-detail-item">
              <div className="info-icon-circle">
                <Phone size={20} />
              </div>
              <div>
                <span className="detail-label font-display">Phone &amp; WhatsApp</span>
                <a href="tel:+919096364294" className="detail-value link-gold">
                  +91 9096364294
                </a>
              </div>
            </div>

            <div className="info-detail-item">
              <div className="info-icon-circle">
                <MapPin size={20} />
              </div>
              <div>
                <span className="detail-label font-display">Location</span>
                <span className="detail-value">
                  Nagpur, Maharashtra, India
                </span>
              </div>
            </div>

            <div className="info-detail-item">
              <div className="info-icon-circle">
                <Clock size={20} />
              </div>
              <div>
                <span className="detail-label font-display">Working Hours</span>
                <span className="detail-value">
                  Mon – Sat: 9:00 AM – 7:00 PM IST
                </span>
              </div>
            </div>
          </div>

          {/* Agency Banner Card */}
          <div style={{ marginTop: '24px', padding: '16px', borderRadius: '12px', background: 'rgba(232, 184, 75, 0.06)', border: '1px solid rgba(232, 184, 75, 0.2)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 700, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={16} className="text-gold" />
              <span>Looking for a team?</span>
            </span>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
              I lead custom software and enterprise web development projects through my agency, EpicStudio.
            </p>
            <a
              href="https://epic-studioco.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--accent-gold)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}
            >
              <span>Visit EpicStudio →</span>
            </a>
          </div>

          {/* Social Icons Strip */}
          <div className="info-social-wrapper">
            <span className="social-heading font-display">Connect Across the Web</span>
            <div className="info-social-icons">
              <a href="https://github.com/sudhirbaghel963-ai" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="social-icon-btn">
                <SocialIconGitHub />
              </a>
              <a href="https://www.linkedin.com/in/sudhir-baghel-29dc2005" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="social-icon-btn">
                <SocialIconLinkedIn />
              </a>
              <a href="https://twitter.com/SudhirB292005" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X Profile" className="social-icon-btn">
                <SocialIconTwitterX />
              </a>
              <a href="https://www.instagram.com/sudhir__292005" target="_blank" rel="noopener noreferrer" aria-label="Instagram Profile" className="social-icon-btn">
                <SocialIconInstagram />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
