import React, { useState } from 'react';

interface PortfolioItem {
  id: number;
  category: 'kuliner' | 'ecommerce' | 'jasa' | 'webapp';
  title: string;
  subtitle: string;
  tags: string[];
  image: string;
}

const portfolioData: PortfolioItem[] = [
  {
    id: 1,
    category: 'webapp',
    title: 'Noble Game Box Platform',
    subtitle: 'Noble Game',
    tags: ['Game & Entertainment', 'Klien Resmi', 'Basic Plan'],
    image: '/Client/NobleGame.png',
  },
];

export const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredItems =
    activeFilter === 'all'
      ? portfolioData
      : portfolioData.filter((item) => item.category === activeFilter);

  return (
    <section className="portfolio-section" id="portofolio">
      <div className="container">
        <div className="section-title-wrapper text-center">
          <h2 className="section-title">Galeri Portofolio Hasil Kerja Webteam</h2>
          <p className="section-subtitle">
            Semua dibuat dengan standar estetika tinggi, responsif, dan siap jualan.
          </p>

          {/* Filter Tabs */}
          <div className="portfolio-filters">
            <button
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              Semua
            </button>
            <button
              className={`filter-btn ${activeFilter === 'kuliner' ? 'active' : ''}`}
              onClick={() => setActiveFilter('kuliner')}
            >
              Kuliner &amp; Resto
            </button>
            <button
              className={`filter-btn ${activeFilter === 'ecommerce' ? 'active' : ''}`}
              onClick={() => setActiveFilter('ecommerce')}
            >
              Toko Online
            </button>
            <button
              className={`filter-btn ${activeFilter === 'jasa' ? 'active' : ''}`}
              onClick={() => setActiveFilter('jasa')}
            >
              Jasa &amp; Branding
            </button>
            <button
              className={`filter-btn ${activeFilter === 'webapp' ? 'active' : ''}`}
              onClick={() => setActiveFilter('webapp')}
            >
              WebApps Custom
            </button>
          </div>
        </div>

        <div className="portfolio-grid">
          {filteredItems.map((item) => (
            <div key={item.id} className="portfolio-card" data-category={item.category}>
              <div className="card-media">
                <img src={item.image} alt={item.subtitle} />
                <div className="card-overlay">
                  <h4>{item.subtitle}</h4>
                </div>
              </div>
              <div className="card-info">
                <div className="info-tags">
                  {item.tags.map((tag, idx) => (
                    <span key={idx} className="mini-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
