import React, { useState, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { supabase, isLiveSupabase } from '../../lib/supabaseClient';

export const AdminGuard = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let mounted = true;

    const checkAuth = async () => {
      // 1. Check offline/demo override first
      const mockAuth = localStorage.getItem('epicstudio_admin_mock_session');
      if (mockAuth === 'active') {
        if (mounted) {
          setAuthenticated(true);
          setLoading(false);
        }
        return;
      }

      // 2. Check live Supabase session if configured
      if (isLiveSupabase) {
        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (mounted) {
            setAuthenticated(!!session);
            setLoading(false);
          }
          return;
        } catch (_e) {
          console.warn('Supabase auth session check failed');
        }
      }

      if (mounted) {
        setAuthenticated(false);
        setLoading(false);
      }
    };

    checkAuth();

    // Listen for auth state changes if live Supabase is active
    let subscription = null;
    if (isLiveSupabase) {
      try {
        const { data } = supabase.auth.onAuthStateChange((_event, session) => {
          if (mounted) {
            if (session) {
              setAuthenticated(true);
            } else {
              const mock = localStorage.getItem('epicstudio_admin_mock_session');
              setAuthenticated(mock === 'active');
            }
          }
        });
        subscription = data?.subscription;
      } catch (_e) {}
    }

    return () => {
      mounted = false;
      if (subscription) subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <div className="admin-loading-screen" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0A0A0D' }}>
        <div className="flex flex-col items-center gap-4">
          <div className="spinner-gold" style={{ width: '40px', height: '40px', border: '3px solid rgba(232, 184, 75, 0.2)', borderTopColor: '#E8B84B', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
          <span className="font-display text-gold tracking-widest text-sm">VERIFYING ADMIN ACCESS...</span>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};
