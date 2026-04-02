import React, { useState, useEffect, useContext, useCallback } from 'react';
import { AuthContext } from '../context/AuthContext';
import './OrderHistory.css';

export function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const { token } = useContext(AuthContext);

  const fetchOrders = useCallback(async () => {
    try {
      const response = await fetch('http://localhost:5252/api/orders', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      setOrders(data.orders || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const getStatusColor = (status) => {
    const colors = {
      'pending': '#ff9800',
      'confirmed': '#2196f3',
      'shipped': '#9c27b0',
      'delivered': '#4caf50'
    };
    return colors[status] || '#666';
  };

  const getStatusLabel = (status) => {
    const labels = {
      'pending': '⏳ Menunggu',
      'confirmed': '✅ Dikonfirmasi',
      'shipped': '📦 Dikirim',
      'delivered': '🎉 Terkirim'
    };
    return labels[status] || status;
  };

  if (loading) {
    return <div className="loading">Memuat pesanan...</div>;
  }

  if (orders.length === 0) {
    return (
      <div className="order-history">
        <div className="empty-orders">
          <h2>📋 Riwayat Pesanan Kosong</h2>
          <p>Anda belum melakukan pemesanan</p>
        </div>
      </div>
    );
  }

  return (
    <div className="order-history">
      <div className="orders-container">
        <h1>📋 Riwayat Pesanan</h1>

        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-card">
              <div
                className="order-header"
                onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
              >
                <div className="order-info">
                  <h3>Pesanan #{order.order_number}</h3>
                  <p>Tanggal: {new Date(order.created_at).toLocaleDateString('id-ID')}</p>
                </div>

                <div className="order-amount">
                  <p className="total">Rp {Math.round(order.total).toLocaleString('id-ID')}</p>
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {getStatusLabel(order.status)}
                  </span>
                </div>

                <span className="expand-icon">{expandedOrder === order.id ? '▲' : '▼'}</span>
              </div>

              {expandedOrder === order.id && (
                <div className="order-details">
                  <h4>📦 Barang yang Dipesan:</h4>
                  <div className="items-detail">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="detail-item">
                        <span>{item.name}</span>
                        <span>x{item.quantity}</span>
                        <span>Rp {Math.round((item.price * (1 - item.discount / 100)) * item.quantity).toLocaleString('id-ID')}</span>
                      </div>
                    ))}
                  </div>

                  <div className="order-timeline">
                    <h4>📍 Status Pengiriman:</h4>
                    <div className="timeline">
                      <div className={`timeline-item ${['pending', 'confirmed', 'shipped', 'delivered'].indexOf(order.status) >= 0 ? 'active' : ''}`}>
                        <span className="dot">⏳</span>
                        <span>Menunggu Konfirmasi</span>
                      </div>
                      <div className={`timeline-item ${['confirmed', 'shipped', 'delivered'].indexOf(order.status) >= 0 ? 'active' : ''}`}>
                        <span className="dot">✅</span>
                        <span>Dikonfirmasi</span>
                      </div>
                      <div className={`timeline-item ${['shipped', 'delivered'].indexOf(order.status) >= 0 ? 'active' : ''}`}>
                        <span className="dot">📦</span>
                        <span>Dikirim</span>
                      </div>
                      <div className={`timeline-item ${order.status === 'delivered' ? 'active' : ''}`}>
                        <span className="dot">🎉</span>
                        <span>Terkirim</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
