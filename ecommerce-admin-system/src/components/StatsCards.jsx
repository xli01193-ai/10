import React from 'react';

export default function StatsCards({ revenue = 0, totalOrders = 0, pendingShipments = 0 }) {
  // 格式化千分位
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('zh-TW', { style: 'currency', currency: 'TWD', maximumFractionDigits: 0 }).format(value);
  };

  return (
    <section className="stats-grid">
      {/* 營收卡片 */}
      <div className="glass-card stat-card revenue-card">
        <div className="stat-glow"></div>
        <div className="stat-header">
          <span className="stat-title">今日營收總計 (已付款)</span>
          <div className="stat-icon-wrapper revenue-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="stat-svg">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <div className="stat-value">{formatCurrency(revenue)}</div>
        <div className="stat-footer">
          <span className="stat-trend trend-up">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="trend-arrow">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
            +14.8%
          </span>
          <span className="stat-footer-text">相較昨日此時</span>
        </div>
      </div>

      {/* 總訂單數卡片 */}
      <div className="glass-card stat-card orders-card">
        <div className="stat-glow"></div>
        <div className="stat-header">
          <span className="stat-title">總訂單筆數</span>
          <div className="stat-icon-wrapper orders-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="stat-svg">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
          </div>
        </div>
        <div className="stat-value">{totalOrders} <span className="stat-unit">筆</span></div>
        <div className="stat-footer">
          <span className="stat-trend trend-up">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="trend-arrow">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
            +4 筆
          </span>
          <span className="stat-footer-text">今日新增</span>
        </div>
      </div>

      {/* 待出貨數卡片 */}
      <div className="glass-card stat-card pending-card">
        <div className="stat-glow"></div>
        <div className="stat-header">
          <span className="stat-title">待出貨訂單</span>
          <div className="stat-icon-wrapper pending-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="stat-svg">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.129-1.125V11.25c0-.446-.151-.869-.405-1.21L18.75 4.5M10.5 4.5h4.5m-4.5 0v9m4.5-9v9m-9-9h9m-9 4.5h9" />
            </svg>
          </div>
        </div>
        <div className={`stat-value ${pendingShipments > 0 ? 'highlight-amber' : ''}`}>
          {pendingShipments} <span className="stat-unit">筆</span>
        </div>
        <div className="stat-footer">
          <span className={`stat-status-badge ${pendingShipments > 0 ? 'badge-warn' : 'badge-ok'}`}>
            {pendingShipments > 0 ? '需要立即處理' : '所有訂單已處理'}
          </span>
          <span className="stat-footer-text">點擊表格一鍵出貨</span>
        </div>
      </div>

      <style>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 32px;
        }

        .stat-card {
          position: relative;
          overflow: hidden;
        }

        .stat-glow {
          position: absolute;
          width: 140px;
          height: 140px;
          border-radius: 50%;
          filter: blur(40px);
          opacity: 0.08;
          top: -40px;
          right: -40px;
          pointer-events: none;
        }

        .revenue-card .stat-glow {
          background: var(--color-primary);
        }

        .orders-card .stat-glow {
          background: var(--color-info);
        }

        .pending-card .stat-glow {
          background: var(--color-warning);
        }

        .stat-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .stat-title {
          font-size: 0.875rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .stat-icon-wrapper {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .revenue-icon {
          background: rgba(99, 102, 241, 0.12);
          color: var(--color-primary);
          border: 1px solid rgba(99, 102, 241, 0.2);
        }

        .orders-icon {
          background: rgba(14, 165, 233, 0.12);
          color: var(--color-info);
          border: 1px solid rgba(14, 165, 233, 0.2);
        }

        .pending-icon {
          background: rgba(245, 158, 11, 0.12);
          color: var(--color-warning);
          border: 1px solid rgba(245, 158, 11, 0.2);
        }

        .stat-svg {
          width: 20px;
          height: 20px;
        }

        .stat-value {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 12px;
          letter-spacing: -0.5px;
          display: flex;
          align-items: baseline;
          gap: 4px;
        }

        .stat-unit {
          font-size: 0.95rem;
          color: var(--text-secondary);
          font-weight: 400;
        }

        .highlight-amber {
          color: #fbbf24;
          text-shadow: 0 0 10px rgba(245, 158, 11, 0.25);
        }

        .stat-footer {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.775rem;
        }

        .stat-trend {
          display: inline-flex;
          align-items: center;
          gap: 2px;
          font-weight: 600;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .trend-up {
          background: rgba(16, 185, 129, 0.12);
          color: var(--color-success);
        }

        .trend-arrow {
          width: 12px;
          height: 12px;
        }

        .stat-footer-text {
          color: var(--text-muted);
        }

        .stat-status-badge {
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: 600;
        }

        .badge-warn {
          background: rgba(239, 68, 68, 0.12);
          color: #ef4444;
          animation: subtle-pulse 2s infinite ease-in-out;
        }

        .badge-ok {
          background: rgba(16, 185, 129, 0.12);
          color: var(--color-success);
        }

        @keyframes subtle-pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }

        @media (max-width: 1024px) {
          .stats-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }
      `}</style>
    </section>
  );
}
