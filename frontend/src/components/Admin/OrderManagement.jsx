import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updateStatus, setUpdateStatus] = useState('');

  const fetchOrders = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5252/api/admin/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res.data.orders || res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `http://localhost:5252/api/admin/orders/${orderId}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Status pesanan berhasil diperbarui');
      fetchOrders();
      setSelectedOrder(null);
    } catch (err) {
      console.error('Error updating order:', err);
      alert('Error: ' + (err.response?.data?.error || err.message));
    }
  };

  if (loading) {
    return <div className="admin-section"><p>Memuat pesanan...</p></div>;
  }

  return (
    <div className="admin-section">
      <h1>Manajemen Pesanan</h1>

      <div className="orders-container">
        <div className="orders-list">
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>No. Pesanan</th>
                  <th>User ID</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Tanggal</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {orders.length > 0 ? (
                  orders.map(order => (
                    <tr key={order.id}>
                      <td className="order-number">{order.order_number}</td>
                      <td>{order.user_id}</td>
                      <td>Rp {parseFloat(order.total).toLocaleString('id-ID')}</td>
                      <td>
                        <span className={`status-badge status-${order.status}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>{new Date(order.created_at).toLocaleDateString('id-ID')}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-view"
                          onClick={() => setSelectedOrder(order)}
                        >
                          Detail
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">Tidak ada pesanan</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {selectedOrder && (
          <div className="order-detail-panel">
            <div className="detail-header">
              <h2>Detail Pesanan</h2>
              <button
                className="btn-close"
                onClick={() => setSelectedOrder(null)}
              >
                ✕
              </button>
            </div>

            <div className="detail-content">
              <div className="detail-row">
                <label>No. Pesanan:</label>
                <span>{selectedOrder.order_number}</span>
              </div>

              <div className="detail-row">
                <label>User ID:</label>
                <span>{selectedOrder.user_id}</span>
              </div>

              <div className="detail-row">
                <label>Total:</label>
                <span className="total-price">
                  Rp {parseFloat(selectedOrder.total).toLocaleString('id-ID')}
                </span>
              </div>

              <div className="detail-row">
                <label>Status Saat Ini:</label>
                <span className={`status-badge status-${selectedOrder.status}`}>
                  {selectedOrder.status}
                </span>
              </div>

              <div className="detail-row">
                <label>Tanggal Pesanan:</label>
                <span>{new Date(selectedOrder.created_at).toLocaleDateString('id-ID')}</span>
              </div>

              <div className="detail-section">
                <h3>Item Pesanan</h3>
                {selectedOrder.items && (
                  <div className="items-list">
                    {Array.isArray(selectedOrder.items) ? (
                      selectedOrder.items.map((item, index) => (
                        <div key={index} className="item">
                          <span className="item-name">{item.name}</span>
                          <span className="item-qty">x{item.quantity}</span>
                          <span className="item-price">
                            Rp {parseInt(item.price).toLocaleString('id-ID')}
                          </span>
                        </div>
                      ))
                    ) : (
                      <p>Item tidak tersedia</p>
                    )}
                  </div>
                )}
              </div>

              <div className="status-update-section">
                <h3>Ubah Status</h3>
                <div className="status-buttons">
                  {['pending', 'confirmed', 'shipped', 'delivered'].map(status => (
                    <button
                      key={status}
                      className={`btn status-btn ${selectedOrder.status === status ? 'active' : ''}`}
                      onClick={() => {
                        if (selectedOrder.status !== status) {
                          handleStatusUpdate(selectedOrder.id, status);
                        }
                      }}
                    >
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderManagement;
