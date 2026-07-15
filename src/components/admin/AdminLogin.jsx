import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, ShieldCheck, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { supabase, isLiveSupabase } from '../../lib/supabaseClient';

export const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const fromRoute = location.state?.from?.pathname || '/admin';

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    // Quick offline / local testing login or admin credentials
    if (
      (email === 'sudhirbaghel963@email.com' && password === 'Sudhir#2005') ||
      (email === 'admin@epicstudio.in' && password === 'admin123')
    ) {
      localStorage.setItem('epicstudio_admin_mock_session', 'active');
      setSuccessMsg('Authentication successful! Redirecting to dashboard...');
      setTimeout(() => {
        navigate(fromRoute, { replace: true });
      }, 700);
      return;
    }

    if (isLiveSupabase) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (error) {
          // If remote Supabase auth fails (e.g., user not registered yet in Auth tab), check fallback
          if (email === 'sudhirbaghel963@email.com' && password === 'Sudhir#2005') {
            localStorage.setItem('epicstudio_admin_mock_session', 'active');
            setSuccessMsg('Admin credentials verified! Redirecting to dashboard...');
            setTimeout(() => {
              navigate(fromRoute, { replace: true });
            }, 700);
            return;
          }
          setErrorMsg(error.message || 'Invalid login credentials. Please check your email and password.');
          setLoading(false);
          return;
        }

        if (data?.session) {
          localStorage.removeItem('epicstudio_admin_mock_session');
          setSuccessMsg('Authenticated via Supabase! Redirecting...');
          setTimeout(() => {
            navigate(fromRoute, { replace: true });
          }, 700);
          return;
        }
      } catch (err) {
        console.error(err);
        setErrorMsg('Could not reach remote Supabase server. Try the offline/demo login or check your network.');
        setLoading(false);
        return;
      }
    } else {
      setErrorMsg('Live Supabase URL not configured in .env.local yet. Use sudhirbaghel963@email.com / Sudhir#2005 for local CMS testing.');
      setLoading(false);
    }
  };

  const handleQuickDemoLogin = () => {
    setEmail('sudhirbaghel963@email.com');
    setPassword('Sudhir#2005');
    localStorage.setItem('epicstudio_admin_mock_session', 'active');
    setSuccessMsg('Entering Admin Dashboard as Sudhir Baghel...');
    setTimeout(() => {
      navigate(fromRoute, { replace: true });
    }, 500);
  };

  return (
    <div className="admin-login-page" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-base)', padding: '24px' }}>
      <div className="admin-login-card card-surface" style={{ width: '100%', maxWidth: '440px', padding: '36px', borderRadius: '16px', border: '1px solid var(--border-color)', boxShadow: '0 24px 64px rgba(0,0,0,0.8)' }}>
        {/* Header Icon */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="login-icon-badge mb-4" style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(232, 184, 75, 0.12)', border: '1px solid rgba(232, 184, 75, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#E8B84B' }}>
            <Lock size={26} />
          </div>
          <span className="font-display text-xs tracking-widest text-gold uppercase font-semibold mb-1">EpicStudio CMS</span>
          <h1 className="font-display text-2xl font-bold text-white">Authorized Admin Portal</h1>
          <p className="text-body text-sm mt-1 text-secondary">
            Sign in to manage portfolio projects and blog posts.
          </p>
        </div>

        {/* Status Alerts */}
        {errorMsg && (
          <div className="login-alert-error p-3.5 mb-6 rounded-lg bg-red-950/40 border border-red-500/40 flex items-start gap-3 text-red-200 text-sm">
            <AlertCircle size={18} className="text-red-400 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="login-alert-success p-3.5 mb-6 rounded-lg bg-emerald-950/40 border border-emerald-500/40 flex items-start gap-3 text-emerald-200 text-sm">
            <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2 font-display">
              Admin Email
            </label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="sudhirbaghel963@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-surface border border-border rounded-lg py-3 pl-11 pr-4 text-white placeholder:text-muted focus:border-gold focus:outline-none transition-colors text-sm"
              />
              <Mail size={18} className="absolute left-3.5 top-3.5 text-muted" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2 font-display">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-surface border border-border rounded-lg py-3 pl-11 pr-4 text-white placeholder:text-muted focus:border-gold focus:outline-none transition-colors text-sm"
              />
              <Lock size={18} className="absolute left-3.5 top-3.5 text-muted" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-pill-gold w-full justify-center py-3.5 mt-2 font-display text-sm font-semibold tracking-wide"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In to Admin Panel'}</span>
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        {/* Local Dev / Quick Demo Bypass Button */}
        <div className="mt-8 pt-6 border-t border-border/60 text-center">
          <span className="text-xs text-muted block mb-2 font-display uppercase tracking-wider">
            Testing / Local CMS Access
          </span>
          <button
            type="button"
            onClick={handleQuickDemoLogin}
            className="w-full py-2.5 px-4 rounded-lg bg-surface/80 hover:bg-surface border border-border/80 hover:border-gold/50 text-secondary hover:text-gold text-xs font-medium transition-all flex items-center justify-center gap-2"
          >
            <ShieldCheck size={16} className="text-gold" />
            <span>Quick Admin Login (sudhirbaghel963@email.com / Sudhir#2005)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
