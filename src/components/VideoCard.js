import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPlay, FaEye, FaStar, FaDollarSign, FaClock, FaLock, FaTimes } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import PaymentModal from './PaymentModal';
import VideoModal from './VideoModal';

const VideoCard = ({ video, onUnlock }) => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const { user } = useAuth();

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatPrice = (price) => {
    return `$${price}`;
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

  // Verificar si el usuario puede acceder al video
  const canAccessVideo = () => {
    if (video.isFree) return true;
    if (!user) return false;
    
    const userPlan = user.plan || 'guest';
    
    switch (video.category) {
      case 'premium':
        return userPlan === 'premium' || userPlan === 'exclusive';
      case 'exclusive':
        return userPlan === 'exclusive';
      default:
        return true;
    }
  };



  const getRequiredPlan = () => {
    if (video.category === 'premium') return 'Premium';
    if (video.category === 'exclusive') return 'Exclusivo';
    return 'Básico';
  };

  const getPlanPrice = () => {
    if (video.category === 'premium') return '19.99';
    if (video.category === 'exclusive') return '49.99';
    return '0';
  };

  const handleUnlockClick = () => {
    setShowPaymentModal(true);
  };

  const handleViewDetails = () => {
    if (canAccessVideo()) {
      setShowVideoModal(true);
    } else {
      setShowPaymentModal(true);
    }
  };

  const cryptoPrices = {
    BTC: 0.0008,
    ETH: 0.012,
    USDT: 19.99,
    LTC: 0.15
  };

  return (
    <>
      <div className="video-card">
        <div className="video-thumbnail-container">
          <div className="video-thumbnail">
            {video.thumbnailUrl ? (
              <img 
                src={video.thumbnailUrl} 
                alt={video.title}
                className="thumbnail-image"
              />
            ) : (
              <div className="thumbnail-placeholder">
                <FaPlay className="play-icon" />
              </div>
            )}
          </div>
          <div className="video-overlay">
            <span className={`video-category ${getCategoryColor(video.category)}`}>
              {getCategoryLabel(video.category)}
            </span>
            <span className="video-duration">
              <FaClock />
              {formatDuration(video.duration || 0)}
            </span>
          </div>
          
          {/* Overlay de bloqueo para videos premium */}
          {!canAccessVideo() && (
            <div className="video-lock-overlay">
              <div className="lock-content">
                <div className="lock-icon">
                  <FaLock />
                </div>
                <h3>Contenido Bloqueado</h3>
                <p>Necesitas el plan {getRequiredPlan()} para acceder a este video</p>
                <div className="plan-info">
                  <span className="plan-price">Plan {getRequiredPlan()} - ${getPlanPrice()}/mes</span>
                  <p className="plan-description">Acceso completo a todo el contenido {getRequiredPlan().toLowerCase()}</p>
                </div>
                <button 
                  className="unlock-video-btn"
                  onClick={handleUnlockClick}
                >
                  <FaLock />
                  Desbloquear Plan {getRequiredPlan()}
                </button>
                <div className="lock-features">
                  <div className="feature-item">
                    <span className="feature-icon">✓</span>
                    <span>Acceso a {video.category === 'premium' ? '50+' : '20+'} videos</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">✓</span>
                    <span>Contenido exclusivo</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">✓</span>
                    <span>Soporte prioritario</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="video-info">
          <h3 className="video-title">
            <button 
              onClick={handleViewDetails}
              style={{
                background: 'none',
                border: 'none',
                color: '#ffffff',
                cursor: 'pointer',
                padding: 0,
                font: 'inherit',
                textAlign: 'left',
                width: '100%'
              }}
            >
              {video.title}
            </button>
          </h3>
          


          <div className="video-meta">
            <div className="video-stats">
              <span className="video-stat">
                <FaEye />
                {(video.views || 0).toLocaleString()}
              </span>
              <span className="video-stat">
                <FaStar />
                {(video.rating?.average || 0).toFixed(1)}
              </span>
            </div>
          </div>

          <div className="video-footer">
            <span className="video-creator">
              Por: {video.creator || 'Anónimo'}
            </span>
            <button 
              onClick={handleViewDetails}
              className="btn btn-primary btn-sm"
              style={{
                background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: '600',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'linear-gradient(135deg, #7c3aed, #6d28d9)';
                e.target.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'linear-gradient(135deg, #8b5cf6, #7c3aed)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <FaPlay />
              Ver Detalles
            </button>
          </div>
        </div>

        <style jsx>{`
          .video-card {
            background: #1a1a2e;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
            height: 100%;
            display: flex;
            flex-direction: column;
            border: 1px solid #2a2a3a;
            position: relative;
          }

          .video-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 10px 25px -3px rgba(0, 0, 0, 0.5);
          }

          .video-thumbnail-container {
            position: relative;
            height: 200px;
            overflow: hidden;
          }

          .video-thumbnail {
            width: 100%;
            height: 100%;
            position: relative;
            overflow: hidden;
          }

          .thumbnail-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.3s ease;
          }

          .video-card:hover .thumbnail-image {
            transform: scale(1.05);
          }

          .thumbnail-placeholder {
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #8b5cf6, #7c3aed);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 3rem;
          }

          .play-icon {
            opacity: 0.8;
            transition: opacity 0.2s ease;
          }

          .video-card:hover .play-icon {
            opacity: 1;
          }

          .video-card:hover .thumbnail-placeholder .play-icon {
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
            z-index: 1;
          }

          .video-lock-overlay {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2;
            backdrop-filter: blur(4px);
            animation: fadeIn 0.3s ease-out;
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: scale(0.95);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          .lock-content {
            text-align: center;
            color: white;
            padding: 1.5rem;
            max-width: 320px;
            background: rgba(26, 26, 46, 0.95);
            border-radius: 12px;
            border: 1px solid #2a2a3a;
            backdrop-filter: blur(10px);
          }

          .lock-icon {
            font-size: 3.5rem;
            color: #f59e0b;
            margin-bottom: 1.5rem;
            animation: pulse 2s infinite;
          }

          @keyframes pulse {
            0%, 100% {
              transform: scale(1);
              opacity: 1;
            }
            50% {
              transform: scale(1.1);
              opacity: 0.8;
            }
          }

          .lock-content h3 {
            font-size: 1.25rem;
            margin-bottom: 0.5rem;
            color: white;
          }

          .lock-content p {
            color: #a0a0a0;
            margin-bottom: 1rem;
            font-size: 0.875rem;
          }

          .plan-info {
            margin-bottom: 1rem;
          }

          .plan-price {
            display: block;
            font-size: 1.1rem;
            font-weight: bold;
            color: #f59e0b;
            margin-bottom: 0.25rem;
          }

          .plan-description {
            font-size: 0.75rem;
            color: #a0a0a0;
            margin: 0;
          }

          .unlock-video-btn {
            background: linear-gradient(135deg, #8b5cf6, #7c3aed);
            color: white;
            border: none;
            padding: 1rem 2rem;
            border-radius: 12px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin: 0 auto;
            font-size: 1rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
          }

          .unlock-video-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 25px rgba(139, 92, 246, 0.5);
            background: linear-gradient(135deg, #7c3aed, #6d28d9);
          }

          .unlock-video-btn:active {
            transform: translateY(-1px);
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

          .video-duration {
            background: rgba(0, 0, 0, 0.7);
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
            flex: 1;
            display: flex;
            flex-direction: column;
          }

          .video-title {
            font-size: 1.25rem;
            font-weight: bold;
            margin-bottom: 0.5rem;
            line-height: 1.3;
          }

          .video-title a {
            color: #ffffff;
            text-decoration: none;
            transition: color 0.2s ease;
          }

          .video-title a:hover {
            color: #8b5cf6;
          }



          .video-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
          }

          .video-stats {
            display: flex;
            gap: 1rem;
          }

          .video-stat {
            display: flex;
            align-items: center;
            gap: 0.25rem;
            color: #a0a0a0;
            font-size: 0.875rem;
          }

          .video-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: auto;
          }

          .video-creator {
            color: #a0a0a0;
            font-size: 0.875rem;
          }

          .lock-features {
            margin-top: 1.5rem;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
          }

          .feature-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: #a0a0a0;
            font-size: 0.875rem;
          }

          .feature-icon {
            font-size: 0.75rem;
            color: #f59e0b;
          }

          @media (max-width: 768px) {
            .video-info {
              padding: 1rem;
            }

            .video-title {
              font-size: 1.1rem;
            }

            .video-meta {
              flex-direction: column;
              align-items: flex-start;
              gap: 0.5rem;
            }

            .video-footer {
              flex-direction: column;
              gap: 1rem;
              align-items: stretch;
            }

            .lock-content {
              max-width: 280px;
              padding: 1rem;
            }

            .lock-icon {
              font-size: 3rem;
            }

            .unlock-video-btn {
              padding: 0.75rem 1.5rem;
              font-size: 0.875rem;
            }

            .lock-features {
              margin-top: 1rem;
              gap: 0.5rem;
            }

            .feature-item {
              font-size: 0.75rem;
            }
          }
        `}</style>
      </div>

      {/* Modal de pago */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        video={{
          title: `Plan ${getRequiredPlan()}`,
          priceUSD: parseFloat(getPlanPrice())
        }}
        selectedCrypto="USDT"
        cryptoPrices={cryptoPrices}
      />

      {/* Modal de video */}
      <VideoModal
        video={video}
        isOpen={showVideoModal}
        onClose={() => setShowVideoModal(false)}
      />
    </>
  );
};

export default VideoCard; 