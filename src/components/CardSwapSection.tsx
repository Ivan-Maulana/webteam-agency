import React, { useState } from 'react';
import CardSwap, { Card } from './CardSwap';
import { CardSwapConfigState } from './ShapeGridControl';
import { useLanguage } from '../context/LanguageContext';

interface CardSwapSectionProps {
  config?: CardSwapConfigState;
}

export const CardSwapSection: React.FC<CardSwapSectionProps> = ({ config }) => {
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const { t } = useLanguage();

  const showcaseItems = t.cardSwap.showcaseItems;
  const activeItem = showcaseItems[activeCardIndex] || showcaseItems[0];

  const width = config?.width ?? 680;
  const height = config?.height ?? 470;
  const cardDistance = config?.cardDistance ?? 90;
  const verticalDistance = config?.verticalDistance ?? 0;
  const skewAmount = config?.skewAmount ?? 0;
  const delay = config?.delay ?? 2000;
  const pauseOnHover = config?.pauseOnHover ?? true;
  const easing = config?.easing ?? 'linear';

  return (
    <section className="card-swap-standalone-section" id="portofolio">
      <div className="container">
        {/* React Bits Showcase Container Box with Webteam Portfolio Gallery */}
        <div className="card-swap-bits-container">
          {/* Left Text */}
          <div className="card-swap-bits-left">
            <h2 className="card-swap-bits-title">
              {t.cardSwap.title}
            </h2>
            <p className="card-swap-bits-subtitle">
              {t.cardSwap.subtitle}
            </p>

            {/* Dynamic Mockup Link Box synchronized with active card */}
            <div className="showcase-mockup-link-box" key={activeItem.id}>
              <div className="mockup-link-header">
                <span className="mockup-dot red"></span>
                <span className="mockup-dot yellow"></span>
                <span className="mockup-dot green"></span>
                <span className="mockup-link-label">{t.cardSwap.previewLabel}</span>
              </div>
              <div className="mockup-url-bar">
                <i className="ri-global-line mockup-icon"></i>
                <span className="mockup-url-text">{activeItem.demoUrl.replace(/^https?:\/\//, '')}</span>
                <a
                  href={activeItem.demoUrl.startsWith('http') ? activeItem.demoUrl : `https://${activeItem.demoUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mockup-visit-btn"
                  title={`Live Demo ${activeItem.subtitle}`}
                >
                  <span>{t.cardSwap.openDemo}</span>
                  <i className="ri-arrow-right-up-line"></i>
                </a>
              </div>
            </div>
          </div>

          {/* React Bits CardSwap populated dynamically with Portfolio Data */}
          <CardSwap
            width={width}
            height={height}
            cardDistance={cardDistance}
            verticalDistance={verticalDistance}
            skewAmount={skewAmount}
            delay={delay}
            pauseOnHover={pauseOnHover}
            easing={easing}
            onCardSwap={(idx) => setActiveCardIndex(idx)}
          >
            {showcaseItems.map((item) => (
              <Card key={item.id}>
                <div className="card-bits-inner">
                  <div className="card-bits-header">
                    <span>{item.headerTag}</span>
                    <span className="basic-plan-tag-badge">Basic Plan</span>
                  </div>
                  <div className="card-bits-body">
                    <img src={item.image} alt={item.subtitle} />
                    <div className="card-bits-overlay">
                      <h4>{item.subtitle}</h4>
                      <p>{item.title}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </CardSwap>
        </div>
      </div>
    </section>
  );
};
