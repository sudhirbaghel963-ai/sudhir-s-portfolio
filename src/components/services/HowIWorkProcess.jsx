import React from 'react';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover & Align',
    description: 'We dive deep into your core business goals, target audience, and functional requirements. We map out exact milestones and scope to ensure 100% alignment before writing a single line of code.'
  },
  {
    step: '02',
    title: 'Architect & Design',
    description: 'We craft intuitive wireframes, interactive UI/UX prototypes, and robust database models. Every user journey is tested and refined for maximum conversion and brand consistency.'
  },
  {
    step: '03',
    title: 'Build & Accelerate',
    description: 'Leveraging AI-assisted workflows and modern full-stack frameworks (React, Node.js), we engineer clean, secure, and scalable software with continuous staging demos for full transparency.'
  },
  {
    step: '04',
    title: 'Launch & Optimize',
    description: 'We execute rigorous pre-launch QA, security hardening, and SEO optimization. Once deployed to production edge networks, we provide ongoing monitoring and performance tuning.'
  }
];

export const HowIWorkProcess = () => {
  return (
    <section aria-label="How I Work - Sequential Process" className="process-strip-section container-custom">
      <div className="section-header-centered">
        <span className="section-eyebrow font-display">Sequential Execution</span>
        <h2 className="section-title font-display">
          How I Work
        </h2>
        <p className="text-body section-subtitle">
          A battle-tested 4-step engineering methodology engineered to eliminate friction and guarantee predictable on-time delivery.
        </p>
      </div>

      <div className="process-timeline-wrapper">
        {/* Horizontal Connector Line for Desktop */}
        <div className="process-horizontal-connector"></div>

        <div className="process-steps-grid">
          {PROCESS_STEPS.map((item, index) => (
            <div key={index} className="process-step-card card-surface">
              <div className="step-badge font-display">
                {item.step}
              </div>
              <h3 className="step-title font-display">{item.title}</h3>
              <p className="step-desc text-body">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
