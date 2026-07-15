import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export const Layout = ({ children }) => {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%' }}>
      {/* Sticky Navigation Bar */}
      <Navbar />

      {/* Main Content Area with Subtle Ambient Glows */}
      <main className="ambient-glow-wrapper" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {/* Soft Radial Gold Blur behind Hero/Top Section */}
        <div className="ambient-glow-hero" aria-hidden="true" />
        
        {/* Page Content / Route Outlet with disciplined Cinematic Transitions */}
        <div style={{ position: 'relative', zIndex: 1, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Soft Radial Gold Blur near CTA/Bottom Section */}
        <div className="ambient-glow-cta" aria-hidden="true" />
      </main>

      {/* Global Footer with Trust Badges */}
      <Footer />
    </div>
  );
};
