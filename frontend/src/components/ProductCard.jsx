import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

export function ProductCard({ product, onAddToCart }) {
  const discountedPrice = product.price * (1 - product.discount / 100);

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image_url} alt={product.name} className="product-image" />
        {product.discount > 0 && (
          <div className="discount-badge">{product.discount}%</div>
        )}
        {product.stock === 0 && (
          <div className="stock-badge">Stok Habis</div>
        )}
      </div>

      <div className="product-info">
        <Link to={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description?.substring(0, 60)}...</p>

        <div className="product-pricing">
          {product.discount > 0 ? (
            <>
              <span className="original-price">Rp {product.price.toLocaleString('id-ID')}</span>
              <span className="discounted-price">Rp {Math.round(discountedPrice).toLocaleString('id-ID')}</span>
            </>
          ) : (
            <span className="price">Rp {product.price.toLocaleString('id-ID')}</span>
          )}
        </div>

        <div className="product-stock">Stok: {product.stock}</div>

        <button
          onClick={() => onAddToCart(product)}
          disabled={product.stock === 0}
          className="add-to-cart-btn"
        >
          {product.stock === 0 ? 'Stok Habis' : '🛒 Keranjang'}
        </button>
      </div>
    </div>
  );
}
