import React, { useState, useEffect } from 'react';

interface ProjectPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  demoUrl: string;
}

export const ProjectPreviewModal: React.FC<ProjectPreviewModalProps> = ({
  isOpen,
  onClose,
  title,
  demoUrl,
}) => {
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getViewportWidth = () => {
    switch (viewport) {
      case 'mobile':
        return '375px';
      case 'tablet':
        return '768px';
      case 'desktop':
      default:
        return '100%';
    }
  };

  return (
    <div className="preview-modal-backdrop" onClick={onClose}>
      <div className="preview-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Header Bar */}
        <div className="preview-modal-header">
          <div className="preview-header-left">
            <div className="mockup-dots">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <h3 className="preview-project-title">{title}</h3>
          </div>

          {/* Viewport Control Switcher */}
          <div className="preview-viewport-controls">
            <button
              className={`viewport-btn ${viewport === 'desktop' ? 'active' : ''}`}
              onClick={() => setViewport('desktop')}
              title="Tampilan Desktop"
            >
              <i className="ri-computer-line"></i>
              <span>Desktop</span>
            </button>
            <button
              className={`viewport-btn ${viewport === 'tablet' ? 'active' : ''}`}
              onClick={() => setViewport('tablet')}
              title="Tampilan Tablet"
            >
              <i className="ri-tablet-line"></i>
              <span>Tablet</span>
            </button>
            <button
              className={`viewport-btn ${viewport === 'mobile' ? 'active' : ''}`}
              onClick={() => setViewport('mobile')}
              title="Tampilan Mobile"
            >
              <i className="ri-smartphone-line"></i>
              <span>Mobile</span>
            </button>
          </div>

          {/* Action Links & Close */}
          <div className="preview-header-right">
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="open-tab-btn"
              title="Buka di Tab Baru"
            >
              <span>Tab Baru</span>
              <i className="ri-external-link-line"></i>
            </a>
            <button className="preview-close-btn" onClick={onClose} aria-label="Tutup">
              <i className="ri-close-line"></i>
            </button>
          </div>
        </div>

        {/* Modal Frame Content */}
        <div className="preview-modal-body">
          <div
            className="preview-iframe-wrapper"
            style={{ width: getViewportWidth(), margin: '0 auto' }}
          >
            <iframe
              src={demoUrl}
              title={title}
              className="preview-iframe"
              sandbox="allow-scripts allow-same-origin allow-forms"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
