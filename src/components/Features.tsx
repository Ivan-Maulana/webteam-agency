import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Features: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  const handleCardClick = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="dark-feature-section" id="keunggulan">
      <div className="container">
        <div className="dark-card-wrapper" data-gsap="scale-up">
          <div className="dark-card-grid">
            <div className="dark-header-col">
              <h2 className="dark-section-title">
                {t.features.title}
              </h2>
            </div>

            <div className="dark-features-grid">
              {t.features.items.map((item, idx) => (
                <div
                  key={idx}
                  className={`feature-item ${activeIndex === idx ? 'active' : ''}`}
                  onClick={() => handleCardClick(idx)}
                  tabIndex={0}
                >
                  <div className="feature-icon">
                    <i className={item.icon}></i>
                  </div>
                  <h3 className="feature-title">{item.title}</h3>
                  <p className="feature-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
