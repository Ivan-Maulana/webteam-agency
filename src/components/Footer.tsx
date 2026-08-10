import React from 'react';
import { HexagonLogo } from './HexagonLogo';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#beranda" className="brand-logo footer-brand-logo">
              <span className="brand-logo-card">
                <span className="logo-icon">
                  <HexagonLogo size={22} color="#FFFFFF" strokeWidth={46} />
                </span>
                <span className="brand-text">Webteam<span className="dot">.</span></span>
              </span>
            </a>
            <p className="footer-brand-desc">
              {t.footer.brandDesc}
            </p>

            <div className="footer-socials">
              <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className="social-btn" aria-label="WhatsApp">
                <i className="ri-whatsapp-line"></i>
              </a>
              <a href="mailto:halo@webteam.id" className="social-btn" aria-label="Email">
                <i className="ri-mail-line"></i>
              </a>
              <a href="#" className="social-btn" aria-label="Instagram">
                <i className="ri-instagram-line"></i>
              </a>
              <a href="#" className="social-btn" aria-label="LinkedIn">
                <i className="ri-linkedin-fill"></i>
              </a>
            </div>

            {/* Compact Nav Links for Mobile */}
            <div className="footer-mobile-nav">
              {t.footer.navLinks.map((link, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <span className="mobile-nav-dot">•</span>}
                  <a href={link.href}>{link.label}</a>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="footer-links-grid">
            <div className="footer-col">
              <h4 className="footer-col-title">{t.footer.navTitle}</h4>
              <ul className="footer-links-list">
                {t.footer.navLinks.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">{t.footer.servicesTitle}</h4>
              <ul className="footer-links-list">
                {t.footer.servicesLinks.map((service, idx) => (
                  <li key={idx}>
                    <a href="#">{service}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">{t.footer.contactTitle}</h4>
              <ul className="footer-contact-list">
                <li>
                  <i className="ri-whatsapp-line contact-icon"></i>
                  <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer">
                    +62 812-3456-7890
                  </a>
                </li>
                <li>
                  <i className="ri-mail-line contact-icon"></i>
                  <a href="mailto:halo@webteam.id">
                    halo@webteam.id
                  </a>
                </li>
                <li>
                  <i className="ri-map-pin-line contact-icon"></i>
                  <span>Jakarta &amp; Yogyakarta, Indonesia</span>
                </li>
                <li>
                  <i className="ri-time-line contact-icon"></i>
                  <span>Senin - Sabtu: 09.00 - 18.00 WIB</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-copy">
            <p>{t.footer.copyright}</p>
          </div>
          <div className="footer-bottom-links">
            <a href="#" className="bottom-link">{t.footer.privacy}</a>
            <span className="bottom-divider">•</span>
            <a href="#" className="bottom-link">{t.footer.terms}</a>
            <button onClick={scrollToTop} className="back-to-top-btn" aria-label={t.footer.backToTop}>
              <span>{t.footer.backToTop}</span>
              <i className="ri-arrow-up-line"></i>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};


