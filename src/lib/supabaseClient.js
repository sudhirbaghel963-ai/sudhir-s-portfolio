import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project-id.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_GPaUKcme7V-0m6NXUHjDlw_Rn_MzpNe';

// Check if a live valid Supabase URL is configured
export const isLiveSupabase = supabaseUrl && supabaseUrl.startsWith('https://') && !supabaseUrl.includes('your-project-id');

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ============================================================================
// INITIAL SEED / FALLBACK DATA
// Serves exact site content seamlessly before Supabase SQL migration is run
// ============================================================================

export const SEED_PROJECTS = [
  {
    id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    title: 'Kharwade Jewellers',
    category: 'E-commerce',
    tag: 'E-commerce Platform',
    description: 'A high-conversion custom e-commerce solution with seamless product catalog management and secure checkout.',
    thumbnail_url: '/project-kharwade.png',
    detail_content: `### Project Overview\nKharwade Jewellers required a premium, high-conversion online platform to showcase their exquisite gold and diamond jewellery collections to customers across India.\n\n### Key Features\n- **Dynamic Product Catalog**: Real-time filtering by karat, stone type, and price band.\n- **Custom Gold Price Engine**: Automatically updates item pricing based on daily bullion rates.\n- **Secure Checkout & Compliance**: Seamless integration with Razorpay and automated GST billing.\n- **High-Speed Performance**: 99/100 Lighthouse score ensuring near-instant page loads on mobile devices across Maharashtra.`,
    is_featured: true,
    created_at: new Date(Date.now() - 86400000 * 20).toISOString()
  },
  {
    id: 'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
    title: 'Palloma Cafe',
    category: 'Hospitality',
    tag: 'Hospitality & Brand Portal',
    description: 'An engaging digital presence featuring dynamic menus, table reservation workflows, and brand storytelling.',
    thumbnail_url: '/project-palloma.png',
    detail_content: `### Project Overview\nPalloma Cafe needed an immersive, aesthetic digital portal that reflected their artisan coffee culture and enabled effortless customer interactions.\n\n### Key Features\n- **Interactive Digital Menu**: Beautifully styled categories with dietary markers (Vegan, Gluten-Free) and seasonal specials.\n- **Table Reservation System**: Instant booking workflows integrated directly with table management software.\n- **Brand Storytelling & Ambience**: High-resolution video loops and micro-interactions that capture the physical cafe atmosphere.\n- **Local SEO Mastery**: Ranked #1 locally for artisanal cafe search queries in Nagpur.`,
    is_featured: true,
    created_at: new Date(Date.now() - 86400000 * 15).toISOString()
  },
  {
    id: 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a33',
    title: 'GST Billing & Invoicing System',
    category: 'Enterprise Software',
    tag: 'Fintech & Compliance Software',
    description: 'Automated tax compliance, structured invoice generation, and real-time ledger management for Indian enterprises.',
    thumbnail_url: '/project-gst.png',
    detail_content: `### Project Overview\nIndian SMEs face significant challenges in managing multi-state GST compliance, recurring billing, and accounting reconciliations. This suite automates the entire invoice-to-filing workflow.\n\n### Key Features\n- **Automated CGST/SGST/IGST Calculation**: Smart location detection based on customer GSTIN and state codes.\n- **E-Way Bill & E-Invoice API Integration**: Direct connectivity with NIC portals for instant B2B compliance generation.\n- **Real-time Ledger Reconciliations**: Automated tallying against GSTR-2B inputs to eliminate mismatch errors.\n- **Multi-Tenant Architecture**: Built with enterprise-grade data isolation and role-based access control.`,
    is_featured: true,
    created_at: new Date(Date.now() - 86400000 * 10).toISOString()
  },
  {
    id: 'd0eebc99-9c0b-4ef8-bb6d-6bb9bd380a44',
    title: 'Society ERP & Management System',
    category: 'Enterprise Software',
    tag: 'Enterprise Resource Planning',
    description: 'Comprehensive administration suite handling resident governance, financial accounting, and facility reservations.',
    thumbnail_url: '/project-society.png',
    detail_content: `### Project Overview\nLarge residential housing societies require structured governance software to manage maintenance collections, security logs, and facility bookings seamlessly.\n\n### Key Features\n- **Automated Maintenance Billing**: Monthly bill generation, WhatsApp/Email alerts, and instant payment gateway collection.\n- **Visitor & Security Gate Pass Management**: Real-time OTP approval workflows for guests and delivery personnel.\n- **Facility Reservation Portal**: Calendar-based booking for clubhouses, banquet halls, and sports arenas.\n- **Audit-Ready Financial Reports**: Instant balance sheet, income/expense summaries, and statutory audit exports.`,
    is_featured: false,
    created_at: new Date(Date.now() - 86400000 * 5).toISOString()
  }
];

export const SEED_BLOG_POSTS = [
  {
    id: 'e0eebc99-9c0b-4ef8-bb6d-6bb9bd380a55',
    title: 'How AI-Assisted Engineering Cuts Enterprise Development Cycles in Half',
    slug: 'ai-assisted-engineering-cuts-development-cycles',
    excerpt: 'Discover how modern AI development tools like Claude and Cursor transform the software engineering workflow while elevating code quality and architectural robustness.',
    content: `### The Evolution of Enterprise Software Delivery\nFor years, building custom enterprise software — from multi-tenant ERP systems to high-speed e-commerce platforms — required months of boilerplate coding, extensive manual QA, and slow iteration cycles. Today, the intersection of full-stack engineering expertise and **AI-assisted rapid development** is fundamentally altering what a focused engineering team can deliver.\n\n### Why AI Enhancement Requires Strong Engineering Fundamentals\nIt is a common misconception that AI tools replace software engineers. In reality, large language models and intelligent development environments act as cognitive accelerators. However, without a deep understanding of database indexing, distributed systems architecture, and security protocols, AI-generated code can quickly become unmaintainable.\n\nAt **EpicStudio**, our engineering methodology combines strict human architectural oversight with AI-driven velocity:\n1. **Automated Boilerplate & API Scaffolding**: We generate clean, type-safe API contracts and database schemas in minutes.\n2. **Rapid UI/UX Iteration**: By utilizing modern design tokens and Framer Motion primitives, client feedback is translated into live production prototypes instantly.\n3. **Rigorous Automated Testing & Security Audits**: AI agents continuously review PRs against strict OWASP security guidelines and zero-downtime performance criteria.\n\n### The Impact on Indian Enterprises\nFor growing businesses in Maharashtra and across India, speed-to-market is the ultimate competitive advantage. By leveraging AI-assisted engineering, we routinely deliver custom systems in 3 to 6 weeks that traditionally took 4 to 6 months — at a fraction of the cost.`,
    cover_image_url: '/workspace-setup.png',
    published: true,
    created_at: new Date(Date.now() - 86400000 * 7).toISOString(),
    updated_at: new Date(Date.now() - 86400000 * 7).toISOString()
  },
  {
    id: 'f0eebc99-9c0b-4ef8-bb6d-6bb9bd380a66',
    title: 'Architecting High-Performance E-Commerce Platforms for Indian Consumers',
    slug: 'architecting-high-performance-ecommerce-india',
    excerpt: 'Key technical considerations for building lightning-fast online stores optimized for Indian mobile networks, Razorpay payments, and GST compliance.',
    content: `### Designing for the Indian E-Commerce Landscape\nWhen developing online platforms for Indian retail businesses like **Kharwade Jewellers**, engineers must design for unique market dynamics: highly diverse mobile connectivity, mobile-first browsing habits, and complex regulatory requirements such as multi-state GST and secure UPI checkout.\n\n### 1. Sub-Second Page Loads on Mobile Networks\nEven in Tier 2 and Tier 3 cities, consumers expect instantaneous page rendering. To achieve consistent 99+ Lighthouse performance scores, we implement:\n- **Server-Side Rendering & Static Generation**: Using modern frameworks to deliver pre-rendered HTML to the edge.\n- **Adaptive Image Optimization**: Serving compressed WebP/AVIF images tailored to viewport resolution and device DPI.\n- **Minimal Main-Thread Blocking**: Strict code-splitting to ensure interactive elements (such as dynamic price calculators) load without delays.\n\n### 2. Seamless Payment & Compliance Workflows\nCheckout drop-off is often caused by cumbersome payment steps or unclear tax breakdowns. Our platforms feature native integration with Razorpay and instant automated GST invoicing that reconciles directly with backend accounting ledgers.\n\nBy focusing on engineering excellence and frictionless UX, businesses see conversion rates jump by up to 40% within weeks of launch.`,
    cover_image_url: '/project-kharwade.png',
    published: true,
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
    updated_at: new Date(Date.now() - 86400000 * 3).toISOString()
  },
  {
    id: '11eebc99-9c0b-4ef8-bb6d-6bb9bd380a77',
    title: 'The Future of Full-Stack Development in Nagpur and Central India',
    slug: 'future-of-fullstack-development-nagpur',
    excerpt: 'Exploring the rapidly expanding tech ecosystem in Nagpur, student innovation at TGPCET, and the rise of local startup studios driving national digital transformation.',
    content: `### Nagpur: India’s Emerging Tech Hub\nTraditionally known as the geographic center of India and the Orange City, Nagpur is rapidly transforming into a thriving hub for technology and software engineering. With premier educational institutions like **TGPCET** producing skilled AI/ML and software engineers, Central India is proving that world-class enterprise software is no longer exclusive to Bangalore or Hyderabad.\n\n### Bridging Academic AI/ML with Real-World Engineering\nAs a B.Tech student specializing in AI and Machine Learning while co-founding **EpicStudio**, I have witnessed firsthand the power of combining academic rigor with entrepreneurial execution. Classroom concepts like machine learning pipelines, predictive analytics, and next-generation vector databases are directly applicable to building smarter business tools — from intelligent inventory forecasting to automated customer support portals.\n\n### Our Vision at EpicStudio\nOur mission is simple: empower local and national enterprises with digital infrastructure that rivals global tech giants. As the startup ecosystem in Nagpur continues to flourish, we are proud to be at the forefront of this digital revolution, building fast, reliable, and beautifully designed software that drives real economic impact.`,
    cover_image_url: '/hero-portrait.jpg',
    published: true,
    created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
    updated_at: new Date(Date.now() - 86400000 * 1).toISOString()
  }
];

// Helper to load/save offline-sync cache in localStorage so instant live updates work locally even before remote DB is configured
const LOCAL_STORAGE_PROJECTS_KEY = 'epicstudio_custom_projects_cache';
const LOCAL_STORAGE_BLOG_KEY = 'epicstudio_custom_blog_cache';

export const getProjects = async () => {
  let cachedProjects = null;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_PROJECTS_KEY);
    if (raw) cachedProjects = JSON.parse(raw);
  } catch (_e) {
    // Ignore localStorage errors
  }

  if (isLiveSupabase) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && Array.isArray(data)) {
        // Cache to local storage
        try { localStorage.setItem(LOCAL_STORAGE_PROJECTS_KEY, JSON.stringify(data)); } catch (_e) {}
        return data;
      }
    } catch (_e) {
      console.warn('Supabase fetch failed, checking local cache');
    }
  }

  // If Supabase is disabled or failed, return cached list if explicitly set (even if empty []), otherwise seed data
  return Array.isArray(cachedProjects) ? cachedProjects : SEED_PROJECTS;
};

export const getFeaturedProjects = async () => {
  const all = await getProjects();
  return Array.isArray(all) ? all.filter(p => p.is_featured) : [];
};

export const getBlogPosts = async ({ onlyPublished = true } = {}) => {
  let cachedPosts = null;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_BLOG_KEY);
    if (raw) cachedPosts = JSON.parse(raw);
  } catch (_e) {}

  if (isLiveSupabase) {
    try {
      let query = supabase.from('blog_posts').select('*').order('created_at', { ascending: false });
      if (onlyPublished) query = query.eq('published', true);
      const { data, error } = await query;
      if (!error && Array.isArray(data)) {
        try { localStorage.setItem(LOCAL_STORAGE_BLOG_KEY, JSON.stringify(data)); } catch (_e) {}
        return data;
      }
    } catch (_e) {
      console.warn('Supabase fetch failed, checking local cache');
    }
  }

  const list = Array.isArray(cachedPosts) ? cachedPosts : SEED_BLOG_POSTS;
  return onlyPublished ? list.filter(p => p.published) : list;
};

export const getBlogPostBySlug = async (slug) => {
  if (isLiveSupabase) {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .single();
      if (!error && data) return data;
    } catch (_e) {}
  }
  const all = await getBlogPosts({ onlyPublished: false });
  return Array.isArray(all) ? (all.find(p => p.slug === slug) || null) : null;
};

// CRUD API helpers for Admin panel
export const saveProjectsCache = (projectsList) => {
  try { localStorage.setItem(LOCAL_STORAGE_PROJECTS_KEY, JSON.stringify(projectsList)); } catch (_e) {}
};

export const saveBlogCache = (postsList) => {
  try { localStorage.setItem(LOCAL_STORAGE_BLOG_KEY, JSON.stringify(postsList)); } catch (_e) {}
};
