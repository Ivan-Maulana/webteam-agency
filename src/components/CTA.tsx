import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

export const CTA: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLanguage();

  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { yPercent: -15, scale: 1.1 },
        {
          yPercent: 15,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    // Send via WhatsApp
    const waMessage = `Halo Webteam Agency,%0A%0ANama/Usaha: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0APesan: ${encodeURIComponent(message)}`;
    window.open(`https://wa.me/6281234567890?text=${waMessage}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section className="cta-banner-section" ref={sectionRef}>
      <div className="cta-box" data-gsap="scale-up">
        {/* Parallax Background Layer */}
        <img
          src="/CTA.webp"
          className="cta-parallax-bg"
          ref={bgRef}
          alt="Contact background"
          loading="lazy"
          decoding="async"
        />

        <div className="cta-form-card">
          {submitted ? (
            <div className="text-center" style={{ padding: '2rem', color: '#fff' }}>
              <i className="ri-checkbox-circle-fill" style={{ fontSize: '3rem', color: 'var(--accent-blue-light)' }}></i>
              <h3 style={{ marginTop: '1rem' }}>{t.cta.successTitle}</h3>
              <p style={{ opacity: 0.8, marginTop: '0.5rem' }}>
                {t.cta.successDesc}
              </p>
            </div>
          ) : (
            <div>
              {/* Clean "Contact Us" Title */}
              <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#ffffff', lineHeight: 1.2, marginBottom: '20px' }}>
                {t.cta.title}
              </h2>

              <form id="ctaContactForm" className="cta-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <div className="input-icon-wrapper">
                    <i className="ri-user-line"></i>
                    <input
                      type="text"
                      id="ctaName"
                      placeholder={t.cta.namePlaceholder}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <div className="input-icon-wrapper">
                    <i className="ri-mail-line"></i>
                    <input
                      type="email"
                      id="ctaEmail"
                      placeholder={t.cta.emailPlaceholder}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <div className="input-icon-wrapper textarea-wrapper">
                    <i className="ri-chat-3-line"></i>
                    <textarea
                      id="ctaMessage"
                      rows={3}
                      placeholder={t.cta.messagePlaceholder}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    ></textarea>
                  </div>
                </div>

                <button type="submit" className="cta-submit-btn">
                  <span>{t.cta.submitBtn}</span>
                  <i className="ri-arrow-right-line"></i>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

