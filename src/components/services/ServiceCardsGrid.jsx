import React from 'react';
import { Layout, Palette, ShoppingCart, Building2, Bot, Zap, CheckCircle2 } from 'lucide-react';

const SERVICES_DATA = [
  {
    icon: Layout,
    title: 'Web Development',
    description: 'Full-stack web architectures built from the ground up using React, Next.js, and rock-solid Node.js backends—engineered for maximum scalability and zero-latency interactions.',
    included: [
      'Custom React / Next.js architecture',
      'Secure RESTful & GraphQL API integrations',
      'Database modeling (PostgreSQL, MongoDB)',
      'Enterprise-grade authentication & RBAC'
    ]
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Modern, conversion-focused interfaces designed to turn first-time visitors into loyal customers. Every interaction is mapped with user research, accessible contrast, and micro-animations.',
    included: [
      'Comprehensive wireframing & prototyping',
      'Custom design systems & Figma token setup',
      'High-conversion checkout & onboarding funnels',
      'WCAG compliance & dark-mode engineering'
    ]
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Solutions',
    description: 'End-to-end online storefronts tailored for Indian and global commerce. From high-capacity product catalogs to seamless multi-gateway payment checkouts.',
    included: [
      'Indian payment integrations (Razorpay, PhonePe, UPI)',
      'Real-time inventory & multi-warehouse syncing',
      'Automated order tracking & SMS/WhatsApp alerts',
      'High-load flash-sale optimization'
    ]
  },
  {
    icon: Building2,
    title: 'Enterprise Software',
    description: 'Bespoke internal tools, GST billing systems, ERP platforms, and regulatory compliance dashboards specifically crafted around the complex workflow needs of Indian businesses.',
    included: [
      'Automated GST invoicing & tax calculation',
      'Custom CRM & vendor management portals',
      'Automated data backup & audit trails',
      'Exportable financial reporting (Excel, PDF)'
    ]
  },
  {
    icon: Bot,
    title: 'AI-Assisted Rapid Development',
    description: 'Leveraging cutting-edge AI engineering workflows and LLM co-pilots to compress delivery timelines by up to 60%—without sacrificing code cleanliness, modularity, or security.',
    included: [
      'Rapid prototype-to-production deployment',
      'Automated unit & end-to-end testing generation',
      'AI/ML feature integrations (RAG, chatbots)',
      'Clean self-documenting code repositories'
    ]
  },
  {
    icon: Zap,
    title: 'SEO & Performance Optimization',
    description: 'Deep technical audits and core infrastructure tuning that catapult your website to the top of search rankings and guarantee sub-second page load speeds.',
    included: [
      'Core Web Vitals & Lighthouse 100/100 tuning',
      'Technical SEO, sitemaps & structured schema markup',
      'Edge CDN caching & image format optimization',
      'Semantic HTML5 hierarchy & accessibility fixes'
    ]
  }
];

export const ServiceCardsGrid = () => {
  return (
    <section aria-label="Detailed Services Offerings" className="detailed-services-section container-custom">
      <div className="services-grid-2col">
        {SERVICES_DATA.map((service, index) => {
          const IconComponent = service.icon;
          return (
            <div key={index} className="detailed-service-card card-surface">
              <div className="service-card-top">
                <div className="service-icon-badge">
                  <IconComponent size={24} />
                </div>
                <div>
                  <h2 className="service-title font-display">{service.title}</h2>
                  <p className="service-desc text-body">{service.description}</p>
                </div>
              </div>

              {/* What's Included Section */}
              <div className="service-included-wrapper">
                <span className="included-heading font-display">What&apos;s Included:</span>
                <ul className="included-list">
                  {service.included.map((item, i) => (
                    <li key={i} className="included-item">
                      <CheckCircle2 size={16} className="included-check-icon" />
                      <span className="included-text">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
