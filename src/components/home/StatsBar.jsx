import React from 'react';
import { Briefcase, Users, Calendar, Smile } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const STATS_DATA = [
  {
    icon: Briefcase,
    number: '10+',
    label: 'Projects Completed'
  },
  {
    icon: Users,
    number: '8+',
    label: 'Happy Clients'
  },
  {
    icon: Calendar,
    number: '2+',
    label: 'Years of Experience'
  },
  {
    icon: Smile,
    number: '100%',
    label: 'Client Satisfaction'
  }
];

export const StatsBar = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: shouldReduceMotion ? 0 : 0.09
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section aria-label="Key Statistics" className="stats-bar-wrapper">
      <div className="container-custom">
        <motion.div
          className="stats-bar-card card-surface"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          <div className="stats-grid">
            {STATS_DATA.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <motion.div key={index} variants={itemVariants} className="stat-item">
                  <div className="stat-icon-badge">
                    <IconComponent size={22} />
                  </div>
                  <div className="stat-content">
                    <span className="stat-number font-display text-gold">{stat.number}</span>
                    <span className="stat-label text-body">{stat.label}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
