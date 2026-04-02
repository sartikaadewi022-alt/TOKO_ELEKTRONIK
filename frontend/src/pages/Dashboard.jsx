import React, { useState, useEffect, useContext, useCallback } from 'react';
import { CartContext } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import './Dashboard.css';

export function Dashboard() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const filterAndSortProducts = useCallback(() => {
    let filtered = products;

    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    const sortMap = {
      'name': (a, b) => a.name.localeCompare(b.name),
      'price-low': (a, b) => (a.price * (1 - a.discount / 100)) - (b.price * (1 - b.discount / 100)),
      'price-high': (a, b) => (b.price * (1 - b.discount / 100)) - (a.price * (1 - a.discount / 100)),
      'newest': (a, b) => new Date(b.created_at) - new Date(a.created_at)
    };

    if (sortMap[sortBy]) {
      filtered.sort(sortMap[sortBy]);
    }

    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchTerm, sortBy]);

  useEffect(() => {
    filterAndSortProducts();
  }, [filterAndSortProducts]);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:5252/api/products');
      const data = await response.json();
      setProducts(data.products);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch('http://localhost:5252/api/products-categories');
      const data = await response.json();
      setCategories(data.categories);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };



  const handleAddToCart = (product) => {
    addToCart(product);
    alert('✅ Produk ditambahkan ke keranjang!');
  };

  if (loading) {
    return <div className="loading">Loading produk...</div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <h1>🛒 Katalog Produk</h1>

        <div className="filters-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Cari produk..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              <option value="">Semua Kategori</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="name">Urutkan: Nama</option>
              <option value="price-low">Harga: Rendah ke Tinggi</option>
              <option value="price-high">Harga: Tinggi ke Rendah</option>
              <option value="newest">Terbaru</option>
            </select>
          </div>
        </div>

        <div className="results-info">
          Menampilkan <strong>{filteredProducts.length}</strong> dari <strong>{products.length}</strong> produk
        </div>

        {filteredProducts.length === 0 ? (
          <div className="no-products">
            <p>😞 Tidak ada produk yang ditemukan</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
