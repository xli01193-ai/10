import React, { useState } from 'react';

export default function OrderTable({ orders = [], onShipOrder, addToast }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all'); // all, paid, unpaid, shipped, unshipped

  // 格式化千分位
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('zh-TW', { style: 'currency', currency: 'TWD', maximumFractionDigits: 0 }).format(value);
  };

  // 即時過濾資料
  const filteredOrders = orders.filter((order) => {
    // 搜尋過濾
    const matchSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.productName.toLowerCase().includes(searchTerm.toLowerCase());

    // 標籤頁過濾
    if (!matchSearch) return false;
    if (activeTab === 'all') return true;
    if (activeTab === 'paid') return order.paymentStatus === '已付款';
    if (activeTab === 'unpaid') return order.paymentStatus === '未付款';
    if (activeTab === 'shipped') return order.shipmentStatus === '已出貨';
    if (activeTab === 'unshipped') return order.shipmentStatus === '未出貨';
    return true;
  });

  // 點擊搜尋按鈕或按下 Enter 鍵觸發 Toast 提示
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    addToast(`搜尋完成，共找到 ${filteredOrders.length} 筆符合的訂單資料`, 'info');
  };

  // 各類狀態計數
  const counts = {
    all: orders.length,
    paid: orders.filter((o) => o.paymentStatus === '已付款').length,
    unpaid: orders.filter((o) => o.paymentStatus === '未付款').length,
    shipped: orders.filter((o) => o.shipmentStatus === '已出貨').length,
    unshipped: orders.filter((o) => o.shipmentStatus === '未出貨').length,
  };

  return (
    <div className="glass-card order-section">
      <div className="order-section-header">
        <h2 className="section-title">即時訂單出貨中心</h2>
        <span className="section-subtitle">點擊出貨按鈕可立即變更狀態並通知物流</span>
      </div>

      {/* 搜尋與篩選操作列 */}
      <div className="table-controls">
        {/* 搜尋表單 */}
        <form onSubmit={handleSearchSubmit} className="search-form">
          <div className="search-input-wrapper">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="search-icon">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.637 10.637z" />
            </svg>
            <input
              type="text"
              placeholder="搜尋訂單編號、客戶姓名或商品名稱..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <button type="submit" className="btn-primary search-btn">
            搜尋訂單
          </button>
        </form>

        {/* 狀態過濾 Tab 列 */}
        <div className="filter-tabs">
          <button
            onClick={() => setActiveTab('all')}
            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
          >
            全部 <span className="tab-count">{counts.all}</span>
          </button>
          <button
            onClick={() => setActiveTab('paid')}
            className={`tab-btn ${activeTab === 'paid' ? 'active border-paid' : ''}`}
          >
            已付款 <span className="tab-count count-paid">{counts.paid}</span>
          </button>
          <button
            onClick={() => setActiveTab('unpaid')}
            className={`tab-btn ${activeTab === 'unpaid' ? 'active border-unpaid' : ''}`}
          >
            未付款 <span className="tab-count count-unpaid">{counts.unpaid}</span>
          </button>
          <button
            onClick={() => setActiveTab('shipped')}
            className={`tab-btn ${activeTab === 'shipped' ? 'active border-shipped' : ''}`}
          >
            已出貨 <span className="tab-count count-shipped">{counts.shipped}</span>
          </button>
          <button
            onClick={() => setActiveTab('unshipped')}
            className={`tab-btn ${activeTab === 'unshipped' ? 'active border-unshipped' : ''}`}
          >
            待出貨 <span className="tab-count count-unshipped">{counts.unshipped}</span>
          </button>
        </div>
      </div>

      {/* 訂單表格 */}
      <div className="table-responsive">
        <table className="order-table">
          <thead>
            <tr>
              <th>訂單編號</th>
              <th>客戶姓名</th>
              <th>購買商品</th>
              <th>訂單金額</th>
              <th>付款狀態</th>
              <th>物流狀態</th>
              <th className="text-right">管理操作</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr key={order.id} className="order-row">
                  {/* 訂單編號 */}
                  <td>
                    <span className="order-id-badge" onClick={() => {
                      navigator.clipboard.writeText(order.id);
                      addToast(`已複製訂單編號: ${order.id}`, 'info');
                    }} title="點擊可複製編號">
                      {order.id}
                    </span>
                  </td>

                  {/* 客戶姓名 */}
                  <td>
                    <div className="customer-info-cell">
                      <div className="avatar-placeholder">
                        {order.customerName.charAt(0)}
                      </div>
                      <span className="customer-name">{order.customerName}</span>
                    </div>
                  </td>

                  {/* 商品名稱 */}
                  <td>
                    <div className="product-name-cell" title={order.productName}>
                      {order.productName}
                    </div>
                  </td>

                  {/* 金額 */}
                  <td>
                    <span className="order-amount">{formatCurrency(order.amount)}</span>
                  </td>

                  {/* 付款狀態 */}
                  <td>
                    <span className={`badge ${order.paymentStatus === '已付款' ? 'badge-paid' : 'badge-unpaid'}`}>
                      <span className="status-dot"></span>
                      {order.paymentStatus}
                    </span>
                  </td>

                  {/* 物流狀態 */}
                  <td>
                    <span className={`badge ${order.shipmentStatus === '已出貨' ? 'badge-shipped' : 'badge-unshipped'}`}>
                      {order.shipmentStatus}
                    </span>
                  </td>

                  {/* 管理操作 */}
                  <td className="text-right">
                    {order.shipmentStatus === '未出貨' ? (
                      <button
                        onClick={() => onShipOrder(order.id)}
                        className="btn-ship-action"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="truck-icon">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.129-1.125V11.25c0-.446-.151-.869-.405-1.21L18.75 4.5M10.5 4.5h4.5m-4.5 0v9m4.5-9v9m-9-9h9m-9 4.5h9" />
                        </svg>
                        點擊出貨
                      </button>
                    ) : (
                      <span className="text-completed-indicator">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="check-icon">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        已完成配送
                      </span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="table-empty-state">
                  <div className="empty-content">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="empty-svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 012.008 1.24l.885 1.77a2.25 2.25 0 002.007 1.24h1.98a2.25 2.25 0 002.007-1.24l.885-1.77a2.25 2.25 0 012.007-1.24h3.86m-18 0h18a2.25 2.25 0 002.25-2.25V5.25A2.25 2.25 0 0017.25 3H6.75A2.25 2.25 0 004.5 5.25v6a2.25 2.25 0 002.25 2.25z" />
                    </svg>
                    <p className="empty-text">找不到任何符合條件的訂單</p>
                    <span className="empty-subtext">請嘗試清除搜尋內容或切換分類標籤</span>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <style>{`
        .order-section {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .order-section-header {
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 16px;
        }

        .section-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .section-subtitle {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .table-controls {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .search-form {
          display: flex;
          gap: 12px;
          width: 100%;
        }

        .search-input-wrapper {
          position: relative;
          flex: 1;
        }

        .search-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          width: 18px;
          height: 18px;
          color: var(--text-muted);
        }

        .search-input {
          width: 100%;
          background: rgba(15, 23, 42, 0.35);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 10px 16px 10px 44px;
          color: var(--text-primary);
          font-size: 0.9rem;
          transition: var(--transition-smooth);
        }

        .search-input:focus {
          outline: none;
          border-color: var(--color-primary);
          background: rgba(15, 23, 42, 0.5);
          box-shadow: 0 0 12px rgba(99, 102, 241, 0.15);
        }

        .search-btn {
          white-space: nowrap;
        }

        /* 標籤過濾 */
        .filter-tabs {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 4px;
        }

        .tab-btn {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 0.825rem;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition-smooth);
          display: flex;
          align-items: center;
          gap: 6px;
          white-space: nowrap;
        }

        .tab-btn:hover {
          background: rgba(255, 255, 255, 0.06);
          color: var(--text-primary);
          border-color: var(--text-muted);
        }

        .tab-btn.active {
          background: rgba(99, 102, 241, 0.12);
          border-color: var(--color-primary);
          color: var(--text-primary);
          box-shadow: 0 0 8px rgba(99, 102, 241, 0.1);
        }

        .tab-btn.active.border-paid {
          background: rgba(16, 185, 129, 0.12);
          border-color: var(--color-success);
        }

        .tab-btn.active.border-unpaid {
          background: rgba(245, 158, 11, 0.12);
          border-color: var(--color-warning);
        }

        .tab-btn.active.border-shipped {
          background: rgba(16, 185, 129, 0.12);
          border-color: var(--color-success);
        }

        .tab-btn.active.border-unshipped {
          background: rgba(245, 158, 11, 0.12);
          border-color: var(--color-warning);
        }

        .tab-count {
          background: rgba(255, 255, 255, 0.08);
          padding: 1px 6px;
          border-radius: 6px;
          font-size: 0.725rem;
          color: var(--text-secondary);
        }

        .active .tab-count {
          background: rgba(99, 102, 241, 0.2);
          color: var(--text-primary);
        }

        .active .count-paid {
          background: rgba(16, 185, 129, 0.25);
          color: #ffffff;
        }

        .active .count-unpaid {
          background: rgba(245, 158, 11, 0.25);
          color: #ffffff;
        }

        .active .count-shipped {
          background: rgba(16, 185, 129, 0.25);
          color: #ffffff;
        }

        .active .count-unshipped {
          background: rgba(245, 158, 11, 0.25);
          color: #ffffff;
        }

        /* 表格排版 */
        .table-responsive {
          width: 100%;
          overflow-x: auto;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.04);
        }

        .order-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 0.875rem;
        }

        .order-table th {
          background: rgba(15, 23, 42, 0.45);
          padding: 16px;
          font-weight: 600;
          color: var(--text-secondary);
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          white-space: nowrap;
        }

        .order-table td {
          padding: 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
          vertical-align: middle;
          white-space: nowrap;
        }

        .order-row {
          transition: var(--transition-smooth);
        }

        .order-row:hover {
          background: rgba(255, 255, 255, 0.015);
        }

        /* 複製 Order ID */
        .order-id-badge {
          font-family: monospace;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.06);
          padding: 4px 8px;
          border-radius: 6px;
          color: var(--text-primary);
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .order-id-badge:hover {
          background: var(--color-primary-glow);
          border-color: var(--color-primary);
          color: white;
        }

        /* 客戶資料 */
        .customer-info-cell {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .avatar-placeholder {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: white;
          font-weight: 700;
          font-size: 0.8rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .customer-name {
          color: var(--text-primary);
          font-weight: 500;
        }

        /* 商品欄位剪裁 */
        .product-name-cell {
          max-width: 240px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          color: var(--text-secondary);
        }

        .order-amount {
          color: var(--text-primary);
          font-weight: 700;
          font-family: monospace;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          display: inline-block;
          margin-right: 6px;
          background: currentColor;
        }

        .text-right {
          text-align: right;
        }

        /* 出貨按鈕 */
        .btn-ship-action {
          background: linear-gradient(135deg, var(--color-warning) 0%, #d97706 100%);
          color: #090d16;
          border: none;
          padding: 6px 14px;
          border-radius: 6px;
          font-weight: 600;
          font-size: 0.8rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 4px 10px rgba(245, 158, 11, 0.2);
          transition: var(--transition-smooth);
        }

        .btn-ship-action:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 15px rgba(245, 158, 11, 0.35);
          filter: brightness(1.1);
        }

        .truck-icon {
          width: 14px;
          height: 14px;
        }

        /* 已完成出貨狀態 */
        .text-completed-indicator {
          color: var(--text-muted);
          font-size: 0.8rem;
          font-weight: 500;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .check-icon {
          width: 14px;
          height: 14px;
          color: var(--color-success);
        }

        /* 零資料狀態 */
        .table-empty-state {
          padding: 60px 0 !important;
          text-align: center;
        }

        .empty-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .empty-svg {
          width: 44px;
          height: 44px;
          color: var(--text-muted);
          margin-bottom: 12px;
          opacity: 0.5;
        }

        .empty-text {
          color: var(--text-secondary);
          font-size: 0.95rem;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .empty-subtext {
          color: var(--text-muted);
          font-size: 0.775rem;
        }
      `}</style>
    </div>
  );
}
