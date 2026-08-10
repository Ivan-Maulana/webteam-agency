import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface BrandCollaborationProps {
  onOpenConsultModal?: () => void;
}

export const BrandCollaboration: React.FC<BrandCollaborationProps> = () => {
  const { language } = useLanguage();

  return (
    <section className="our-clients-section" id="clients">
      <div className="container">
        <div className="our-clients-header text-center">
          <h2 className="section-title our-clients-title">
            {language === 'ID' ? 'Klien Kami' : 'Our Client'}
          </h2>
          <a
            href="https://noblegamebox.com"
            target="_blank"
            rel="noopener noreferrer"
            className="client-website-link"
          >
            <span>noblegamebox.com</span>
            <i className="ri-arrow-right-up-line"></i>
          </a>
        </div>

        <div className="our-clients-single-display">
          <img
            src="/Client/Noble Game White.webp"
            alt="Noble Game Logo"
            className="client-single-logo-img"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

