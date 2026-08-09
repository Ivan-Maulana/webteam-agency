import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface SalesToastProps {
  onOpenConsultModal?: () => void;
}

interface SaleNotification {
  id: number;
  name: string;
  location: string;
  avatar: string; // Initials or image
  avatarBg: string;
  serviceId: {
    id: string;
    en: string;
  };
  actionTextId: {
    id: string;
    en: string;
  };
  timeAgoId: {
    id: string;
    en: string;
  };
  badge: {
    id: string;
    en: string;
  };
  priceTag?: string;
}

const SALES_DATA: SaleNotification[] = [
  {
    id: 1,
    name: 'Budi Santoso',
    location: 'Jakarta',
    avatar: 'BS',
    avatarBg: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)',
    serviceId: {
      id: 'Promo Desain Web GRATIS',
      en: 'FREE Web Design Offer',
    },
    actionTextId: {
      id: 'baru saja mengklaim',
      en: 'just claimed',
    },
    timeAgoId: {
      id: '2 menit yang lalu',
      en: '2 mins ago',
    },
    badge: {
      id: 'Klaim Promo',
      en: 'Promo Claimed',
    },
    priceTag: 'Rp 0',
  },
  {
    id: 2,
    name: 'Sarah Jenkins',
    location: 'Surabaya',
    avatar: 'SJ',
    avatarBg: 'linear-gradient(135deg, #e2e8f0, #cbd5e1)',
    serviceId: {
      id: 'Paket Website Business Pro',
      en: 'Business Pro Website Package',
    },
    actionTextId: {
      id: 'baru saja memesan',
      en: 'just purchased',
    },
    timeAgoId: {
      id: '5 menit yang lalu',
      en: '5 mins ago',
    },
    badge: {
      id: 'Pembelian Terverifikasi',
      en: 'Verified Purchase',
    },
    priceTag: 'Rp 149rb/bln',
  },
  {
    id: 3,
    name: 'Fajar Ramadhan',
    location: 'Bandung',
    avatar: 'FR',
    avatarBg: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
    serviceId: {
      id: 'Custom Web App Enterprise',
      en: 'Custom Enterprise Web App',
    },
    actionTextId: {
      id: 'baru saja menyetujui proyek',
      en: 'just started project',
    },
    timeAgoId: {
      id: '8 menit yang lalu',
      en: '8 mins ago',
    },
    badge: {
      id: 'Proyek Baru',
      en: 'New Project',
    },
    priceTag: 'Custom',
  },
  {
    id: 4,
    name: 'Dewi Lestari',
    location: 'Yogyakarta',
    avatar: 'DL',
    avatarBg: 'linear-gradient(135deg, #f1f5f9, #cbd5e1)',
    serviceId: {
      id: 'High-Speed CDN & Maintenance',
      en: 'High-Speed CDN & Hosting',
    },
    actionTextId: {
      id: 'baru saja mengaktifkan',
      en: 'just activated',
    },
    timeAgoId: {
      id: '12 menit yang lalu',
      en: '12 mins ago',
    },
    badge: {
      id: 'Layanan Aktif',
      en: 'Active Service',
    },
    priceTag: 'Rp 67rb/bln',
  },
  {
    id: 5,
    name: 'Hendrik Tan',
    location: 'Medan',
    avatar: 'HT',
    avatarBg: 'linear-gradient(135deg, #e2e8f0, #94a3b8)',
    serviceId: {
      id: 'Paket E-Commerce & Online Store',
      en: 'E-Commerce & Store Package',
    },
    actionTextId: {
      id: 'baru saja berkonsultasi',
      en: 'just booked consult',
    },
    timeAgoId: {
      id: '15 menit yang lalu',
      en: '15 mins ago',
    },
    badge: {
      id: 'Konsultasi Gratis',
      en: 'Free Consult',
    },
  },
  {
    id: 6,
    name: 'Maya Putri',
    location: 'Bali',
    avatar: 'MP',
    avatarBg: 'linear-gradient(135deg, #f8fafc, #cbd5e1)',
    serviceId: {
      id: 'UI/UX Redesign & Optimization',
      en: 'UI/UX Redesign & Optimization',
    },
    actionTextId: {
      id: 'baru saja memesan',
      en: 'just ordered',
    },
    timeAgoId: {
      id: '21 menit yang lalu',
      en: '21 mins ago',
    },
    badge: {
      id: 'Pembelian Terverifikasi',
      en: 'Verified Purchase',
    },
  },
  {
    id: 7,
    name: 'Ahmad Rizky',
    location: 'Semarang',
    avatar: 'AR',
    avatarBg: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)',
    serviceId: {
      id: 'Diskon Kupon WEBTEAMPRO',
      en: 'WEBTEAMPRO Coupon Code',
    },
    actionTextId: {
      id: 'berhasil mengklaim',
      en: 'successfully applied',
    },
    timeAgoId: {
      id: '27 menit yang lalu',
      en: '27 mins ago',
    },
    badge: {
      id: 'Kupon Digunakan',
      en: 'Coupon Used',
    },
  },
];

const DISPLAY_DURATION_MS = 6000; // 6 seconds display duration

// Web Audio API sound synthesizer for authentic metallic "ding!" notification bell sound
const playToastSound = () => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    const audioCtx = new AudioContextClass();

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;

    // Master volume control
    const masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.18, now);
    masterGain.connect(audioCtx.destination);

    // Fundamental "Ding" Bell Tone (E6 - 1318.51 Hz)
    const oscMain = audioCtx.createOscillator();
    const gainMain = audioCtx.createGain();

    oscMain.type = 'sine';
    oscMain.frequency.setValueAtTime(1318.51, now); // E6 high bell ding pitch

    // Instant crisp strike attack, 0.9s bell resonance decay
    gainMain.gain.setValueAtTime(0.001, now);
    gainMain.gain.linearRampToValueAtTime(0.85, now + 0.004);
    gainMain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

    oscMain.connect(gainMain);
    gainMain.connect(masterGain);

    // High overtone shimmer (3520 Hz - A7) for metallic bell impact ring
    const oscOvertone = audioCtx.createOscillator();
    const gainOvertone = audioCtx.createGain();

    oscOvertone.type = 'sine';
    oscOvertone.frequency.setValueAtTime(3520, now);

    gainOvertone.gain.setValueAtTime(0.001, now);
    gainOvertone.gain.linearRampToValueAtTime(0.35, now + 0.003);
    gainOvertone.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

    oscOvertone.connect(gainOvertone);
    gainOvertone.connect(masterGain);

    // Warm sub-harmonic body (659.25 Hz - E5)
    const oscSub = audioCtx.createOscillator();
    const gainSub = audioCtx.createGain();

    oscSub.type = 'sine';
    oscSub.frequency.setValueAtTime(659.25, now);

    gainSub.gain.setValueAtTime(0.001, now);
    gainSub.gain.linearRampToValueAtTime(0.25, now + 0.005);
    gainSub.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

    oscSub.connect(gainSub);
    gainSub.connect(masterGain);

    // Start all oscillator layers
    oscMain.start(now);
    oscMain.stop(now + 0.95);

    oscOvertone.start(now);
    oscOvertone.stop(now + 0.45);

    oscSub.start(now);
    oscSub.stop(now + 0.65);

    setTimeout(() => {
      if (audioCtx.state !== 'closed') {
        audioCtx.close();
      }
    }, 1000);
  } catch (err) {
    console.warn('Sales toast ding sound error:', err);
  }
};

export const SalesToast: React.FC<SalesToastProps> = ({ onOpenConsultModal }) => {
  const { language } = useLanguage();
  const isEn = language === 'EN';

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isClosedByUser, setIsClosedByUser] = useState(false);
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('sales_toast_muted');
      return saved !== null ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [progress, setProgress] = useState(100);

  // Global listener to unlock AudioContext on first user gesture
  useEffect(() => {
    const unlockAudioOnInteraction = () => {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          const dummyCtx = new AudioCtx();
          if (dummyCtx.state === 'suspended') {
            dummyCtx.resume();
          }
          setTimeout(() => dummyCtx.close(), 100);
        }
      } catch {
        // ignore
      }
      window.removeEventListener('pointerdown', unlockAudioOnInteraction);
      window.removeEventListener('keydown', unlockAudioOnInteraction);
    };

    window.addEventListener('pointerdown', unlockAudioOnInteraction);
    window.addEventListener('keydown', unlockAudioOnInteraction);

    return () => {
      window.removeEventListener('pointerdown', unlockAudioOnInteraction);
      window.removeEventListener('keydown', unlockAudioOnInteraction);
    };
  }, []);

  // Trigger sound effect when toast becomes visible
  useEffect(() => {
    if (isVisible && !isMuted && !isClosedByUser) {
      playToastSound();
    }
  }, [isVisible, isMuted, isClosedByUser]);

  // Trigger first toast showing up after initial load delay (3.5 seconds)
  useEffect(() => {
    const initialDelay = setTimeout(() => {
      if (!isClosedByUser) {
        setIsVisible(true);
      }
    }, 3500);

    return () => clearTimeout(initialDelay);
  }, []);

  // Main lifecycle loop for toast visibility & rotation
  useEffect(() => {
    if (isClosedByUser) return;

    if (isVisible) {
      // Reset progress to 100
      setProgress(100);

      // Start progress bar tick
      const startTime = Date.now();
      const intervalMs = 50;

      if (progressTimerRef.current) clearInterval(progressTimerRef.current);

      progressTimerRef.current = setInterval(() => {
        if (!isPaused) {
          const elapsed = Date.now() - startTime;
          const remainingPercent = Math.max(0, 100 - (elapsed / DISPLAY_DURATION_MS) * 100);
          setProgress(remainingPercent);
        }
      }, intervalMs);

      // Auto hide timer
      if (timerRef.current) clearTimeout(timerRef.current);

      const hideTimeout = setTimeout(() => {
        if (!isPaused) {
          setIsVisible(false);
        }
      }, DISPLAY_DURATION_MS);

      timerRef.current = hideTimeout;

      return () => {
        if (progressTimerRef.current) clearInterval(progressTimerRef.current);
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    } else {
      // When hidden, wait random interval (8 - 14 seconds) then switch item & show again
      const randomWait = Math.floor(Math.random() * 6000) + 8000;

      const nextTimeout = setTimeout(() => {
        if (!isClosedByUser) {
          setCurrentIndex((prev) => (prev + 1) % SALES_DATA.length);
          setIsVisible(true);
        }
      }, randomWait);

      return () => clearTimeout(nextTimeout);
    }
  }, [isVisible, isPaused, isClosedByUser]);

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsVisible(false);
    setIsClosedByUser(true);

    // Reset after 90 seconds in case user stays long on page
    setTimeout(() => {
      setIsClosedByUser(false);
    }, 90000);
  };

  const handleToggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('sales_toast_muted', JSON.stringify(next));
      } catch (err) {
        // ignore
      }
      if (!next) {
        playToastSound();
      }
      return next;
    });
  };

  const handleToastClick = () => {
    if (onOpenConsultModal) {
      onOpenConsultModal();
    } else {
      const pricingEl = document.getElementById('pricing');
      if (pricingEl) {
        pricingEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const sale = SALES_DATA[currentIndex];

  if (!sale || isClosedByUser) return null;

  return (
    <div
      className={`sales-toast-container ${isVisible ? 'toast-visible' : 'toast-hidden'}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onClick={handleToastClick}
      role="button"
      tabIndex={0}
      aria-label="Recent purchase notification"
    >
      {/* Glow highlight background */}
      <div className="sales-toast-glow" />

      {/* Main Toast Content Wrapper */}
      <div className="sales-toast-body">
        {/* Avatar / Initials */}
        <div className="sales-toast-avatar-wrapper">
          <div
            className="sales-toast-avatar"
            style={{ background: sale.avatarBg }}
          >
            {sale.avatar}
          </div>
          <div className="sales-toast-live-dot">
            <div className="sales-toast-pulse" />
          </div>
        </div>

        {/* Info Column */}
        <div className="sales-toast-content">
          <div className="sales-toast-header">
            <span className="sales-toast-buyer">
              {sale.name}
            </span>
            <span className="sales-toast-location">
              • {sale.location}
            </span>
          </div>

          <div className="sales-toast-action">
            <span className="sales-toast-action-text">
              {isEn ? sale.actionTextId.en : sale.actionTextId.id}{' '}
            </span>
            <span className="sales-toast-service">
              {isEn ? sale.serviceId.en : sale.serviceId.id}
            </span>
          </div>

          <div className="sales-toast-footer">
            <span className="sales-toast-time">
              <i className="ri-time-line" /> {isEn ? sale.timeAgoId.en : sale.timeAgoId.id}
            </span>
            <span className="sales-toast-cta-link">
              {isEn ? 'Lihat Service' : 'Lihat Service'} <i className="ri-arrow-right-line" />
            </span>
          </div>
        </div>

        {/* Action Controls (Mute Sound & Close) */}
        <div className="sales-toast-actions">
          <button
            type="button"
            className="sales-toast-sound-toggle"
            onClick={handleToggleSound}
            aria-label={
              isMuted
                ? (isEn ? 'Unmute sound' : 'Aktifkan suara')
                : (isEn ? 'Mute sound' : 'Matikan suara')
            }
            title={
              isMuted
                ? (isEn ? 'Aktifkan Suara Notifikasi' : 'Aktifkan Suara Notifikasi')
                : (isEn ? 'Matikan Suara Notifikasi' : 'Matikan Suara Notifikasi')
            }
          >
            <i className={isMuted ? 'ri-volume-mute-line' : 'ri-volume-up-fill'} />
          </button>
          <button
            type="button"
            className="sales-toast-close"
            onClick={handleClose}
            aria-label="Close notification"
            title={isEn ? 'Close' : 'Tutup'}
          >
            <i className="ri-close-line" />
          </button>
        </div>
      </div>

      {/* Animated Bottom Progress Line */}
      <div className="sales-toast-progress-track">
        <div
          className="sales-toast-progress-bar"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

