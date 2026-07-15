import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { getFeaturedProjects } from '../../lib/supabaseClient';

export const FeaturedProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await getFeaturedProjects();
        setProjects(data || []);
      } catch (_e) {
        console.error('Failed to load featured projects');
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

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
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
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
    <section aria-label="Featured Projects" className="featured-projects-section container-custom">
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        {/* Top Header Row with View All Link */}
        <div className="featured-projects-header">
          <div className="featured-header-left">
            <span className="section-eyebrow font-display">Featured Projects</span>
            <h2 className="section-title font-display" style={{ marginBottom: 0 }}>
              Recent Work That Driven Results
            </h2>
            <motion.div variants={barVariants} className="heading-accent-bar mt-2" />
          </div>
          <Link to="/portfolio" className="btn-pill-outline view-all-link">
            <span>View All Projects</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Card Grid */}
        <div className="projects-grid mt-8">
          {loading ? (
            <div className="col-span-3 py-12 text-center text-muted font-display">Loading featured projects...</div>
          ) : projects.slice(0, 3).map((project) => (
            <motion.div key={project.id} variants={cardVariants}>
              <Link to={`/portfolio?project=${project.id}`} className="project-card card-surface card-interactive block h-full">
                {/* Top Thumbnail Container */}
                <div className="project-thumb-container">
                  <img
                    src={project.thumbnail_url}
                    alt={`${project.title} - ${project.tag}`}
                    className="project-thumb-img"
                    width="600"
                    height="360"
                  />
                  <div className="project-thumb-overlay">
                    <div className="thumb-external-btn">
                      <ExternalLink size={18} />
                    </div>
                  </div>
                </div>

                {/* Bottom Content Area */}
                <div className="project-card-content">
                  <span className="project-tag font-display">{project.tag}</span>
                  <div className="project-title-row">
                    <h3 className="project-title font-display">{project.title}</h3>
                    <ExternalLink size={18} className="project-corner-icon" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
