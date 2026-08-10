import React, { useState, useRef, useCallback } from 'react';
import { useLanguage } from '../context/LanguageContext';

export const CompareSlider: React.FC = () => {
  const { t } = useLanguage();
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  }, [handleMove]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  }, [isDragging, handleMove]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handlePresetClick = (pos: number) => {
    setSliderPosition(pos);
  };

  const compareText = t.compare || {
    badge: 'KOMPARASI VISUAL DESAIN',
    title: 'Generic AI vs Webteam',
    subtitle: 'Geser slider di bawah ini untuk membandingkan secara langsung kualitas tampilan template biasa/AI dengan hasil karya eksklusif Webteam Agency.',
    beforeLabel: 'Desain Template Generik / AI',
    afterLabel: 'Hasil Karya Webteam Agency',
    dragHint: 'Geser Kiri / Kanan Untuk Membandingkan',
    presetAI: '75% AI Generic',
    presetSplit: '50/50 Split',
    presetCustom: '75% Webteam Custom',
    highlightsTitle: 'Mengapa Sentuhan Desainer Manusia Jauh Lebih Unggul?',
    highlights: [
      {
        icon: 'ri-palette-line',
        title: 'Estetika Visual & Karakter',
        desc: 'Desain manusia kaya nuansa emosional dan elemen visual terkurasi, tidak kaku atau generik seperti AI.',
      },
      {
        icon: 'ri-layout-masonry-line',
        title: 'UX & Responsivitas Presisi',
        desc: 'Tata letak mikro dipikirkan matang agar nyaman dinavigasi pembeli dari layar HP hingga Desktop.',
      },
      {
        icon: 'ri-trophy-line',
        title: 'Daya Tarik & Konversi Tinggi',
        desc: 'Tampilan premium membangun kredibilitas bisnis seketika dan meningkatkan kepercayaan calon pembeli.',
      },
    ],
  };

  return (
    <section className="compare-slider-section" id="komparasi">
      <div className="container">
        {/* Header Title & Subtitle */}
        <div className="compare-header text-center mb-5">
          <h2 className="compare-section-title">
            {compareText.title}
          </h2>
        </div>

        {/* Comparison Slider Frame */}
        <div className="compare-frame-wrapper">
          <div
            ref={containerRef}
            className={`compare-container ${isDragging ? 'is-dragging' : ''}`}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => setIsDragging(false)}
            onTouchMove={handleTouchMove}
          >
            {/* Base Layer: Custom Webteam Design (After - Compare 2.webp) */}
            <div className="compare-image-layer compare-after-layer">
              <img
                src="/Compare 2.webp"
                alt="Webteam Agency Custom Design"
                className="compare-img"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Overlay Layer: Generic AI Template (Before - Compare 1.webp) clipped */}
            <div
              className="compare-image-layer compare-before-layer"
              style={{
                clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
              }}
            >
              <img
                src="/Compare 1.webp"
                alt="Generic AI Template Design"
                className="compare-img"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Vertical Divider Bar */}
            <div
              className="compare-divider-line"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="compare-handle-button">
                <i className="ri-arrow-left-s-line"></i>
                <i className="ri-arrow-right-s-line"></i>
              </div>
            </div>

            {/* Native range input overlay for accessible touch & keyboard navigation */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="compare-range-input"
              aria-label="Interactive Before After Compare Slider"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
