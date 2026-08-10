import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface PricingTableProps {
  onOpenConsultModal: () => void;
}

export const PricingTable: React.FC<PricingTableProps> = ({ onOpenConsultModal }) => {
  const { language, t } = useLanguage();
  const { pricing } = t;
  const [hoveredColumn, setHoveredColumn] = useState<string | null>(null);
  const [expandedPlans, setExpandedPlans] = useState<Record<string, boolean>>({});

  const toggleExpandPlan = (planId: string) => {
    setExpandedPlans((prev) => ({
      ...prev,
      [planId]: !prev[planId],
    }));
  };

  const renderValue = (val: string | boolean, planId: string) => {
    const isHovered = hoveredColumn === planId;
    if (typeof val === 'boolean') {
      return val ? (
        <span
          className={`pricing-check-icon ${isHovered ? 'icon-hovered' : ''}`}
          aria-label="Included"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      ) : (
        <span className="pricing-dash-icon" aria-label="Not included">
          —
        </span>
      );
    }
    return <span className={`pricing-text-val ${isHovered ? 'text-hovered' : ''}`}>{val}</span>;
  };

  return (
    <section className="pricing-section" id="pricing">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-wrapper text-center">
          <h2 className="section-title">{pricing.title}</h2>
          <p className="section-subtitle">{pricing.subtitle}</p>
        </div>

        {/* Pricing Comparison Table Container */}
        <div className="pricing-table-wrapper">
          <div className={`pricing-table-grid ${hoveredColumn ? `has-hovered-col col-${hoveredColumn}` : ''}`}>
            {/* Top Cards Row: Headers, Descriptions, Prices & Buttons */}
            <div className="pricing-row pricing-header-row">
              <div className="pricing-cell feature-label-header-cell">
                {/* Left empty top cell */}
              </div>

              {pricing.plans.map((plan) => {
                const isHovered = hoveredColumn === plan.id;
                return (
                  <div
                    key={plan.id}
                    className={`pricing-cell plan-card-cell ${plan.id} ${isHovered ? 'col-hovered' : ''}`}
                    onMouseEnter={() => setHoveredColumn(plan.id)}
                    onMouseLeave={() => setHoveredColumn(null)}
                  >
                    <div className="plan-badge-wrapper">
                      {plan.badgeText ? (
                        <span className="plan-badge">{plan.badgeText}</span>
                      ) : (
                        <span className="plan-badge-placeholder" aria-hidden="true">&nbsp;</span>
                      )}
                    </div>
                    <div className="plan-card-header">
                      <h3 className="plan-name">{plan.name}</h3>
                      <p className="plan-desc">{plan.desc}</p>
                    </div>

                    <div className="plan-price-box">
                      <div className="plan-price-main">
                        <span className="plan-price-amount">{plan.price}</span>
                        <span className="plan-price-period">{plan.period}</span>
                      </div>
                      {plan.discountNote && (
                        <div className="plan-price-discount">
                          <p className="discount-line">{plan.discountNote}</p>
                          {plan.discountNote2 && (
                            <p className="discount-line">{plan.discountNote2}</p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="plan-action">
                      {plan.buttonStyle === 'filled' ? (
                        <button
                          type="button"
                          className="pricing-btn btn-dark"
                          onClick={onOpenConsultModal}
                        >
                          <span>{plan.buttonText}</span>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                          </svg>
                        </button>
                      ) : plan.buttonStyle === 'contact' ? (
                        <button
                          type="button"
                          className="pricing-btn btn-outline btn-contact"
                          onClick={onOpenConsultModal}
                        >
                          <span>{plan.buttonText}</span>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                          </svg>
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="pricing-btn btn-outline"
                          onClick={onOpenConsultModal}
                        >
                          <span>{plan.buttonText}</span>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Section Header Row for Features */}
            <div className="pricing-row features-title-row">
              <div className="pricing-cell feature-label-cell title-cell">
                <span className="features-section-label">{pricing.featuresTitle}</span>
              </div>
              {pricing.plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`pricing-cell value-cell ${hoveredColumn === plan.id ? 'col-hovered' : ''}`}
                  onMouseEnter={() => setHoveredColumn(plan.id)}
                  onMouseLeave={() => setHoveredColumn(null)}
                ></div>
              ))}
            </div>

            {/* Feature Comparison Matrix Rows */}
            {pricing.featureRows.map((row, idx) => (
              <div key={idx} className="pricing-row feature-matrix-row">
                <div className="pricing-cell feature-label-cell">
                  <span className="feature-name-text">{row.name}</span>
                </div>

                {pricing.plans.map((plan) => {
                  const val = row[plan.id as keyof typeof row];
                  return (
                    <div
                      key={plan.id}
                      className={`pricing-cell value-cell ${plan.id} ${
                        hoveredColumn === plan.id ? 'col-hovered' : ''
                      }`}
                      onMouseEnter={() => setHoveredColumn(plan.id)}
                      onMouseLeave={() => setHoveredColumn(null)}
                    >
                      {renderValue(val as string | boolean, plan.id)}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Swipeable Pricing Cards Carousel (Mobile only) */}
        <div className="pricing-mobile-carousel-wrapper">
          <div className="pricing-mobile-carousel">
            {pricing.plans.map((plan) => (
              <div key={plan.id} className={`pricing-mobile-card ${plan.id}`}>
                <div className="mobile-card-top">
                  {plan.badgeText ? (
                    <span className="mobile-plan-badge">{plan.badgeText}</span>
                  ) : (
                    <span className="mobile-plan-badge-space" />
                  )}
                  <h3 className="mobile-plan-name">{plan.name}</h3>
                  <p className="mobile-plan-desc">{plan.desc}</p>
                </div>

                <div className="mobile-plan-price-box">
                  <div className="mobile-plan-price-main">
                    <span className="mobile-plan-price-amount">{plan.price}</span>
                    <span className="mobile-plan-price-period">{plan.period}</span>
                  </div>
                  {plan.discountNote && (
                    <p className="mobile-discount-line">{plan.discountNote}</p>
                  )}
                  {plan.discountNote2 && (
                    <p className="mobile-discount-line">{plan.discountNote2}</p>
                  )}
                </div>

                <div className="mobile-plan-action">
                  <button
                    type="button"
                    className={`pricing-btn ${plan.buttonStyle === 'filled' ? 'btn-dark' : 'btn-outline'}`}
                    onClick={onOpenConsultModal}
                  >
                    <span>{plan.buttonText}</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </div>

                <div className="mobile-plan-features">
                  <h4 className="mobile-features-title">{pricing.featuresTitle}</h4>
                  {(() => {
                    const validFeatures = pricing.featureRows.filter(
                      (row) => row[plan.id as keyof typeof row] !== false
                    );

                    // Prioritaskan fitur kunci (termasuk Respons Support Layer & Chat Konsultasi) ke posisi teratas
                    const sortedFeatures = [...validFeatures].sort((a, b) => {
                      const priorityKeys = ['support', 'respons', 'konsultasi', 'chat', 'layer'];
                      const aHasPriority = priorityKeys.some((k) => a.name.toLowerCase().includes(k));
                      const bHasPriority = priorityKeys.some((k) => b.name.toLowerCase().includes(k));
                      if (aHasPriority && !bHasPriority) return -1;
                      if (!aHasPriority && bHasPriority) return 1;
                      return 0;
                    });

                    const isExpanded = !!expandedPlans[plan.id];
                    const visibleFeatures = isExpanded ? sortedFeatures : sortedFeatures.slice(0, 6);

                    return (
                      <>
                        <ul className="mobile-features-list">
                          {visibleFeatures.map((row, idx) => {
                            const val = row[plan.id as keyof typeof row];
                            return (
                              <li key={idx} className="mobile-feature-item">
                                <i className="ri-check-line mobile-check-icon" />
                                <span>
                                  <strong>{row.name}:</strong>{' '}
                                  {typeof val === 'string' && val !== '' ? val : typeof val === 'boolean' ? (val ? (language === 'EN' ? 'Included' : 'Termasuk') : '') : ''}
                                </span>
                              </li>
                            );
                          })}
                        </ul>

                        {sortedFeatures.length > 6 && (
                          <button
                            type="button"
                            className="mobile-show-more-btn"
                            onClick={() => toggleExpandPlan(plan.id)}
                          >
                            <span>
                              {isExpanded
                                ? language === 'EN'
                                  ? 'Show Less'
                                  : 'Sembunyikan Fitur'
                                : language === 'EN'
                                ? `+${sortedFeatures.length - 6} More Features`
                                : `+${sortedFeatures.length - 6} Fitur Lainnya`}
                            </span>
                            <i className={isExpanded ? 'ri-chevron-up-line' : 'ri-chevron-down-line'} />
                          </button>
                        )}
                      </>
                    );
                  })()}
                </div>
              </div>
            ))}
          </div>
          <div className="mobile-carousel-swipe-hint">
            <i className="ri-swipe-line" />
            <span>Geser untuk melihat paket lainnya &rarr;</span>
          </div>
        </div>

        {/* AI Comparison Block Below Pricing Table */}
        {pricing.aiComparison && (
          <div className="ai-comparison-section-wrapper">
            <div className="ai-comparison-header text-center">
              <h3 className="ai-comparison-title">{pricing.aiComparison.title}</h3>
              <p className="ai-comparison-subtitle desktop-only">{pricing.aiComparison.subtitle}</p>
              <p className="ai-comparison-subtitle mobile-only">{pricing.aiComparison.subtitleMobile || pricing.aiComparison.subtitle}</p>
            </div>

            <div className="ai-comparison-table-wrapper">
              <table className="ai-comparison-table">
                <thead>
                  <tr>
                    <th className="th-feature">{pricing.aiComparison.headers.feature}</th>
                    <th className="th-webteam highlight-th">
                      <div className="th-brand-box">
                        <img src="/hexagon-logo.svg" alt="Webteam Agency" className="brand-logo webteam-logo" />
                        <span className="th-brand-name">{pricing.aiComparison.headers.webteam}</span>
                      </div>
                    </th>
                    <th className="th-competitor">
                      <div className="th-brand-box">
                        <img src="/Lovable logo v2.png" alt="Lovable" className="brand-logo competitor-logo lovable-logo" />
                      </div>
                    </th>
                    <th className="th-competitor">
                      <div className="th-brand-box">
                        <img src="/Emergent logo v2.png" alt="Emergent" className="brand-logo competitor-logo emergent-logo" />
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pricing.aiComparison.rows.map((row, idx) => (
                    <tr key={idx} className="ai-comparison-tr">
                      <td className="td-feature">
                        <span className="feature-title">{row.feature}</span>
                      </td>
                      <td className="td-webteam highlight-td">
                        <span className="td-val">{row.webteam}</span>
                      </td>
                      <td className="td-lovable">
                        <span className="td-val">{row.lovable}</span>
                      </td>
                      <td className="td-emergent">
                        <span className="td-val">{row.emergent}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile AI Comparison Cards (Shown on mobile screens <= 768px) */}
            <div className="ai-comparison-mobile-cards-wrapper">
              <div className="ai-comparison-mobile-cards">
                {(() => {
                  const pairedCards = [];
                  const rows = pricing.aiComparison.rows;
                  for (let i = 0; i < rows.length; i += 2) {
                    pairedCards.push(rows.slice(i, i + 2));
                  }
                  return pairedCards.map((pair, cardIdx) => (
                    <div key={cardIdx} className="ai-comp-mobile-card">
                      {pair.map((row, rowIdx) => (
                        <React.Fragment key={rowIdx}>
                          {rowIdx > 0 && <div className="ai-comp-part-divider" />}
                          <div className="ai-comp-part">
                            <div className="ai-comp-card-header">
                              <h4 className="ai-comp-card-title">{row.feature}</h4>
                            </div>

                            <div className="ai-comp-rows-list">
                              {/* Webteam Row */}
                              <div className="ai-comp-row webteam-row">
                                <div className="webteam-content-left">
                                  <div className="brand-badge-group">
                                    <img src="/hexagon-logo.svg" alt="Webteam Agency" className="brand-icon" />
                                    <span className="brand-title">Webteam Agency</span>
                                  </div>
                                  <p className="row-value-text">{row.webteam}</p>
                                </div>
                                <div className="webteam-content-right">
                                  <span className="winner-pill-icon" aria-label="Unggul">
                                    <i className="ri-check-line" />
                                  </span>
                                </div>
                              </div>

                              {/* Lovable Row */}
                              <div className="ai-comp-row competitor-row">
                                <div className="ai-comp-row-header">
                                  <img src="/Lovable logo v2.png" alt="Lovable" className="competitor-logo-img lovable" />
                                </div>
                                <p className="row-value-text">{row.lovable}</p>
                              </div>

                              {/* Emergent Row */}
                              <div className="ai-comp-row competitor-row">
                                <div className="ai-comp-row-header">
                                  <img src="/Emergent logo v2.png" alt="Emergent" className="competitor-logo-img emergent" />
                                </div>
                                <p className="row-value-text">{row.emergent}</p>
                              </div>
                            </div>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  ));
                })()}
              </div>
              <div className="mobile-carousel-swipe-hint">
                <i className="ri-swipe-line" />
                <span>Geser untuk melihat komparasi lainnya &rarr;</span>
              </div>
            </div>

            {/* Bottom Summary Banner */}
            <div className="ai-comparison-summary-card">
              <div className="summary-left">
                <h4 className="summary-title">{pricing.aiComparison.summaryTitle}</h4>
                <p className="summary-text desktop-only">{pricing.aiComparison.summaryText}</p>
                <p className="summary-text mobile-only">{pricing.aiComparison.summaryTextMobile || pricing.aiComparison.summaryText}</p>
              </div>
              <div className="summary-right">
                <button
                  type="button"
                  className="pricing-btn btn-dark summary-cta-btn"
                  onClick={onOpenConsultModal}
                >
                  <span>{pricing.aiComparison.ctaButton}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

