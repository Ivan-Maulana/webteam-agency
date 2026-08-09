import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { HexagonLogo } from './HexagonLogo';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const isEn = language === 'EN';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 1800);
    }, 1000);
  };

  const handleSocialLogin = (provider: string) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 1800);
    }, 900);
  };

  return (
    <div className="login-modal-overlay" onClick={onClose}>
      <div
        className="login-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button type="button" className="login-modal-close" onClick={onClose} aria-label="Close modal">
          <i className="ri-close-line" />
        </button>

        {isSuccess ? (
          <div className="login-success-view">
            <div className="login-success-icon">
              <i className="ri-checkbox-circle-fill" />
            </div>
            <h3>{isEn ? 'Login Successful!' : 'Login Demo Berhasil!'}</h3>
            <p>
              {isEn
                ? 'Welcome back to Webteam Dashboard.'
                : 'Selamat datang kembali di Dashboard Webteam Agency.'}
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="login-modal-header">
              <div className="login-brand-icon">
                <HexagonLogo size={24} color="#ffffff" strokeWidth={46} />
              </div>
              <h2>{isEn ? 'Sign in to Webteam' : 'Masuk ke Webteam'}</h2>
              <p>{isEn ? 'Access your dashboard & managed services' : 'Akses dashboard & kelola layanan website Anda'}</p>
            </div>

            {/* Social Login Mockups */}
            <div className="login-social-group">
              <button
                type="button"
                className="login-social-btn"
                onClick={() => handleSocialLogin('Google')}
              >
                <i className="ri-google-fill" />
                <span>Google</span>
              </button>
              <button
                type="button"
                className="login-social-btn"
                onClick={() => handleSocialLogin('GitHub')}
              >
                <i className="ri-github-fill" />
                <span>GitHub</span>
              </button>
            </div>

            {/* Divider */}
            <div className="login-divider">
              <span>{isEn ? 'or with email' : 'atau gunakan email'}</span>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="login-form">
              <div className="login-input-group">
                <label htmlFor="loginEmail">{isEn ? 'Email Address' : 'Alamat Email'}</label>
                <div className="input-with-icon">
                  <i className="ri-mail-line" />
                  <input
                    id="loginEmail"
                    type="email"
                    required
                    placeholder={isEn ? 'name@company.com' : 'nama@perusahaan.com'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="login-input-group">
                <div className="login-label-row">
                  <label htmlFor="loginPassword">{isEn ? 'Password' : 'Kata Sandi'}</label>
                  <a href="#forgot" className="forgot-link" onClick={(e) => e.preventDefault()}>
                    {isEn ? 'Forgot?' : 'Lupa Password?'}
                  </a>
                </div>
                <div className="input-with-icon">
                  <i className="ri-lock-2-line" />
                  <input
                    id="loginPassword"
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className="login-options-row">
                <label className="remember-checkbox">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>{isEn ? 'Remember me' : 'Ingat saya'}</span>
                </label>
              </div>

              <button
                type="submit"
                className={`login-submit-btn ${isSubmitting ? 'loading' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span>{isEn ? 'Signing in...' : 'Memproses...'}</span>
                ) : (
                  <>
                    <span>{isEn ? 'Sign In' : 'Masuk Akun'}</span>
                    <i className="ri-arrow-right-line" />
                  </>
                )}
              </button>
            </form>

            <div className="login-modal-footer">
              <span>{isEn ? "Don't have an account?" : 'Belum punya akun?'}</span>{' '}
              <a href="#register" className="register-link" onClick={(e) => e.preventDefault()}>
                {isEn ? 'Create account' : 'Daftar Gratis'}
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
