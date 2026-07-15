import React, { useState } from 'react';
import { Database, Copy, Check, Key, Terminal } from 'lucide-react';
import { isLiveSupabase } from '../../lib/supabaseClient';

const SQL_SCHEMA_SCRIPT = `-- ==============================================================================
-- SUPABASE COMPLETE SCHEMA, RLS POLICIES, STORAGE & SEED DATA
-- ==============================================================================
-- Run this inside your Supabase SQL Editor (Dashboard -> SQL Editor)
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  tag TEXT NOT NULL,
  description TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  detail_content TEXT NOT NULL,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  cover_image_url TEXT NOT NULL,
  published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access for projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Authenticated admin full access for projects" ON public.projects FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Public read access for published blog posts" ON public.blog_posts FOR SELECT USING (published = true OR auth.role() = 'authenticated');
CREATE POLICY "Authenticated admin full access for blog posts" ON public.blog_posts FOR ALL TO authenticated USING (true) WITH CHECK (true);

INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', true) ON CONFLICT (id) DO NOTHING;
CREATE POLICY "Public read access for media bucket" ON storage.objects FOR SELECT USING (bucket_id = 'media');
CREATE POLICY "Authenticated admin insert access for media bucket" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'media');
CREATE POLICY "Authenticated admin update access for media bucket" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'media');
CREATE POLICY "Authenticated admin delete access for media bucket" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'media');

-- ==============================================================================
-- INITIAL SEED DATA (Inserts exact projects and blog posts into live DB)
-- ==============================================================================

INSERT INTO public.projects (id, title, category, tag, description, thumbnail_url, detail_content, is_featured, created_at)
VALUES
(
  'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
  'Kharwade Jewellers',
  'E-commerce',
  'E-commerce Platform',
  'A high-conversion custom e-commerce solution with seamless product catalog management and secure checkout.',
  '/project-kharwade.png',
  '### Project Overview\nKharwade Jewellers required a premium, high-conversion online platform to showcase their exquisite gold and diamond jewellery collections to customers across India.\n\n### Key Features\n- **Dynamic Product Catalog**: Real-time filtering by karat, stone type, and price band.\n- **Custom Gold Price Engine**: Automatically updates item pricing based on daily bullion rates.\n- **Secure Checkout & Compliance**: Seamless integration with Razorpay and automated GST billing.\n- **High-Speed Performance**: 99/100 Lighthouse score ensuring near-instant page loads on mobile devices across Maharashtra.',
  true,
  now() - interval '20 days'
),
(
  'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
  'Palloma Cafe',
  'Hospitality',
  'Hospitality & Brand Portal',
  'An engaging digital presence featuring dynamic menus, table reservation workflows, and brand storytelling.',
  '/project-palloma.png',
  '### Project Overview\nPalloma Cafe needed an immersive, aesthetic digital portal that reflected their artisan coffee culture and enabled effortless customer interactions.\n\n### Key Features\n- **Interactive Digital Menu**: Beautifully styled categories with dietary markers (Vegan, Gluten-Free) and seasonal specials.\n- **Table Reservation System**: Instant booking workflows integrated directly with table management software.\n- **Brand Storytelling & Ambience**: High-resolution video loops and micro-interactions that capture the physical cafe atmosphere.\n- **Local SEO Mastery**: Ranked #1 locally for artisanal cafe search queries in Nagpur.',
  true,
  now() - interval '15 days'
),
(
  'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a33',
  'GST Billing & Invoicing System',
  'Enterprise Software',
  'Fintech & Compliance Software',
  'Automated tax compliance, structured invoice generation, and real-time ledger management for Indian enterprises.',
  '/project-gst.png',
  '### Project Overview\nIndian SMEs face significant challenges in managing multi-state GST compliance, recurring billing, and accounting reconciliations. This suite automates the entire invoice-to-filing workflow.\n\n### Key Features\n- **Automated CGST/SGST/IGST Calculation**: Smart location detection based on customer GSTIN and state codes.\n- **E-Way Bill & E-Invoice API Integration**: Direct connectivity with NIC portals for instant B2B compliance generation.\n- **Real-time Ledger Reconciliations**: Automated tallying against GSTR-2B inputs to eliminate mismatch errors.\n- **Multi-Tenant Architecture**: Built with enterprise-grade data isolation and role-based access control.',
  true,
  now() - interval '10 days'
),
(
  'd0eebc99-9c0b-4ef8-bb6d-6bb9bd380a44',
  'Society ERP & Management System',
  'Enterprise Software',
  'Enterprise Resource Planning',
  'Comprehensive administration suite handling resident governance, financial accounting, and facility reservations.',
  '/project-society.png',
  '### Project Overview\nLarge residential housing societies require structured governance software to manage maintenance collections, security logs, and facility bookings seamlessly.\n\n### Key Features\n- **Automated Maintenance Billing**: Monthly bill generation, WhatsApp/Email alerts, and instant payment gateway collection.\n- **Visitor & Security Gate Pass Management**: Real-time OTP approval workflows for guests and delivery personnel.\n- **Facility Reservation Portal**: Calendar-based booking for clubhouses, banquet halls, and sports arenas.\n- **Audit-Ready Financial Reports**: Instant balance sheet, income/expense summaries, and statutory audit exports.',
  false,
  now() - interval '5 days'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.blog_posts (id, title, slug, excerpt, content, cover_image_url, published, created_at, updated_at)
VALUES
(
  'e0eebc99-9c0b-4ef8-bb6d-6bb9bd380a55',
  'How AI-Assisted Engineering Cuts Enterprise Development Cycles in Half',
  'ai-assisted-engineering-cuts-development-cycles',
  'Discover how modern AI development tools like Claude and Cursor transform the software engineering workflow while elevating code quality and architectural robustness.',
  '### The Evolution of Enterprise Software Delivery\nFor years, building custom enterprise software — from multi-tenant ERP systems to high-speed e-commerce platforms — required months of boilerplate coding, extensive manual QA, and slow iteration cycles. Today, the intersection of full-stack engineering expertise and **AI-assisted rapid development** is fundamentally altering what a focused engineering team can deliver.\n\n### Why AI Enhancement Requires Strong Engineering Fundamentals\nIt is a common misconception that AI tools replace software engineers. In reality, large language models and intelligent development environments act as cognitive accelerators. However, without a deep understanding of database indexing, distributed systems architecture, and security protocols, AI-generated code can quickly become unmaintainable.\n\nAt **EpicStudio**, our engineering methodology combines strict human architectural oversight with AI-driven velocity:\n1. **Automated Boilerplate & API Scaffolding**: We generate clean, type-safe API contracts and database schemas in minutes.\n2. **Rapid UI/UX Iteration**: By utilizing modern design tokens and Framer Motion primitives, client feedback is translated into live production prototypes instantly.\n3. **Rigorous Automated Testing & Security Audits**: AI agents continuously review PRs against strict OWASP security guidelines and zero-downtime performance criteria.\n\n### The Impact on Indian Enterprises\nFor growing businesses in Maharashtra and across India, speed-to-market is the ultimate competitive advantage. By leveraging AI-assisted engineering, we routinely deliver custom systems in 3 to 6 weeks that traditionally took 4 to 6 months — at a fraction of the cost.',
  '/workspace-setup.png',
  true,
  now() - interval '7 days',
  now() - interval '7 days'
),
(
  'f0eebc99-9c0b-4ef8-bb6d-6bb9bd380a66',
  'Architecting High-Performance E-Commerce Platforms for Indian Consumers',
  'architecting-high-performance-ecommerce-india',
  'Key technical considerations for building lightning-fast online stores optimized for Indian mobile networks, Razorpay payments, and GST compliance.',
  '### Designing for the Indian E-Commerce Landscape\nWhen developing online platforms for Indian retail businesses like **Kharwade Jewellers**, engineers must design for unique market dynamics: highly diverse mobile connectivity, mobile-first browsing habits, and complex regulatory requirements such as multi-state GST and secure UPI checkout.\n\n### 1. Sub-Second Page Loads on Mobile Networks\nEven in Tier 2 and Tier 3 cities, consumers expect instantaneous page rendering. To achieve consistent 99+ Lighthouse performance scores, we implement:\n- **Server-Side Rendering & Static Generation**: Using modern frameworks to deliver pre-rendered HTML to the edge.\n- **Adaptive Image Optimization**: Serving compressed WebP/AVIF images tailored to viewport resolution and device DPI.\n- **Minimal Main-Thread Blocking**: Strict code-splitting to ensure interactive elements (such as dynamic price calculators) load without delays.\n\n### 2. Seamless Payment & Compliance Workflows\nCheckout drop-off is often caused by cumbersome payment steps or unclear tax breakdowns. Our platforms feature native integration with Razorpay and instant automated GST invoicing that reconciles directly with backend accounting ledgers.\n\nBy focusing on engineering excellence and frictionless UX, businesses see conversion rates jump by up to 40% within weeks of launch.',
  '/project-kharwade.png',
  true,
  now() - interval '3 days',
  now() - interval '3 days'
),
(
  '11eebc99-9c0b-4ef8-bb6d-6bb9bd380a77',
  'The Future of Full-Stack Development in Nagpur and Central India',
  'future-of-fullstack-development-nagpur',
  'Exploring the rapidly expanding tech ecosystem in Nagpur, student innovation at TGPCET, and the rise of local startup studios driving national digital transformation.',
  '### Nagpur: India’s Emerging Tech Hub\nTraditionally known as the geographic center of India and the Orange City, Nagpur is rapidly transforming into a thriving hub for technology and software engineering. With premier educational institutions like **TGPCET** producing skilled AI/ML and software engineers, Central India is proving that world-class enterprise software is no longer exclusive to Bangalore or Hyderabad.\n\n### Bridging Academic AI/ML with Real-World Engineering\nAs a B.Tech student specializing in AI and Machine Learning while co-founding **EpicStudio**, I have witnessed firsthand the power of combining academic rigor with entrepreneurial execution. Classroom concepts like machine learning pipelines, predictive analytics, and next-generation vector databases are directly applicable to building smarter business tools — from intelligent inventory forecasting to automated customer support portals.\n\n### Our Vision at EpicStudio\nOur mission is simple: empower local and national enterprises with digital infrastructure that rivals global tech giants. As the startup ecosystem in Nagpur continues to flourish, we are proud to be at the forefront of this digital revolution, building fast, reliable, and beautifully designed software that drives real economic impact.',
  '/hero-portrait.jpg',
  true,
  now() - interval '1 days',
  now() - interval '1 days'
)
ON CONFLICT (id) DO NOTHING;`;

export const AdminSettings = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SQL_SCHEMA_SCRIPT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="admin-settings">
      <div className="admin-box-header" style={{ marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 700, color: '#FFFFFF' }}>Supabase Configuration &amp; SQL Migration</h1>
          <p style={{ color: '#A3A3AD', fontSize: '0.9rem', marginTop: '4px' }}>
            Verify API credentials and copy the automated SQL setup script for your Supabase Postgres database.
          </p>
        </div>
      </div>

      {/* Status Alert */}
      <div style={{ padding: '20px', borderRadius: '16px', marginBottom: '28px', display: 'flex', alignItems: 'flex-start', gap: '16px', backgroundColor: isLiveSupabase ? 'rgba(16, 185, 129, 0.12)' : 'rgba(232, 184, 75, 0.12)', border: isLiveSupabase ? '1px solid rgba(16, 185, 129, 0.35)' : '1px solid rgba(232, 184, 75, 0.35)' }}>
        <Database size={26} style={{ color: isLiveSupabase ? '#34D399' : '#E8B84B', flexShrink: 0, marginTop: '2px' }} />
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: '#FFFFFF' }}>
            {isLiveSupabase ? 'Connected to Remote Supabase Database' : 'Running in Offline Cache Mode'}
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#A3A3AD', lineHeight: 1.6, marginTop: '6px' }}>
            {isLiveSupabase
              ? 'Your application is configured with a live Supabase project URL and API key (`https://ulvdgjvkuaarygmyonhq.supabase.co`). All projects and blog articles sync directly with your PostgreSQL database.'
              : 'Your environment variable is active. Right now, all edits are cached safely in your browser so you can manage items immediately!'}
          </p>
        </div>
      </div>

      {/* API Keys Summary Box */}
      <div className="admin-box">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-display)', fontWeight: 700, color: '#FFFFFF', fontSize: '1.1rem', marginBottom: '16px' }}>
          <Key size={18} style={{ color: '#E8B84B' }} />
          <span>Configured Environment Tokens</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
          <div style={{ padding: '14px', borderRadius: '12px', backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <span style={{ display: 'block', color: '#8E8E99', fontFamily: 'var(--font-display)', textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '0.72rem', marginBottom: '6px' }}>Publishable Anon Key</span>
            <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#E4E4E8', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis' }}>sb_publishable_GPaUKcme7V-0m6NX...</span>
          </div>

          <div style={{ padding: '14px', borderRadius: '12px', backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <span style={{ display: 'block', color: '#8E8E99', fontFamily: 'var(--font-display)', textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '0.72rem', marginBottom: '6px' }}>Service Role Secret Key</span>
            <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#E4E4E8', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis' }}>sb_secret_xU5mWJ0vIpFY4YKT7Es...</span>
          </div>
        </div>
      </div>

      {/* SQL Script Box */}
      <div className="admin-box">
        <div className="admin-box-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-display)', fontWeight: 700, color: '#FFFFFF', fontSize: '1.1rem' }}>
              <Terminal size={18} style={{ color: '#E8B84B' }} />
              <span>Automated Supabase SQL Setup Script</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: '#A3A3AD', marginTop: '4px' }}>
              Copy and run this exact script in your Supabase SQL Editor (&quot;Dashboard &rarr; SQL Editor &rarr; New Query&quot;).
            </p>
          </div>

          <button
            onClick={handleCopy}
            className="btn-pill-gold"
            style={{ padding: '10px 20px', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Complete SQL Script'}</span>
          </button>
        </div>

        <div style={{ borderRadius: '12px', backgroundColor: '#090A0D', border: '1px solid rgba(255, 255, 255, 0.08)', padding: '16px', maxHeight: '400px', overflowY: 'auto', fontFamily: 'monospace', fontSize: '0.82rem', color: '#A3A3AD', lineHeight: 1.6 }}>
          <pre style={{ margin: 0 }}>{SQL_SCHEMA_SCRIPT}</pre>
        </div>
      </div>
    </div>
  );
};
