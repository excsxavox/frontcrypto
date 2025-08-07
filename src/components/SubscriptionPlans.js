import React, { useState } from 'react';
import { FaCrown, FaStar, FaGem, FaCheck, FaLock, FaBitcoin, FaEthereum, FaCreditCard } from 'react-icons/fa';
import PaymentModal from './PaymentModal';

const SubscriptionPlans = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedCrypto] = useState('BTC');
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const plans = [
    {
      id: 'premium',
      name: 'Premium',
      priceUSD: 19.99,
      period: 'mes',
      icon: <FaStar />,
      color: 'premium',
      features: [
        'Acceso completo a todos los videos premium',
        'Nuevo contenido premium cada mes',
        'Soporte prioritario',
        'Sin anuncios',
        'Descargas disponibles',
        'Acceso a la comunidad premium'
      ],
      popular: false,
      cryptoPrices: {
        BTC: 0.00044, // $19.99 / $45,000
        ETH: 0.00666, // $19.99 / $3,000
        USDT: 19.99,  // $19.99 / $1
        LTC: 0.133    // $19.99 / $150
      }
    },
    {
      id: 'exclusive',
      name: 'Exclusivo',
      priceUSD: 49.99,
      period: 'mes',
      icon: <FaCrown />,
      color: 'exclusive',
      features: [
        'Acceso completo a TODOS los videos',
        'Contenido exclusivo completo',
        'Soporte VIP 24/7',
        'Sin anuncios',
        'Descargas ilimitadas',
        'Acceso anticipado a nuevos videos',
        'Sesiones privadas con expertos',
        'Acceso a la comunidad exclusiva'
      ],
      popular: true,
      cryptoPrices: {
        BTC: 0.00111, // $49.99 / $45,000
        ETH: 0.01666, // $49.99 / $3,000
        USDT: 49.99,  // $49.99 / $1
        LTC: 0.333    // $49.99 / $150
      }
    }
  ];

  const handleUpgrade = (plan) => {
    setSelectedPlan(plan);
    setShowPaymentModal(true);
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

  return (
    <>
      <div className="subscription-plans">
      <div className="plans-header">
        <h2>Planes Disponibles</h2>
        <p>Elige tu suscripción para desbloquear contenido</p>
      </div>
      
      <div className="plans-grid">
        {plans.map((plan) => (
          <div key={plan.id} className={`plan-card ${plan.popular ? 'popular' : ''}`}>
            {plan.popular && (
              <div className="popular-badge">
                <FaGem />
                Más Popular
              </div>
            )}
            
            <div className="plan-header">
              <div className={`plan-icon ${plan.color}`}>
                {plan.icon}
              </div>
              <h3 className="plan-name">{plan.name}</h3>
              <div className="plan-price">
                <span className="price">${plan.priceUSD}</span>
                <span className="period">/{plan.period}</span>
              </div>
              
              {/* Crypto Prices */}
              <div className="crypto-prices">
                <h4>Pagar con:</h4>
                <div className="crypto-options">
                  {Object.entries(plan.cryptoPrices).map(([crypto, price]) => (
                    <div key={crypto} className="crypto-option">
                      <div className="crypto-icon">
                        {getCryptoIcon(crypto)}
                      </div>
                      <div className="crypto-info">
                        <span className="crypto-amount">{price.toFixed(6)}</span>
                        <span className="crypto-name">{crypto}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="plan-features">
              <ul>
                {plan.features.map((feature, index) => (
                  <li key={index}>
                    <FaCheck className="check-icon" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            
            <button
              className={`btn btn-primary btn-lg upgrade-btn ${plan.color}`}
              onClick={() => handleUpgrade(plan)}
            >
              <FaLock />
              Contratar {plan.name}
            </button>
          </div>
        ))}
      </div>
      
              <div className="plans-footer">
          <p>💳 Pago seguro con criptomonedas • 🔄 Cancelación en cualquier momento • 📅 Renovación mensual automática</p>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        video={{
          title: `Plan ${selectedPlan?.name}`,
          priceUSD: selectedPlan?.priceUSD || 0
        }}
        selectedCrypto={selectedCrypto}
        cryptoPrices={selectedPlan?.cryptoPrices}
      />
    </>
  );
};

export default SubscriptionPlans; 