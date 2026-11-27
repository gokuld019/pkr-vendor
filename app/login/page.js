'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { useApp } from '@/lib/AppContext';

const API_BASE = 'https://vendorbackend.pkrestates.com/api';

export default function LoginExistingPage() {
  const router = useRouter();
  const { state, login } = useApp();
  const [mobile, setMobile] = useState('');
  const [pass, setPass] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  // If already logged in, send to dashboard
  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('zetsap_token') : null;
    if (token || state.user) router.replace('/dashboard/home');
  }, []);

  const handleLogin = async () => {
    const cleanMobile = mobile.replace(/\D/g, '');
    if (!cleanMobile || cleanMobile.length < 8) {
      setErr('Enter a valid mobile number');
      return;
    }
    if (!pass.trim()) {
      setErr('Enter your password');
      return;
    }
    setErr('');
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ mobile: cleanMobile, password: pass }),
      });
      const data = await res.json();

      if (!res.ok) {
        setErr(data.message || 'Invalid mobile number or password.');
        setLoading(false);
        return;
      }

      localStorage.setItem('zetsap_token', data.access_token);
      localStorage.setItem('zetsap_user', JSON.stringify(data.user));
      localStorage.setItem('zetsap_company', JSON.stringify(data.company));
      localStorage.setItem('zetsap_role', JSON.stringify(data.role));

      login({
        mobile: cleanMobile,
        username: data.user?.email || cleanMobile,
        name: data.user?.name,
        email: data.user?.email,
        role: data.role,
        token: data.access_token,
        user: data.user,
        company: data.company,
      });

      router.replace('/dashboard/home');
    } catch (e) {
      setErr('Network error. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="login-page-wrap">
      {/* Left — illustration (No logo here anymore) */}
      <div className="login-left">
        <div className="left-content">
          <img
            src="/login-illustration.png"
            alt="Invoice Illustration"
            style={{ width: '100%', maxWidth: 420, objectFit: 'contain', borderRadius: 16, mixBlendMode: 'multiply' }}
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
          <div style={{ marginTop: 24 }}>
            <h2 style={{ fontWeight: 800, fontSize: 26, color: '#0B2B5B', marginBottom: 10 }}>
              Create Invoices in 10 Seconds
            </h2>
            <p style={{ color: '#6b7280', fontSize: 14, lineHeight: 1.8, maxWidth: 360, margin: '0 auto' }}>
              Generate professional GST invoices, manage expenses, track customers — all in one place.
              Trusted by 20 Lakh+ businesses.
            </p>
          </div>
        </div>
      </div>

      {/* Right — form */}
      <div className="login-right">
        <div className="login-form-card">
          
          {/* Logo placed directly above the Welcome text */}
          <div className="logo-wrapper">
            <img 
              src="/pkr-logo.png" 
              alt="Zetsap Logo" 
              className="form-logo"
              onError={(e) => (e.currentTarget.style.display = 'none')} 
            />
          </div>

          <h2 className="login-title">Welcome back!</h2>
          <p className="login-sub">Sign in with your mobile number and password</p>

          <div style={{ marginBottom: 20 }}>
            <label className="form-label">MOBILE NUMBER</label>
            <input
              className="form-input"
              placeholder="10-digit mobile number"
              type="tel"
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value.replace(/\D/g, '').slice(0, 15));
                setErr('');
              }}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              autoFocus
              inputMode="numeric"
            />
          </div>

          <div style={{ marginBottom: 24 }}>
            <label className="form-label">PASSWORD</label>
            <div style={{ position: 'relative' }}>
              <input
                className="form-input"
                style={{ paddingRight: 44, letterSpacing: pass ? '2px' : 'normal' }}
                type={showPw ? 'text' : 'password'}
                placeholder="Your password"
                value={pass}
                onChange={(e) => { setPass(e.target.value); setErr(''); }}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              />
              <button
                type="button"
                onClick={() => setShowPw((p) => !p)}
                style={{
                  position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af',
                  display: 'flex', padding: 0,
                }}
              >
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {err && (
              <p style={{ color: '#dc2626', fontSize: 12, marginTop: 6, lineHeight: 1.4 }}>
                {err}
              </p>
            )}
          </div>

          <button
            onClick={handleLogin}
            disabled={loading}
            style={{
              width: '100%', padding: '14px', 
              background: '#0B2B5B', 
              border: 'none',
              borderRadius: 8, color: '#fff', fontSize: 15, fontWeight: 700,
              cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: 'Inter,sans-serif', display: 'flex',
              alignItems: 'center', justifyContent: 'center', gap: 8,
              opacity: loading ? 0.75 : 1, transition: 'all 0.15s',
            }}
          >
            {loading ? (
              <span style={{
                width: 18, height: 18, border: '2px solid rgba(255,255,255,0.35)',
                borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block',
                animation: 'spin 0.8s linear infinite',
              }} />
            ) : 'Sign In →'}
          </button>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 13.5, color: '#6b7280' }}>
            New here?{' '}
            <button
              onClick={() => router.push('/')}
              style={{
                background: 'none', border: 'none', 
                color: '#0B2B5B', 
                fontWeight: 700,
                cursor: 'pointer', fontFamily: 'Inter,sans-serif', fontSize: 13.5,
                textDecoration: 'underline',
              }}
            >
              Register
            </button>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }

        * { box-sizing: border-box; }
        
        .login-page-wrap { 
          min-height: 100vh; 
          display: flex; 
          background: #ffffff; 
          margin: 0;
          padding: 0;
        }
        
        .login-left {
          flex: 1; 
          display: flex; 
          align-items: center; 
          justify-content: center;
          padding: 48px 32px; 
          background: #fafbfc;
        }

        .left-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          max-width: 480px;
        }
        
        .login-right {
          display: flex; 
          align-items: center; 
          justify-content: center;
          padding: 40px; 
          flex: 0 0 500px; 
          background: #f4f7fb; 
          box-shadow: -1px 0 0 #e2e8f0; 
        }
        
        .login-form-card { 
          width: 100%; 
          max-width: 380px; 
        }

        .logo-wrapper {
          margin-bottom: 24px;
        }

        .form-logo {
          height: 60px;
          object-fit: contain;
        }
        
        .login-title { 
          font-weight: 800; 
          font-size: 28px; 
          color: #111827; 
          margin-bottom: 8px; 
          letter-spacing: -0.5px;
        }
        
        .login-sub { 
          color: #6b7280; 
          font-size: 14px; 
          margin-bottom: 32px; 
          line-height: 1.5; 
        }
        
        .form-label {
          font-size: 11px; 
          font-weight: 700; 
          color: #374151;
          display: block; 
          margin-bottom: 8px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        
        .form-input {
          width: 100%; 
          padding: 12px 14px; 
          border: 1.5px solid #d1d5db;
          border-radius: 6px; 
          font-size: 14px; 
          font-family: Inter,sans-serif;
          outline: none; 
          background: #fff;
          transition: border-color 0.2s;
        }
        
        .form-input:focus { 
          border-color: #0B2B5B; 
          box-shadow: 0 0 0 3px rgba(11, 43, 91, 0.1); 
        }

        /* Mobile view */
        @media (max-width: 900px) {
          .login-left { display: none !important; }
          .login-right { 
            flex: 1 !important; 
            box-shadow: none !important; 
            max-width: 100% !important; 
            padding: 24px !important;
          }
          .login-page-wrap { background: #f4f7fb; }
        }
        @media (max-width: 480px) {
          .login-title { font-size: 24px !important; }
          .login-sub { font-size: 13px !important; }
        }
      `}</style>
    </div>
  );
}