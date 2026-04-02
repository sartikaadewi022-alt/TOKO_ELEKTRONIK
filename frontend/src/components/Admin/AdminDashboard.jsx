import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
    pendingOrders: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        
        // Fetch products
        const productsRes = await axios.get('http://localhost:5252/api/products');
        const products = productsRes.data.products || productsRes.data;
        
        // Fetch orders
        const ordersRes = await axios.get('http://localhost:5252/api/admin/orders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const orders = ordersRes.data.orders || ordersRes.data;
        
        // Fetch users
        const usersRes = await axios.get('http://localhost:5252/api/admin/users', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const users = usersRes.data.users || usersRes.data;

        // Calculate stats
        const totalRevenue = orders.reduce((sum, order) => sum + parseFloat(order.total || 0), 0);
        const pendingOrders = orders.filter(order => order.status === 'pending').length;

        setStats({
          totalProducts: products.length,
          totalOrders: orders.length,
          totalUsers: users.length,
          totalRevenue: totalRevenue,
          pendingOrders: pendingOrders
        });

        // Set recent orders (last 5)
        const recent = orders.slice(-5).reverse();
        setRecentOrders(recent);

        setLoading(false);
      } catch (err) {
        console.error('Error fetching stats:', err);
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div className="admin-section"><p>Memuat data...</p></div>;
  }

  return (
    <div className="admin-section">
      <h1>Dashboard Admin</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <p className="stat-label">Total Produk</p>
            <p className="stat-value">{stats.totalProducts}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🛒</div>
          <div className="stat-content">
            <p className="stat-label">Total Pesanan</p>
            <p className="stat-value">{stats.totalOrders}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <p className="stat-label">Total Pengguna</p>
            <p className="stat-value">{stats.totalUsers}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <p className="stat-label">Total Pendapatan</p>
            <p className="stat-value">Rp {stats.totalRevenue.toLocaleString('id-ID')}</p>
          </div>
        </div>

        <div className="stat-card highlight">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <p className="stat-label">Pesanan Pending</p>
            <p className="stat-value">{stats.pendingOrders}</p>
          </div>
        </div>
      </div>

      <div className="recent-section">
        <h2>Pesanan Terbaru</h2>
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>No. Pesanan</th>
                <th>Total</th>
                <th>Status</th>
                <th>Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order.id}>
                  <td className="order-number">{order.order_number}</td>
                  <td>Rp {parseFloat(order.total).toLocaleString('id-ID')}</td>
                  <td>
                    <span className={`status-badge status-${order.status}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>{new Date(order.created_at).toLocaleDateString('id-ID')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
