import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import './ShoppingCart.css';

export function ShoppingCart() {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="shopping-cart">
        <div className="empty-cart">
          <h2>🛒 Keranjang Belanja Kosong</h2>
          <p>Anda belum menambahkan produk apapun ke keranjang</p>
          <button onClick={() => navigate('/')} className="continue-btn">
            Lanjut Berbelanja
          </button>
        </div>
      </div>
    );
  }

  const subtotal = getTotalPrice();
  const shipping = 50000;
  const total = subtotal + shipping;

  return (
    <div className="shopping-cart">
      <div className="cart-container">
        <h1>🛒 Keranjang Belanja</h1>

        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map(item => {
              const itemTotal = (item.price - (item.price * item.discount / 100)) * item.quantity;
              return (
                <div key={item.id} className="cart-item">
                  <img src={item.image_url} alt={item.name} className="item-image" />

                  <div className="item-details">
                    <h3>{item.name}</h3>
                    <p className="item-price">
                      Rp {Math.round(item.price * (1 - item.discount / 100)).toLocaleString('id-ID')}
                    </p>
                  </div>

                  <div className="item-quantity">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                    />
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>

                  <div className="item-total">
                    <p>Rp {Math.round(itemTotal).toLocaleString('id-ID')}</p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="remove-btn"
                    title="Hapus dari keranjang"
                  >
                    🗑️
                  </button>
                </div>
              );
            })}
          </div>

          <div className="cart-summary">
            <h2>📋 Ringkasan</h2>

            <div className="summary-row">
              <span>Subtotal ({cartItems.length} item)</span>
              <span>Rp {Math.round(subtotal).toLocaleString('id-ID')}</span>
            </div>

            <div className="summary-row">
              <span>Ongkir</span>
              <span>Rp {shipping.toLocaleString('id-ID')}</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Total</span>
              <span>Rp {Math.round(total).toLocaleString('id-ID')}</span>
            </div>

            <button onClick={() => navigate('/checkout')} className="checkout-btn">
              💳 Lanjut ke Checkout
            </button>

            <button onClick={() => navigate('/')} className="continue-shopping-btn">
              ← Lanjut Berbelanja
            </button>

            <button onClick={clearCart} className="clear-cart-btn">
              🗑️ Kosongkan Keranjang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
