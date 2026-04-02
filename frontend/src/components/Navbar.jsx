import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import './Navbar.css';

export function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { getTotalItems } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to={user ? '/' : '/login'} className="navbar-logo">
          🛍️ TOKO ELEKTRONIK
        </Link>

        <div className="navbar-menu">
          {user ? (
            <>
              <div className="navbar-items">
                <Link to="/" className="nav-link">Produk</Link>
                <Link to="/cart" className="nav-link">
                  🛒 Keranjang ({getTotalItems()})
                </Link>
                <Link to="/orders" className="nav-link">Pesanan</Link>
                <Link to="/profile" className="nav-link">Profil</Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="nav-link admin-link">
                    ⚙️ Admin
                  </Link>
                )}
              </div>
              <div className="navbar-user">
                <span className="user-name">👤 {user.username}</span>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
              </div>
            </>
          ) : (
            <div className="navbar-auth">
              <Link to="/login" className="nav-link">Masuk</Link>
              <Link to="/register" className="nav-link register-link">Daftar</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
