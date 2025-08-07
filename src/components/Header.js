import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaPlay, FaUser, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo" onClick={closeMobileMenu}>
          <FaPlay />
          Crypto Video Store
        </Link>

        {/* Menú de navegación - Solo visible si el usuario está autenticado */}
        {user && (
          <nav className={`nav-menu ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              Inicio
            </Link>
            
            <Link 
              to="/my-videos" 
              className={`nav-link ${isActive('/my-videos') ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              Mis Videos
            </Link>
            <Link 
              to="/payment-history" 
              className={`nav-link ${isActive('/payment-history') ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              Historial
            </Link>
          </nav>
        )}

        {/* Menú de usuario */}
        <div className="user-menu">
          {user ? (
            <div className="user-dropdown">
              <div className="user-avatar">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <div className="dropdown-content">
                <Link to="/profile" className="dropdown-item">
                  <FaUser />
                  Perfil
                </Link>
                <button onClick={handleLogout} className="dropdown-item">
                  <FaSignOutAlt />
                  Cerrar Sesión
                </button>
              </div>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-outline btn-sm">
                Iniciar Sesión
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Registrarse
              </Link>
            </div>
          )}

          {/* Botón móvil */}
          <button 
            className="mobile-menu-btn"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      <style jsx>{`
        .header {
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
          color: white;
          padding: 1rem 0;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .logo {
          font-size: 1.5rem;
          font-weight: bold;
          text-decoration: none;
          color: white;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .nav-menu {
          display: flex;
          align-items: center;
          gap: 2rem;
          list-style: none;
        }

        .nav-link {
          color: white;
          text-decoration: none;
          font-weight: 500;
          transition: opacity 0.2s ease;
        }

        .nav-link:hover {
          opacity: 0.8;
        }

        .nav-link.active {
          font-weight: 600;
          text-decoration: underline;
        }

        .user-menu {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .user-dropdown {
          position: relative;
          display: inline-block;
        }

        .user-avatar {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          color: white;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .user-avatar:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        .dropdown-content {
          display: none;
          position: absolute;
          right: 0;
          background-color: white;
          min-width: 160px;
          box-shadow: 0 8px 16px rgba(0,0,0,0.2);
          z-index: 1;
          border-radius: 8px;
          overflow: hidden;
        }

        .user-dropdown:hover .dropdown-content {
          display: block;
        }

        .dropdown-item {
          color: #333;
          padding: 12px 16px;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: background-color 0.2s ease;
        }

        .dropdown-item:hover {
          background-color: #f1f5f9;
        }

        .dropdown-item:last-child {
          border-top: 1px solid #e5e7eb;
        }

        .auth-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: white;
          font-size: 1.25rem;
          cursor: pointer;
          padding: 0.5rem;
        }

        @media (max-width: 768px) {
          .nav-menu {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: linear-gradient(135deg, #8b5cf6, #7c3aed);
            flex-direction: column;
            padding: 1rem;
            gap: 1rem;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          }

          .nav-menu.mobile-open {
            display: flex;
          }

          .mobile-menu-btn {
            display: block;
          }

          .auth-buttons {
            display: none;
          }

          .user-dropdown {
            display: none;
          }
        }
      `}</style>
    </header>
  );
};

export default Header; 