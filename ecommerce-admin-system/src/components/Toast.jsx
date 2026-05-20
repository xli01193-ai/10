import React, { useEffect } from 'react';

export default function Toast({ toasts = [], onRemove }) {
  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
      <style>{`
        .toast-container {
          position: fixed;
          top: 24px;
          right: 24px;
          z-index: 1000;
          display: flex;
          flex-direction: column;
          gap: 12px;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
}

function ToastItem({ toast, onRemove }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return (
          <svg className="toast-icon text-success" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'info':
        return (
          <svg className="toast-icon text-info" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 111.063.852l-.708 2.836a.75.75 0 001.063.852l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
          </svg>
        );
      default:
        return (
          <svg className="toast-icon text-info" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
        );
    }
  };

  return (
    <div className={`toast-item glass-toast ${toast.type}`}>
      <div className="toast-content">
        {getIcon()}
        <span className="toast-message">{toast.message}</span>
        <button className="toast-close-btn" onClick={() => onRemove(toast.id)}>
          <svg className="close-svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div className="toast-progressbar-wrapper">
        <div className="toast-progressbar"></div>
      </div>
      <style>{`
        .toast-item {
          pointer-events: auto;
          min-width: 320px;
          max-width: 400px;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
          animation: slideIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards,
                     fadeOut 0.3s ease 2.7s forwards;
          position: relative;
        }

        .glass-toast {
          background: rgba(15, 23, 42, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .toast-item.success {
          border-left: 4px solid var(--color-success);
        }

        .toast-item.info {
          border-left: 4px solid var(--color-info);
        }

        .toast-content {
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .toast-icon {
          width: 22px;
          height: 22px;
          flex-shrink: 0;
        }

        .text-success {
          color: var(--color-success);
          filter: drop-shadow(0 0 4px var(--color-success-glow));
        }

        .text-info {
          color: var(--color-info);
          filter: drop-shadow(0 0 4px var(--color-info-glow));
        }

        .toast-message {
          color: var(--text-primary);
          font-size: 0.875rem;
          font-weight: 500;
          flex: 1;
        }

        .toast-close-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 2px;
          border-radius: 4px;
          transition: var(--transition-smooth);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .toast-close-btn:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.05);
        }

        .close-svg {
          width: 16px;
          height: 16px;
        }

        /* 進度條倒數 */
        .toast-progressbar-wrapper {
          height: 3px;
          background: rgba(255, 255, 255, 0.05);
          width: 100%;
        }

        .toast-progressbar {
          height: 100%;
          width: 100%;
          transform-origin: left;
          animation: progressShrink 2.7s linear forwards;
        }

        .success .toast-progressbar {
          background: var(--color-success);
        }

        .info .toast-progressbar {
          background: var(--color-info);
        }

        @keyframes slideIn {
          from {
            transform: translateX(120%) scale(0.9);
            opacity: 0;
          }
          to {
            transform: translateX(0) scale(1);
            opacity: 1;
          }
        }

        @keyframes fadeOut {
          from {
            transform: translateY(0);
            opacity: 1;
          }
          to {
            transform: translateY(-20px);
            opacity: 0;
          }
        }

        @keyframes progressShrink {
          from {
            transform: scaleX(1);
          }
          to {
            transform: scaleX(0);
          }
        }
      `}</style>
    </div>
  );
}
