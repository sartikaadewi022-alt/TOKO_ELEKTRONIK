import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import './Checkout.css';

export function Checkout() {
  const { cartItems, clearCart, getTotalPrice } = useContext(CartContext);
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('transfer');
  const [loading, setLoading] = useState(false);

  if (cartItems.length === 0) {
    return (
      <div className="checkout">
        <div className="empty-checkout">
          <h2>Keranjang Belanja Kosong</h2>
          <button onClick={() => navigate('/')}>← Kembali Berbelanja</button>
        </div>
      </div>
    );
  }

  const subtotal = getTotalPrice();
  const shipping = 50000;
  const total = subtotal + shipping;

  const handleCheckout = async () => {
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5252/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          items: cartItems,
          total: total
        })
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error);

      alert('✅ Pesanan berhasil dibuat!');
      clearCart();
      navigate('/orders');
    } catch (error) {
      alert('❌ Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout">
      <div className="checkout-container">
        <h1>💳 Checkout</h1>

        <div className="checkout-content">
          <div className="delivery-info">
            <h2>📍 Informasi Pengiriman</h2>
            <div className="info-box">
              <p><strong>Nama:</strong> {user.username}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Telepon:</strong> {user.phone || 'Tidak tersedia'}</p>
              <p><strong>Alamat:</strong> {user.address || 'Belum diatur'}</p>
              <button onClick={() => navigate('/profile')} className="edit-btn">
                Edit Profil
              </button>
            </div>

            <h2 style={{ marginTop: '30px' }}>💰 Metode Pembayaran</h2>
            <div className="payment-methods">
              <label className="payment-option">
                <input
                  type="radio"
                  value="transfer"
                  checked={paymentMethod === 'transfer'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>💳 Transfer Bank</span>
              </label>
              <label className="payment-option">
                <input
                  type="radio"
                  value="ewallet"
                  checked={paymentMethod === 'ewallet'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>📱 E-Wallet (GCash/PayMaya)</span>
              </label>
              <label className="payment-option">
                <input
                  type="radio"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>🚚 COD (Bayar di Tempat)</span>
              </label>
            </div>
          </div>

          <div className="order-summary">
            <h2>📋 Ringkasan Pesanan</h2>

            <div className="items-list">
              {cartItems.map(item => (
                <div key={item.id} className="summary-item">
                  <span>{item.name} x{item.quantity}</span>
                  <span>Rp {Math.round((item.price * (1 - item.discount / 100)) * item.quantity).toLocaleString('id-ID')}</span>
                </div>
              ))}
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>Rp {Math.round(subtotal).toLocaleString('id-ID')}</span>
            </div>

            <div className="summary-row">
              <span>Ongkir</span>
              <span>Rp {shipping.toLocaleString('id-ID')}</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Total Bayar</span>
              <span>Rp {Math.round(total).toLocaleString('id-ID')}</span>
            </div>

            <button
              onClick={handleCheckout}
              disabled={loading}
              className="place-order-btn"
            >
              {loading ? '⏳ Memproses...' : '✅ Pesan Sekarang'}
            </button>

            <button
              onClick={() => navigate('/cart')}
              className="back-to-cart-btn"
            >
              ← Kembali ke Keranjang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
