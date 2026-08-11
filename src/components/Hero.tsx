import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GlobeCdn } from './GlobeCdn';
import { FreeFontConfigState } from './ShapeGridControl';
import { useLanguage } from '../context/LanguageContext';
import { Features } from './Features';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onOpenConsultModal: () => void;
  fontConfig?: FreeFontConfigState;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultModal, fontConfig }) => {
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [isFade, setIsFade] = useState(false);
  const [activeLogoSet, setActiveLogoSet] = useState(0);
  const [isLogoFade, setIsLogoFade] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && (window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent))
  );
  const { t, language } = useLanguage();

  const mobileSectionRef = useRef<HTMLElement>(null);
  const mobileWordsRef = useRef<HTMLParagraphElement>(null);

  const reviews = t.hero.reviews;

  useEffect(() => {
    const timer = setInterval(() => {
      setIsFade(true);
      setTimeout(() => {
        setCurrentReviewIndex((prev) => (prev + 1) % reviews.length);
        setIsFade(false);
      }, 300);
    }, 4000);

    return () => clearInterval(timer);
  }, [reviews.length]);

  useEffect(() => {
    const logoTimer = setInterval(() => {
      setActiveLogoSet((prev) => (prev === 0 ? 1 : 0));
    }, 4000);

    return () => clearInterval(logoTimer);
  }, []);

  const logoSets = [
    {
      label: t.hero.partnerLabel || (language === 'ID' ? 'Teknologi & Engine AI Utama Kami:' : 'Powered by Industry-Leading AI:'),
      logos: [
        { src: '/Claude_Logo_2023.webp', alt: 'Claude AI Logo', className: 'partner-logo-img claude-logo', title: 'Claude AI' },
        { src: '/moonshot-ai-logo-black.webp', alt: 'Moonshot AI Logo', className: 'partner-logo-img moonshot-logo', title: 'Moonshot AI' },
        { src: '/grok-logo-png_seeklogo-613403.png', alt: 'Grok Logo', className: 'partner-logo-img grok-logo', title: 'Grok AI' },
      ],
    },
    {
      label: language === 'ID' ? 'Infrastruktur & Engine Utama:' : 'Core Infrastructure & Engines:',
      logos: [
        { src: '/aws-logo.webp', alt: 'AWS Logo', className: 'partner-logo-img aws-logo', title: 'Amazon Web Services (AWS)' },
        { src: '/ChatGPT Image Aug 9, 2026, 10_09_44 AM.png', alt: 'Next.js Logo', className: 'partner-logo-img nextjs-logo', title: 'Next.js Framework' },
        { src: '/laravel-logo.webp', alt: 'Laravel Framework Logo', className: 'partner-logo-img laravel-logo', title: 'Laravel Framework' },
        { src: '/nodejs-logo.webp', alt: 'Node.js Logo', className: 'partner-logo-img nodejs-logo', title: 'Node.js Engine' },
      ],
    },
  ];

  useEffect(() => {
    if (!mobileSectionRef.current || !mobileWordsRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        '(max-width: 768px)': function () {
          const words = mobileWordsRef.current?.querySelectorAll('.mobile-reveal-word');
          if (!words || words.length === 0) return;

          gsap.set(words, { opacity: 0.15 });

          gsap.timeline({
            scrollTrigger: {
              trigger: mobileWordsRef.current,
              start: 'top 85%',
              end: 'bottom 35%',
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          }).to(words, {
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
          });
        },
      });
    }, mobileSectionRef);

    return () => ctx.revert();
  }, [t.hero.subtitle]);

  const handleDotClick = (index: number) => {
    if (index === currentReviewIndex) return;
    setIsFade(true);
    setTimeout(() => {
      setCurrentReviewIndex(index);
      setIsFade(false);
    }, 300);
  };

  const activeReview = reviews[currentReviewIndex] || reviews[0];
  const subtitleWords = t.hero.subtitle.split(' ');

  return (
    <>
      {/* SECTION 1A: HERO — Judul & Tagline */}
      <section className="hero-intro-section" id="hero">
        <div className="container">
          <div className="hero-header">
            <h1 className="hero-title">
              {t.hero.titlePrefix}{' '}
              <span
                className={`highlight-free ${fontConfig && !fontConfig.showUnderline ? 'no-underline' : ''}`}
                style={
                  fontConfig && (fontConfig.fontStyle !== 'normal' || fontConfig.rotationDeg !== 0 || (fontConfig.fontSizeRatio && fontConfig.fontSizeRatio !== 1) || (fontConfig.colorStart && fontConfig.colorStart !== 'inherit'))
                    ? ({
                      fontFamily: fontConfig.fontFamily !== 'inherit' ? fontConfig.fontFamily : undefined,
                      fontStyle: fontConfig.fontStyle,
                      fontSize: fontConfig.fontSizeRatio !== 1 ? `${fontConfig.fontSizeRatio}em` : undefined,
                      transform: fontConfig.rotationDeg !== 0 ? `rotate(${fontConfig.rotationDeg}deg)` : undefined,
                      backgroundImage: fontConfig.colorStart !== 'inherit' ? `linear-gradient(135deg, ${fontConfig.colorStart} 0%, ${fontConfig.colorEnd} 100%)` : undefined,
                      WebkitBackgroundClip: fontConfig.colorStart !== 'inherit' ? 'text' : undefined,
                      WebkitTextFillColor: fontConfig.colorStart !== 'inherit' ? 'transparent' : undefined,
                      '--underline-color': fontConfig.underlineColor || fontConfig.colorEnd,
                    } as React.CSSProperties)
                    : undefined
                }
              >
                {t.hero.freeWord}
              </span>
            </h1>

            <p className="hero-subtitle desktop-only-subtitle">
              {t.hero.subtitle}
            </p>

            {/* Tech Stack & Partner Logos Strip with Stacked Cross-Fade (Glitch-Free) */}
            <div className="hero-partners-strip">
              {logoSets.map((set, setIdx) => {
                const isActive = setIdx === activeLogoSet;
                return (
                  <div
                    key={setIdx}
                    className={`partner-set-wrapper ${isActive ? 'active' : ''}`}
                  >
                    <span className="hero-partners-label">{set.label}</span>
                    <div className="partner-logos-list">
                      {set.logos.map((logo, idx) => (
                        <img
                          key={idx}
                          src={logo.src}
                          alt={logo.alt}
                          className={logo.className}
                          title={logo.title}
                          decoding="async"
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 1A-MOBILE: Standalone Subtitle Section (Mobile Only, Above Why Our Service) */}
      <section className="hero-subtitle-mobile-section" id="mobile-hero-plan" ref={mobileSectionRef}>
        <div className="container">
          <p className="hero-subtitle-mobile-text" ref={mobileWordsRef}>
            {subtitleWords.map((word, idx) => (
              <span key={idx} className="mobile-reveal-word">
                {word}{' '}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* SECTION: WHY OUR SERVICE IS SUPERIOR (KEUNGGULAN) */}
      <Features />

      {/* SECTION 1B: HERO — Bento Grid Cards */}
      <section className="hero-bento-section" id="layanan">
        <div className="container">
          <div className="hero-bento-grid">
            {/* Card 1: 3D Interactive Globe CDN Showcase */}
            <div className="bento-card bento-hero-image-card bento-hero-globe-card">
              <div className="bento-globe-container">
                {!isMobile && <GlobeCdn className="bento-globe-inner" />}
              </div>
              <img
                src="/Globe.png"
                alt="Global Network CDN"
                className="bento-globe-mobile-img"
              />
              <div className="bento-image-overlay">
                <span className="badge-pill-light">
                  <i className="ri-global-line"></i> {t.hero.bentoCdnBadge}
                </span>
                <h3 className="bento-image-title">{t.hero.bentoCdnTitle}</h3>
                <p className="bento-image-desc">
                  {t.hero.bentoCdnDesc}
                </p>
              </div>
            </div>

            {/* Card 2: Stats Metric 1 */}
            <div className="bento-card bento-stat">
              <div className="stat-value">
                <span className="counter" data-target="0">
                  {t.hero.stat1Value}
                </span>
              </div>
              <div className="stat-label">{t.hero.stat1Label}</div>
              <div className="stat-footer">
                <span className="badge-mini">
                  <i className="ri-check-line"></i> {t.hero.stat1Badge}
                </span>
              </div>
            </div>

            {/* Card 3: Stats Metric 2 */}
            <div className="bento-card bento-stat">
              <div className="stat-value">
                <span className="counter-float" data-target="100">
                  {t.hero.stat2Value}
                </span>
              </div>
              <div className="stat-label">{t.hero.stat2Label}</div>
              <div className="stat-footer">
                <span className="badge-mini">
                  <i className="ri-cloud-line"></i> {t.hero.stat2Badge}
                </span>
              </div>
            </div>

            {/* Card 4: Testimonial Preview Card (Animated Auto Carousel) */}
            <div className="bento-card bento-quote">
              <div className="quote-header">
                <span className="quote-icon">"</span>
                <div className="rating-stars">
                  {Array.from({ length: activeReview.rating }).map((_, i) => (
                    <i key={i} className="ri-star-fill"></i>
                  ))}
                </div>
              </div>

              <div className={`quote-content-wrapper ${isFade ? 'fade-out' : 'fade-in'}`}>
                <p className="quote-text">{activeReview.quote}</p>

                <div className="quote-footer-row">
                  <div className="quote-author">
                    <div className="author-avatar">
                      <img src={activeReview.avatar} alt={activeReview.name} />
                    </div>
                    <div className="author-info">
                      <strong>{activeReview.name}</strong>
                      <span>{activeReview.role}</span>
                    </div>
                  </div>

                  <div className="review-dots">
                    {reviews.map((_, idx) => (
                      <button
                        key={idx}
                        className={`review-dot ${idx === currentReviewIndex ? 'active' : ''}`}
                        onClick={() => handleDotClick(idx)}
                        aria-label={`Review ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
