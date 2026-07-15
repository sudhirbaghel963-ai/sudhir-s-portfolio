import React from 'react';
import { Search, ShoppingCart, Box, Palette, Smartphone, CheckCircle, Sparkles } from 'lucide-react';

const CAPABILITIES = [
  {
    icon: Search,
    title: 'SEO Optimization',
    tagline: 'High-ranking, organic growth architectures',
    details: 'Technical SEO audits, schema markup, lightning-fast Core Web Vitals, and keyword-aligned semantic HTML.'
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Solutions',
    tagline: 'High-converting online storefronts',
    details: 'Custom shopping carts, payment gateways (Razorpay, Stripe, PhonePe), inventory sync, and scalable checkout funnels.'
  },
  {
    icon: Box,
    title: '3D Web Experiences',
    tagline: 'Immersive interactive digital worlds',
    details: 'Three.js, WebGL, and React Three Fiber integrations that captivate users without compromising load speeds.'
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    tagline: 'Human-centric, premium aesthetics',
    details: 'Design systems, wireframes, micro-animations, dark-mode engineering, and intuitive responsive navigation.'
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    tagline: 'Cross-platform native excellence',
    details: 'Progressive Web Apps (PWAs) and React Native architectures that run seamlessly on iOS and Android devices.'
  }
];

export const SpecializedCapabilities = () => {
  return (
    <section aria-label="Specialized Capabilities" className="capabilities-section container-custom">
      <div className="section-header-centered">
        <span className="section-eyebrow font-display">Core Competencies</span>
        <h2 className="section-title font-display">
          Specialized Capabilities
        </h2>
        <p className="text-body section-subtitle">
          Multidisciplinary expertise across high-impact domains, tailored for modern enterprise requirements.
        </p>
      </div>

      {/* Interactive Tag Cloud / Chips Row */}
      <div className="capabilities-chips-row">
        {CAPABILITIES.map((cap, idx) => {
          const IconComp = cap.icon;
          return (
            <div key={idx} className="capability-chip font-display">
              <IconComp size={16} className="chip-icon" />
              <span>{cap.title}</span>
            </div>
          );
        })}
      </div>

      {/* Expanded Grid Cards */}
      <div className="capabilities-grid">
        {CAPABILITIES.map((cap, idx) => {
          const IconComp = cap.icon;
          return (
            <div key={idx} className="capability-card card-surface">
              <div className="cap-card-top">
                <div className="cap-icon-circle">
                  <IconComp size={22} />
                </div>
                <div>
                  <h3 className="cap-card-title font-display">{cap.title}</h3>
                  <span className="cap-card-tagline font-display">{cap.tagline}</span>
                </div>
              </div>
              <p className="cap-card-desc text-body">
                {cap.details}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
