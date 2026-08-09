import React, { useState, useEffect, useRef } from 'react';
import '@google/model-viewer';
import { useLanguage } from '../context/LanguageContext';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & {
        src?: string;
        alt?: string;
        'disable-zoom'?: boolean;
        'shadow-intensity'?: string;
        'shadow-softness'?: string;
        exposure?: string;
        'environment-image'?: string;
        'interaction-prompt'?: string;
        'camera-orbit'?: string;
      }, HTMLElement>;
    }
  }
}

export const RodinViewer: React.FC = () => {
  const { language } = useLanguage();
  const isEn = language === 'EN';

  const [isVisible, setIsVisible] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('webteam_3d_hexagon_visible');
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  const [panelOpen, setPanelOpen] = useState(false);
  const [rotX, setRotX] = useState(40);
  const [rotY, setRotY] = useState(7);
  const [rotZ, setRotZ] = useState(0);
  const [scale, setScale] = useState(0.95);
  const [canvasSize, setCanvasSize] = useState(780);
  const [posRight, setPosRight] = useState(2);
  const [posTop, setPosTop] = useState(50);
  const [autoRotate, setAutoRotate] = useState(false);
  const [scrollSync, setScrollSync] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const modelRef = useRef<HTMLElement | null>(null);

  const toggleVisibility = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setIsVisible((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('webteam_3d_hexagon_visible', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  // Update model viewer orientation and widget position
  useEffect(() => {
    const widget = document.getElementById('rodin3dWidget');
    if (widget) {
      widget.style.width = `${canvasSize}px`;
      widget.style.height = `${canvasSize}px`;
      widget.style.right = `${posRight}%`;
      widget.style.top = `${posTop}%`;
    }

    if (modelRef.current) {
      modelRef.current.setAttribute('camera-orbit', `${rotY}deg ${rotX + 75}deg ${scale * 100}%`);
    }
  }, [rotX, rotY, rotZ, scale, canvasSize, posRight, posTop]);

  // Scroll sync rotation
  useEffect(() => {
    if (!scrollSync || !isVisible) return;

    const handleScroll = () => {
      const scrollProgress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight || 1);
      const calculatedRotY = Math.round(scrollProgress * 360);
      setRotY(calculatedRotY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollSync, isVisible]);

  // Auto rotate spin
  useEffect(() => {
    if (!autoRotate || !isVisible) return;
    const interval = setInterval(() => {
      setRotY((prev) => (prev + 2) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, [autoRotate, isVisible]);

  const handleReset = () => {
    setRotX(40);
    setRotY(7);
    setRotZ(0);
    setScale(0.95);
    setCanvasSize(780);
    setPosRight(2);
    setPosTop(50);
    setAutoRotate(false);
    setScrollSync(true);
  };

  const handleCopyCode = () => {
    const code = `camera-orbit="${rotY}deg ${rotX + 75}deg ${scale * 100}%" style="width: ${canvasSize}px; height: ${canvasSize}px; right: ${posRight}%; top: ${posTop}%;"`;
    navigator.clipboard.writeText(code);
    setToastMessage('✅ Konfigurasi 3D berhasil disalin!');
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <>
      {/* Floating 3D Hexagon Hide/Show Toggle Button */}
      <button
        type="button"
        className={`rodin-3d-toggle-btn ${!isVisible ? 'is-hidden-state' : ''}`}
        onClick={toggleVisibility}
        title={
          isVisible
            ? isEn
              ? 'Hide 3D Hexagon'
              : 'Sembunyikan Hexagon 3D'
            : isEn
            ? 'Show 3D Hexagon'
            : 'Tampilkan Hexagon 3D'
        }
        aria-label={
          isVisible
            ? isEn
              ? 'Hide 3D Hexagon'
              : 'Sembunyikan Hexagon 3D'
            : isEn
            ? 'Show 3D Hexagon'
            : 'Tampilkan Hexagon 3D'
        }
      >
        <i className={isVisible ? 'ri-eye-off-line' : 'ri-eye-line'} />
        <span>
          {isVisible
            ? isEn
              ? 'Hide 3D'
              : 'Sembunyikan 3D'
            : isEn
            ? 'Show 3D'
            : 'Tampilkan 3D'}
        </span>
      </button>

      {/* Floating 3D Canvas Container */}
      <div className={`rodin-3d-bg-canvas ${!isVisible ? 'is-hidden' : ''}`} id="rodin3dWidget">
        <model-viewer
          ref={modelRef as any}
          id="rodinModelViewer"
          src="/rodin-v2.glb"
          alt="Rodin v2 3D Model"
          disable-zoom
          shadow-intensity="1.0"
          shadow-softness="0.9"
          exposure="1.1"
          environment-image="neutral"
          interaction-prompt="none"
          style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
        ></model-viewer>
      </div>

      {/* Floating Control Toggle Button & Fine Tuning Panel - Hidden for now */}
      {/* 
      <button
        id="rodinTunerToggle"
        className="rodin-tuner-toggle-btn"
        title="Atur Tampilan & Rotasi 3D"
        onClick={() => setPanelOpen(!panelOpen)}
      >
        <i className="ri-settings-4-line"></i>
        <span>3D View Controller</span>
      </button>

      {panelOpen && (
        <div id="rodinTunerPanel" className="rodin-tuner-panel" style={{ display: 'block' }}>
          <div className="rodin-tuner-header">
            <div className="rodin-tuner-title">
              <i className="ri-compass-3-line" style={{ color: 'var(--accent-blue-light)' }}></i>
              <span>3D Object Fine-Tuning</span>
            </div>
            <button className="rodin-tuner-close" title="Tutup Panel" onClick={() => setPanelOpen(false)}>
              <i className="ri-close-line"></i>
            </button>
          </div>

          <div className="tuner-group">
            <div className="tuner-label-row">
              <label htmlFor="tuneRotX">Rotate X (Tilt)</label>
              <span className="tuner-val-badge">{rotX}°</span>
            </div>
            <input
              type="range"
              id="tuneRotX"
              className="tuner-slider"
              min="-180"
              max="180"
              value={rotX}
              onChange={(e) => setRotX(Number(e.target.value))}
            />
          </div>

          <div className="tuner-group">
            <div className="tuner-label-row">
              <label htmlFor="tuneRotY">Rotate Y (Spin)</label>
              <span className="tuner-val-badge">{rotY}°</span>
            </div>
            <input
              type="range"
              id="tuneRotY"
              className="tuner-slider"
              min="-180"
              max="180"
              value={rotY}
              onChange={(e) => setRotY(Number(e.target.value))}
            />
          </div>

          <div className="tuner-group">
            <div className="tuner-label-row">
              <label htmlFor="tuneScale">Scale (Ukuran Skala)</label>
              <span className="tuner-val-badge">{scale}x</span>
            </div>
            <input
              type="range"
              id="tuneScale"
              className="tuner-slider"
              min="0.2"
              max="3.0"
              step="0.05"
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
            />
          </div>

          <div className="tuner-group">
            <div className="tuner-label-row">
              <label htmlFor="tuneSize">Canvas Size (px)</label>
              <span className="tuner-val-badge">{canvasSize}px</span>
            </div>
            <input
              type="range"
              id="tuneSize"
              className="tuner-slider"
              min="200"
              max="900"
              step="10"
              value={canvasSize}
              onChange={(e) => setCanvasSize(Number(e.target.value))}
            />
          </div>

          <div className="tuner-group">
            <div className="tuner-label-row">
              <label htmlFor="tunePosRight">Posisi Horisontal (Right %)</label>
              <span className="tuner-val-badge">{posRight}%</span>
            </div>
            <input
              type="range"
              id="tunePosRight"
              className="tuner-slider"
              min="-20"
              max="80"
              value={posRight}
              onChange={(e) => setPosRight(Number(e.target.value))}
            />
          </div>

          <div className="tuner-group">
            <div className="tuner-label-row">
              <label htmlFor="tunePosTop">Posisi Vertikal (Top %)</label>
              <span className="tuner-val-badge">{posTop}%</span>
            </div>
            <input
              type="range"
              id="tunePosTop"
              className="tuner-slider"
              min="10"
              max="90"
              value={posTop}
              onChange={(e) => setPosTop(Number(e.target.value))}
            />
          </div>

          <div className="tuner-toggle-row">
            <span>Auto Rotate Spin</span>
            <label className="tuner-switch">
              <input
                type="checkbox"
                checked={autoRotate}
                onChange={(e) => setAutoRotate(e.target.checked)}
              />
              <span className="tuner-slider-switch"></span>
            </label>
          </div>

          <div className="tuner-toggle-row">
            <span>Scroll Sync Spin</span>
            <label className="tuner-switch">
              <input
                type="checkbox"
                checked={scrollSync}
                onChange={(e) => setScrollSync(e.target.checked)}
              />
              <span className="tuner-slider-switch"></span>
            </label>
          </div>

          <div className="tuner-actions">
            <button className="tuner-btn tuner-btn-secondary" onClick={handleReset}>
              <i className="ri-refresh-line"></i> Reset
            </button>
            <button className="tuner-btn tuner-btn-primary" onClick={handleCopyCode}>
              <i className="ri-file-copy-line"></i> Salin Kode
            </button>
          </div>
        </div>
      )}
      */}

      {/* Notification Toast */}
      {toastMessage && <div className="tuner-toast active">{toastMessage}</div>}
    </>
  );
};
