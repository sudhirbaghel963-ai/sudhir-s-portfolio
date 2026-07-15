import React from 'react';
import { Search, ShoppingCart, Box, Palette, Smartphone, Sparkles, FolderKanban, CheckCircle, Code2, Terminal } from 'lucide-react';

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

const NOTABLE_PROJECTS = [
  {
    num: '01',
    title: 'Kharwade Jewellers',
    sector: 'Jewellery & Retail',
    description: 'A high-conversion custom e-commerce platform with seamless product catalog management and secure checkout.'
  },
  {
    num: '02',
    title: 'Palloma Cafe',
    sector: 'Hospitality',
    description: 'An engaging brand portal featuring dynamic menus, table reservation workflows, and brand storytelling.'
  },
  {
    num: '03',
    title: 'GST Billing & Invoicing System',
    sector: 'Fintech & Compliance',
    description: 'Automated tax compliance, structured invoice generation, and real-time ledger management for Indian enterprises.'
  },
  {
    num: '04',
    title: 'Society ERP & Management System',
    sector: 'Property & Governance',
    description: 'A comprehensive administration suite handling resident governance, financial accounting, and facility booking.'
  }
];

const SKILLS_SUMMARY = [
  'Full-Stack Web Development',
  'Machine Learning',
  'Python Programming',
  'Data Structures & Algorithms',
  'Data Science',
  'Next-Generation Databases',
  'AI-Assisted Software Engineering',
  'Enterprise Software Architecture'
];

export const SpecializedCapabilities = () => {
  return (
    <div className="capabilities-wrapper">
      {/* 1. Core Specialized Capabilities */}
      <section aria-label="Specialized Capabilities" className="capabilities-section container-custom">
        <div className="section-header-centered">
          <span className="section-eyebrow font-display">Core Competencies</span>
          <h2 className="section-title font-display">
            Specialized Capabilities
          </h2>
          <p className="text-body section-subtitle">
            Multidisciplinary engineering capabilities designed to deliver high-impact digital products across India.
          </p>
        </div>

        {/* Interactive Chips Row */}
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

      {/* 2. Notable Projects (Milestone Deliverables) */}
      <section aria-label="Notable Projects Grid" className="container-custom" style={{ padding: '60px 0 80px' }}>
        <div className="section-header-centered">
          <span className="section-eyebrow font-display">Milestone Deliverables</span>
          <h2 className="section-title font-display">
            Notable Projects &amp; Systems
          </h2>
          <p className="text-body section-subtitle">
            Proven track record of engineering mission-critical applications across retail, hospitality, fintech, and governance.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '24px' }}>
            {NOTABLE_PROJECTS.map((proj, index) => (
              <div key={index} className="card-surface" style={{ padding: '28px', borderRadius: '18px', border: '1px solid #2A2A33', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transition: 'transform 0.25s ease, border-color 0.25s ease' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <span style={{ fontFamily: 'monospace', fontSize: '1.4rem', fontWeight: 800, color: '#E8B84B', padding: '4px 12px', borderRadius: '8px', backgroundColor: 'rgba(232, 184, 75, 0.12)', border: '1px solid rgba(232, 184, 75, 0.3)' }}>
                      {proj.num}
                    </span>
                    <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#8E8E99', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                      {proj.sector}
                    </span>
                  </div>

                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '10px' }}>
                    {proj.title}
                  </h3>
                  <p className="text-body" style={{ fontSize: '0.94rem', lineHeight: 1.65, color: '#A3A3AD' }}>
                    {proj.description}
                  </p>
                </div>

                <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.06)', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: '#E8B84B', fontWeight: 600 }}>
                  <CheckCircle size={15} />
                  <span>Verified Production Deliverable</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Skills Summary Tag Cloud */}
      <section aria-label="Comprehensive Skills Summary" className="container-custom" style={{ padding: '60px 0 100px' }}>
        <div className="card-surface" style={{ padding: '48px 36px', borderRadius: '24px', border: '1px solid rgba(232, 184, 75, 0.3)', background: 'linear-gradient(180deg, #181820 0%, #111218 100%)', textAlign: 'center' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: 'rgba(232, 184, 75, 0.15)', border: '1px solid rgba(232, 184, 75, 0.4)', color: '#E8B84B', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <Terminal size={26} />
          </div>

          <span className="section-eyebrow font-display" style={{ marginBottom: '8px', display: 'block' }}>Technical Mastery</span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '16px' }}>
            Skills Summary
          </h2>
          <p className="text-body" style={{ maxWidth: '640px', margin: '0 auto 32px', fontSize: '1.02rem', color: '#A3A3AD' }}>
            A comprehensive overview of engineering proficiency spanning full-stack web development, data science, machine learning, and cloud deployment.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '12px', maxWidth: '820px', margin: '0 auto' }}>
            {SKILLS_SUMMARY.map((skill, index) => (
              <span key={index} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 22px', borderRadius: '30px', backgroundColor: '#1C1D24', border: '1px solid #333440', color: '#E4E4E8', fontFamily: 'var(--font-display)', fontSize: '0.92rem', fontWeight: 600, boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
                <Code2 size={16} style={{ color: '#E8B84B' }} />
                <span>{skill}</span>
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
