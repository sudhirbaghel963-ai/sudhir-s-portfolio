import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const BASE_URL = 'https://sudhirbaghel.dev';

const SEO_DATA = {
  '/': {
    title: 'Sudhir Baghel | Software Engineer & Founder, EpicStudio — Nagpur',
    description: 'Sudhir Baghel is a software engineer and AI/ML specialist, founder of EpicStudio, building fast enterprise-grade web apps for Indian businesses in Nagpur.',
    keywords: 'Sudhir Baghel, Sudhir Baghel software engineer, EpicStudio founder, software engineer Nagpur, full-stack developer Nagpur, AI-assisted software development India, React developer Nagpur, AI/ML engineer TGPCET',
    image: `${BASE_URL}/hero-portrait.jpg`,
    isHome: true
  },
  '/about': {
    title: 'About Sudhir Baghel | AI/ML Engineer & EpicStudio Founder',
    description: 'Explore the journey of Sudhir Baghel — AI/ML Engineer at TGPCET Nagpur, Co-Founder of EpicStudio, and Full-Stack Developer specializing in enterprise software.',
    keywords: 'About Sudhir Baghel, EpicStudio founder story, TGPCET Nagpur AI ML student, full-stack developer journey, enterprise web developer India',
    image: `${BASE_URL}/workspace-setup.png`,
    breadcrumbs: [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'About', url: `${BASE_URL}/about` }
    ]
  },
  '/services': {
    title: 'Web Development & Software Services | Sudhir Baghel, EpicStudio',
    description: 'End-to-end full-stack web development, e-commerce solutions, UI/UX design, and AI-assisted enterprise software engineering tailored for Indian businesses.',
    keywords: 'web developer Nagpur services, e-commerce development India, GST billing software developer, AI-assisted rapid development, enterprise software India',
    image: `${BASE_URL}/workspace-setup.png`,
    breadcrumbs: [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'Services', url: `${BASE_URL}/services` }
    ]
  },
  '/portfolio': {
    title: 'Portfolio | Projects by Sudhir Baghel — EpicStudio',
    description: 'Curated showcase of high-performance e-commerce platforms, hospitality brand portals, GST billing suites, and housing society ERP systems by Sudhir Baghel.',
    keywords: 'Sudhir Baghel portfolio, Kharwade Jewellers web app, Palloma Cafe website, GST billing system case study, society ERP project India',
    image: `${BASE_URL}/project-kharwade.png`,
    breadcrumbs: [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'Portfolio', url: `${BASE_URL}/portfolio` }
    ]
  },
  '/contact': {
    title: 'Contact Sudhir Baghel | EpicStudio Nagpur',
    description: 'Get in touch with Sudhir Baghel in Nagpur, India. Let\'s discuss your custom web application, enterprise ERP project, or AI/ML integration today.',
    keywords: 'Contact Sudhir Baghel, hire web developer Nagpur, EpicStudio contact email, full-stack developer consultation India',
    image: `${BASE_URL}/workspace-setup.png`,
    breadcrumbs: [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'Contact', url: `${BASE_URL}/contact` }
    ]
  }
};

const PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${BASE_URL}/#person`,
  "name": "Sudhir Ramkumar Baghel",
  "alternateName": "Sudhir Baghel",
  "jobTitle": "Full-Stack Developer & Founder, EpicStudio",
  "url": BASE_URL,
  "image": `${BASE_URL}/hero-portrait.jpg`,
  "sameAs": [
    "https://www.linkedin.com/in/sudhir-baghel-29dc2005",
    "https://www.instagram.com/sudhir__292005",
    "https://twitter.com/SudhirB292005",
    "https://github.com/sudhirbaghel963-ai"
  ],
  "worksFor": {
    "@type": "Organization",
    "name": "EpicStudio",
    "url": "https://epic-studioco.vercel.app/"
  },
  "alumniOf": {
    "@type": "EducationalOrganization",
    "name": "Tulsiramji Gaikwad-Patil College of Engineering & Technology (TGPCET), Nagpur"
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Nagpur",
    "addressRegion": "Maharashtra",
    "addressCountry": "IN"
  }
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  "name": "EpicStudio",
  "url": "https://epic-studioco.vercel.app/",
  "logo": `${BASE_URL}/favicon.svg`,
  "founder": {
    "@type": "Person",
    "@id": `${BASE_URL}/#person`,
    "name": "Sudhir Ramkumar Baghel"
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Nagpur",
    "addressRegion": "Maharashtra",
    "addressCountry": "IN"
  },
  "sameAs": [
    "https://www.linkedin.com/in/sudhir-baghel-29dc2005",
    "https://www.instagram.com/sudhir__292005",
    "https://twitter.com/SudhirB292005",
    "https://epic-studioco.vercel.app/"
  ]
};

export const SeoHead = () => {
  const location = useLocation();
  const path = location.pathname;
  const currentSeo = SEO_DATA[path] || SEO_DATA['/'];
  const fullUrl = `${BASE_URL}${path === '/' ? '' : path}`;

  useEffect(() => {
    // 1. Update Document Title
    document.title = currentSeo.title;

    // 2. Helper to update/create meta tag by name or property
    const updateMeta = (attributeName, attributeValue, contentValue) => {
      let tag = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attributeName, attributeValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', contentValue);
    };

    // Standard Meta Tags
    updateMeta('name', 'description', currentSeo.description);
    updateMeta('name', 'keywords', currentSeo.keywords);
    updateMeta('name', 'google-site-verification', 'sfxBU7cMJ4D9lDWGf5L3nPrJY-_okiOp6AolkeK7wAM');

    // Open Graph Meta Tags
    updateMeta('property', 'og:title', currentSeo.title);
    updateMeta('property', 'og:description', currentSeo.description);
    updateMeta('property', 'og:image', currentSeo.image);
    updateMeta('property', 'og:url', fullUrl);
    updateMeta('property', 'og:type', 'website');

    // Twitter Card Meta Tags
    updateMeta('name', 'twitter:card', 'summary_large_image');
    updateMeta('name', 'twitter:title', currentSeo.title);
    updateMeta('name', 'twitter:description', currentSeo.description);
    updateMeta('name', 'twitter:image', currentSeo.image);

    // 3. Update or Create Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', fullUrl);

    // 4. Update JSON-LD Structured Data
    let schemaScript = document.querySelector('#dynamic-json-ld');
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = 'dynamic-json-ld';
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }

    const jsonLdGraph = [];

    if (currentSeo.isHome) {
      jsonLdGraph.push(PERSON_SCHEMA);
      jsonLdGraph.push(ORGANIZATION_SCHEMA);
    } else if (currentSeo.breadcrumbs) {
      jsonLdGraph.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": currentSeo.breadcrumbs.map((crumb, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "name": crumb.name,
          "item": crumb.url
        }))
      });
    }

    schemaScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": jsonLdGraph
    }, null, 2);

  }, [path, currentSeo, fullUrl]);

  return null;
};
