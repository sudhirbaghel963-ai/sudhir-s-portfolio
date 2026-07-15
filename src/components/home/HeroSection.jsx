import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

// Crisp inline SVGs for social icons
const SocialIconGitHub = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const SocialIconLinkedIn = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const SocialIconInstagram = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const SocialIconTwitterX = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const HERO_SOCIALS = [
  { name: 'GitHub', icon: SocialIconGitHub, url: 'https://github.com/sudhirbaghel963-ai' },
  { name: 'LinkedIn', icon: SocialIconLinkedIn, url: 'https://www.linkedin.com/in/sudhir-baghel-29dc2005' },
  { name: 'Instagram', icon: SocialIconInstagram, url: 'https://www.instagram.com/sudhir__292005' },
  { name: 'Twitter / X', icon: SocialIconTwitterX, url: 'https://twitter.com/SudhirB292005' }
];

export const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();

  // Orchestrated Variants for disciplined 1.2-1.5s sequence
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.05
      }
    }
  };

  const lineVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const portraitVariants = {
    hidden: { opacity: 0, scale: shouldReduceMotion ? 1 : 0.94 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: shouldReduceMotion ? 0 : 0.2 }
    }
  };

  return (
    <section aria-label="Sudhir Baghel Hero Section" className="hero-section container-custom">
      <motion.div
        className="hero-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Row 1, Column 1 (Desktop): Main Text Content from Eyebrow down to CTA Buttons */}
        <div className="hero-main-block">
          <motion.span variants={lineVariants} className="hero-eyebrow font-display block">
            HELLO, I&apos;M
          </motion.span>
          
          <h1 className="hero-title font-display mt-2">
            <motion.div variants={lineVariants} className="block leading-tight">
              Sudhir <span className="shimmer-once text-gold">Baghel</span>—
            </motion.div>
            <motion.div variants={lineVariants} className="block leading-tight text-secondary font-semibold text-2xl md:text-3xl mt-1">
              Full-Stack Developer &amp;
            </motion.div>
            <motion.div variants={lineVariants} className="block leading-tight text-secondary font-semibold text-2xl md:text-3xl mt-1">
              Founder, EpicStudio
            </motion.div>
          </h1>

          <motion.p variants={fadeUpVariants} className="hero-description text-body mt-6">
            I build fast, reliable, enterprise-grade software for Indian businesses — from e-commerce platforms to ERP systems — powered by modern AI-assisted engineering.
          </motion.p>

          <motion.div variants={buttonVariants} className="hero-buttons">
            <Link to="/portfolio" className="btn-pill-gold hero-btn">
              <span>View My Work</span>
              <ArrowRight size={18} />
            </Link>
            <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="btn-pill-outline hero-btn">
              <Download size={18} />
              <span>Download CV</span>
            </a>
          </motion.div>
        </div>

        {/* Row 2, Column 1 (Desktop) / Row 2 (Mobile): Social Icons Row */}
        <motion.div variants={fadeUpVariants} className="hero-socials-row">
          <span className="hero-socials-label">Connect with me:</span>
          <div className="hero-socials-icons">
            {HERO_SOCIALS.map((social) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn hero-social-btn"
                  aria-label={social.name}
                >
                  <IconComponent />
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Row 1, Column 2 (Desktop) / Row 3 (Mobile): Portrait Visual Center-aligned exactly with hero-main-block */}
        <div className="hero-visual-wrapper">
          {/* Subtle Ambient Glow Particle/Drift Layer behind the circular ring */}
          {!shouldReduceMotion && <div className="ambient-ring-drift" />}

          <motion.div variants={portraitVariants} className="hero-portrait-frame ring-pulse-once">
            <img
              src="/hero-portrait.jpg"
              alt="Sudhir Baghel, full-stack developer and founder of EpicStudio, Nagpur"
              className="hero-portrait-img"
              width="500"
              height="500"
              loading="eager"
              fetchpriority="high"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
