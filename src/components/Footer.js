import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaPlay, FaGithub, FaTwitter, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  const location = useLocation();
  const currentYear = new Date().getFullYear();

  // No mostrar footer en páginas de login/register
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';
  if (isAuthPage) {
    return null;
  }

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-logo">
            <FaPlay />
            <span>Crypto Video Store</span>
          </div>
          <p className="footer-description">
            La mejor plataforma para comprar videos con criptomonedas
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h4>Plataforma</h4>
            <Link to="/" className="footer-link">Inicio</Link>
            <Link to="/my-videos" className="footer-link">Mis Videos</Link>
            <Link to="/payment-history" className="footer-link">Historial</Link>
          </div>

          <div className="footer-column">
            <h4>Cuenta</h4>
            <Link to="/login" className="footer-link">Iniciar Sesión</Link>
            <Link to="/register" className="footer-link">Registrarse</Link>
            <Link to="/profile" className="footer-link">Perfil</Link>
          </div>

          <div className="footer-column">
            <h4>Soporte</h4>
            <a href="mailto:soporte@cryptovideostore.com" className="footer-link">
              <FaEnvelope /> Contacto
            </a>
            <button className="footer-link" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, margin: 0, font: 'inherit' }}>Ayuda</button>
            <button className="footer-link" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, margin: 0, font: 'inherit' }}>FAQ</button>
          </div>

          <div className="footer-column">
            <h4>Síguenos</h4>
            <div className="social-links">
              <button className="social-link" aria-label="GitHub" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, margin: 0, font: 'inherit' }}>
                <FaGithub />
              </button>
              <button className="social-link" aria-label="Twitter" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, margin: 0, font: 'inherit' }}>
                <FaTwitter />
              </button>
              <a href="mailto:info@cryptovideostore.com" className="social-link" aria-label="Email">
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Crypto Video Store. Todos los derechos reservados.</p>
          <div className="footer-legal">
            <button className="footer-link" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, margin: 0, font: 'inherit' }}>Términos de Servicio</button>
            <button className="footer-link" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, margin: 0, font: 'inherit' }}>Política de Privacidad</button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: #1a1a2e;
          color: white;
          padding: 3rem 0 1rem;
          margin-top: auto;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .footer-section {
          text-align: center;
          margin-bottom: 2rem;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
        }

        .footer-description {
          color: #a0a0a0;
          max-width: 400px;
          margin: 0 auto;
        }

        .footer-links {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .footer-column h4 {
          margin-bottom: 1rem;
          color: white;
          font-size: 1.1rem;
        }

        .footer-link {
          display: block;
          color: #a0a0a0;
          text-decoration: none;
          margin-bottom: 0.5rem;
          transition: color 0.2s ease;
        }

        .footer-link:hover {
          color: white;
        }

        .social-links {
          display: flex;
          gap: 1rem;
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2.5rem;
          height: 2.5rem;
          background: #2a2a3a;
          border-radius: 50%;
          color: white;
          text-decoration: none;
          transition: background-color 0.2s ease;
        }

        .social-link:hover {
          background: #3a3a4a;
        }

        .footer-bottom {
          border-top: 1px solid #2a2a3a;
          padding-top: 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .footer-legal {
          display: flex;
          gap: 1rem;
        }

        @media (max-width: 768px) {
          .footer-links {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
          }

          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }

          .footer-legal {
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .footer-links {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer; 