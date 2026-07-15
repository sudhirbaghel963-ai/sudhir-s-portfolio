import React from 'react';
import { Target, Zap, ShieldCheck, Sparkles, Layout, Database, Cloud, Cpu, CheckCircle2, UserCheck, HeartHandshake } from 'lucide-react';

export const AboutBio = () => {
  return (
    <section aria-label="Detailed Biography & Mission" className="about-bio-section container-custom">
      <div className="about-bio-grid">
        {/* Main Narrative Column */}
        <div className="about-bio-narrative">
          {/* Section Heading: My Journey */}
          <span className="section-eyebrow font-display" style={{ marginBottom: '8px', display: 'block' }}>Evolution &amp; Motivation</span>
          <h2 className="bio-heading font-display">
            My Journey: From Freelance Engineer to Co-Founding EpicStudio
          </h2>

          <div className="bio-paragraphs text-body">
            <p>
              I started as a freelance web and custom software developer, driven by a commitment to solving real operational challenges through modern engineering. Working hands-on with Indian enterprises and fast-growing businesses, I architected scalable digital platforms that directly empowered organizations to streamline workflows, modernize their customer touchpoints, and scale effectively in an evolving digital economy.
            </p>

            <p>
              Throughout my independent career, I successfully engineered and delivered mission-critical software across diverse commercial sectors — from high-performance e-commerce platforms to fintech compliance tools to institutional ERP systems.
            </p>

            <p>
              Recognizing the paradigm shift driven by modern AI-assisted engineering workflows, I mastered techniques to develop robust, enterprise-grade software with unprecedented velocity. This led me to co-found <strong>EpicStudio</strong> — an agile agency dedicated to providing small to large Indian businesses with affordable, fast, and exceptionally reliable software solutions without compromising on structural integrity or design craftsmanship.
            </p>
          </div>

          {/* Sub-Section: What I Do at EpicStudio */}
          <div style={{ marginTop: '48px' }}>
            <span className="section-eyebrow font-display" style={{ marginBottom: '8px', display: 'block' }}>Architecture &amp; Execution</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '12px' }}>
              What I Do at EpicStudio
            </h3>
            <p className="text-body" style={{ marginBottom: '24px', fontSize: '1.02rem', lineHeight: 1.7 }}>
              EpicStudio builds resilient, scalable digital solutions using proven, state-of-the-art frameworks and cloud platforms, capable of handling enterprise scale:
            </p>

            {/* Checklist / Card Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '16px' }}>
              <div className="card-surface" style={{ padding: '20px', borderRadius: '16px', border: '1px solid #2A2A33', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: 'rgba(232, 184, 75, 0.12)', border: '1px solid rgba(232, 184, 75, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#E8B84B', flexShrink: 0 }}>
                  <Layout size={22} />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: '#FFFFFF', marginBottom: '4px' }}>
                    Frontend Architecture
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: '#A3A3AD', lineHeight: 1.6 }}>
                    <strong style={{ color: '#E4E4E8' }}>React, Next.js</strong> — modern, responsive, high-performance interfaces built for speed and conversion.
                  </p>
                </div>
              </div>

              <div className="card-surface" style={{ padding: '20px', borderRadius: '16px', border: '1px solid #2A2A33', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: 'rgba(232, 184, 75, 0.12)', border: '1px solid rgba(232, 184, 75, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#E8B84B', flexShrink: 0 }}>
                  <Database size={22} />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: '#FFFFFF', marginBottom: '4px' }}>
                    Backend &amp; Cloud Databases
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: '#A3A3AD', lineHeight: 1.6 }}>
                    <strong style={{ color: '#E4E4E8' }}>Node.js, Express, MongoDB, Supabase, Firebase</strong> — scalable APIs and real-time data synchronization.
                  </p>
                </div>
              </div>

              <div className="card-surface" style={{ padding: '20px', borderRadius: '16px', border: '1px solid #2A2A33', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: 'rgba(232, 184, 75, 0.12)', border: '1px solid rgba(232, 184, 75, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#E8B84B', flexShrink: 0 }}>
                  <Cloud size={22} />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: '#FFFFFF', marginBottom: '4px' }}>
                    Hosting &amp; DevOps
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: '#A3A3AD', lineHeight: 1.6 }}>
                    <strong style={{ color: '#E4E4E8' }}>Vercel, Netlify, Railway/Render</strong> — zero-downtime automated deployments, global edge networks, and continuous integration.
                  </p>
                </div>
              </div>

              <div className="card-surface" style={{ padding: '20px', borderRadius: '16px', border: '1px solid #2A2A33', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: 'rgba(232, 184, 75, 0.12)', border: '1px solid rgba(232, 184, 75, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#E8B84B', flexShrink: 0 }}>
                  <Cpu size={22} />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: '#FFFFFF', marginBottom: '4px' }}>
                    AI-Assisted Engineering
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: '#A3A3AD', lineHeight: 1.6 }}>
                    Accelerated development lifecycles ensuring rapid delivery with pristine code quality and zero architectural compromise.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Identity Card & Philosophy */}
        <div className="about-bio-mission" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {/* Identity & Quick Facts Card */}
          <div className="card-surface" style={{ padding: '28px', borderRadius: '20px', border: '1px solid #2A2A33' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '18px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(232, 184, 75, 0.15)', border: '1px solid rgba(232, 184, 75, 0.4)', color: '#E8B84B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <UserCheck size={24} />
              </div>
              <div>
                <span className="mission-tag font-display">Identity &amp; Profile</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', color: '#FFFFFF' }}>Sudhir Ramkumar Baghel</h3>
              </div>
            </div>

            <p className="text-body" style={{ fontSize: '0.92rem', lineHeight: 1.65, marginBottom: '20px' }}>
              Full-Stack Developer, AI/ML Engineer, and Founder of <strong style={{ color: '#E8B84B' }}>EpicStudio</strong>. Based in Nagpur, Maharashtra, India.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: '#A3A3AD' }}>
                <CheckCircle2 size={16} style={{ color: '#E8B84B' }} />
                <span>Enterprise Web Applications</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: '#A3A3AD' }}>
                <CheckCircle2 size={16} style={{ color: '#E8B84B' }} />
                <span>AI/ML Systems &amp; Next-Gen DBs</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: '#A3A3AD' }}>
                <CheckCircle2 size={16} style={{ color: '#E8B84B' }} />
                <span>Rapid Delivery via EpicStudio</span>
              </div>
            </div>
          </div>

          {/* Philosophy Card */}
          <div className="mission-card card-surface">
            <div className="mission-card-header">
              <div className="mission-icon-circle">
                <HeartHandshake size={24} />
              </div>
              <div>
                <span className="mission-tag font-display">Core Philosophy</span>
                <h3 className="mission-title font-display">Honest Craftsmanship</h3>
              </div>
            </div>

            <p className="mission-quote text-body">
              &ldquo;I believe great software should be fast to build, honest in its execution, and genuinely useful to the people running real businesses — not over-engineered, not underdelivered. Every project I take on, whether for a jewellery store or a housing society, gets the same standard of craftsmanship.&rdquo;
            </p>

            <div className="mission-pillars">
              <div className="pillar-item">
                <Zap size={18} className="pillar-icon" />
                <div>
                  <h4 className="pillar-heading font-display">Fast to Build</h4>
                  <p className="pillar-desc text-body">High velocity without sacrificing architectural rigor.</p>
                </div>
              </div>

              <div className="pillar-item">
                <ShieldCheck size={18} className="pillar-icon" />
                <div>
                  <h4 className="pillar-heading font-display">Honest Execution</h4>
                  <p className="pillar-desc text-body">No bloat, transparent pricing, and practical reliability.</p>
                </div>
              </div>

              <div className="pillar-item">
                <Sparkles size={18} className="pillar-icon" />
                <div>
                  <h4 className="pillar-heading font-display">Genuinely Useful</h4>
                  <p className="pillar-desc text-body">Solving tangible daily operational workflows that grow enterprise value.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
