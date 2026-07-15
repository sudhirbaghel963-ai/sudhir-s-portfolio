import React from 'react';
import { Link } from 'react-router-dom';
import { Send, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export const ClosingCta = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section aria-label="Call to Action" className="closing-cta-section container-custom">
      <motion.div
        className="closing-cta-banner card-surface"
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Left / Center Content */}
        <div className="closing-cta-left">
          <div className="closing-cta-icon-circle">
            <Send size={26} className="send-icon" />
          </div>
          <div className="closing-cta-text">
            <h2 className="closing-cta-headline font-display">
              Let&apos;s Work Together!
            </h2>
            <p className="closing-cta-subtext text-body">
              Have a project in mind? Let&apos;s discuss and build something amazing together.
            </p>
          </div>
        </div>

        {/* Right CTA Button */}
        <div className="closing-cta-right">
          <Link to="/contact" className="btn-pill-gold closing-cta-btn">
            <span>Contact Me</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </motion.div>
    </section>
  );
};
