import React, { useState, useEffect, useContext, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import './ProductDetail.css';

export function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const fetchProduct = useCallback(async () => {
    try {
      const response = await fetch(`http://localhost:5252/api/products/${id}`);
      const data = await response.json();
      setProduct(data.product);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching product:', error);
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  const handleAddToCart = () => {
    if (product && quantity > 0) {
      addToCart(product, quantity);
      alert(`✅ ${quantity}x ${product.name} ditambahkan ke keranjang!`);
      navigate('/cart');
    }
  };

  if (loading) {
    return <div className="loading">Memuat detail produk...</div>;
  }

  if (!product) {
    return <div className="error">Produk tidak ditemukan</div>;
  }

  const discountedPrice = product.price * (1 - product.discount / 100);
  const savings = product.price - discountedPrice;

  return (
    <div className="product-detail">
      <div className="product-detail-container">
        <button onClick={() => navigate(-1)} className="back-btn">← Kembali</button>

        <div className="product-detail-content">
          <div className="product-detail-image">
            <img src={product.image_url} alt={product.name} />
            {product.discount > 0 && (
              <div className="discount-badge">{product.discount}% OFF</div>
            )}
          </div>

          <div className="product-detail-info">
            <h1>{product.name}</h1>
            <p className="brand">👤 Brand: {product.brand}</p>
            <p className="category">📁 Kategori: {product.category}</p>

            <div className="description">
              <h3>Deskripsi Produk</h3>
              <p>{product.description}</p>
            </div>

            <div className="price-section">
              {product.discount > 0 ? (
                <>
                  <span className="original-price">Rp {product.price.toLocaleString('id-ID')}</span>
                  <span className="current-price">Rp {Math.round(discountedPrice).toLocaleString('id-ID')}</span>
                  <span className="savings">💰 Hemat Rp {Math.round(savings).toLocaleString('id-ID')}</span>
                </>
              ) : (
                <span className="current-price">Rp {product.price.toLocaleString('id-ID')}</span>
              )}
            </div>

            <div className="stock-info">
              <p>📦 Stok Tersedia: <strong>{product.stock}</strong></p>
            </div>

            <div className="purchase-section">
              <div className="quantity-selector">
                <label>Jumlah:</label>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <input type="number" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} />
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="add-to-cart-btn-large"
              >
                {product.stock === 0 ? '❌ Stok Habis' : '🛒 Tambah ke Keranjang'}
              </button>
            </div>

            <div className="product-benefits">
              <h3>Keuntungan</h3>
              <ul>
                <li>✅ Produk Original Bergaransi</li>
                <li>✅ Pengiriman Cepat</li>
                <li>✅ Garansi Resmi</li>
                <li>✅ Customer Support 24/7</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
