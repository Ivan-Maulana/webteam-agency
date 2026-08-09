import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface LiveChatMockupProps {
  onOpenConsultModal?: () => void;
}

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  ctaAction?: {
    type: 'consult' | 'pricing';
    label: string;
  };
}

export const LiveChatMockup: React.FC<LiveChatMockupProps> = ({ onOpenConsultModal }) => {
  const { language } = useLanguage();
  const isEn = language === 'EN';

  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuestionMenu, setShowQuestionMenu] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialMessages: Message[] = [
    {
      id: '1',
      sender: 'bot',
      text: isEn
        ? 'Hello! 👋 Welcome to Webteam Support. How can we help you with your web project today?'
        : 'Halo! 👋 Selamat datang di Live Chat Webteam. Ada yang bisa kami bantu seputar pembuatan website Anda?',
      timestamp: isEn ? 'Just now' : 'Baru saja',
    },
    {
      id: '2',
      sender: 'bot',
      text: isEn
        ? 'Choose a quick question below or type your message:'
        : 'Pilih pertanyaan cepat di bawah atau tulis pesan Anda:',
      timestamp: isEn ? 'Just now' : 'Baru saja',
    },
  ];

  const [messages, setMessages] = useState<Message[]>(initialMessages);

  // Update initial messages if language switches and user hasn't sent custom messages
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 2 && prev[0].sender === 'bot') {
        return [
          {
            id: '1',
            sender: 'bot',
            text: isEn
              ? 'Hello! 👋 Welcome to Webteam Support. How can we help you with your web project today?'
              : 'Halo! 👋 Selamat datang di Live Chat Webteam. Ada yang bisa kami bantu seputar pembuatan website Anda?',
            timestamp: isEn ? 'Just now' : 'Baru saja',
          },
          {
            id: '2',
            sender: 'bot',
            text: isEn
              ? 'Choose a quick question below or type your message:'
              : 'Pilih pertanyaan cepat di bawah atau tulis pesan Anda:',
            timestamp: isEn ? 'Just now' : 'Baru saja',
          },
        ];
      }
      return prev;
    });
  }, [language, isEn]);

  // Scroll to bottom when messages update or chat opens
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const handleToggleChat = () => {
    setIsOpen((prev) => !prev);
    if (hasUnread) {
      setHasUnread(false);
    }
  };

  const getTimeString = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const simulateBotReply = (userQuery: string, customReply?: string, ctaAction?: Message['ctaAction']) => {
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);

      let botText = customReply;
      let botCta = ctaAction;

      if (!botText) {
        const lower = userQuery.toLowerCase();
        if (lower.includes('promo') || lower.includes('gratis') || lower.includes('free') || lower.includes('claim')) {
          botText = isEn
            ? 'You can claim our FREE Web Design package! Our team handles setup, design & optimization without upfront cost.'
            : 'Anda dapat mengklaim paket Desain Website GRATIS kami! Tim kami akan menangani desain & setup tanpa biaya di awal.';
          botCta = {
            type: 'consult',
            label: isEn ? 'Claim Free Promo' : 'Klaim Promo Gratis',
          };
        } else if (lower.includes('harga') || lower.includes('paket') || lower.includes('price') || lower.includes('cost')) {
          botText = isEn
            ? 'Our managed hosting & design packages start from Rp 67k/month up to custom enterprise applications.'
            : 'Paket hosting & desain kami sangat terjangkau, mulai dari Rp 67rb/bulan untuk Micro Starter hingga Enterprise.';
          botCta = {
            type: 'pricing',
            label: isEn ? 'View Pricing Table' : 'Lihat Tabel Paket',
          };
        } else if (lower.includes('lama') || lower.includes('waktu') || lower.includes('time') || lower.includes('duration')) {
          botText = isEn
            ? 'Standard landing pages take 2–4 working days. Custom web apps take 1–2 weeks depending on scope.'
            : 'Pembuatan landing page standar membutuhkan 2–4 hari kerja. Aplikasi custom berkisar 1–2 minggu.';
        } else if (lower.includes('konsultasi') || lower.includes('hubungi') || lower.includes('contact') || lower.includes('talk')) {
          botText = isEn
            ? 'Our project advisors are ready to consult with you directly! Click below to open the consultation form.'
            : 'Tim konsultan kami siap berdiskusi langsung mengenai proyek Anda! Klik di bawah untuk membuka form konsultasi.';
          botCta = {
            type: 'consult',
            label: isEn ? 'Open Consultation Form' : 'Buka Form Konsultasi',
          };
        } else {
          botText = isEn
            ? 'Thank you for your message! Our team is available 24/7. Would you like to schedule a free consultation?'
            : 'Terima kasih atas pesan Anda! Tim Webteam siap membantu. Apakah Anda ingin menjadwalkan konsultasi gratis?';
          botCta = {
            type: 'consult',
            label: isEn ? 'Free Consultation' : 'Konsultasi Gratis',
          };
        }
      }

      const newBotMsg: Message = {
        id: Date.now().toString(),
        sender: 'bot',
        text: botText,
        timestamp: getTimeString(),
        ctaAction: botCta,
      };

      setMessages((prev) => [...prev, newBotMsg]);
    }, 1000);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim() || isTyping) return;

    const userText = inputMessage.trim();
    const newUserMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: userText,
      timestamp: getTimeString(),
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInputMessage('');

    simulateBotReply(userText);
  };

  const handleQuickOptionClick = (optionKey: 'promo' | 'pricing' | 'timeline' | 'consult') => {
    if (isTyping) return;

    let userLabel = '';
    let botReplyText = '';
    let cta: Message['ctaAction'] = undefined;

    if (optionKey === 'promo') {
      userLabel = isEn ? 'How to claim free web design promo?' : 'Bagaimana cara klaim promo desain gratis?';
      botReplyText = isEn
        ? 'You can claim our FREE Web Design package! Fill out our brief consultation form and our team will get started right away.'
        : 'Anda dapat mengklaim paket Desain Website GRATIS kami! Cukup isi form konsultasi dan tim kami akan segera mulai.';
      cta = {
        type: 'consult',
        label: isEn ? 'Claim Free Promo' : 'Klaim Promo Gratis',
      };
    } else if (optionKey === 'pricing') {
      userLabel = isEn ? 'What are the pricing packages?' : 'Berapa harga paket website & hosting?';
      botReplyText = isEn
        ? 'Our managed packages start at Rp 67k/mo (Starter), Rp 149k/mo (Business Pro), and Custom Enterprise solutions.'
        : 'Paket terkelola kami mulai dari Rp 67rb/bln (Starter), Rp 149rb/bln (Business Pro), hingga Custom Enterprise.';
      cta = {
        type: 'pricing',
        label: isEn ? 'See All Plans' : 'Lihat Semua Paket',
      };
    } else if (optionKey === 'timeline') {
      userLabel = isEn ? 'How long does development take?' : 'Berapa lama waktu pengerjaan website?';
      botReplyText = isEn
        ? 'Standard website design takes 2-4 working days. Custom web apps take 1-2 weeks depending on features.'
        : 'Desain website standar membutuhkan 2-4 hari kerja. Web app custom berkisar 1-2 minggu tergantung fitur.';
    } else if (optionKey === 'consult') {
      userLabel = isEn ? 'I want a free consultation' : 'Saya ingin konsultasi gratis dengan tim';
      botReplyText = isEn
        ? 'Great! Click the button below to submit your project details for a free consultation.'
        : 'Siap! Klik tombol di bawah untuk mengisi rincian proyek Anda dan mulai konsultasi gratis.';
      cta = {
        type: 'consult',
        label: isEn ? 'Start Consultation' : 'Mulai Konsultasi Gratis',
      };
    }

    const newUserMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: userLabel,
      timestamp: getTimeString(),
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setShowQuestionMenu(false);
    simulateBotReply(userLabel, botReplyText, cta);
  };

  const handleCtaClick = (action: Message['ctaAction']) => {
    if (!action) return;
    if (action.type === 'consult') {
      if (onOpenConsultModal) {
        onOpenConsultModal();
      } else {
        const modalBtn = document.querySelector('.consult-modal-trigger') as HTMLElement;
        if (modalBtn) modalBtn.click();
      }
    } else if (action.type === 'pricing') {
      const pricingEl = document.getElementById('harga') || document.getElementById('pricing');
      if (pricingEl) {
        pricingEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: '1',
        sender: 'bot',
        text: isEn
          ? 'Hello! 👋 Welcome to Webteam Support. How can we help you with your web project today?'
          : 'Halo! 👋 Selamat datang di Live Chat Webteam. Ada yang bisa kami bantu seputar pembuatan website Anda?',
        timestamp: isEn ? 'Just now' : 'Baru saja',
      },
      {
        id: '2',
        sender: 'bot',
        text: isEn
          ? 'Choose a quick question below to ask:'
          : 'Pilih pertanyaan cepat di bawah untuk bertanya:',
        timestamp: isEn ? 'Just now' : 'Baru saja',
      },
    ]);
    setIsTyping(false);
    setShowQuestionMenu(true);
  };

  return (
    <div className="live-chat-wrapper">
      {/* Floating Trigger Icon Button (Pojok Kanan Bawah - Tanpa Label - Monochrome) */}
      <button
        type="button"
        className={`live-chat-trigger ${isOpen ? 'active' : ''}`}
        onClick={handleToggleChat}
        aria-label={isOpen ? 'Close chat' : 'Open live chat'}
      >
        <span className="live-chat-icon-box">
          {isOpen ? <i className="ri-close-line" /> : <i className="ri-chat-3-line" />}
        </span>

        {/* Minimal Unread Dot (Monochrome soft glow dot) */}
        {!isOpen && hasUnread && (
          <span className="live-chat-unread-dot" />
        )}
      </button>

      {/* Mockup Chat Box Drawer / Window */}
      {isOpen && (
        <div className="live-chat-card">
          {/* Header */}
          <div className="live-chat-header">
            <div className="live-chat-header-info">
              <div className="live-chat-avatar">
                <i className="ri-chat-voice-line" />
              </div>
              <div className="live-chat-title-group">
                <span className="live-chat-title">Webteam Support</span>
                <div className="live-chat-status-bar">
                  <span className="live-chat-online-dot" />
                  <span className="live-chat-status-text">
                    {isEn ? 'Online • Instant Reply' : 'Online • Respon Cepat'}
                  </span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              {messages.length > 2 && (
                <button
                  type="button"
                  className="live-chat-reset-btn"
                  onClick={handleResetChat}
                  title={isEn ? 'Back to question menu' : 'Kembali ke menu pertanyaan'}
                >
                  <i className="ri-arrow-go-back-line" />
                  <span>{isEn ? 'Back' : 'Kembali'}</span>
                </button>
              )}

              <button
                type="button"
                className="live-chat-close-btn"
                onClick={handleToggleChat}
                aria-label="Minimize chat"
              >
                <i className="ri-subtract-line" />
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="live-chat-body">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`live-chat-msg-row ${msg.sender === 'user' ? 'msg-user' : 'msg-bot'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="live-chat-msg-avatar">
                    <i className="ri-robot-2-line" />
                  </div>
                )}
                <div className="live-chat-msg-bubble">
                  <p className="live-chat-msg-text">{msg.text}</p>
                  
                  {msg.ctaAction && (
                    <button
                      type="button"
                      className="live-chat-msg-cta"
                      onClick={() => handleCtaClick(msg.ctaAction)}
                    >
                      <span>{msg.ctaAction.label}</span>
                      <i className="ri-arrow-right-s-line" />
                    </button>
                  )}
                  
                  <span className="live-chat-msg-time">{msg.timestamp}</span>
                </div>
              </div>
            ))}

            {/* Quick Option Pills & Ask Again Button */}
            {!isTyping && (
              showQuestionMenu ? (
                <div className="live-chat-quick-pills">
                  <div className="live-chat-pills-label">
                    {isEn ? '💡 Click a question below:' : '💡 Klik pertanyaan di bawah:'}
                  </div>
                  <button
                    type="button"
                    className="live-chat-pill"
                    onClick={() => handleQuickOptionClick('promo')}
                  >
                    <i className="ri-gift-line" />
                    <span>{isEn ? 'Claim Free Promo' : 'Cara klaim promo gratis'}</span>
                  </button>
                  <button
                    type="button"
                    className="live-chat-pill"
                    onClick={() => handleQuickOptionClick('pricing')}
                  >
                    <i className="ri-price-tag-3-line" />
                    <span>{isEn ? 'Package Pricing' : 'Harga paket website'}</span>
                  </button>
                  <button
                    type="button"
                    className="live-chat-pill"
                    onClick={() => handleQuickOptionClick('timeline')}
                  >
                    <i className="ri-time-line" />
                    <span>{isEn ? 'Development Time' : 'Berapa lama pengerjaan'}</span>
                  </button>
                  <button
                    type="button"
                    className="live-chat-pill"
                    onClick={() => handleQuickOptionClick('consult')}
                  >
                    <i className="ri-customer-service-2-line" />
                    <span>{isEn ? 'Free Consultation' : 'Konsultasi gratis'}</span>
                  </button>
                </div>
              ) : (
                <div className="live-chat-ask-again-container">
                  <button
                    type="button"
                    className="live-chat-ask-again-btn"
                    onClick={() => setShowQuestionMenu(true)}
                  >
                    <i className="ri-question-answer-line" />
                    <span>{isEn ? 'Ask Again / Tanya Lagi' : 'Tanya Lagi / Ask Again'}</span>
                  </button>
                </div>
              )
            )}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="live-chat-msg-row msg-bot">
                <div className="live-chat-msg-avatar">
                  <i className="ri-robot-2-line" />
                </div>
                <div className="live-chat-msg-bubble live-chat-typing-bubble">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar (Disabled for manual typing) */}
          <form className="live-chat-input-bar" onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              className="live-chat-input"
              placeholder={
                isEn
                  ? 'Typing disabled. Click questions above.'
                  : 'Ketik dinonaktifkan. Silakan klik pilihan di atas.'
              }
              value=""
              disabled
              readOnly
            />
            <button
              type="button"
              className="live-chat-send-btn"
              disabled
              aria-label="Send message disabled"
            >
              <i className="ri-send-plane-fill" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
