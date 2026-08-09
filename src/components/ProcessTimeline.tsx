import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface ProcessTimelineProps {
  onOpenConsultModal?: () => void;
}

export const ProcessTimeline: React.FC<ProcessTimelineProps> = ({ onOpenConsultModal }) => {
  const { t } = useLanguage();
  const steps = t.process.steps;

  return (
    <section className="process-timeline-section" id="proses">
      <div className="container">
        {/* Section Header */}
        <div className="process-header text-center">
          <h2 className="section-title">
            {t.process.title}
          </h2>
          <p className="section-subtitle">
            {t.process.subtitle}
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="timeline-wrapper">
          <div className="timeline-spine">
            <div className="timeline-spine-glow"></div>
          </div>

          <div className="timeline-items-grid">
            {steps.map((step, index) => {
              return (
                <div
                  key={index}
                  className="timeline-item item-right"
                >
                  {/* Center Node Badge */}
                  <div className="timeline-node">
                    <div className="node-circle">
                      <span className="node-number">{step.number}</span>
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="timeline-card">
                    <div className="card-step-badge">{step.stepBadge}</div>
                    <div className="card-top-row">
                      <div className="card-icon-box">
                        <i className={step.icon}></i>
                      </div>
                      <h3 className="card-title">{step.title}</h3>
                    </div>
                    <p className="card-description">{step.description}</p>
                    <div className="card-tags-row">
                      {step.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="timeline-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Action */}
        <div className="timeline-bottom-action text-center">
          <div className="action-box-inner">
            <h3 className="action-title">{t.process.bottomTitle}</h3>
            <p className="action-desc">{t.process.bottomDesc}</p>
            {onOpenConsultModal && (
              <button
                onClick={onOpenConsultModal}
                className="btn btn-accent btn-pill btn-lg timeline-cta-btn"
              >
                <span>{t.process.bottomCta}</span>
                <i className="ri-arrow-right-line"></i>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
