import React, { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface PersonalWorkProps {
  onOpenPreview: (title: string, demoUrl: string) => void;
}

export const PersonalWork: React.FC<PersonalWorkProps> = ({ onOpenPreview }) => {
  const { t } = useLanguage();
  const sliderRef = useRef<HTMLDivElement>(null);

  const personalData = t.personalWork;
  const items = personalData.items || [];

  const handleScrollLeft = () => {
    if (sliderRef.current) {
      const scrollAmount = window.innerWidth <= 768 ? 310 : 540;
      sliderRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  const handleScrollRight = () => {
    if (sliderRef.current) {
      const scrollAmount = window.innerWidth <= 768 ? 310 : 540;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleCardClick = (title: string, demoUrl: string) => {
    const isMobile =
      window.innerWidth <= 768 ||
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    if (isMobile) {
      // In-app routing directly to the project page on mobile
      window.location.href = demoUrl;
    } else {
      // Desktop: Open interactive preview modal
      onOpenPreview(title, demoUrl);
    }
  };

  return (
    <section className="personal-work-section" id="personal-work">
      <div className="container">
        {/* Section Header */}
        <div className="personal-work-header">
          <div className="personal-work-header-left">
            <h2 className="personal-work-title">{personalData.title}</h2>
            <p className="personal-work-subtitle">{personalData.subtitle}</p>
          </div>

          {/* Slider Navigation Arrows */}
          <div className="personal-work-controls">
            <button
              className="slider-nav-btn prev-btn"
              onClick={handleScrollLeft}
              aria-label="Proyek Sebelumnya"
            >
              <i className="ri-arrow-left-s-line"></i>
            </button>
            <button
              className="slider-nav-btn next-btn"
              onClick={handleScrollRight}
              aria-label="Proyek Selanjutnya"
            >
              <i className="ri-arrow-right-s-line"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Horizontal Slider Track Container */}
      <div className="personal-work-slider-wrapper">
        <div className="personal-work-slider-track" ref={sliderRef}>
          {items.map((item) => (
            <div
              key={item.id}
              className="personal-work-card"
              onClick={() => handleCardClick(item.title, item.demoUrl)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick(item.title, item.demoUrl);
                }
              }}
            >
              {/* Thumbnail Media Box - Rectangular Card Image Only */}
              <div className="personal-card-media">
                <img src={item.image} alt={item.title} loading="lazy" />

                {/* Dark Gradient Overlay with Title & Actions */}
                <div className="personal-card-overlay">
                  <div className="personal-card-hover-content">
                    <h3 className="personal-card-hover-title">{item.title}</h3>
                    <div className="personal-card-hover-actions">
                      <span className="personal-card-plan-badge">{item.planBadge || 'Plus Plan'}</span>
                      <div className="personal-card-hover-btn">
                        <i className="ri-play-circle-line"></i>
                        <span>{personalData.openDemo}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
