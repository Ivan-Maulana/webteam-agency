import React, { useState, useEffect, lazy, Suspense } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechStackSection } from './components/TechStackSection';
import { ProcessTimeline } from './components/ProcessTimeline';
import { Features } from './components/Features';
import { PricingTable } from './components/PricingTable';
import { CardSwapSection } from './components/CardSwapSection';
import { BrandCollaboration } from './components/BrandCollaboration';
import { Portfolio } from './components/Portfolio';
import { FAQ } from './components/FAQ';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { SalesToast } from './components/SalesToast';
import { ShapeGrid } from './components/ShapeGrid';
import {
  ShapeGridControl,
  GridConfigState,
  FreeFontConfigState,
  CardSwapConfigState
} from './components/ShapeGridControl';

import { PersonalWork } from './components/PersonalWork';
import { ProjectPreviewModal } from './components/ProjectPreviewModal';

const ConsultModal = lazy(() => import('./components/ConsultModal').then(m => ({ default: m.ConsultModal })));
import { TawkToChat } from './components/TawkToChat';

gsap.registerPlugin(ScrollTrigger);

// Initial Grid Configuration
const INITIAL_GRID_CONFIG: GridConfigState = {
  shape: 'hexagon',
  direction: 'right',
  speed: 0.07,
  squareSize: 48,
  borderColor: 'rgba(30, 62, 117, 0.2)',
  hoverFillColor: 'rgba(30, 62, 117, 0.4)',
  hoverTrailAmount: 8,
  opacity: 0.15,
  vignetteColor: 'transparent',
};

// Initial Font "GRATIS" Configuration
const INITIAL_FONT_CONFIG: FreeFontConfigState = {
  fontFamily: 'inherit',
  fontStyle: 'normal',
  fontWeight: 800,
  fontSizeRatio: 1,
  rotationDeg: 0,
  colorStart: 'inherit',
  colorEnd: 'inherit',
  underlineColor: 'transparent',
  showUnderline: false,
};

// Initial CardSwap Configuration
const INITIAL_CARD_SWAP_CONFIG: CardSwapConfigState = {
  width: 680,
  height: 470,
  cardDistance: 90,
  verticalDistance: 0,
  skewAmount: 0,
  delay: 2000,
  pauseOnHover: true,
  easing: 'linear',
};

export const App: React.FC = () => {
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);
  const [previewModalState, setPreviewModalState] = useState<{
    isOpen: boolean;
    title: string;
    demoUrl: string;
  }>({
    isOpen: false,
    title: '',
    demoUrl: '',
  });

  const handleOpenProjectPreview = (title: string, demoUrl: string) => {
    setPreviewModalState({
      isOpen: true,
      title,
      demoUrl,
    });
  };

  // Background Grid Config State
  const [gridConfig, setGridConfig] = useState<GridConfigState>(() => {
    try {
      const saved = localStorage.getItem('webteam_grid_config');
      return saved ? JSON.parse(saved) : INITIAL_GRID_CONFIG;
    } catch {
      return INITIAL_GRID_CONFIG;
    }
  });

  // "GRATIS" Font Config State
  const [fontConfig, setFontConfig] = useState<FreeFontConfigState>(() => {
    try {
      const saved = localStorage.getItem('webteam_font_config');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.fontStyle === 'italic') {
          return INITIAL_FONT_CONFIG;
        }
        return parsed;
      }
      return INITIAL_FONT_CONFIG;
    } catch {
      return INITIAL_FONT_CONFIG;
    }
  });

  // CardSwap Config State
  const [cardSwapConfig, setCardSwapConfig] = useState<CardSwapConfigState>(() => {
    try {
      const saved = localStorage.getItem('webteam_cardswap_config');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed.width || parsed.width < 680) {
          parsed.width = 680;
          parsed.height = 470;
        }
        return parsed;
      }
      return INITIAL_CARD_SWAP_CONFIG;
    } catch {
      return INITIAL_CARD_SWAP_CONFIG;
    }
  });

  const handleGridConfigChange = (newConfig: GridConfigState) => {
    setGridConfig(newConfig);
    try {
      localStorage.setItem('webteam_grid_config', JSON.stringify(newConfig));
    } catch {
      // ignore
    }
  };

  const handleResetGridConfig = () => {
    setGridConfig(INITIAL_GRID_CONFIG);
    try {
      localStorage.removeItem('webteam_grid_config');
    } catch {
      // ignore
    }
  };

  const handleFontConfigChange = (newConfig: FreeFontConfigState) => {
    setFontConfig(newConfig);
    try {
      localStorage.setItem('webteam_font_config', JSON.stringify(newConfig));
    } catch {
      // ignore
    }
  };

  const handleResetFontConfig = () => {
    setFontConfig(INITIAL_FONT_CONFIG);
    try {
      localStorage.removeItem('webteam_font_config');
    } catch {
      // ignore
    }
  };

  const handleCardSwapConfigChange = (newConfig: CardSwapConfigState) => {
    setCardSwapConfig(newConfig);
    try {
      localStorage.setItem('webteam_cardswap_config', JSON.stringify(newConfig));
    } catch {
      // ignore
    }
  };

  const handleResetCardSwapConfig = () => {
    setCardSwapConfig(INITIAL_CARD_SWAP_CONFIG);
    try {
      localStorage.removeItem('webteam_cardswap_config');
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    // Check if user is on mobile screen or mobile device
    const isMobile = window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    let lenis: Lenis | null = null;
    let updateLenis: ((time: number) => void) | null = null;

    // Lenis Smooth Scroll Initialization (Non-mobile only)
    if (!isMobile) {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        touchMultiplier: 2,
      });

      updateLenis = (time: number) => {
        lenis?.raf(time * 1000);
      };

      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);
    }

    // GSAP Hero Animations
    const heroBadge = document.querySelector('.hero-badge');
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroPartners = document.querySelector('.hero-partners-strip');
    const bentoCards = document.querySelectorAll('.hero-bento-grid .bento-card');

    const heroElements = [heroBadge, heroTitle, heroSubtitle, heroPartners].filter(Boolean);

    if (!isMobile && heroElements.length > 0) {
      gsap.set(heroElements, { y: 20, opacity: 0 });
      if (bentoCards.length > 0) {
        gsap.set(bentoCards, { y: 30, opacity: 0 });
      }

      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl.to(heroElements, { y: 0, opacity: 1, duration: 0.8, stagger: 0.12 });

      if (bentoCards.length > 0) {
        heroTl.to(
          bentoCards,
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
          },
          '-=0.4'
        );
      }
    }

    // Stacked Card Pinning Parallax Effect (Hanya aktif untuk layar Desktop > 768px):
    ScrollTrigger.matchMedia({
      '(min-width: 769px)': function () {
        const heroBento = document.querySelector('.hero-bento-section');
        const nextSection = document.querySelector('#proses');

        if (heroBento && nextSection) {
          ScrollTrigger.create({
            trigger: heroBento,
            start: 'top 80px',
            endTrigger: nextSection,
            end: 'top 80px',
            pin: true,
            pinSpacing: false,
            scrub: true,
            onUpdate: (self) => {
              const p = self.progress;
              gsap.set(heroBento, {
                scale: 1 - p * 0.04,
                opacity: 1 - p * 0.35,
              });
            },
          });
        }
      },
    });

    return () => {
      if (updateLenis) {
        gsap.ticker.remove(updateLenis);
      }
      if (lenis) {
        lenis.destroy();
      }
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="app-root">
      {/* Background Ambient Glow Orbs */}
      <div className="glow-orb glow-1"></div>
      <div className="glow-orb glow-2"></div>

      {/* Main Interactive ShapeGrid Background */}
      <div
        className="shape-grid-background-wrapper"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 0,
          opacity: gridConfig.opacity,
          transition: 'opacity 0.3s ease',
        }}
      >
        <ShapeGrid
          shape={gridConfig.shape}
          direction={gridConfig.direction}
          speed={gridConfig.speed}
          squareSize={gridConfig.squareSize}
          borderColor={gridConfig.borderColor}
          hoverFillColor={gridConfig.hoverFillColor}
          hoverTrailAmount={gridConfig.hoverTrailAmount}
          vignetteColor={gridConfig.vignetteColor}
        />
      </div>

      {/* Header / Navigation */}
      <Navbar onOpenConsultModal={() => setIsConsultModalOpen(true)} />

      {/* Main Sections */}
      <main id="beranda" className="main-content-flow">
        <Hero
          onOpenConsultModal={() => setIsConsultModalOpen(true)}
          fontConfig={fontConfig}
        />
        <ProcessTimeline onOpenConsultModal={() => setIsConsultModalOpen(true)} />
        <PricingTable onOpenConsultModal={() => setIsConsultModalOpen(true)} />
        <CardSwapSection config={cardSwapConfig} />
        {/* <PersonalWork onOpenPreview={handleOpenProjectPreview} /> */}
        <BrandCollaboration />
        <FAQ />
        <CTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Lazy Loaded Modal & Widgets */}
      <Suspense fallback={null}>
        {/* Modal Consultation Form */}
        <ConsultModal isOpen={isConsultModalOpen} onClose={() => setIsConsultModalOpen(false)} />

        {/* Live Preview Modal for Personal Work Projects */}
        <ProjectPreviewModal
          isOpen={previewModalState.isOpen}
          onClose={() => setPreviewModalState((prev) => ({ ...prev, isOpen: false }))}
          title={previewModalState.title}
          demoUrl={previewModalState.demoUrl}
        />

        {/* Tawk.to Live Chat Widget Resmi */}
        <TawkToChat />
      </Suspense>

      {/* Interactive Visual Fine-Tuning Control Widget (CardSwap + Grid + Font) - Hidden for now */}
      {/* 
      <ShapeGridControl
        gridConfig={gridConfig}
        onGridChange={handleGridConfigChange}
        onGridReset={handleResetGridConfig}
        fontConfig={fontConfig}
        onFontChange={handleFontConfigChange}
        onFontReset={handleResetFontConfig}
        cardSwapConfig={cardSwapConfig}
        onCardSwapChange={handleCardSwapConfigChange}
        onCardSwapReset={handleResetCardSwapConfig}
      />
      */}
    </div>
  );
};
