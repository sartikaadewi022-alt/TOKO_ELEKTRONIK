import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5252/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data.users || res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching users:', err);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Hapus user ini? Tindakan ini tidak dapat dibatalkan.')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(
          `http://localhost:5252/api/admin/users/${userId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert('User berhasil dihapus');
        fetchUsers();
        setSelectedUser(null);
      } catch (err) {
        console.error('Error deleting user:', err);
        alert('Error: ' + (err.response?.data?.error || err.message));
      }
    }
  };

  if (loading) {
    return <div className="admin-section"><p>Memuat pengguna...</p></div>;
  }

  return (
    <div className="admin-section">
      <h1>Manajemen Pengguna</h1>

      <div className="users-container">
        <div className="users-list">
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Email</th>
                  <th>No. Telepon</th>
                  <th>Role</th>
                  <th>Tanggal Daftar</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? (
                  users.map(user => (
                    <tr key={user.id}>
                      <td className="username">{user.username}</td>
                      <td>{user.email}</td>
                      <td>{user.phone || '-'}</td>
                      <td>
                        <span className={`role-badge role-${user.role}`}>
                          {user.role}
                        </span>
                      </td>
                      <td>{new Date(user.created_at).toLocaleDateString('id-ID')}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-view"
                          onClick={() => setSelectedUser(user)}
                        >
                          Detail
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">Tidak ada pengguna</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {selectedUser && (
          <div className="user-detail-panel">
            <div className="detail-header">
              <h2>Detail Pengguna</h2>
              <button
                className="btn-close"
                onClick={() => setSelectedUser(null)}
              >
                ✕
              </button>
            </div>

            <div className="detail-content">
              <div className="user-avatar">
                <div className="avatar-placeholder">
                  {selectedUser.username.charAt(0).toUpperCase()}
                </div>
              </div>

              <div className="detail-row">
                <label>Username:</label>
                <span>{selectedUser.username}</span>
              </div>

              <div className="detail-row">
                <label>Email:</label>
                <span>{selectedUser.email}</span>
              </div>

              <div className="detail-row">
                <label>No. Telepon:</label>
                <span>{selectedUser.phone || '-'}</span>
              </div>

              <div className="detail-row">
                <label>Alamat:</label>
                <span>{selectedUser.address || '-'}</span>
              </div>

              <div className="detail-row">
                <label>Role:</label>
                <span className={`role-badge role-${selectedUser.role}`}>
                  {selectedUser.role}
                </span>
              </div>

              <div className="detail-row">
                <label>Tanggal Daftar:</label>
                <span>{new Date(selectedUser.created_at).toLocaleDateString('id-ID')}</span>
              </div>

              <div className="detail-actions">
                {selectedUser.role !== 'admin' && (
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDeleteUser(selectedUser.id)}
                  >
                    Hapus User
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserManagement;
