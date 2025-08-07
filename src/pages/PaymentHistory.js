import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { 
  FaHistory, 
  FaCalendar, 
  FaDollarSign, 
  FaBitcoin, 
  FaEthereum, 
  FaCreditCard,
  FaPlay,
  FaEye
} from 'react-icons/fa';

const PaymentHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPaymentHistory();
  }, []);

  const fetchPaymentHistory = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/payments/history');
      setTransactions(response.data.transactions);
    } catch (error) {
      console.error('Error fetching payment history:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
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
        <span>Cargando historial de pagos...</span>
      </div>
    );
  }

  return (
    <div className="payment-history-page">
      <div className="container">
        <div className="page-header">
          <h1>Historial de Pagos</h1>
          <p>Registro de todas tus transacciones con criptomonedas</p>
        </div>

        {transactions.length > 0 ? (
          <>
            {/* Stats Summary */}
            <div className="stats-summary">
              <div className="stat-item">
                <div className="stat-number">{transactions.length}</div>
                <div className="stat-label">Transacciones</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">
                  ${transactions.reduce((total, tx) => total + tx.amount, 0).toFixed(2)}
                </div>
                <div className="stat-label">Total Gastado</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">
                  {new Set(transactions.map(tx => tx.cryptoType)).size}
                </div>
                <div className="stat-label">Criptomonedas Usadas</div>
              </div>
            </div>

            {/* Transactions List */}
            <div className="transactions-list">
              {transactions.map((transaction, index) => (
                <div key={transaction.transactionId} className="transaction-card">
                  <div className="transaction-header">
                    <div className="transaction-number">
                      <FaHistory />
                      Transacción #{index + 1}
                    </div>
                    <div className="transaction-date">
                      <FaCalendar />
                      {formatDate(transaction.purchaseDate)}
                    </div>
                  </div>

                  <div className="transaction-content">
                    <div className="video-info">
                      <div className="video-thumbnail">
                        <FaPlay />
                      </div>
                      <div className="video-details">
                        <h3 className="video-title">
                          <Link to={`/video/${transaction.video._id}`}>
                            {transaction.video.title}
                          </Link>
                        </h3>
                        <span className={`video-category ${getCategoryColor(transaction.video.category)}`}>
                          {getCategoryLabel(transaction.video.category)}
                        </span>
                      </div>
                    </div>

                    <div className="payment-info">
                      <div className="payment-amount">
                        <div className="amount-display">
                          <FaDollarSign />
                          <span className="amount">${transaction.amount}</span>
                        </div>
                        <div className="crypto-display">
                          {getCryptoIcon(transaction.cryptoType)}
                          <span className="crypto-amount">{transaction.amount}</span>
                          <span className="crypto-type">{transaction.cryptoType}</span>
                        </div>
                      </div>
                    </div>

                    <div className="transaction-actions">
                      <Link 
                        to={`/video/${transaction.video._id}`} 
                        className="btn btn-primary btn-sm"
                      >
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
            <div className="empty-state-icon">💳</div>
            <h3 className="empty-state-title">No hay transacciones</h3>
            <p className="empty-state-description">
              Aún no has realizado ninguna compra. Explora nuestro catálogo y compra tu primer video
            </p>
            <Link to="/" className="btn btn-primary btn-lg">
              <FaPlay />
              Explorar Videos
            </Link>
          </div>
        )}
      </div>

      <style jsx>{`
        .payment-history-page {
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

        .transactions-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .transaction-card {
          background: white;
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-md);
          overflow: hidden;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .transaction-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }

        .transaction-header {
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
          color: white;
          padding: 1rem 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .transaction-number {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
        }

        .transaction-date {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          opacity: 0.9;
        }

        .transaction-content {
          padding: 1.5rem;
          display: grid;
          grid-template-columns: 1fr auto auto;
          gap: 1.5rem;
          align-items: center;
        }

        .video-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .video-thumbnail {
          width: 3rem;
          height: 3rem;
          background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
          border-radius: var(--border-radius);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.25rem;
          flex-shrink: 0;
        }

        .video-details {
          flex: 1;
        }

        .video-title {
          font-size: 1.1rem;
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

        .payment-info {
          text-align: center;
        }

        .payment-amount {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .amount-display {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--success-color);
        }

        .crypto-display {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          color: var(--primary-color);
          font-weight: 600;
        }

        .crypto-type {
          background: rgba(139, 92, 246, 0.1);
          padding: 0.25rem 0.5rem;
          border-radius: 0.25rem;
          font-size: 0.75rem;
        }

        .transaction-actions {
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

          .transaction-content {
            grid-template-columns: 1fr;
            gap: 1rem;
            text-align: center;
          }

          .video-info {
            flex-direction: column;
            text-align: center;
          }

          .transaction-header {
            flex-direction: column;
            gap: 0.5rem;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
};

export default PaymentHistory; 