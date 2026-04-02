import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Profile.css';

export function Profile() {
  const { user, updateProfile, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    phone: user?.phone || '',
    address: user?.address || ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        phone: user.phone || '',
        address: user.address || ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await updateProfile(formData.phone, formData.address);
      setSuccess('✅ Profil berhasil diperbarui!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('❌ Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    if (window.confirm('Apakah Anda yakin ingin logout?')) {
      logout();
      navigate('/login');
    }
  };

  return (
    <div className="profile">
      <div className="profile-container">
        <h1>👤 Profil Pengguna</h1>

        <div className="profile-content">
          <div className="profile-card">
            <h2>📋 Informasi Akun</h2>

            {success && <div className="success-message">{success}</div>}
            {error && <div className="error-message">{error}</div>}

            <div className="info-display">
              <div className="info-item">
                <label>Username</label>
                <p>{user?.username}</p>
              </div>

              <div className="info-item">
                <label>Email</label>
                <p>{user?.email}</p>
              </div>

              <div className="info-item">
                <label>Role</label>
                <p className="role-badge">{user?.role === 'admin' ? '👑 Admin' : '👤 User'}</p>
              </div>

              <div className="info-item">
                <label>Bergabung Sejak</label>
                <p>{user?.created_at ? new Date(user.created_at).toLocaleDateString('id-ID') : '-'}</p>
              </div>
            </div>
          </div>

          <div className="profile-card">
            <h2>✏️ Edit Profil</h2>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nomor Telepon</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="08xxxxxxxxxx"
                />
              </div>

              <div className="form-group">
                <label>Alamat Pengiriman</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Masukkan alamat lengkap Anda"
                  rows="4"
                />
              </div>

              <button type="submit" className="save-btn" disabled={loading}>
                {loading ? '⏳ Menyimpan...' : '💾 Simpan Perubahan'}
              </button>
            </form>
          </div>

          <div className="profile-card">
            <h2>⚙️ Pengaturan Akun</h2>

            <div className="settings-list">
              <button className="settings-item disabled-item">
                🔐 Ubah Password (Segera Hadir)
              </button>
              <button className="settings-item disabled-item">
                🔔 Notifikasi (Segera Hadir)
              </button>
              <button onClick={handleLogout} className="settings-item logout-item">
                🚪 Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
