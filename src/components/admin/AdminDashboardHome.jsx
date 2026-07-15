import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FolderKanban, FileText, PlusCircle, CheckCircle, Eye, ArrowRight, Sparkles, Database } from 'lucide-react';
import { getProjects, getBlogPosts, isLiveSupabase } from '../../lib/supabaseClient';

export const AdminDashboardHome = () => {
  const [projects, setProjects] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [projData, blogData] = await Promise.all([
          getProjects(),
          getBlogPosts({ onlyPublished: false })
        ]);
        setProjects(projData || []);
        setPosts(blogData || []);
      } catch (_e) {
        console.error('Failed to load quick stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const totalProjects = projects.length;
  const featuredProjects = projects.filter(p => p.is_featured).length;
  const totalPosts = posts.length;
  const publishedPosts = posts.filter(p => p.published).length;
  const draftPosts = totalPosts - publishedPosts;

  return (
    <div className="admin-dashboard-home">
      {/* Welcome Banner */}
      <div className="admin-welcome-banner">
        <div className="admin-welcome-text">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#E8B84B', fontSize: '0.75rem', fontFamily: 'var(--font-display)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, marginBottom: '10px' }}>
            <Sparkles size={16} />
            <span>Sudhir Baghel Control Center</span>
          </div>
          <h1>
            Welcome back, <span className="gold-name">Sudhir</span>.
          </h1>
          <p>
            Manage your portfolio projects, enterprise software case studies, and full-stack engineering blog articles seamlessly. Changes publish instantly across your live website.
          </p>
        </div>

        <div className="admin-welcome-actions">
          <Link to="/admin/projects" className="btn-pill-gold" style={{ padding: '14px 24px', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <PlusCircle size={18} />
            <span>Add Project</span>
          </Link>
          <Link to="/admin/blog" className="btn-pill-outline" style={{ padding: '14px 24px', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <PlusCircle size={18} />
            <span>Add Blog Post</span>
          </Link>
        </div>
      </div>

      {/* Overview Metrics Header */}
      <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: '#FFFFFF' }}>
          Overview Metrics
        </h2>
        <span style={{ fontSize: '0.78rem', color: '#8E8E99' }}>({loading ? 'Loading...' : 'Live Synced'})</span>
      </div>

      {/* 3 Metric Cards Grid */}
      <div className="admin-stats-grid">
        {/* Metric Card 1: Total Projects */}
        <div className="admin-stat-card">
          <div className="admin-stat-header">
            <span className="admin-stat-title">Total Projects</span>
            <div className="admin-stat-icon-badge">
              <FolderKanban size={22} />
            </div>
          </div>
          <div>
            <div className="admin-stat-number">{totalProjects}</div>
            <div className="admin-stat-label" style={{ color: '#34D399' }}>
              <CheckCircle size={14} />
              <span>{featuredProjects} featured on Homepage</span>
            </div>
          </div>
        </div>

        {/* Metric Card 2: Blog Posts */}
        <div className="admin-stat-card">
          <div className="admin-stat-header">
            <span className="admin-stat-title">Blog Posts</span>
            <div className="admin-stat-icon-badge">
              <FileText size={22} />
            </div>
          </div>
          <div>
            <div className="admin-stat-number">{totalPosts}</div>
            <div className="admin-stat-label">
              <Eye size={14} style={{ color: '#E8B84B' }} />
              <span>{publishedPosts} Published · {draftPosts} Drafts</span>
            </div>
          </div>
        </div>

        {/* Metric Card 3: Storage & DB */}
        <div className="admin-stat-card">
          <div className="admin-stat-header">
            <span className="admin-stat-title">Storage &amp; DB</span>
            <div className={`admin-stat-icon-badge ${isLiveSupabase ? 'emerald' : ''}`}>
              <Database size={22} />
            </div>
          </div>
          <div>
            <div className="admin-stat-number" style={{ fontSize: '1.65rem', paddingTop: '4px' }}>
              {isLiveSupabase ? 'Supabase Connected' : 'Seed Cache Mode'}
            </div>
            <div className="admin-stat-label" style={{ marginTop: '12px' }}>
              <Link to="/admin/settings" style={{ color: '#E8B84B', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 600 }}>
                <span>Configure SQL setup script</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Sections */}
      <div className="admin-tables-grid">
        {/* Recent Projects Box */}
        <div className="admin-box">
          <div className="admin-box-header">
            <h3 className="admin-box-title">Recent Projects</h3>
            <Link to="/admin/projects" style={{ color: '#E8B84B', fontSize: '0.85rem', fontFamily: 'var(--font-display)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span>Manage All</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div>
            {projects.slice(0, 4).map((proj) => (
              <div key={proj.id} className="admin-list-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', overflow: 'hidden' }}>
                  <img src={proj.thumbnail_url} alt="" style={{ width: '46px', height: '46px', borderRadius: '10px', objectFit: 'cover', backgroundColor: '#1C1D24', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <div style={{ overflow: 'hidden' }}>
                    <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.95rem', color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {proj.title}
                    </h4>
                    <span style={{ fontSize: '0.78rem', color: '#E8B84B', fontFamily: 'var(--font-display)', display: 'block' }}>
                      {proj.tag}
                    </span>
                  </div>
                </div>
                <div>
                  {proj.is_featured && (
                    <span style={{ padding: '4px 10px', borderRadius: '9999px', fontSize: '0.72rem', fontFamily: 'var(--font-display)', fontWeight: 700, backgroundColor: 'rgba(232, 184, 75, 0.18)', color: '#E8B84B', border: '1px solid rgba(232, 184, 75, 0.35)' }}>
                      Featured
                    </span>
                  )}
                </div>
              </div>
            ))}
            {projects.length === 0 && <p style={{ fontSize: '0.85rem', color: '#8E8E99', textAlign: 'center', padding: '24px 0' }}>No projects found.</p>}
          </div>
        </div>

        {/* Recent Blog Posts Box */}
        <div className="admin-box">
          <div className="admin-box-header">
            <h3 className="admin-box-title">Recent Blog Articles</h3>
            <Link to="/admin/blog" style={{ color: '#E8B84B', fontSize: '0.85rem', fontFamily: 'var(--font-display)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span>Manage All</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div>
            {posts.slice(0, 4).map((post) => (
              <div key={post.id} className="admin-list-row">
                <div style={{ overflow: 'hidden', paddingRight: '12px' }}>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.95rem', color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {post.title}
                  </h4>
                  <span style={{ fontSize: '0.78rem', color: '#8E8E99', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {post.excerpt}
                  </span>
                </div>
                <div>
                  <span style={{ padding: '4px 10px', borderRadius: '9999px', fontSize: '0.72rem', fontFamily: 'var(--font-display)', fontWeight: 700, backgroundColor: post.published ? 'rgba(16, 185, 129, 0.18)' : 'rgba(255, 255, 255, 0.08)', color: post.published ? '#34D399' : '#8E8E99', border: post.published ? '1px solid rgba(16, 185, 129, 0.35)' : '1px solid rgba(255, 255, 255, 0.15)' }}>
                    {post.published ? 'Published' : 'Draft'}
                  </span>
                </div>
              </div>
            ))}
            {posts.length === 0 && <p style={{ fontSize: '0.85rem', color: '#8E8E99', textAlign: 'center', padding: '24px 0' }}>No articles found.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};
