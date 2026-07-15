import React from 'react';
import { Sparkles, Target, Zap, ShieldCheck } from 'lucide-react';

export const AboutBio = () => {
  return (
    <section aria-label="Detailed Biography & Mission" className="about-bio-section container-custom">
      <div className="about-bio-grid">
        {/* Main Narrative Column */}
        <div className="about-bio-narrative">
          <h2 className="bio-heading font-display">
            From Freelance Innovator to Engineering Enterprise-Grade Systems
          </h2>

          <div className="bio-paragraphs text-body">
            <p>
              My tech journey began with an insatiable curiosity for how complex digital platforms operate at scale. As an aspiring engineer pursuing my B.Tech in Artificial Intelligence &amp; Machine Learning at TGPCET, Nagpur, I didn&apos;t just want to study algorithms in a classroom—I wanted to apply them to solve real-world problems.
            </p>

            <p>
              Early on, I launched my career as a freelance full-stack developer. Working directly with local businesses and growing startups across India taught me invaluable lessons beyond just code: I learned how business logic dictates architecture, why user experience drives revenue, and how critical page speed is for emerging market connectivity. Whether building high-converting e-commerce platforms or custom billing systems, I focused on shipping robust, clean, and maintainable software.
            </p>

            <p>
              Recognizing the growing gap between traditional development speeds and modern market demands, I co-founded <strong>EpicStudio</strong>. At EpicStudio, our ethos is built on the intersection of human creativity and AI-assisted rapid development. We partner with ambitious Indian enterprises to build custom digital solutions that would traditionally take six months in just a fraction of the time—without compromising on code pristine quality or security.
            </p>
          </div>
        </div>

        {/* Right Mission & Core Pillars Card */}
        <div className="about-bio-mission">
          <div className="mission-card card-surface">
            <div className="mission-card-header">
              <div className="mission-icon-circle">
                <Target size={24} />
              </div>
              <div>
                <span className="mission-tag font-display">Core Mission</span>
                <h3 className="mission-title font-display">Empowering Indian Businesses</h3>
              </div>
            </div>

            <p className="mission-quote text-body">
              &ldquo;My mission is to democratize high-performance, enterprise-grade software for Indian businesses—delivering solutions that are accessible, exceptionally fast, and rock-solid reliable.&rdquo;
            </p>

            <div className="mission-pillars">
              <div className="pillar-item">
                <Zap size={18} className="pillar-icon" />
                <div>
                  <h4 className="pillar-heading font-display">Lightning Fast Execution</h4>
                  <p className="pillar-desc text-body">AI-accelerated workflows that cut time-to-market dramatically.</p>
                </div>
              </div>

              <div className="pillar-item">
                <ShieldCheck size={18} className="pillar-icon" />
                <div>
                  <h4 className="pillar-heading font-display">Rock-Solid Reliability</h4>
                  <p className="pillar-desc text-body">Zero-downtime architecture, scalable databases, and strict code reviews.</p>
                </div>
              </div>

              <div className="pillar-item">
                <Sparkles size={18} className="pillar-icon" />
                <div>
                  <h4 className="pillar-heading font-display">Affordable Excellence</h4>
                  <p className="pillar-desc text-body">Premium, tailored digital experiences engineered within realistic budgets.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
