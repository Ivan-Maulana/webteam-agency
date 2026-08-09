import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

interface BrandCollaborationProps {
  onOpenConsultModal?: () => void;
}

interface ClientLogoItem {
  id: string;
  name: string;
  country: string;
  logo?: string;
  fontType?: 'serif' | 'script' | 'sans-bold' | 'sans-spaced' | 'display' | 'badge' | 'italic-mix';
  subText?: string;
  badge?: string;
  isFeatured?: boolean;
}

export const BrandCollaboration: React.FC<BrandCollaborationProps> = ({ onOpenConsultModal }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const { t, language } = useLanguage();

  // Official Active Client(s)
  const CLIENTS_GRID: ClientLogoItem[] = [
    {
      id: 'noble-game',
      name: 'Noble Game',
      country: 'INDONESIA',
      logo: '/Client/icon.png',
      fontType: 'sans-bold',
      subText: 'GAME & ENTERTAINMENT',
      isFeatured: true,
      badge: language === 'ID' ? 'Klien Resmi' : 'Official Client',
    },
  ];

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Left Column (Header & Description) Vertical Reveal Animation
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 45, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.4,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Right Column Grid Cells Vertical Reveal Animation
      if (gridRef.current) {
        const cells = gridRef.current.querySelectorAll('.client-grid-cell');
        if (cells.length > 0) {
          ScrollTrigger.batch(cells, {
            start: 'top 88%',
            onEnter: (batch) => {
              gsap.fromTo(
                batch,
                { y: 45, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 1.1,
                  stagger: 0.1,
                  ease: 'power3.out',
                  overwrite: 'auto',
                }
              );
            },
            once: true,
          });
        }
      }

      // GSAP Pinning for Left Column Text: Keeps "OUR CLIENTS" pinned while scrolling
      if (headerRef.current && gridRef.current && window.innerWidth > 992) {
        ScrollTrigger.create({
          trigger: headerRef.current,
          start: 'top 120px',
          endTrigger: gridRef.current,
          end: 'bottom bottom',
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });
      }

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="our-clients-section" id="clients" ref={sectionRef}>
      <div className="container">
        <div className="our-clients-wrapper">
          {/* Header Section (Left Column) */}
          <div className="our-clients-header text-left" ref={headerRef}>
            <h2 className="our-clients-title">{t.brand.title}</h2>

            <div className="our-clients-desc-wrapper">
              <p className="our-clients-desc">
                {t.brand.desc}
              </p>
            </div>
          </div>

          {/* Clients Matrix Grid (Right Column) */}
          <div className="clients-grid-container">
            <div className="clients-grid" ref={gridRef}>
              {CLIENTS_GRID.map((client) => (
                <div key={client.id} className={`client-grid-cell ${client.isFeatured ? 'client-featured-cell' : ''}`}>
                  {client.badge && <span className="client-badge-tag">{client.badge}</span>}
                  
                  <div className={`client-logo-wrapper font-${client.fontType || 'sans-bold'}`}>
                    {client.logo ? (
                      <div className="client-logo-image-box">
                        <img src={client.logo} alt={`${client.name} Logo`} className="client-logo-img" />
                      </div>
                    ) : null}
                    
                    <span className="client-brand-name">{client.name}</span>
                    {client.subText && <span className="client-brand-sub">{client.subText}</span>}
                  </div>
                  
                  <span className="client-country-label">🇮🇩 {client.country}</span>
                </div>
              ))}

              {/* Next Client Slot Invitation Card */}
              <div 
                className="client-grid-cell next-client-cell" 
                onClick={onOpenConsultModal}
                title={language === 'ID' ? 'Daftar Sebagai Klien Berikutnya' : 'Become Our Next Client'}
              >
                <div className="next-client-icon-box">
                  <i className="ri-add-line"></i>
                </div>
                <span className="next-client-title">
                  {language === 'ID' ? 'Slot Klien Berikutnya' : 'Your Brand Here'}
                </span>
                <span className="next-client-sub">
                  {language === 'ID' ? 'Bergabung bersama Noble Game' : 'Join alongside Noble Game'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
