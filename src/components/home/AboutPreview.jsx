import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Award, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const CHECKLIST_ITEMS = [
  'Clean & Efficient Code',
  'Modern & Responsive Design',
  'AI-Assisted Rapid Development',
  'Real-World Enterprise Solutions'
];

export const AboutPreview = () => {
  const shouldReduceMotion = useReducedMotion();

  const sectionVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: shouldReduceMotion ? 0 : 0.12
      }
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const barVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }
    }
  };

  return (
    <section aria-label="About Me Preview" className="about-preview-section container-custom">
      <motion.div
        className="about-preview-grid"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        {/* Left Column: Text Content & Checklist */}
        <motion.div variants={childVariants} className="about-text-content">
          <span className="section-eyebrow font-display">About Me</span>
          
          <h2 className="section-title font-display">
            Crafting Digital Experiences That Make Impact
          </h2>
          <motion.div variants={barVariants} className="heading-accent-bar" />

          <p className="about-body-text text-body mt-4">
            I&apos;m a B.Tech student specializing in AI/ML at TGPCET, Nagpur, and co-founder of EpicStudio. I started as a freelance developer building real solutions for Indian businesses, and now I combine AI-assisted engineering with modern full-stack development to ship enterprise-grade software fast.
          </p>

          <div className="about-checklist">
            {CHECKLIST_ITEMS.map((item, index) => (
              <div key={index} className="about-check-item">
                <CheckCircle2 size={20} className="about-check-icon" />
                <span className="about-check-text font-display">{item}</span>
              </div>
            ))}
          </div>

          <div className="about-cta-wrapper">
            <Link to="/about" className="btn-pill-outline about-btn">
              <span>Read Full Story</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Workspace Setup Image with Floating Gold Badge & Signature */}
        <motion.div variants={childVariants} className="about-visual-column">
          <div className="about-image-card card-interactive">
            <img
              src="/workspace-setup.png"
              alt="Sudhir Baghel Developer Workspace and AI Engineering Setup"
              className="about-image"
              width="600"
              height="450"
            />

            {/* Floating Gold Badge Overlapping Corner */}
            <div className="floating-exp-badge">
              <div className="floating-badge-icon">
                <Award size={20} />
              </div>
              <div className="floating-badge-text">
                <span className="floating-badge-title">2+ Years</span>
                <span className="floating-badge-sub">Experience</span>
              </div>
            </div>
          </div>

          {/* Signature-style Text Under Image */}
          <div className="about-signature-row">
            <span className="about-signature-text">Sudhir Baghel</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
