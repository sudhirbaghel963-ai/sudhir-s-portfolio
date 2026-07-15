import React from 'react';
import { GraduationCap, Award, BookOpen, Database, Calendar } from 'lucide-react';

const TIMELINE_DATA = [
  {
    icon: GraduationCap,
    status: 'Ongoing • Degree Track',
    title: 'B.Tech, Artificial Intelligence & Machine Learning',
    institution: 'Tulsiramji Gaikwad Patil College of Engineering and Technology (TGPCET), Mohgaon, Wardha Road, Nagpur',
    description: 'Core coursework and self-study: Data Science, Python Programming, Data Structures & Algorithms, Machine Learning, and Next-Generation Databases. Leading student engineering initiatives and building applied enterprise models.'
  },
  {
    icon: Award,
    status: 'Completed • Professional Credential',
    title: 'Google Data Analytics Professional Certificate',
    institution: 'Google Career Certificates / Coursera Track',
    description: 'Comprehensive professional curriculum covering analytical frameworks, data cleaning, quantitative problem solving, SQL query optimization, R programming, and data visualization for enterprise decisions.'
  },
  {
    icon: BookOpen,
    status: 'Applied Engineering Track',
    title: 'Python Programming, Data Structures & Algorithms',
    institution: 'Intensive Self-Study & Competitive Development Track',
    description: 'Mastery over object-oriented design patterns, algorithmic optimization, time-space efficiency, and robust Python backend development for production systems.'
  },
  {
    icon: Database,
    status: 'Advanced Systems Specialization',
    title: 'Machine Learning & Next-Generation Databases',
    institution: 'Modern Cloud Infrastructure & RAG Architecture',
    description: 'Deep specialization in vector databases, NoSQL/PostgreSQL synchronization, real-time data pipelines, and integrating intelligent AI agent APIs directly into enterprise web workflows.'
  }
];

export const EducationTimeline = () => {
  return (
    <section aria-label="Education & Certifications Timeline" className="timeline-section container-custom">
      <div className="section-header-centered">
        <span className="section-eyebrow font-display">Academic &amp; Technical Roots</span>
        <h2 className="section-title font-display">
          Education &amp; Credentials Timeline
        </h2>
        <p className="text-body section-subtitle">
          A rigorous blend of formal institutional education, professional credentials, and deep self-guided specialization.
        </p>
      </div>

      <div className="timeline-container">
        {/* Vertical Gold Connector Line */}
        <div className="timeline-connector-line"></div>

        {TIMELINE_DATA.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div key={index} className="timeline-row">
              {/* Gold Dot & Badge */}
              <div className="timeline-dot-wrapper">
                <div className="timeline-dot">
                  <IconComponent size={18} className="timeline-dot-icon" />
                </div>
              </div>

              {/* Timeline Card */}
              <div className="timeline-card card-surface">
                <div className="timeline-card-header">
                  <span className="timeline-status font-display">
                    <Calendar size={13} style={{ display: 'inline', marginRight: '6px', transform: 'translateY(-1px)' }} />
                    {item.status}
                  </span>
                  <h3 className="timeline-title font-display">{item.title}</h3>
                  <h4 className="timeline-institution font-display">{item.institution}</h4>
                </div>
                <p className="timeline-desc text-body">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
