import React, { useState, useEffect } from 'react';
import { HexagonLogo } from './HexagonLogo';
import { useLanguage } from '../context/LanguageContext';
import { LoginModal } from './LoginModal';

interface NavbarProps {
  onOpenConsultModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');
  const [copied, setCopied] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const isEn = language === 'EN';

  const handleCopyCoupon = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(t.navbar.couponCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const sections = document.querySelectorAll('main section, main header, section[id]');
      const scrollPosition = window.scrollY + 200;

      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        const sectionHeight = (section as HTMLElement).clientHeight;
        const id = section.getAttribute('id');

        if (id && scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? 'scrolled' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        {/* Top Mini Navbar (#09090B) */}
        <div className="top-navbar">
          <div className="container top-navbar-container">
            {/* Left Side: Running Promotion Banner (Seamless Wide Gap Marquee) */}
            <div className="top-navbar-promo-wrapper">
              <div className="top-navbar-promo-track seamless-loop">
                {[1, 2, 3, 4].map((key) => (
                  <div key={key} className="promo-item wide-gap">
                    <span className="promo-text">{t.navbar.promoText}</span>
                    <span className="promo-coupon-group">
                      <span className="promo-coupon-label">{t.navbar.couponLabel}</span>
                      <button
                        type="button"
                        className={`promo-coupon-code ${copied ? 'copied' : ''}`}
                        onClick={handleCopyCoupon}
                        title={copied ? t.navbar.copiedText : 'Klik untuk menyalin kode'}
                      >
                        <span className="code-text">{t.navbar.couponCode}</span>
                        <i className={copied ? 'ri-check-line' : 'ri-file-copy-line'}></i>
                        {copied && <span className="copied-tooltip">{t.navbar.copiedText}</span>}
                      </button>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side: Standard Language Text Selector */}
            <div className="top-navbar-right">
              <span className="top-nav-text">{t.navbar.languageLabel}</span>
              <button
                type="button"
                className={`top-nav-lang-text ${language === 'ID' ? 'active' : ''}`}
                onClick={() => setLanguage('ID')}
              >
                ID
              </button>
              <span className="top-nav-divider">|</span>
              <button
                type="button"
                className={`top-nav-lang-text ${language === 'EN' ? 'active' : ''}`}
                onClick={() => setLanguage('EN')}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        {/* Main Navigation Header */}
        <div className="container header-container">
          <a href="#beranda" className="brand-logo" onClick={handleNavClick}>
            <span className="brand-logo-card">
              <span className="logo-icon">
                <HexagonLogo size={22} color="currentColor" strokeWidth={46} />
              </span>
              <span className="brand-text">Webteam<span className="dot">.</span></span>
            </span>
          </a>

          <nav className={`nav-links ${mobileOpen ? 'active' : ''}`} id="navLinks">
            <a
              href="#proses"
              className={`nav-item ${activeSection === 'proses' ? 'active' : ''}`}
              onClick={handleNavClick}
            >
              {t.navbar.navProcess}
            </a>
            <a
              href="#keunggulan"
              className={`nav-item ${activeSection === 'keunggulan' ? 'active' : ''}`}
              onClick={handleNavClick}
            >
              {t.navbar.navFeatures}
            </a>
            <a
              href="#pricing"
              className={`nav-item ${activeSection === 'pricing' ? 'active' : ''}`}
              onClick={handleNavClick}
            >
              {t.navbar.navPricing}
            </a>
            <a
              href="#portofolio"
              className={`nav-item ${activeSection === 'portofolio' ? 'active' : ''}`}
              onClick={handleNavClick}
            >
              {t.navbar.navPortfolio}
            </a>
            <a
              href="#faq"
              className={`nav-item ${activeSection === 'faq' ? 'active' : ''}`}
              onClick={handleNavClick}
            >
              {t.navbar.navFaq}
            </a>

            {/* Login button inside Mobile Burger Menu */}
            <button
              type="button"
              className="nav-login-btn mobile-nav-login"
              disabled
              title={isEn ? 'Fitur Login Sedang Nonaktif' : 'Fitur Login Sedang Nonaktif'}
            >
              <i className="ri-user-3-line" />
              <span>{isEn ? 'Login' : 'Masuk'}</span>
            </button>
          </nav>

          {/* Action Group at Far Right */}
          <div className="nav-actions">
            <button
              type="button"
              className="nav-login-btn desktop-nav-login"
              disabled
              title={isEn ? 'Fitur Login Sedang Nonaktif' : 'Fitur Login Sedang Nonaktif'}
            >
              <i className="ri-user-3-line" />
              <span>{isEn ? 'Login' : 'Masuk'}</span>
            </button>

            <button className="mobile-toggle" id="mobileToggle" aria-label="Menu" onClick={toggleMobileMenu}>
              <i className={mobileOpen ? 'ri-close-line' : 'ri-menu-3-line'}></i>
            </button>
          </div>
        </div>
      </header>

      {/* Login Mockup Modal */}
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </>
  );
};

