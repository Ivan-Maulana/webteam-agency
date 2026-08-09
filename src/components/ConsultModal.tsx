import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface ConsultModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultModal: React.FC<ConsultModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pkg, setPkg] = useState('2-Tahun');
  const [notes, setNotes] = useState('');
  const { t } = useLanguage();

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    const message = `Halo Webteam Agency,%0A%0ASaya ingin konsultasi & klaim website gratis:%0ANama/Usaha: ${encodeURIComponent(name)}%0ANo WhatsApp: ${encodeURIComponent(phone)}%0APaket Pilihan: ${encodeURIComponent(pkg)}%0AKebutuhan Utama: ${encodeURIComponent(notes || '-')}`;
    window.open(`https://wa.me/6281234567890?text=${message}`, '_blank');
    onClose();
  };

  return (
    <div className="modal-overlay active" id="consultModal">
      <div className="modal-card">
        <button className="modal-close" id="closeModalBtn" aria-label="Tutup Modal" onClick={onClose}>
          <i className="ri-close-line"></i>
        </button>

        <div className="modal-header text-center">
          <span className="badge-pill badge-accent">{t.consultModal.badge}</span>
          <h3>{t.consultModal.title}</h3>
          <p>{t.consultModal.desc}</p>
        </div>

        <form id="consultForm" className="modal-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <div className="input-icon-wrapper">
              <i className="ri-user-line"></i>
              <input
                type="text"
                id="clientName"
                placeholder={t.consultModal.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <div className="input-icon-wrapper">
              <i className="ri-whatsapp-line"></i>
              <input
                type="tel"
                id="clientWa"
                placeholder={t.consultModal.phonePlaceholder}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <div className="input-icon-wrapper">
              <i className="ri-price-tag-3-line"></i>
              <select id="clientPackage" value={pkg} onChange={(e) => setPkg(e.target.value)}>
                <option value="Basic">{t.consultModal.pkg2Year}</option>
                <option value="Plus">{t.consultModal.pkg1Year}</option>
                <option value="Priority">{t.consultModal.pkgCustom}</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="clientNotes">{t.consultModal.notesLabel}</label>
            <textarea
              id="clientNotes"
              rows={3}
              placeholder={t.consultModal.notesPlaceholder}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            ></textarea>
          </div>

          <button type="submit" className="btn btn-accent btn-block btn-pill">
            <span>{t.consultModal.submitBtn}</span>
            <i className="ri-whatsapp-line"></i>
          </button>
        </form>
      </div>
    </div>
  );
};
