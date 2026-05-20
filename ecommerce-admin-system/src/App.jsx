import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import StatsCards from './components/StatsCards';
import OrderTable from './components/OrderTable';
import Toast from './components/Toast';
import { initialOrders } from './data/mockData';

export default function App() {
  const [orders, setOrders] = useState(initialOrders);
  const [toasts, setToasts] = useState([]);

  // 新增 Toast 提示
  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  // 移除 Toast 提示
  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // 處理訂單出貨
  const handleShipOrder = (orderId) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, shipmentStatus: '已出貨' } : order
      )
    );
    addToast(`訂單 ${orderId} 已成功出貨，已通知物流中心！`, 'success');
  };

  // 動態計算統計數據
  const revenue = orders
    .filter((order) => order.paymentStatus === '已付款')
    .reduce((sum, order) => sum + order.amount, 0);

  const totalOrders = orders.length;

  const pendingShipments = orders.filter(
    (order) => order.shipmentStatus === '未出貨'
  ).length;

  return (
    <div className="app-container">
      {/* 左側 Sidebar */}
      <Sidebar />

      {/* 右側主要內容區 */}
      <main className="main-content">
        {/* 上方 Navbar */}
        <Navbar />

        {/* 核心內容視窗 */}
        <div className="content-wrapper">
          {/* 歡迎橫幅 */}
          <div className="welcome-banner">
            <div className="welcome-text">
              <h2 className="welcome-title">營運總覽與訂單調度</h2>
              <p className="welcome-desc">系統已為您同步最新物流與交易狀態，目前待處理出貨件數：{pendingShipments} 筆</p>
            </div>
            <div className="live-badge">
              <span className="live-dot"></span>
              即時串接中
            </div>
          </div>

          {/* 營收統計卡片組 */}
          <StatsCards
            revenue={revenue}
            totalOrders={totalOrders}
            pendingShipments={pendingShipments}
          />

          {/* 搜尋、篩選與訂單表格 */}
          <OrderTable
            orders={orders}
            onShipOrder={handleShipOrder}
            addToast={addToast}
          />
        </div>
      </main>

      {/* 全域懸浮通知提示 */}
      <Toast toasts={toasts} onRemove={removeToast} />

      <style>{`
        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          background: transparent;
        }

        .content-wrapper {
          flex: 1;
          padding: 32px;
          max-width: 1600px;
          width: 100%;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        /* 歡迎橫幅 */
        .welcome-banner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .welcome-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
          letter-spacing: -0.5px;
          margin-bottom: 4px;
        }

        .welcome-desc {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .live-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.15);
          padding: 6px 14px;
          border-radius: 9999px;
          font-size: 0.775rem;
          font-weight: 600;
          color: var(--color-success);
        }

        .live-dot {
          width: 6px;
          height: 6px;
          background: var(--color-success);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--color-success);
          animation: blink 1.5s infinite;
        }

        @keyframes blink {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.4;
          }
        }

        @media (max-width: 768px) {
          .welcome-banner {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
        }
      `}</style>
    </div>
  );
}
