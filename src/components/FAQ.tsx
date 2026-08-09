import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1); // First item open by default
  const { t } = useLanguage();

  const toggleItem = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <div className="section-title-wrapper text-center">
          <h2 className="section-title">{t.faq.title}</h2>
          <p className="section-subtitle">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="faq-container">
          {t.faq.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`faq-item ${isOpen ? 'active' : ''}`}
                onClick={() => toggleItem(item.id)}
              >
                <div className="faq-question">
                  <h3>{item.question}</h3>
                  <span className="faq-icon">
                    <i className={isOpen ? 'ri-subtract-line' : 'ri-add-line'}></i>
                  </span>
                </div>
                {isOpen && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
