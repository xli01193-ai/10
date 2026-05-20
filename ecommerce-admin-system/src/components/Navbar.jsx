import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    const hr = String(date.getHours()).padStart(2, '0');
    const min = String(date.getMinutes()).padStart(2, '0');
    const sec = String(date.getSeconds()).padStart(2, '0');
    return `${y}/${m}/${d} ${hr}:${min}:${sec}`;
  };

  return (
    <header className="navbar">
      {/* 麵包屑導航 */}
      <div className="breadcrumb">
        <span className="breadcrumb-muted">極光電商系統</span>
        <span className="breadcrumb-separator">/</span>
        <span className="breadcrumb-active">訂單管理與出貨中心</span>
      </div>

      {/* 右側資訊區 */}
      <div className="navbar-right">
        {/* 動態時鐘 */}
        <div className="navbar-clock">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="clock-icon">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="clock-text">{formatTime(time)}</span>
        </div>

        {/* 系統狀態點 */}
        <div className="system-status-indicator">
          <span className="status-pulse-dot"></span>
          <span className="status-label">雲端連線正常</span>
        </div>

        {/* 通知鈴鐺 */}
        <div className="notification-bell-container">
          <button className="bell-button" onClick={() => alert('通知中心：目前系統正常運作中，無未讀系統警報。')}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="bell-icon">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
            </svg>
            <span className="bell-badge">3</span>
          </button>
        </div>
      </div>

      <style>{`
        .navbar {
          height: 70px;
          padding: 0 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(15, 23, 42, 0.4);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border-color);
          position: sticky;
          top: 0;
          z-index: 90;
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.875rem;
        }

        .breadcrumb-muted {
          color: var(--text-muted);
        }

        .breadcrumb-separator {
          color: rgba(255, 255, 255, 0.15);
        }

        .breadcrumb-active {
          color: var(--text-primary);
          font-weight: 500;
        }

        .navbar-right {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .navbar-clock {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 6px 14px;
          border-radius: 9999px;
        }

        .clock-icon {
          width: 16px;
          height: 16px;
          color: var(--color-primary);
        }

        .clock-text {
          font-size: 0.8rem;
          font-family: monospace;
          color: var(--text-secondary);
        }

        .system-status-indicator {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .status-pulse-dot {
          width: 8px;
          height: 8px;
          background-color: var(--color-success);
          border-radius: 50%;
          display: inline-block;
          position: relative;
        }

        .status-pulse-dot::after {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background-color: var(--color-success);
          animation: pulse 1.8s infinite ease-in-out;
          top: 0;
          left: 0;
        }

        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }
          100% {
            transform: scale(2.8);
            opacity: 0;
          }
        }

        .status-label {
          font-size: 0.775rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .notification-bell-container {
          position: relative;
        }

        .bell-button {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 6px;
          border-radius: 8px;
          transition: var(--transition-smooth);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid transparent;
        }

        .bell-button:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.05);
          border-color: var(--border-color);
        }

        .bell-icon {
          width: 20px;
          height: 20px;
        }

        .bell-badge {
          position: absolute;
          top: -2px;
          right: -2px;
          background: #ef4444;
          color: white;
          font-size: 0.65rem;
          font-weight: 700;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #0f172a;
          box-shadow: 0 0 5px rgba(239, 68, 68, 0.5);
        }
      `}</style>
    </header>
  );
}
