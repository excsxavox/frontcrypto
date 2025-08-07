import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { 
  FaPlay, 
  FaEye, 
  FaStar, 
  FaDollarSign, 
  FaClock, 
  FaUser, 
  FaCalendar,
  FaBitcoin,
  FaEthereum,
  FaCreditCard,
  FaLock,
  FaCheck,
  FaArrowLeft
} from 'react-icons/fa';
import PaymentModal from '../components/PaymentModal';

const VideoDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [video, setVideo] = useState(null);
  const [purchaseInfo, setPurchaseInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCrypto, setSelectedCrypto] = useState('BTC');
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  useEffect(() => {
    fetchVideoDetails();
  }, [id]);

  const fetchVideoDetails = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/videos/${id}`);
      setVideo(response.data.video);

      if (user) {
        const purchaseResponse = await axios.get(`/api/videos/${id}/purchase-info`);
        setPurchaseInfo(purchaseResponse.data);
      }
    } catch (error) {
      console.error('Error fetching video details:', error);
      toast.error('Error al cargar el video');
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setShowPaymentModal(true);
  };



  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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

  const getCryptoIcon = (crypto) => {
    const icons = {
      BTC: <FaBitcoin />,
      ETH: <FaEthereum />,
      USDT: <FaCreditCard />,
      LTC: <FaCreditCard />
    };
    return icons[crypto] || <FaCreditCard />;
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <span>Cargando video...</span>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="error-page">
        <h2>Video no encontrado</h2>
        <p>El video que buscas no existe o ha sido removido.</p>
      </div>
    );
  }

  const hasPurchased = purchaseInfo?.hasPurchased || false;

  return (
    <div className="video-detail">
      {/* Header con botón de regreso */}
      <div className="video-header-nav">
        <button 
          className="back-button"
          onClick={() => navigate(-1)}
        >
          <FaArrowLeft />
          Volver
        </button>
        <h2 className="page-title">Detalles del Video</h2>
      </div>

      <div className="container">
        {/* Video Player Section */}
        <div className="video-player-section">
          <div className="video-player">
            {hasPurchased ? (
              <div className="video-content">
                <video controls className="video-element">
                  <source src={video.videoUrl} type="video/mp4" />
                  Tu navegador no soporta el elemento de video.
                </video>
              </div>
            ) : (
              <div className="video-preview">
                <div className="preview-overlay">
                  <FaPlay className="preview-icon" />
                  <p>Compra este video para verlo completo</p>
                </div>
              </div>
            )}
          </div>

          <div className="video-info">
            <div className="video-header">
              <h1 className="video-title">{video.title}</h1>
              <span className={`video-category ${getCategoryColor(video.category)}`}>
                {getCategoryLabel(video.category)}
              </span>
            </div>

            <div className="video-stats">
              <span className="stat">
                <FaEye />
                {video.views.toLocaleString()} vistas
              </span>
              <span className="stat">
                <FaStar />
                {video.rating.average.toFixed(1)} ({video.rating.count} calificaciones)
              </span>
              <span className="stat">
                <FaClock />
                {formatDuration(video.duration)}
              </span>
              <span className="stat">
                <FaCalendar />
                {formatDate(video.releaseDate)}
              </span>
            </div>

            <div className="video-description">
              <h3>Descripción</h3>
              <p>{video.description}</p>
            </div>

            <div className="video-creator">
              <h3>Creador</h3>
              <p><FaUser /> {video.creator}</p>
            </div>
          </div>
        </div>

        {/* Purchase Section */}
        {video.isFree ? (
          <div className="purchase-section">
            <div className="purchase-card">
              <div className="purchase-header free-header">
                <h2>Video Gratuito</h2>
                <div className="price-display">
                  <span className="free-badge-large">GRATIS</span>
                </div>
              </div>
              <div className="free-content">
                <FaPlay className="play-icon" />
                <h3>¡Disfruta este video!</h3>
                <p>Este video es completamente gratuito. Haz clic en reproducir para comenzar.</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="purchase-section">
            <div className="purchase-card">
              <div className="purchase-header">
                <h2>Comprar Video</h2>
                <div className="price-display">
                  <FaDollarSign />
                  <span className="price">${video.priceUSD}</span>
                </div>
              </div>

              {hasPurchased ? (
                <div className="purchased-status">
                  <FaCheck className="check-icon" />
                  <h3>Ya has comprado este video</h3>
                  <p>Disfruta del contenido completo arriba</p>
                </div>
              ) : (
                <>
                  <div className="crypto-options">
                    <h3>Selecciona tu criptomoneda</h3>
                    <div className="crypto-grid">
                      {purchaseInfo?.cryptoPrices && Object.entries(purchaseInfo.cryptoPrices).map(([crypto, price]) => (
                        <button
                          key={crypto}
                          className={`crypto-option ${selectedCrypto === crypto ? 'selected' : ''}`}
                          onClick={() => setSelectedCrypto(crypto)}
                        >
                          <div className="crypto-icon">
                            {getCryptoIcon(crypto)}
                          </div>
                          <div className="crypto-info">
                            <span className="crypto-name">{crypto}</span>
                            <span className="crypto-price">{price.toFixed(6)}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                                  <button
                  className="btn btn-primary btn-lg purchase-btn"
                  onClick={handlePurchase}
                >
                  <FaLock />
                  Comprar con {selectedCrypto}
                </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        video={video}
        selectedCrypto={selectedCrypto}
        cryptoPrices={purchaseInfo?.cryptoPrices}
      />

      <style jsx>{`
        .video-detail {
          padding: 2rem 0;
        }

        .video-header-nav {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
          padding: 0 1rem;
        }

        .back-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
        }

        .back-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(139, 92, 246, 0.5);
          background: linear-gradient(135deg, #7c3aed, #6d28d9);
        }

        .back-button:active {
          transform: translateY(0);
        }

        .page-title {
          color: #ffffff;
          font-size: 1.5rem;
          font-weight: bold;
          margin: 0;
        }

        .video-player-section {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .video-player {
          background: #000;
          border-radius: var(--border-radius-lg);
          overflow: hidden;
          aspect-ratio: 16/9;
        }

        .video-content {
          width: 100%;
          height: 100%;
        }

        .video-element {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .video-preview {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .preview-overlay {
          text-align: center;
          color: white;
        }

        .preview-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
          opacity: 0.8;
        }

        .video-info {
          padding: 1.5rem;
          background: white;
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-md);
        }

        .video-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }

        .video-title {
          font-size: 1.75rem;
          font-weight: bold;
          color: var(--text-primary);
          margin: 0;
          flex: 1;
          margin-right: 1rem;
        }

        .video-category {
          padding: 0.25rem 0.75rem;
          border-radius: 1rem;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          color: white;
          white-space: nowrap;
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

        .video-stats {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }

        .stat {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .video-description,
        .video-creator {
          margin-bottom: 1.5rem;
        }

        .video-description h3,
        .video-creator h3 {
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
          color: var(--text-primary);
        }

        .purchase-section {
          max-width: 400px;
          margin: 0 auto;
        }

        .purchase-card {
          background: white;
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-md);
          overflow: hidden;
        }

        .purchase-header {
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
          color: white;
          padding: 1.5rem;
          text-align: center;
        }

        .free-header {
          background: linear-gradient(135deg, #10b981, #059669);
        }

        .free-badge-large {
          background: #10b981;
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 1rem;
          font-size: 1rem;
          font-weight: bold;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .free-content {
          padding: 2rem;
          text-align: center;
          color: #10b981;
        }

        .free-content .play-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          opacity: 0.8;
        }

        .free-content h3 {
          margin-bottom: 0.5rem;
          color: #10b981;
        }

        .free-content p {
          color: #a0a0a0;
          margin-bottom: 0;
        }

        .purchase-header h2 {
          margin: 0 0 1rem 0;
          font-size: 1.5rem;
        }

        .price-display {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-size: 2rem;
          font-weight: bold;
        }

        .crypto-options {
          padding: 1.5rem;
        }

        .crypto-options h3 {
          margin-bottom: 1rem;
          color: var(--text-primary);
        }

        .crypto-grid {
          display: grid;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .crypto-option {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          border: 2px solid var(--border-color);
          border-radius: var(--border-radius);
          background: white;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .crypto-option:hover {
          border-color: var(--primary-color);
        }

        .crypto-option.selected {
          border-color: var(--primary-color);
          background: rgba(139, 92, 246, 0.1);
        }

        .crypto-icon {
          font-size: 1.5rem;
          color: var(--primary-color);
        }

        .crypto-info {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .crypto-name {
          font-weight: 600;
          color: var(--text-primary);
        }

        .crypto-price {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .purchase-btn {
          width: 100%;
          margin: 0 1.5rem 1.5rem;
        }

        .purchased-status {
          padding: 2rem;
          text-align: center;
          color: var(--success-color);
        }

        .check-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .purchased-status h3 {
          margin-bottom: 0.5rem;
          color: var(--success-color);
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

        .error-page {
          text-align: center;
          padding: 3rem 1rem;
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .video-player-section {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .video-header {
            flex-direction: column;
            gap: 1rem;
          }

          .video-stats {
            gap: 1rem;
          }


        }
      `}</style>
    </div>
  );
};

export default VideoDetail; 