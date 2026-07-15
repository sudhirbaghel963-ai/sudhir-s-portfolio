import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ExternalLink, X, CheckCircle2 } from 'lucide-react';
import { getProjects } from '../../lib/supabaseClient';

const FILTER_TABS = ['All', 'E-commerce', 'Enterprise Software', 'Hospitality'];

export const PortfolioGrid = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const data = await getProjects();
        setProjects(data || []);
      } catch (_e) {
        console.error('Failed to fetch portfolio projects');
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  // Check if query parameter asks to open a specific project (e.g. from Home page click)
  useEffect(() => {
    const projId = searchParams.get('project');
    if (projId && projects.length > 0) {
      const found = projects.find(p => p.id === projId);
      if (found) setSelectedProject(found);
    }
  }, [searchParams, projects]);

  const handleCloseModal = () => {
    setSelectedProject(null);
    if (searchParams.has('project')) {
      searchParams.delete('project');
      setSearchParams(searchParams);
    }
  };

  const filteredProjects = activeTab === 'All'
    ? projects
    : projects.filter(p => p.category === activeTab || p.filterCategory === activeTab);

  return (
    <section aria-label="Portfolio Grid and Filters" className="portfolio-grid-section container-custom">
      {/* Filter Tabs Row */}
      <div className="portfolio-filter-tabs" role="tablist">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab}
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`filter-tab-btn font-display ${activeTab === tab ? 'active' : ''}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Full 2-Column Large Cards Grid */}
      <div className="portfolio-large-grid mt-8">
        {loading ? (
          <div className="col-span-2 py-16 text-center text-muted font-display text-lg">Loading portfolio projects...</div>
        ) : filteredProjects.length === 0 ? (
          <div className="col-span-2 py-16 text-center text-muted font-display text-lg">No projects found in this category.</div>
        ) : (
          filteredProjects.map((project) => (
            <div key={project.id} className="portfolio-large-card card-surface">
              {/* Top Thumbnail Container */}
              <div
                className="portfolio-thumb-wrapper"
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                aria-label={`View details for ${project.title}`}
              >
                <img
                  src={project.thumbnail_url || project.thumbnail}
                  alt={project.title}
                  className="portfolio-thumb-img"
                  width="800"
                  height="480"
                />
                <div className="portfolio-thumb-overlay">
                  <span className="thumb-view-label font-display">
                    <span>Explore Case Study</span>
                    <ExternalLink size={16} />
                  </span>
                </div>
              </div>

              {/* Bottom Content Container */}
              <div className="portfolio-card-content">
                <div className="portfolio-meta-row">
                  <span className="portfolio-category-tag font-display">{project.tag}</span>
                </div>

                <h2 className="portfolio-card-title font-display">
                  {project.title}
                </h2>

                <p className="portfolio-card-desc text-body">
                  {project.description}
                </p>

                <div className="portfolio-card-footer">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="btn-pill-outline portfolio-detail-btn"
                  >
                    <span>View Details</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Expanded Detail Modal */}
      {selectedProject && (
        <div className="portfolio-modal-backdrop" onClick={handleCloseModal}>
          <div
            className="portfolio-modal-card card-surface"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-labelledby="modal-project-title"
          >
            {/* Modal Header */}
            <div className="portfolio-modal-header">
              <div>
                <span className="portfolio-category-tag font-display">{selectedProject.tag}</span>
                <h3 id="modal-project-title" className="portfolio-modal-title font-display">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={handleCloseModal}
                className="modal-close-btn"
                aria-label="Close modal"
              >
                <X size={22} />
              </button>
            </div>

            {/* Modal Body Content */}
            <div className="portfolio-modal-body">
              <div className="modal-img-wrapper">
                <img
                  src={selectedProject.thumbnail_url || selectedProject.thumbnail}
                  alt={selectedProject.title}
                  className="modal-full-img"
                />
              </div>

              <div className="modal-text-section">
                {selectedProject.detail_content ? (
                  <div className="prose prose-invert max-w-none text-body">
                    {selectedProject.detail_content.split('\n').map((line, idx) => {
                      if (line.startsWith('### ')) {
                        return <h4 key={idx} className="modal-subheading font-display mt-6 mb-2 text-gold">{line.replace('### ', '')}</h4>;
                      }
                      if (line.startsWith('- ')) {
                        return (
                          <li key={idx} className="modal-highlight-item my-2">
                            <CheckCircle2 size={16} className="modal-check-icon shrink-0" />
                            <span>{line.replace('- **', '').replace('**:', ':').replace('- ', '')}</span>
                          </li>
                        );
                      }
                      return <p key={idx} className="modal-details-p my-2">{line}</p>;
                    })}
                  </div>
                ) : (
                  <>
                    <h4 className="modal-subheading font-display">Project Overview</h4>
                    <p className="modal-details-p text-body">
                      {selectedProject.expandedDetails || selectedProject.description}
                    </p>

                    {selectedProject.highlights && (
                      <>
                        <h4 className="modal-subheading font-display" style={{ marginTop: '24px' }}>Key Architecture &amp; Features</h4>
                        <ul className="modal-highlights-list">
                          {selectedProject.highlights.map((point, idx) => (
                            <li key={idx} className="modal-highlight-item">
                              <CheckCircle2 size={16} className="modal-check-icon" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}

                    {selectedProject.techStack && (
                      <>
                        <h4 className="modal-subheading font-display" style={{ marginTop: '24px' }}>Technologies Used</h4>
                        <div className="modal-tech-pills">
                          {selectedProject.techStack.map((tech, idx) => (
                            <span key={idx} className="modal-tech-pill font-display">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="portfolio-modal-footer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
              <Link
                to="/contact"
                className="btn-pill-gold font-display"
                onClick={handleCloseModal}
                style={{ fontSize: '0.95rem', padding: '12px 24px' }}
              >
                <span>Need a similar platform? Contact me to build yours →</span>
              </Link>
              <button
                onClick={handleCloseModal}
                className="btn-pill-outline modal-done-btn font-display"
              >
                <span>Done Reading</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
