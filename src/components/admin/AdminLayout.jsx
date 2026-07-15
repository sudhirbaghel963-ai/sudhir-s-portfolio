import React from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, FileText, Settings, LogOut, ExternalLink, ShieldCheck, Database } from 'lucide-react';
import { supabase, isLiveSupabase } from '../../lib/supabaseClient';

export const AdminLayout = ({ children }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    localStorage.removeItem('epicstudio_admin_mock_session');
    if (isLiveSupabase) {
      try {
        await supabase.auth.signOut();
      } catch (_e) {}
    }
    navigate('/admin/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard, exact: true },
    { label: 'Projects', path: '/admin/projects', icon: FolderKanban },
    { label: 'Blog Posts', path: '/admin/blog', icon: FileText },
    { label: 'Supabase Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="admin-layout">
      {/* Left Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <Link to="/" className="admin-sidebar-brand">
            <span>Sudhir Baghel</span>
            <span className="accent">.</span>
          </Link>
          <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-display)', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#6B6B78', display: 'block', marginTop: '4px' }}>
            EpicStudio CMS
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="admin-sidebar-nav">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.exact}
                className={({ isActive }) =>
                  `admin-nav-item ${isActive ? 'active' : ''}`
                }
              >
                <IconComponent size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
        
        {/* Connection Status Badge */}
        <div style={{ padding: '14px 16px', margin: '0 16px 16px', borderRadius: '12px', backgroundColor: '#15151B', border: '1px solid rgba(255, 255, 255, 0.08)', fontSize: '0.78rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', color: '#E4E4E8', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
            <Database size={14} style={{ color: isLiveSupabase ? '#34D399' : '#E8B84B' }} />
            <span>{isLiveSupabase ? 'Supabase Connected' : 'Seed Cache Mode'}</span>
          </div>
          <p style={{ fontSize: '0.72rem', color: '#6B6B78', lineHeight: 1.5 }}>
            {isLiveSupabase
              ? 'Real-time Postgres DB active.'
              : 'Local cache active. Run SQL setup script in Supabase for live DB.'}
          </p>
        </div>

        {/* Footer Navigation & Logout */}
        <div className="admin-sidebar-footer">
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="admin-sidebar-link"
            title="Open Public Site in New Tab"
          >
            <ExternalLink size={15} />
            <span>View Site</span>
          </Link>

          <button
            onClick={handleLogout}
            className="admin-logout-btn"
          >
            <LogOut size={14} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="admin-main-wrapper">
        {/* Top Header Bar */}
        <header className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', fontWeight: 600, color: '#A3A3AD', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Administration Dashboard
            </span>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#E8B84B' }} />
            <span style={{ fontSize: '0.78rem', color: '#E4E4E8', fontFamily: 'monospace' }}>
              sudhirbaghel963@email.com
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '9999px', backgroundColor: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.3)', color: '#34D399', fontSize: '0.75rem', fontFamily: 'var(--font-display)' }}>
              <ShieldCheck size={14} />
              <span>Session Active</span>
            </div>
            <button
              onClick={handleLogout}
              className="admin-logout-btn"
            >
              <LogOut size={14} />
              <span>Log Out</span>
            </button>
          </div>
        </header>

        {/* Page Content Outlet */}
        <main className="admin-content-area">
          {children}
        </main>
      </div>
    </div>
  );
};
