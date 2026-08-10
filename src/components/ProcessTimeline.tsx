import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

interface ProcessTimelineProps {
  onOpenConsultModal?: () => void;
}

export const ProcessTimeline: React.FC<ProcessTimelineProps> = ({ onOpenConsultModal }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineProgressRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const steps = t.process.steps;

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Path Connect Line Scrub Animation
      if (lineProgressRef.current) {
        gsap.fromTo(
          lineProgressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-items-grid',
              start: 'top 75%',
              end: 'bottom 45%',
              scrub: 0.5,
            },
          }
        );
      }

      // 2. Individual Step Item Path Connection Animation
      const items = sectionRef.current?.querySelectorAll('.timeline-item');
      if (items && items.length > 0) {
        items.forEach((item) => {
          const circle = item.querySelector('.node-circle');
          const connector = item.querySelector('.timeline-connector');
          const card = item.querySelector('.timeline-card');

          // ScrollTrigger for each node connection
          ScrollTrigger.create({
            trigger: item,
            start: 'top 75%',
            onEnter: () => {
              circle?.classList.add('connected');
            },
            onLeaveBack: () => {
              circle?.classList.remove('connected');
            },
          });

          if (circle) {
            gsap.fromTo(
              circle,
              { scale: 0.4, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.5,
                ease: 'back.out(1.8)',
                scrollTrigger: {
                  trigger: item,
                  start: 'top 78%',
                  toggleActions: 'play none none reverse',
                },
              }
            );
          }

          if (card) {
            gsap.fromTo(
              card,
              { y: 35, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                delay: 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: item,
                  start: 'top 78%',
                  toggleActions: 'play none none reverse',
                },
              }
            );
          }
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="process-timeline-section" id="proses" ref={sectionRef}>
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
            <div className="timeline-line-progress" ref={lineProgressRef}></div>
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
