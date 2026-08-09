import React, { useState } from 'react';

export interface GridConfigState {
  shape: 'square' | 'hexagon' | 'circle' | 'triangle';
  direction: 'diagonal' | 'up' | 'right' | 'down' | 'left';
  speed: number;
  squareSize: number;
  borderColor: string;
  hoverFillColor: string;
  hoverTrailAmount: number;
  opacity: number;
  vignetteColor?: string;
}

export interface FreeFontConfigState {
  fontFamily: string;
  fontStyle: 'italic' | 'normal';
  fontWeight: number;
  fontSizeRatio: number;
  rotationDeg: number;
  colorStart: string;
  colorEnd: string;
  underlineColor: string;
  showUnderline: boolean;
}

export interface CardSwapConfigState {
  width: number;
  height: number;
  cardDistance: number;
  verticalDistance: number;
  skewAmount: number;
  delay: number;
  pauseOnHover: boolean;
  easing: 'elastic' | 'linear';
}

interface ShapeGridControlProps {
  gridConfig: GridConfigState;
  onGridChange: (newConfig: GridConfigState) => void;
  onGridReset: () => void;

  fontConfig: FreeFontConfigState;
  onFontChange: (newConfig: FreeFontConfigState) => void;
  onFontReset: () => void;

  cardSwapConfig: CardSwapConfigState;
  onCardSwapChange: (newConfig: CardSwapConfigState) => void;
  onCardSwapReset: () => void;
}

const GRID_PRESETS = [
  {
    name: 'Standard Navy',
    icon: 'ri-grid-fill',
    config: {
      shape: 'square' as const,
      direction: 'diagonal' as const,
      speed: 0.2,
      squareSize: 42,
      borderColor: 'rgba(7, 14, 29, 0.12)',
      hoverFillColor: 'rgba(7, 14, 29, 0.25)',
      hoverTrailAmount: 6,
      opacity: 0.65,
      vignetteColor: 'transparent',
    },
  },
  {
    name: 'Cyber Hexagon',
    icon: 'ri-hexagon-line',
    config: {
      shape: 'hexagon' as const,
      direction: 'right' as const,
      speed: 0.25,
      squareSize: 32,
      borderColor: 'rgba(30, 62, 117, 0.2)',
      hoverFillColor: 'rgba(30, 62, 117, 0.4)',
      hoverTrailAmount: 8,
      opacity: 0.75,
      vignetteColor: 'transparent',
    },
  },
  {
    name: 'Minimal Circle',
    icon: 'ri-checkbox-blank-circle-line',
    config: {
      shape: 'circle' as const,
      direction: 'up' as const,
      speed: 0.15,
      squareSize: 48,
      borderColor: 'rgba(18, 18, 21, 0.1)',
      hoverFillColor: 'rgba(7, 14, 29, 0.3)',
      hoverTrailAmount: 5,
      opacity: 0.6,
      vignetteColor: 'transparent',
    },
  },
  {
    name: 'Modern Triangle',
    icon: 'ri-triangle-line',
    config: {
      shape: 'triangle' as const,
      direction: 'diagonal' as const,
      speed: 0.3,
      squareSize: 40,
      borderColor: 'rgba(7, 14, 29, 0.15)',
      hoverFillColor: 'rgba(15, 28, 54, 0.35)',
      hoverTrailAmount: 10,
      opacity: 0.7,
      vignetteColor: 'transparent',
    },
  },
];

const CARD_SWAP_PRESETS = [
  {
    name: 'Live Tuning (Optimal 550x450)',
    icon: 'ri-check-double-line',
    config: {
      width: 550,
      height: 450,
      cardDistance: 90,
      verticalDistance: 0,
      skewAmount: 0,
      delay: 2000,
      pauseOnHover: true,
      easing: 'linear' as const,
    },
  },
  {
    name: 'Standard React Bits',
    icon: 'ri-stack-line',
    config: {
      width: 500,
      height: 380,
      cardDistance: 55,
      verticalDistance: 65,
      skewAmount: 6,
      delay: 5000,
      pauseOnHover: true,
      easing: 'elastic' as const,
    },
  },
  {
    name: 'Compact Dense',
    icon: 'ri-layout-grid-line',
    config: {
      width: 460,
      height: 340,
      cardDistance: 35,
      verticalDistance: 40,
      skewAmount: 4,
      delay: 4000,
      pauseOnHover: true,
      easing: 'elastic' as const,
    },
  },
  {
    name: 'Wide Stepped 3D',
    icon: 'ri-layout-3-line',
    config: {
      width: 540,
      height: 400,
      cardDistance: 70,
      verticalDistance: 55,
      skewAmount: 8,
      delay: 5000,
      pauseOnHover: true,
      easing: 'elastic' as const,
    },
  },
];

const FONT_FAMILIES = [
  { name: 'Instrument Serif', family: "'Instrument Serif', Georgia, serif", label: '✒️ Instrument Serif (Luxury)' },
  { name: 'Cormorant Garamond', family: "'Cormorant Garamond', serif", label: '👑 Cormorant Garamond (Vogue)' },
  { name: 'Bodoni Moda', family: "'Bodoni Moda', serif", label: '💎 Bodoni Moda (Fashion)' },
  { name: 'Playfair Display', family: "'Playfair Display', serif", label: '🎭 Playfair Display (Classic)' },
  { name: 'Syne', family: "'Syne', sans-serif", label: '🚀 Syne Avant-Garde (Tech)' },
  { name: 'Plus Jakarta', family: "'Plus Jakarta Sans', sans-serif", label: '📐 Plus Jakarta (Standard)' },
];

const FONT_COLOR_PRESETS = [
  { name: 'Sapphire Blue', start: '#070E1D', end: '#38BDF8', underline: '#38BDF8' },
  { name: 'Royal Gold', start: '#78350F', end: '#F59E0B', underline: '#F59E0B' },
  { name: 'Emerald Mint', start: '#064E3B', end: '#10B981', underline: '#10B981' },
  { name: 'Ruby Crimson', start: '#881337', end: '#F43F5E', underline: '#F43F5E' },
  { name: 'Midnight Purple', start: '#311042', end: '#A855F7', underline: '#A855F7' },
  { name: 'Solid Navy Dark', start: '#070E1D', end: '#070E1D', underline: '#070E1D' },
];

export const ShapeGridControl: React.FC<ShapeGridControlProps> = ({
  gridConfig,
  onGridChange,
  onGridReset,
  fontConfig,
  onFontChange,
  onFontReset,
  cardSwapConfig,
  onCardSwapChange,
  onCardSwapReset,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'grid' | 'font' | 'cardswap'>('cardswap');

  const updateGridParam = <K extends keyof GridConfigState>(key: K, value: GridConfigState[K]) => {
    onGridChange({ ...gridConfig, [key]: value });
  };

  const updateFontParam = <K extends keyof FreeFontConfigState>(key: K, value: FreeFontConfigState[K]) => {
    onFontChange({ ...fontConfig, [key]: value });
  };

  const updateCardSwapParam = <K extends keyof CardSwapConfigState>(key: K, value: CardSwapConfigState[K]) => {
    onCardSwapChange({ ...cardSwapConfig, [key]: value });
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="grid-control-trigger"
        aria-label="Live Tuning Panel"
        title="Buka Panel Live Fine Tuning Visual Webteam"
      >
        <span className="grid-control-trigger-icon">
          <i className={isOpen ? 'ri-close-line' : 'ri-settings-4-line'}></i>
        </span>
        <span className="grid-control-trigger-text">
          {isOpen ? 'Tutup Tuning' : 'Live Tuning UI'}
        </span>
        <span className="grid-control-badge-dot"></span>
      </button>

      {/* Floating Control Panel */}
      {isOpen && (
        <div className="grid-control-panel fade-in-up">
          {/* Header */}
          <div className="grid-control-header">
            <div className="grid-control-title">
              <i className="ri-equalizer-line"></i>
              <div>
                <h4>Live Visual Tuning</h4>
                <p>Fine-Tune CardSwap, Background &amp; Typography</p>
              </div>
            </div>
            <button className="grid-control-close-btn" onClick={() => setIsOpen(false)}>
              <i className="ri-close-line"></i>
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="grid-control-tabs">
            <button
              className={`grid-tab-btn ${activeTab === 'cardswap' ? 'active' : ''}`}
              onClick={() => setActiveTab('cardswap')}
            >
              <i className="ri-stack-line"></i> CardSwap 3D
            </button>
            <button
              className={`grid-tab-btn ${activeTab === 'grid' ? 'active' : ''}`}
              onClick={() => setActiveTab('grid')}
            >
              <i className="ri-grid-line"></i> Grid BG
            </button>
            <button
              className={`grid-tab-btn ${activeTab === 'font' ? 'active' : ''}`}
              onClick={() => setActiveTab('font')}
            >
              <i className="ri-font-size"></i> Font Gratis
            </button>
          </div>

          {/* Body Content */}
          <div className="grid-control-body">
            {activeTab === 'cardswap' ? (
              /* CARD SWAP FINE TUNING TAB */
              <>
                {/* Quick CardSwap Presets */}
                <div className="grid-control-group">
                  <label className="grid-control-label">
                    <i className="ri-magic-line"></i> Preset CardSwap Cepat
                  </label>
                  <div className="grid-presets-grid">
                    {CARD_SWAP_PRESETS.map((preset) => (
                      <button
                        key={preset.name}
                        className="grid-preset-chip"
                        onClick={() => onCardSwapChange(preset.config)}
                      >
                        <i className={preset.icon}></i>
                        <span>{preset.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Width & Height Sliders */}
                <div className="grid-control-group">
                  <div className="grid-control-label-row">
                    <label className="grid-control-label">
                      <i className="ri-arrows-line"></i> Lebar Kartu (Width)
                    </label>
                    <span className="grid-val-badge">{cardSwapConfig.width}px</span>
                  </div>
                  <input
                    type="range"
                    min="320"
                    max="650"
                    step="10"
                    value={cardSwapConfig.width}
                    onChange={(e) => updateCardSwapParam('width', parseInt(e.target.value, 10))}
                    className="grid-range-slider"
                  />
                </div>

                <div className="grid-control-group">
                  <div className="grid-control-label-row">
                    <label className="grid-control-label">
                      <i className="ri-arrow-up-down-line"></i> Tinggi Kartu (Height)
                    </label>
                    <span className="grid-val-badge">{cardSwapConfig.height}px</span>
                  </div>
                  <input
                    type="range"
                    min="250"
                    max="550"
                    step="10"
                    value={cardSwapConfig.height}
                    onChange={(e) => updateCardSwapParam('height', parseInt(e.target.value, 10))}
                    className="grid-range-slider"
                  />
                </div>

                {/* Spacing Sliders (cardDistance & verticalDistance) */}
                <div className="grid-control-group">
                  <div className="grid-control-label-row">
                    <label className="grid-control-label">
                      <i className="ri-drag-move-fill"></i> Spasi Horizontal (Card Distance X)
                    </label>
                    <span className="grid-val-badge">{cardSwapConfig.cardDistance}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="110"
                    step="5"
                    value={cardSwapConfig.cardDistance}
                    onChange={(e) => updateCardSwapParam('cardDistance', parseInt(e.target.value, 10))}
                    className="grid-range-slider"
                  />
                </div>

                <div className="grid-control-group">
                  <div className="grid-control-label-row">
                    <label className="grid-control-label">
                      <i className="ri-[#212121]"></i> Spasi Vertikal (Vertical Distance Y)
                    </label>
                    <span className="grid-val-badge">{cardSwapConfig.verticalDistance}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="110"
                    step="5"
                    value={cardSwapConfig.verticalDistance}
                    onChange={(e) => updateCardSwapParam('verticalDistance', parseInt(e.target.value, 10))}
                    className="grid-range-slider"
                  />
                </div>

                {/* Skew Amount Tilt Slider */}
                <div className="grid-control-group">
                  <div className="grid-control-label-row">
                    <label className="grid-control-label">
                      <i className="ri-compass-2-line"></i> Kemiringan 3D (Skew Amount)
                    </label>
                    <span className="grid-val-badge">{cardSwapConfig.skewAmount}°</span>
                  </div>
                  <input
                    type="range"
                    min="-15"
                    max="15"
                    step="1"
                    value={cardSwapConfig.skewAmount}
                    onChange={(e) => updateCardSwapParam('skewAmount', parseInt(e.target.value, 10))}
                    className="grid-range-slider"
                  />
                </div>

                {/* Delay Swap Timing Slider */}
                <div className="grid-control-group">
                  <div className="grid-control-label-row">
                    <label className="grid-control-label">
                      <i className="ri-time-line"></i> Durasi Pergantian (Delay)
                    </label>
                    <span className="grid-val-badge">{(cardSwapConfig.delay / 1000).toFixed(1)} detik</span>
                  </div>
                  <input
                    type="range"
                    min="1500"
                    max="9000"
                    step="500"
                    value={cardSwapConfig.delay}
                    onChange={(e) => updateCardSwapParam('delay', parseInt(e.target.value, 10))}
                    className="grid-range-slider"
                  />
                </div>

                {/* Easing & Pause On Hover Selectors */}
                <div className="grid-control-group">
                  <label className="grid-control-label">
                    <i className="ri-pulse-line"></i> Tipe Animasi Easing
                  </label>
                  <div className="grid-pill-selector">
                    <button
                      className={`grid-pill-btn ${cardSwapConfig.easing === 'elastic' ? 'active' : ''}`}
                      onClick={() => updateCardSwapParam('easing', 'elastic')}
                    >
                      Elastic (Membal 3D)
                    </button>
                    <button
                      className={`grid-pill-btn ${cardSwapConfig.easing === 'linear' ? 'active' : ''}`}
                      onClick={() => updateCardSwapParam('easing', 'linear')}
                    >
                      Linear (Smooth Flat)
                    </button>
                  </div>
                </div>

                <div className="grid-control-group">
                  <div className="grid-control-label-row">
                    <label className="grid-control-label">
                      <i className="ri-pause-circle-line"></i> Pause saat Hover
                    </label>
                    <button
                      className={`grid-pill-btn ${cardSwapConfig.pauseOnHover ? 'active' : ''}`}
                      onClick={() => updateCardSwapParam('pauseOnHover', !cardSwapConfig.pauseOnHover)}
                    >
                      {cardSwapConfig.pauseOnHover ? 'Aktif' : 'Nonaktif'}
                    </button>
                  </div>
                </div>
              </>
            ) : activeTab === 'grid' ? (
              <>
                {/* Quick Presets */}
                <div className="grid-control-group">
                  <label className="grid-control-label">
                    <i className="ri-magic-line"></i> Preset Grid Cepat
                  </label>
                  <div className="grid-presets-grid">
                    {GRID_PRESETS.map((preset) => (
                      <button
                        key={preset.name}
                        className={`grid-preset-chip ${
                          gridConfig.shape === preset.config.shape ? 'active' : ''
                        }`}
                        onClick={() => onGridChange(preset.config)}
                      >
                        <i className={preset.icon}></i>
                        <span>{preset.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Shape Selector */}
                <div className="grid-control-group">
                  <label className="grid-control-label">
                    <i className="ri-shapes-line"></i> Bentuk Ubin (Shape)
                  </label>
                  <div className="grid-pill-selector">
                    {(['square', 'hexagon', 'circle', 'triangle'] as const).map((s) => (
                      <button
                        key={s}
                        className={`grid-pill-btn ${gridConfig.shape === s ? 'active' : ''}`}
                        onClick={() => updateGridParam('shape', s)}
                      >
                        {s === 'square' && 'Square'}
                        {s === 'hexagon' && 'Hexagon'}
                        {s === 'circle' && 'Circle'}
                        {s === 'triangle' && 'Triangle'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Direction Selector */}
                <div className="grid-control-group">
                  <label className="grid-control-label">
                    <i className="ri-compass-3-line"></i> Arah Animasi
                  </label>
                  <div className="grid-pill-selector">
                    {(['diagonal', 'right', 'left', 'up', 'down'] as const).map((dir) => (
                      <button
                        key={dir}
                        className={`grid-pill-btn ${gridConfig.direction === dir ? 'active' : ''}`}
                        onClick={() => updateGridParam('direction', dir)}
                      >
                        {dir.charAt(0).toUpperCase() + dir.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Speed Slider */}
                <div className="grid-control-group">
                  <div className="grid-control-label-row">
                    <label className="grid-control-label">
                      <i className="ri-speed-line"></i> Kecepatan Animasi
                    </label>
                    <div className="grid-input-badge-wrapper">
                      <input
                        type="number"
                        min="0"
                        max="10"
                        step="0.01"
                        value={gridConfig.speed}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value);
                          updateGridParam('speed', isNaN(val) ? 0 : Math.max(0, val));
                        }}
                        className="grid-num-input"
                      />
                      <span className="grid-val-badge">x</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="3.0"
                    step="0.01"
                    value={gridConfig.speed}
                    onChange={(e) => updateGridParam('speed', parseFloat(e.target.value))}
                    className="grid-range-slider"
                  />
                </div>

                {/* Tile Size Slider */}
                <div className="grid-control-group">
                  <div className="grid-control-label-row">
                    <label className="grid-control-label">
                      <i className="ri-aspect-ratio-line"></i> Ukuran Tile (Square Size)
                    </label>
                    <span className="grid-val-badge">{gridConfig.squareSize}px</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="100"
                    step="2"
                    value={gridConfig.squareSize}
                    onChange={(e) => updateGridParam('squareSize', parseInt(e.target.value, 10))}
                    className="grid-range-slider"
                  />
                </div>

                {/* Hover Trail Amount */}
                <div className="grid-control-group">
                  <div className="grid-control-label-row">
                    <label className="grid-control-label">
                      <i className="ri-sparkling-2-line"></i> Jejak Hover (Trail)
                    </label>
                    <span className="grid-val-badge">{gridConfig.hoverTrailAmount} Tile</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    step="1"
                    value={gridConfig.hoverTrailAmount}
                    onChange={(e) => updateGridParam('hoverTrailAmount', parseInt(e.target.value, 10))}
                    className="grid-range-slider"
                  />
                </div>

                {/* Grid Opacity Slider */}
                <div className="grid-control-group">
                  <div className="grid-control-label-row">
                    <label className="grid-control-label">
                      <i className="ri-eye-line"></i> Transparansi Grid (Opacity)
                    </label>
                    <span className="grid-val-badge">{Math.round(gridConfig.opacity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.05"
                    value={gridConfig.opacity}
                    onChange={(e) => updateGridParam('opacity', parseFloat(e.target.value))}
                    className="grid-range-slider"
                  />
                </div>

                {/* Color Pickers */}
                <div className="grid-control-group">
                  <label className="grid-control-label">
                    <i className="ri-palette-line"></i> Warna Garis &amp; Hover
                  </label>
                  <div className="grid-colors-row">
                    <div className="grid-color-picker-item">
                      <span>Hover Fill:</span>
                      <input
                        type="color"
                        value={gridConfig.hoverFillColor.startsWith('#') ? gridConfig.hoverFillColor : '#070E1D'}
                        onChange={(e) => updateGridParam('hoverFillColor', e.target.value)}
                        className="grid-color-input"
                      />
                    </div>
                    <div className="grid-color-picker-item">
                      <span>Garis (Line):</span>
                      <input
                        type="color"
                        value={gridConfig.borderColor.startsWith('#') ? gridConfig.borderColor : '#070E1D'}
                        onChange={(e) => updateGridParam('borderColor', e.target.value)}
                        className="grid-color-input"
                      />
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* FONT TUNING TAB FOR "GRATIS" */
              <>
                {/* Font Family Selector */}
                <div className="grid-control-group">
                  <label className="grid-control-label">
                    <i className="ri-text"></i> Jenis Font "GRATIS"
                  </label>
                  <div className="grid-font-stack">
                    {FONT_FAMILIES.map((item) => (
                      <button
                        key={item.name}
                        className={`grid-font-btn ${
                          fontConfig.fontFamily === item.family ? 'active' : ''
                        }`}
                        onClick={() => updateFontParam('fontFamily', item.family)}
                      >
                        <span style={{ fontFamily: item.family, fontSize: '15px' }}>
                          {item.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Style & Weight */}
                <div className="grid-control-group">
                  <label className="grid-control-label">
                    <i className="ri-italic"></i> Gaya &amp; Ketebalan Font
                  </label>
                  <div className="grid-pill-selector">
                    <button
                      className={`grid-pill-btn ${fontConfig.fontStyle === 'italic' ? 'active' : ''}`}
                      onClick={() => updateFontParam('fontStyle', 'italic')}
                    >
                      <i>Italic (Miring)</i>
                    </button>
                    <button
                      className={`grid-pill-btn ${fontConfig.fontStyle === 'normal' ? 'active' : ''}`}
                      onClick={() => updateFontParam('fontStyle', 'normal')}
                    >
                      Normal
                    </button>
                  </div>
                </div>

                {/* Font Size Ratio */}
                <div className="grid-control-group">
                  <div className="grid-control-label-row">
                    <label className="grid-control-label">
                      <i className="ri-text-spacing"></i> Skala Ukuran Font
                    </label>
                    <span className="grid-val-badge">{fontConfig.fontSizeRatio.toFixed(2)}em</span>
                  </div>
                  <input
                    type="range"
                    min="0.8"
                    max="1.6"
                    step="0.05"
                    value={fontConfig.fontSizeRatio}
                    onChange={(e) => updateFontParam('fontSizeRatio', parseFloat(e.target.value))}
                    className="grid-range-slider"
                  />
                </div>

                {/* Rotation / Tilt Slider */}
                <div className="grid-control-group">
                  <div className="grid-control-label-row">
                    <label className="grid-control-label">
                      <i className="ri-drag-move-line"></i> Kemiringan Teks (Tilt)
                    </label>
                    <span className="grid-val-badge">{fontConfig.rotationDeg}°</span>
                  </div>
                  <input
                    type="range"
                    min="-6"
                    max="6"
                    step="1"
                    value={fontConfig.rotationDeg}
                    onChange={(e) => updateFontParam('rotationDeg', parseInt(e.target.value, 10))}
                    className="grid-range-slider"
                  />
                </div>

                {/* Color Gradient Presets */}
                <div className="grid-control-group">
                  <label className="grid-control-label">
                    <i className="ri-magic-line"></i> Preset Warna Gradasi
                  </label>
                  <div className="grid-presets-grid">
                    {FONT_COLOR_PRESETS.map((p) => (
                      <button
                        key={p.name}
                        className="grid-preset-chip"
                        style={{
                          background: `linear-gradient(90deg, ${p.start}, ${p.end})`,
                          color: '#fff',
                          border: 'none',
                        }}
                        onClick={() => {
                          onFontChange({
                            ...fontConfig,
                            colorStart: p.start,
                            colorEnd: p.end,
                            underlineColor: p.underline,
                          });
                        }}
                      >
                        <span>{p.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Color Pickers (Start, End, Underline) */}
                <div className="grid-control-group">
                  <label className="grid-control-label">
                    <i className="ri-palette-line"></i> Custom Color Pickers
                  </label>
                  <div className="grid-colors-row" style={{ flexWrap: 'wrap', gap: '8px' }}>
                    <div className="grid-color-picker-item">
                      <span>Warna Awal:</span>
                      <input
                        type="color"
                        value={fontConfig.colorStart.startsWith('#') ? fontConfig.colorStart : '#070E1D'}
                        onChange={(e) => updateFontParam('colorStart', e.target.value)}
                        className="grid-color-input"
                      />
                    </div>
                    <div className="grid-color-picker-item">
                      <span>Warna Akhir:</span>
                      <input
                        type="color"
                        value={fontConfig.colorEnd.startsWith('#') ? fontConfig.colorEnd : '#38BDF8'}
                        onChange={(e) => updateFontParam('colorEnd', e.target.value)}
                        className="grid-color-input"
                      />
                    </div>
                    <div className="grid-color-picker-item">
                      <span>Garis Bawah:</span>
                      <input
                        type="color"
                        value={
                          fontConfig.underlineColor && fontConfig.underlineColor.startsWith('#')
                            ? fontConfig.underlineColor
                            : fontConfig.colorEnd.startsWith('#')
                            ? fontConfig.colorEnd
                            : '#38BDF8'
                        }
                        onChange={(e) => updateFontParam('underlineColor', e.target.value)}
                        className="grid-color-input"
                      />
                    </div>
                  </div>
                </div>

                {/* Toggle Underline */}
                <div className="grid-control-group">
                  <div className="grid-control-label-row">
                    <label className="grid-control-label">
                      <i className="ri-underline"></i> Garis Bawah Aksen
                    </label>
                    <button
                      className={`grid-pill-btn ${fontConfig.showUnderline ? 'active' : ''}`}
                      onClick={() => updateFontParam('showUnderline', !fontConfig.showUnderline)}
                    >
                      {fontConfig.showUnderline ? 'Tampil' : 'Sembunyi'}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Footer Actions */}
          <div className="grid-control-footer">
            <button
              className="grid-btn-copy"
              onClick={() => {
                const textToCopy = JSON.stringify({ cardSwapConfig, gridConfig, fontConfig }, null, 2);
                navigator.clipboard.writeText(textToCopy);
                alert('Konfigurasi disalin ke clipboard! Silakan paste (tempel) di chat agar langsung saya simpan ke kode.');
              }}
            >
              <i className="ri-file-copy-line"></i> Salin Kode Config
            </button>
            <button
              className="grid-btn-reset"
              onClick={
                activeTab === 'cardswap'
                  ? onCardSwapReset
                  : activeTab === 'grid'
                  ? onGridReset
                  : onFontReset
              }
            >
              <i className="ri-refresh-line"></i> Reset {activeTab === 'cardswap' ? 'CardSwap' : activeTab === 'grid' ? 'Grid' : 'Font'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
