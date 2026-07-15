import React from 'react';
import { Layout, Database, Rocket, Bot } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const TECH_CATEGORIES = [
  {
    icon: Layout,
    title: 'Frontend Architecture',
    techs: ['React', 'Next.js'],
    description: 'Modern, responsive, high-performance interfaces.'
  },
  {
    icon: Database,
    title: 'Backend & Cloud',
    techs: ['Node.js', 'Express', 'MongoDB', 'Supabase', 'Firebase'],
    description: 'Scalable APIs and real-time infrastructure.'
  },
  {
    icon: Rocket,
    title: 'Hosting & DevOps',
    techs: ['Vercel', 'Netlify', 'Railway', 'Render'],
    description: 'Zero-downtime deployments, global edge networks.'
  },
  {
    icon: Bot,
    title: 'AI-Assisted Engineering',
    techs: ['Claude', 'Gemini', 'Cursor', 'Copilot'],
    description: 'Accelerated development cycles with pristine code quality.'
  }
];

export const TechStack = () => {
  const shouldReduceMotion = useReducedMotion();

  const sectionVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 26 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: shouldReduceMotion ? 0 : 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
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
    <section aria-label="What I Use - Tech Stack" className="tech-stack-section container-custom">
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        <div className="section-header-centered flex flex-col items-center">
          <span className="section-eyebrow font-display">What I Use</span>
          <h2 className="section-title font-display">
            My Engineering &amp; AI Tech Stack
          </h2>
          <motion.div variants={barVariants} className="heading-accent-bar mb-3" />
          <p className="text-body section-subtitle mt-2">
            A carefully curated selection of battle-tested tools and frameworks that power enterprise-grade applications.
          </p>
        </div>

        <div className="tech-stack-grid mt-8">
          {TECH_CATEGORIES.map((cat, index) => {
            const IconComponent = cat.icon;
            return (
              <motion.div key={index} variants={cardVariants} className="tech-card card-surface card-interactive">
                <div className="tech-card-top">
                  <div className="tech-icon-badge">
                    <IconComponent size={24} />
                  </div>
                  <h3 className="tech-card-title font-display">{cat.title}</h3>
                </div>

                {/* Technologies List/Tags */}
                <div className="tech-tags-list">
                  {cat.techs.map((t, i) => (
                    <span key={i} className="tech-tag font-display">
                      {t}
                    </span>
                  ))}
                </div>

                <p className="tech-description text-body">
                  {cat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};
