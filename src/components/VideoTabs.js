import React, { useState } from 'react';
import { FaLock, FaPlay, FaCrown, FaStar } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import VideoCard from './VideoCard';

const VideoTabs = ({ videos, onUnlock }) => {
  const [activeTab, setActiveTab] = useState('guest');
  const { user } = useAuth();
  
  // Determinar el plan del usuario
  const userPlan = user?.plan || 'guest';
  
  console.log('🎯 VideoTabs renderizado con:', {
    totalVideos: videos?.length || 0,
    userPlan: userPlan,
    activeTab: activeTab
  });

  const tabs = [
    {
      id: 'guest',
      name: 'Gratuitos',
      icon: <FaPlay />,
      color: '#6b7280',
      description: 'Contenido gratuito para todos'
    },
    {
      id: 'premium',
      name: 'Premium',
      icon: <FaStar />,
      color: '#f59e0b',
      description: 'Contenido premium de pago',
      locked: userPlan === 'guest'
    },
    {
      id: 'exclusive',
      name: 'Exclusivo',
      icon: <FaCrown />,
      color: '#ec4899',
      description: 'Contenido exclusivo VIP',
      locked: userPlan === 'guest' || userPlan === 'premium'
    }
  ];

  const filterVideosByPlan = (planId) => {
    console.log('🔍 Filtrando videos para plan:', planId);
    console.log('📹 Videos disponibles:', videos);
    console.log('👤 Plan del usuario:', userPlan);
    
    switch (planId) {
      case 'guest':
        // Mostrar SOLO videos que sean realmente gratuitos
        const freeVideos = videos.filter(video => {
          const isActuallyFree = video.isFree === true || video.isFree === 1;
          console.log(`🎬 Video "${video.title}": isFree=${video.isFree}, category=${video.category}, realmente gratuito: ${isActuallyFree}`);
          return isActuallyFree;
        });
        console.log('🆓 Videos gratuitos encontrados:', freeVideos.length);
        return freeVideos;
      case 'premium':
        // Mostrar videos premium si el usuario tiene acceso
        if (userPlan === 'premium' || userPlan === 'exclusive' || userPlan === 'basic') {
          const premiumVideos = videos.filter(video => video.category === 'premium');
          console.log('⭐ Videos premium encontrados:', premiumVideos.length);
          return premiumVideos;
        }
        console.log('❌ Usuario no tiene acceso premium');
        return [];
      case 'exclusive':
        // Mostrar videos exclusivos si el usuario tiene acceso
        if (userPlan === 'exclusive') {
          const exclusiveVideos = videos.filter(video => video.category === 'exclusive');
          console.log('🔒 Videos exclusivos encontrados:', exclusiveVideos.length);
          return exclusiveVideos;
        }
        console.log('❌ Usuario no tiene acceso exclusivo');
        return [];
      default:
        return [];
    }
  };

  const getTabVideos = (tabId) => {
    return filterVideosByPlan(tabId);
  };

  const isTabLocked = (tab) => {
    if (tab.id === 'guest') return false;
    if (tab.id === 'premium') return userPlan === 'guest';
    if (tab.id === 'exclusive') return userPlan === 'guest' || userPlan === 'basic' || userPlan === 'premium';
    return false;
  };

  const handleUnlock = (tab) => {
    if (onUnlock) {
      onUnlock(tab);
    }
  };

  const handleTabClick = (tab) => {
    if (isTabLocked(tab)) {
      // Si el tab está bloqueado, activarlo para mostrar la información de suscripción
      setActiveTab(tab.id);
    } else {
      setActiveTab(tab.id);
    }
  };

  const getPlanBenefits = (planId) => {
    switch (planId) {
      case 'premium':
        return {
          price: '19.99',
          currency: 'USD',
          features: [
            'Acceso a 50+ videos premium',
            'Contenido exclusivo de trading',
            'Análisis técnico avanzado',
            'Soporte por email',
            'Actualizaciones mensuales',
            'Comunidad privada'
          ],
          cryptoPrices: {
            BTC: 0.0008,
            ETH: 0.012,
            USDT: 19.99,
            LTC: 0.15
          }
        };
      case 'exclusive':
        return {
          price: '49.99',
          currency: 'USD',
          features: [
            'Acceso a 20+ videos exclusivos',
            'Contenido VIP de alto nivel',
            'Análisis fundamental profundo',
            'Soporte prioritario 24/7',
            'Actualizaciones semanales',
            'Comunidad VIP exclusiva',
            'Sesiones de mentoring',
            'Alertas de trading en tiempo real'
          ],
          cryptoPrices: {
            BTC: 0.002,
            ETH: 0.03,
            USDT: 49.99,
            LTC: 0.38
          }
        };
      default:
        return null;
    }
  };

  return (
    <div className="video-tabs">
      {/* Tab Navigation */}
      <div className="tabs-navigation">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''} ${isTabLocked(tab) ? 'locked' : ''}`}
            onClick={() => handleTabClick(tab)}
            style={{ '--tab-color': tab.color }}
          >
            <div className="tab-icon">
              {isTabLocked(tab) ? <FaLock /> : tab.icon}
            </div>
            <div className="tab-content">
              <span className="tab-name">{tab.name}</span>
              <span className="tab-description">{tab.description}</span>
            </div>
            {isTabLocked(tab) && (
              <div className="lock-overlay">
                <FaLock />
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content-area">
        {(() => {
          const activeTabData = tabs.find(tab => tab.id === activeTab);
          if (!activeTabData) return null;

          if (isTabLocked(activeTabData)) {
            const planBenefits = getPlanBenefits(activeTabData.id);
            if (!planBenefits) return null;

            return (
              <div className="subscription-details">
                <div className="plan-header">
                  <div className="plan-icon">
                    {activeTabData.icon}
                  </div>
                  <h2>Plan {activeTabData.name}</h2>
                  <div className="plan-price">
                    <span className="price-amount">${planBenefits.price}</span>
                    <span className="price-period">/mes</span>
                  </div>
                </div>
                
                <div className="plan-features">
                  <h3>Beneficios Incluidos:</h3>
                  <ul className="features-list">
                    {planBenefits.features.map((feature, index) => (
                      <li key={index} className="feature-item">
                        <span className="feature-icon">✓</span>
                        <span className="feature-text">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="crypto-prices">
                  <h3>Precios en Criptomonedas:</h3>
                  <div className="crypto-grid">
                    {Object.entries(planBenefits.cryptoPrices).map(([crypto, amount]) => (
                      <div key={crypto} className="crypto-item">
                        <span className="crypto-symbol">{crypto}</span>
                        <span className="crypto-amount">{amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="plan-actions">
                  <button className="unlock-plan-btn" onClick={() => handleUnlock(activeTabData)}>
                    <FaLock />
                    Suscribirse al Plan {activeTabData.name}
                  </button>
                  <p className="plan-note">
                    Acceso inmediato después del pago. Cancelación en cualquier momento.
                  </p>
                </div>
              </div>
            );
          } else {
            return (
              <div className="videos-grid">
                {getTabVideos(activeTabData.id).length > 0 ? (
                  getTabVideos(activeTabData.id).map(video => (
                    <VideoCard 
                      key={video._id} 
                      video={video} 
                      onUnlock={handleUnlock}
                    />
                  ))
                ) : (
                  <div className="empty-tab">
                    <div className="empty-icon">📹</div>
                    <h3>No hay videos disponibles</h3>
                    <p>No hay videos en esta categoría por el momento.</p>
                  </div>
                )}
              </div>
            );
          }
        })()}
      </div>
    </div>
  );
};

export default VideoTabs;

// Estilos CSS para la nueva funcionalidad
const styles = `
  .subscription-details {
    background: #1a1a2e;
    border-radius: 16px;
    padding: 2rem;
    margin: 1rem 0;
    border: 1px solid #2a2a3a;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3);
    text-align: center;
    max-width: 800px;
    margin: 0 auto;
  }

  .plan-header {
    margin-bottom: 2rem;
  }

  .plan-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
    color: var(--tab-color);
  }

  .plan-header h2 {
    color: #ffffff;
    font-size: 2rem;
    margin-bottom: 1rem;
  }

  .plan-price {
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: 0.5rem;
  }

  .price-amount {
    font-size: 3rem;
    font-weight: bold;
    color: #8b5cf6;
  }

  .price-period {
    font-size: 1.2rem;
    color: #a0a0a0;
  }

  .plan-features {
    margin-bottom: 2rem;
    text-align: left;
  }

  .plan-features h3 {
    color: #ffffff;
    font-size: 1.5rem;
    margin-bottom: 1rem;
    text-align: center;
  }

  .features-list {
    list-style: none;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1rem;
  }

  .feature-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem;
    background: #2a2a3a;
    border-radius: 8px;
    border: 1px solid #3a3a4a;
  }

  .feature-icon {
    color: #10b981;
    font-weight: bold;
    font-size: 1.2rem;
  }

  .feature-text {
    color: #ffffff;
    font-size: 0.95rem;
  }

  .crypto-prices {
    margin-bottom: 2rem;
  }

  .crypto-prices h3 {
    color: #ffffff;
    font-size: 1.5rem;
    margin-bottom: 1rem;
  }

  .crypto-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 1rem;
    max-width: 400px;
    margin: 0 auto;
  }

  .crypto-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1rem;
    background: #2a2a3a;
    border-radius: 8px;
    border: 1px solid #3a3a4a;
  }

  .crypto-symbol {
    color: #8b5cf6;
    font-weight: bold;
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
  }

  .crypto-amount {
    color: #ffffff;
    font-size: 0.9rem;
  }

  .plan-actions {
    text-align: center;
  }

  .unlock-plan-btn {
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
    margin: 0 auto 1rem;
    font-size: 1.1rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
  }

  .unlock-plan-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(139, 92, 246, 0.5);
    background: linear-gradient(135deg, #7c3aed, #6d28d9);
  }

  .unlock-plan-btn:active {
    transform: translateY(-1px);
  }

  .plan-note {
    color: #a0a0a0;
    font-size: 0.875rem;
    margin: 0;
  }

  @media (max-width: 768px) {
    .subscription-details {
      padding: 1.5rem;
      margin: 0.5rem;
    }

    .plan-header h2 {
      font-size: 1.5rem;
    }

    .price-amount {
      font-size: 2.5rem;
    }

    .features-list {
      grid-template-columns: 1fr;
    }

    .crypto-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .unlock-plan-btn {
      padding: 0.875rem 1.5rem;
      font-size: 1rem;
    }
  }
`;

// Agregar estilos al documento
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
} 