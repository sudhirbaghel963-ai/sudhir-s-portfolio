import React from 'react';
import { GraduationCap, Award, BookOpen, Database, Calendar } from 'lucide-react';

const TIMELINE_DATA = [
  {
    icon: GraduationCap,
    status: 'Ongoing • 2022 – Present',
    title: 'B.Tech, AI & Machine Learning',
    institution: 'Tulsiramji Gaikwad-Patil College of Engineering & Technology (TGPCET), Nagpur',
    description: 'Specializing in deep learning architectures, neural networks, predictive modeling, and full-stack software integration. Leading student engineering projects and conducting workshops on modern web development.'
  },
  {
    icon: Award,
    status: 'Professional Certification • 2023',
    title: 'Google Data Analytics Certification',
    institution: 'Google Career Certificates / Coursera',
    description: 'Comprehensive training in data cleaning, SQL query optimization, data visualization (Tableau, R), and data-driven analytical decision making for business operations.'
  },
  {
    icon: BookOpen,
    status: 'Advanced Foundation • 2022 – 2023',
    title: 'Python Programming, Data Structures & Algorithms',
    institution: 'Intensive Technical Track & Competitive Engineering',
    description: 'Mastery over core algorithmic paradigms, time-space complexity optimization, object-oriented design patterns, and robust Python backend development.'
  },
  {
    icon: Database,
    status: 'Specialized Track • 2023 – 2024',
    title: 'Machine Learning & Next-Generation Databases',
    institution: 'Applied Systems & Cloud Infrastructure',
    description: 'Deep dive into vector databases (Pinecone, pgvector), NoSQL (MongoDB), SQL (PostgreSQL), and integrating LLM APIs for intelligent retrieval-augmented generation (RAG) applications.'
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
          A continuous pursuit of academic rigor and specialized practical certifications.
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
