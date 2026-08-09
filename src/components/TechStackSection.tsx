import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

export const TechStackSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  const techStack = t.techStack;

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.agency-tech-card');
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 35, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: cardsRef.current,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
            }
          );
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="agency-tech-section" id="teknologi" ref={sectionRef}>
      <div className="container">
        <div className="agency-tech-header text-center">
          <span className="badge-pill-light tech-section-badge">
            <i className="ri-cpu-line"></i> {techStack.badge}
          </span>
          <h2 className="agency-tech-title">{techStack.title}</h2>
          <p className="agency-tech-subtitle">{techStack.subtitle}</p>
        </div>

        <div className="agency-tech-grid" ref={cardsRef}>
          {techStack.items.map((item) => (
            <div key={item.id} className="agency-tech-card">
              <div className="tech-card-logo-box">
                <img
                  src={item.logo}
                  alt={item.name}
                  className={`agency-tech-logo ${item.logoClass || ''}`}
                />
              </div>
              <div className="tech-card-content">
                <h3 className="tech-card-name">{item.name}</h3>
                <span className="tech-card-category">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
