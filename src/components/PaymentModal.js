import React, { useState } from 'react';
import { FaTimes, FaCopy, FaCheck, FaBitcoin, FaEthereum } from 'react-icons/fa';

const PaymentModal = ({ isOpen, onClose, video, selectedCrypto, cryptoPrices }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const cryptoAddresses = {
    BTC: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
    ETH: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
    USDT: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
    LTC: 'ltc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh'
  };

  const cryptoIcons = {
    BTC: <FaBitcoin />,
    ETH: <FaEthereum />,
    USDT: <FaEthereum />,
    LTC: <FaBitcoin />
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(cryptoAddresses[selectedCrypto]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Error copying to clipboard:', err);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <div className="payment-modal-overlay">
      <div className="payment-modal">
        <div className="modal-header">
          <h2>Pagar con {selectedCrypto}</h2>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <div className="modal-content">
          <div className="payment-info">
            <div className="video-info">
              <h3>{video?.title}</h3>
              <p className="video-price">{formatPrice(video?.priceUSD || 0)}/mes</p>
              <p className="subscription-note">Suscripción mensual - Renovación automática</p>
            </div>

            <div className="crypto-payment-details">
              <div className="crypto-amount">
                <div className="crypto-icon">
                  {cryptoIcons[selectedCrypto]}
                </div>
                <div className="amount-info">
                  <span className="amount">{cryptoPrices?.[selectedCrypto]?.toFixed(6) || '0.000000'}</span>
                  <span className="crypto-name">{selectedCrypto}</span>
                </div>
              </div>

              <div className="payment-address-section">
                <h4>Envía el pago a esta dirección:</h4>
                <div className="address-container">
                  <div className="address-display">
                    <span className="address">{cryptoAddresses[selectedCrypto]}</span>
                  </div>
                  <button 
                    className={`copy-btn ${copied ? 'copied' : ''}`}
                    onClick={handleCopyAddress}
                  >
                    {copied ? <FaCheck /> : <FaCopy />}
                  </button>
                </div>
                {copied && <span className="copied-message">¡Dirección copiada!</span>}
              </div>

              <div className="payment-instructions">
                <h4>Instrucciones:</h4>
                <ol>
                  <li>Copia la dirección de {selectedCrypto} arriba</li>
                  <li>Abre tu wallet de {selectedCrypto}</li>
                  <li>Envía exactamente <strong>{cryptoPrices?.[selectedCrypto]?.toFixed(6) || '0.000000'} {selectedCrypto}</strong></li>
                  <li>Espera la confirmación (puede tomar unos minutos)</li>
                  <li>Tu suscripción se activará automáticamente</li>
                  <li>Acceso completo a todo el contenido del plan</li>
                </ol>
              </div>

              <div className="payment-warning">
                <p>⚠️ <strong>Importante:</strong> Solo envía {selectedCrypto} a esta dirección. Enviar otras criptomonedas puede resultar en pérdida de fondos.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancelar
          </button>
          <button className="btn btn-primary" onClick={onClose}>
            Ya envié el pago
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal; 