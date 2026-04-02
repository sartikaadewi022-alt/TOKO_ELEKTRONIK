import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    brand: '',
    stock: '',
    discount: '',
    image_url: ''
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5252/api/products');
      setProducts(res.data.products || res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching products:', err);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      price: product.price,
      description: product.description,
      category: product.category,
      brand: product.brand,
      stock: product.stock,
      discount: product.discount,
      image_url: product.image_url
    });
    setShowForm(true);
  };

  const handleAddNew = () => {
    setEditingId(null);
    setFormData({
      name: '',
      price: '',
      description: '',
      category: '',
      brand: '',
      stock: '',
      discount: '',
      image_url: ''
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Validate required fields
      if (!formData.name || !formData.price || !formData.category || !formData.brand) {
        alert('Nama, Harga, Kategori, dan Brand harus diisi!');
        return;
      }

      const token = localStorage.getItem('token');
      const submitData = {
        name: formData.name,
        price: parseFloat(formData.price),
        description: formData.description,
        image_url: formData.image_url,
        category: formData.category,
        brand: formData.brand,
        stock: parseInt(formData.stock) || 0,
        discount: parseInt(formData.discount) || 0
      };

      if (editingId) {
        // Update existing
        const res = await axios.put(
          `http://localhost:5252/api/admin/products/${editingId}`,
          submitData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log('Product updated:', res.data);
        alert('Produk berhasil diperbarui');
      } else {
        // Add new
        const res = await axios.post(
          'http://localhost:5252/api/admin/products',
          submitData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log('Product created:', res.data);
        alert('Produk berhasil ditambahkan');
      }
      setShowForm(false);
      setFormData({
        name: '',
        price: '',
        description: '',
        category: '',
        brand: '',
        stock: '',
        discount: '',
        image_url: ''
      });
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      console.error('Error saving product:', err);
      console.error('Response:', err.response?.data);
      alert('Error: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus produk ini? Tindakan ini tidak dapat dibatalkan.')) {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.delete(
          `http://localhost:5252/api/admin/products/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log('Product deleted:', res.data);
        alert('Produk berhasil dihapus');
        fetchProducts();
      } catch (err) {
        console.error('Error deleting product:', err);
        console.error('Response:', err.response?.data);
        alert('Error: ' + (err.response?.data?.error || err.message));
      }
    }
  };

  if (loading) {
    return <div className="admin-section"><p>Memuat produk...</p></div>;
  }

  return (
    <div className="admin-section">
      <div className="section-header">
        <h1>Manajemen Produk</h1>
        <button className="btn btn-primary" onClick={handleAddNew}>
          + Tambah Produk
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h2>{editingId ? 'Edit Produk' : 'Tambah Produk Baru'}</h2>
          <form onSubmit={handleSubmit} className="admin-form">
            <div className="form-group">
              <label>Nama Produk</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Harga</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Stok</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Diskon (%)</label>
                <input
                  type="number"
                  name="discount"
                  value={formData.discount}
                  onChange={handleInputChange}
                  min="0"
                  max="100"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Kategori</label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Brand</label>
                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Deskripsi</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="4"
              />
            </div>

            <div className="form-group">
              <label>URL Gambar</label>
              <input
                type="url"
                name="image_url"
                value={formData.image_url}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Simpan
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowForm(false)}
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-responsive">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Nama</th>
              <th>Kategori</th>
              <th>Harga</th>
              <th>Stok</th>
              <th>Diskon</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td className="product-name">{product.name}</td>
                <td>{product.category}</td>
                <td>Rp {parseFloat(product.price).toLocaleString('id-ID')}</td>
                <td>
                  <span className={`stock-badge ${product.stock > 10 ? 'in-stock' : 'low-stock'}`}>
                    {product.stock}
                  </span>
                </td>
                <td>{product.discount}%</td>
                <td className="action-buttons">
                  <button
                    className="btn btn-sm btn-edit"
                    onClick={() => handleEdit(product)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-delete"
                    onClick={() => handleDelete(product.id)}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductManagement;
