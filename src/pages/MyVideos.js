import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaPlay, FaCalendar, FaDollarSign, FaBitcoin, FaEthereum, FaCreditCard } from 'react-icons/fa';
import VideoCard from '../components/VideoCard';

const MyVideos = () => {
  const [purchasedVideos, setPurchasedVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPurchasedVideos();
  }, []);

  const fetchPurchasedVideos = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/videos/user/purchased');
      setPurchasedVideos(response.data.purchasedVideos);
    } catch (error) {
      console.error('Error fetching purchased videos:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCryptoIcon = (crypto) => {
    const icons = {
      BTC: <FaBitcoin />,
      ETH: <FaEthereum />,
      USDT: <FaCreditCard />,
      LTC: <FaCreditCard />
    };
    return icons[crypto] || <FaCreditCard />;
  };

  const getCategoryLabel = (category) => {
    const labels = {
      basic: 'Básico',
      premium: 'Premium',
      exclusive: 'Exclusivo'
    };
    return labels[category] || category;
  };

  const getCategoryColor = (category) => {
    const colors = {
      basic: 'category-basic',
      premium: 'category-premium',
      exclusive: 'category-exclusive'
    };
    return colors[category] || 'category-basic';
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <span>Cargando tus videos...</span>
      </div>
    );
  }

  return (
    <div className="my-videos-page">
      <div className="container">
        <div className="page-header">
          <h1>Mis Videos</h1>
          <p>Videos que has comprado y puedes ver</p>
        </div>

        {purchasedVideos.length > 0 ? (
          <>
            {/* Stats Summary */}
            <div className="stats-summary">
              <div className="stat-item">
                <div className="stat-number">{purchasedVideos.length}</div>
                <div className="stat-label">Videos Comprados</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">
                  ${purchasedVideos.reduce((total, video) => total + video.price, 0).toFixed(2)}
                </div>
                <div className="stat-label">Total Gastado</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">
                  {new Set(purchasedVideos.map(video => video.cryptoUsed)).size}
                </div>
                <div className="stat-label">Criptomonedas Usadas</div>
              </div>
            </div>

            {/* Videos Grid */}
            <div className="videos-grid">
              {purchasedVideos.map(video => (
                <div key={video._id} className="purchased-video-card">
                  <div className="video-thumbnail-container">
                    <div className="video-thumbnail">
                      <FaPlay className="play-icon" />
                    </div>
                    <div className="video-overlay">
                      <span className={`video-category ${getCategoryColor(video.category)}`}>
                        {getCategoryLabel(video.category)}
                      </span>
                      <span className="purchase-badge">
                        <FaDollarSign />
                        Comprado
                      </span>
                    </div>
                  </div>

                  <div className="video-info">
                    <h3 className="video-title">
                      <Link to={`/video/${video._id}`}>
                        {video.title}
                      </Link>
                    </h3>
                    
                    <p className="video-description">
                      {video.description.length > 100 
                        ? `${video.description.substring(0, 100)}...` 
                        : video.description
                      }
                    </p>

                    <div className="purchase-details">
                      <div className="purchase-info">
                        <span className="purchase-date">
                          <FaCalendar />
                          Comprado: {formatDate(video.purchaseDate)}
                        </span>
                        <span className="purchase-price">
                          <FaDollarSign />
                          ${video.price}
                        </span>
                        <span className="purchase-crypto">
                          {getCryptoIcon(video.cryptoUsed)}
                          {video.cryptoUsed}
                        </span>
                      </div>
                    </div>

                    <div className="video-actions">
                      <Link to={`/video/${video._id}`} className="btn btn-primary btn-sm">
                        <FaPlay />
                        Ver Video
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">🎥</div>
            <h3 className="empty-state-title">No tienes videos comprados</h3>
            <p className="empty-state-description">
              Explora nuestro catálogo y compra tu primer video con criptomonedas
            </p>
            <Link to="/" className="btn btn-primary btn-lg">
              <FaPlay />
              Explorar Videos
            </Link>
          </div>
        )}
      </div>

      <style jsx>{`
        .my-videos-page {
          padding: 2rem 0;
        }

        .page-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .page-header h1 {
          font-size: 2.5rem;
          font-weight: bold;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .page-header p {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }

        .stats-summary {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .stat-item {
          background: white;
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-md);
          padding: 1.5rem;
          text-align: center;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: bold;
          color: var(--primary-color);
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: var(--text-secondary);
          font-size: 0.875rem;
          font-weight: 600;
          text-transform: uppercase;
        }

        .videos-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2rem;
        }

        .purchased-video-card {
          background: white;
          border-radius: var(--border-radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-md);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          border: 2px solid var(--success-color);
        }

        .purchased-video-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }

        .video-thumbnail-container {
          position: relative;
          height: 200px;
          overflow: hidden;
        }

        .video-thumbnail {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 3rem;
          position: relative;
        }

        .play-icon {
          opacity: 0.8;
          transition: opacity 0.2s ease;
        }

        .purchased-video-card:hover .play-icon {
          opacity: 1;
        }

        .video-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0.3) 0%,
            transparent 30%,
            transparent 70%,
            rgba(0, 0, 0, 0.3) 100%
          );
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 1rem;
        }

        .video-category {
          padding: 0.25rem 0.75rem;
          border-radius: 1rem;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          color: white;
        }

        .category-basic {
          background: #3b82f6;
        }

        .category-premium {
          background: #f59e0b;
        }

        .category-exclusive {
          background: #ec4899;
        }

        .purchase-badge {
          background: var(--success-color);
          color: white;
          padding: 0.25rem 0.5rem;
          border-radius: 0.25rem;
          font-size: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .video-info {
          padding: 1.5rem;
        }

        .video-title {
          font-size: 1.25rem;
          font-weight: bold;
          margin-bottom: 0.5rem;
          line-height: 1.3;
        }

        .video-title a {
          color: var(--text-primary);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .video-title a:hover {
          color: var(--primary-color);
        }

        .video-description {
          color: var(--text-secondary);
          margin-bottom: 1rem;
          line-height: 1.5;
        }

        .purchase-details {
          margin-bottom: 1rem;
        }

        .purchase-info {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .purchase-date,
        .purchase-price,
        .purchase-crypto {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .purchase-price {
          color: var(--success-color);
          font-weight: 600;
        }

        .purchase-crypto {
          color: var(--primary-color);
          font-weight: 600;
        }

        .video-actions {
          display: flex;
          justify-content: center;
        }

        .empty-state {
          text-align: center;
          padding: 4rem 1rem;
          color: var(--text-secondary);
        }

        .empty-state-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
          opacity: 0.5;
        }

        .empty-state-title {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
          color: var(--text-primary);
        }

        .empty-state-description {
          margin-bottom: 2rem;
          max-width: 400px;
          margin-left: auto;
          margin-right: auto;
        }

        .loading {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 3rem;
          color: var(--text-secondary);
          gap: 1rem;
        }

        .loading-spinner {
          width: 2rem;
          height: 2rem;
          border: 2px solid var(--border-color);
          border-top: 2px solid var(--primary-color);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .page-header h1 {
            font-size: 2rem;
          }

          .stats-summary {
            grid-template-columns: 1fr;
          }

          .videos-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .purchase-info {
            gap: 0.25rem;
          }
        }
      `}</style>
    </div>
  );
};

export default MyVideos; 