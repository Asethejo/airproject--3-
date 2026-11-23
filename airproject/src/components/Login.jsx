import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser, registerUser } from '../services/api';
import { Wind, Mail, Lock, AlertCircle, ArrowRight, UserCheck, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';

export default function Login({ initialMode = 'login' }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, login } = useAuth();
  const [mode, setMode] = useState(initialMode); // 'login' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'signup') {
      if (!name || !email || !password) {
        setError(t('login.errorFields', 'Please fill in all fields.'));
        return;
      }
      setLoading(true);
      try {
        const response = await registerUser(name, email, password);
        if (response.success) {
          login(response.user);
        }
      } catch (err) {
        setError(err.message || t('login.errorCreate', 'Could not create your account.'));
      } finally {
        setLoading(false);
      }
      return;
    }

    if (!email || !password) {
      setError(t('login.errorFields', 'Please fill in all fields.'));
      return;
    }

    setLoading(true);
    try {
      const response = await loginUser(email, password);
      if (response.success) {
        login(response.user);
      }
    } catch (err) {
      setError(err.message || t('login.errorLogin', 'Login failed. Please check your credentials.'));
    } finally {
      setLoading(false);
    }
  };

  const handleGuestBypass = () => {
    login({
      email: 'guest@airindx.in',
      name: 'Guest Explorer',
      role: 'Guest'
    });
  };

  return (
    <div className="login-viewport">
      <div className="login-ambient-glow-1"></div>
      <div className="login-ambient-glow-2"></div>
      
      <div className="login-container-card glass-card">
        <div className="login-header">
          <div className="login-logo-wrapper">
            <Wind className="login-logo-icon animate-spin-slow" size={24} />
          </div>
          <h1 className="login-brand">AirIndx <span className="login-brand-accent">India</span></h1>
          <p className="login-tagline">{t('login.tagline', 'Access India\'s premier air quality monitoring network')}</p>
        </div>

        <div className="login-mode-switch">
          <Link
            to="/login"
            className={mode === 'login' ? 'active' : ''}
          >
            {t('login.signIn', 'Sign In')}
          </Link>
          <Link
            to="/signup"
            className={mode === 'signup' ? 'active' : ''}
          >
            {t('login.createAccount', 'Create Account')}
          </Link>
        </div>

        {error && (
          <div className="login-error-box">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          {mode === 'signup' && (
            <div className="login-input-group">
              <label className="login-input-label">{t('login.fullName', 'Full Name')}</label>
              <div className="login-input-wrapper">
                <User className="login-input-icon" size={16} />
                <input
                  type="text"
                  className="login-input-field"
                  placeholder="Ananya Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </div>
            </div>
          )}
          <div className="login-input-group">
            <label className="login-input-label">{t('login.email', 'Email Address')}</label>
            <div className="login-input-wrapper">
              <Mail className="login-input-icon" size={16} />
              <input
                type="email"
                className="login-input-field"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
          </div>

          <div className="login-input-group">
            <div className="login-label-row">
              <label className="login-input-label">{t('login.password', 'Password')}</label>
              <a href="#forgot" className="login-forgot-link">{t('login.forgot', 'Forgot Password?')}</a>
            </div>
            <div className="login-input-wrapper">
              <Lock className="login-input-icon" size={16} />
              <input
                type="password"
                className="login-input-field"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>
          </div>

          <div className="login-form-options">
            <label className="login-remember-checkbox">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span className="checkbox-custom"></span>
              <span>{t('login.remember', 'Remember this device')}</span>
            </label>
          </div>

          <button type="submit" className="btn-login-submit" disabled={loading}>
            {loading ? (
              <span className="spinner-small"></span>
            ) : (
              <>
                <span>{mode === 'signup' ? t('login.createAccount', 'Create Account') : t('login.signIn', 'Sign In')}</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        <div className="login-divider-row">
          <span className="line"></span>
          <span className="text">{t('login.orConnect', 'or connect with')}</span>
          <span className="line"></span>
        </div>

        <div className="login-oauth-grid">
          <button className="oauth-btn" onClick={handleGuestBypass}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.579-7.859-8s3.529-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l3.227-3.11C18.281 1.745 15.566 1 12.24 1C6.01 1 1 5.925 1 12s5.01 11 11.24 11c6.5 0 10.82-4.51 10.82-11 0-.74-.08-1.3-.18-1.715h-10.64z"/></svg>
            <span>{t('login.google', 'Google')}</span>
          </button>
          <button className="oauth-btn" onClick={handleGuestBypass}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.2.67-2.92 1.49-.62.71-1.16 1.85-1.01 2.96 1.12.09 2.27-.58 2.94-1.39z"/></svg>
            <span>{t('login.apple', 'Apple')}</span>
          </button>
        </div>

        <div className="login-footer">
          <button className="login-guest-btn" onClick={handleGuestBypass}>
            <UserCheck size={14} />
            <span>{t('login.guest', 'Continue as Guest')}</span>
          </button>
          <p className="signup-callout">
            {mode === 'login' ? (
              <>{t('login.noAccount', 'Don\'t have an account?')} <Link to="/signup">{t('login.createAccount', 'Create account')}</Link></>
            ) : (
              <>{t('login.hasAccount', 'Already have an account?')} <Link to="/login">{t('login.signIn', 'Sign in')}</Link></>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
