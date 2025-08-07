import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { FaLock } from 'react-icons/fa';
import VideoTabs from '../components/VideoTabs';


const Home = () => {
  const { user } = useAuth();
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlanForModal, setSelectedPlanForModal] = useState(null);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    hasNext: false,
    hasPrev: false
  });

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        
        // Detectar automáticamente la URL del servidor
        let serverUrl = 'http://localhost:5000';
        
        if (window.location.hostname.includes('ngrok')) {
          serverUrl = `https://${window.location.hostname.replace('3000', '5000')}`;
        } else if (window.location.hostname.includes('loca.lt')) {
          // Si estamos en localtunnel, usar el subdominio del API
          serverUrl = 'https://crypto-video-api.loca.lt';
        }
        
        console.log('🌐 Usando servidor:', serverUrl);
        
        // Obtener videos del backend
        const response = await fetch(`${serverUrl}/api/videos`);
        if (!response.ok) {
          throw new Error('Error al obtener videos');
        }
        
        const data = await response.json();
        console.log('🎬 Videos obtenidos del backend:', data);
        console.log('📊 Total de videos:', data.videos?.length || 0);
        
        // Transformar los datos para que coincidan con el formato esperado
        const transformedVideos = data.videos.map(video => ({
          _id: video.id,
          title: video.title,
          description: video.description,
          category: video.category,
          isFree: video.isFree === 1 || video.isFree === true,
          duration: video.duration,
          views: video.views || 0,
          rating: { 
            average: video.rating?.average || video.ratingAverage || 0,
            count: video.rating?.count || video.ratingCount || 0
          },
          creator: video.creator,
          thumbnailUrl: video.thumbnailUrl.startsWith('http') ? video.thumbnailUrl : `${serverUrl}${video.thumbnailUrl}`,
          videoUrl: video.videoUrl.startsWith('http') ? video.videoUrl : `${serverUrl}${video.videoUrl}`,
          priceUSD: video.priceUSD
        }));
        
        console.log('🔄 Videos transformados:', transformedVideos);
        console.log('📊 Videos por categoría:');
        console.log('  - Básico:', transformedVideos.filter(v => v.category === 'basic').length);
        console.log('  - Premium:', transformedVideos.filter(v => v.category === 'premium').length);
        console.log('  - Exclusivo:', transformedVideos.filter(v => v.category === 'exclusive').length);
        
        setVideos(transformedVideos);
        setPagination({
          currentPage: data.pagination?.currentPage || 1,
          totalPages: data.pagination?.totalPages || 1,
          hasNext: data.pagination?.hasNext || false,
          hasPrev: data.pagination?.hasPrev || false
        });
      } catch (error) {
        console.error('❌ Error obteniendo videos:', error);
        // En caso de error, usar videos de ejemplo
        setVideos([
          {
            _id: '1',
            title: 'Trading Avanzado de Ethereum',
            description: 'Estrategias avanzadas de trading para Ethereum. Incluye análisis técnico, gestión de riesgo y técnicas de trading profesional.',
            category: 'premium',
            isFree: false,
            duration: 3600,
            views: 890,
            rating: { average: 4.8 },
            creator: 'Trading Pro'
          },
          {
            _id: '2',
            title: 'NFTs: Crear y Vender tu Primera Colección',
            description: 'Aprende a crear, mintear y vender tu primera colección de NFTs. Incluye guías paso a paso para OpenSea y otras plataformas.',
            category: 'premium',
            isFree: false,
            duration: 2700,
            views: 1200,
            rating: { average: 4.6 },
            creator: 'NFT Artist'
          },
          {
            _id: '3',
            title: 'Análisis Fundamental de Criptomonedas',
            description: 'Aprende a analizar proyectos de criptomonedas desde una perspectiva fundamental. Incluye métricas, tokenomics y evaluación de proyectos.',
            category: 'exclusive',
            isFree: false,
            duration: 3300,
            views: 789,
            rating: { average: 4.4 },
            creator: 'Crypto Analyst'
          },
          {
            _id: '4',
            title: 'Introducción a Blockchain',
            description: 'Conceptos básicos de blockchain y criptomonedas para principiantes.',
            category: 'basic',
            isFree: true,
            duration: 1800,
            views: 2500,
            rating: { average: 4.9 },
            creator: 'Blockchain Expert'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

         fetchVideos();
   }, [pagination.currentPage]);





  const handleUnlock = (tab) => {
    setSelectedPlanForModal(tab);
    setShowPaymentForm(true);
  };

  const handleClosePaymentForm = () => {
    setShowPaymentForm(false);
    setSelectedPlanForModal(null);
    setUploadedFile(null);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validar tipo de archivo
      if (file.type.startsWith('image/')) {
        setUploadedFile(file);
      } else {
        alert('Por favor, selecciona solo archivos de imagen (JPG, PNG, etc.)');
      }
    }
  };

  const handleSubmitPayment = async () => {
    if (!uploadedFile) {
      alert('Por favor, sube el comprobante de pago');
      return;
    }

    setUploading(true);
    
    // Simular envío del archivo
    setTimeout(() => {
      alert('Comprobante enviado exitosamente. Recibirás confirmación en menos de 24 horas.');
      setUploading(false);
      setShowPaymentForm(false);
      setSelectedPlanForModal(null);
      setUploadedFile(null);
    }, 2000);
  };



          return (
          <div className="home">
            {/* Hero Section */}
            <section className="hero">
              <div className="hero-content">
                <h1 className="hero-title">
                  ¡Bienvenido, {user?.username}!
                </h1>
                <p className="hero-subtitle">
                  {user?.plan === 'guest' 
                    ? 'Disfruta de contenido gratuito y suscríbete a nuestros planes premium'
                    : 'Descubre y disfruta de todo el contenido de tu suscripción'
                  }
                </p>
                          <div className="plan-info">
            <span className={`plan-badge plan-${user?.plan || 'guest'}`}>
              {user?.plan === 'guest' ? 'Invitado' : user?.plan === 'premium' ? 'Plan Premium' : 'Plan Exclusivo'}
            </span>
          </div>
                
              </div>
            </section>

            {/* Videos Section */}
            <section id="videos" className="videos-section">
              <div className="container">


          

                          {/* Video Tabs */}
                {loading ? (
                  <div className="loading">
                    <div className="loading-spinner"></div>
                    <span>Cargando videos...</span>
                  </div>
                ) : videos.length > 0 ? (
                  <VideoTabs videos={videos} onUnlock={handleUnlock} />
                ) : (
                  <div className="empty-state">
                    <div className="empty-state-icon">🎥</div>
                    <h3 className="empty-state-title">No se encontraron videos</h3>
                    <p className="empty-state-description">
                      Intenta ajustar los filtros o busca con otros términos
                    </p>
                  </div>
                )}
        </div>
      </section>



      

      {/* Payment Form Modal */}
      {showPaymentForm && selectedPlanForModal && (
        <div className="payment-form-overlay" onClick={handleClosePaymentForm}>
          <div className="payment-form-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Formulario de Pago - Plan {selectedPlanForModal.name}</h2>
              <button className="close-btn" onClick={handleClosePaymentForm}>
                ×
              </button>
            </div>
                         <div className="modal-content">
               <div className="payment-instructions">
                 <div className="selected-plan-summary">
                   <div className="plan-icon" style={{ color: selectedPlanForModal.color }}>
                     {selectedPlanForModal.icon}
                   </div>
                   <h3>Plan {selectedPlanForModal.name}</h3>
                   <div className="plan-price">
                     <span className="price-amount">
                       ${selectedPlanForModal.id === 'premium' ? '19.99' : '49.99'}
                     </span>
                     <span className="price-period">/mes</span>
                   </div>
                 </div>
                                 <div className="payment-method-section">
                   <h3>₿ Criptomonedas</h3>
                  <div className="crypto-details">
                    <div className="detail-item">
                      <span className="detail-label">Bitcoin (BTC):</span>
                      <span className="detail-value">{selectedPlanForModal.id === 'premium' ? '0.0008' : '0.002'} BTC</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Ethereum (ETH):</span>
                      <span className="detail-value">{selectedPlanForModal.id === 'premium' ? '0.012' : '0.03'} ETH</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">USDT:</span>
                      <span className="detail-value">{selectedPlanForModal.id === 'premium' ? '19.99' : '49.99'} USDT</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Dirección BTC:</span>
                      <span className="detail-value address">bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Dirección ETH:</span>
                      <span className="detail-value address">0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6</span>
                    </div>
                  </div>
                </div>

                                 <div className="payment-steps">
                   <h3>📋 Subir Comprobante:</h3>
                   <ol className="steps-list">
                     <li>Envía la cantidad exacta de criptomonedas a la dirección correspondiente</li>
                     <li>Sube el comprobante de transacción aquí</li>
                     <li>Recibirás confirmación y acceso en menos de 24 horas</li>
                   </ol>
                 </div>

                 <div className="upload-section">
                   <h3>📎 Subir Comprobante:</h3>
                   <div className="file-upload-area">
                     <input
                       type="file"
                       id="file-upload"
                       accept="image/*"
                       onChange={handleFileUpload}
                       className="file-input"
                     />
                     <label htmlFor="file-upload" className="file-upload-label">
                       <div className="upload-icon">📎</div>
                       <span>Seleccionar imagen del comprobante</span>
                       <small>JPG, PNG, GIF (máx. 5MB)</small>
                     </label>
                   </div>
                   
                   {uploadedFile && (
                     <div className="uploaded-file">
                       <div className="file-info">
                         <span className="file-name">✓ {uploadedFile.name}</span>
                         <span className="file-size">({(uploadedFile.size / 1024 / 1024).toFixed(2)} MB)</span>
                       </div>
                       <button 
                         className="remove-file-btn"
                         onClick={() => setUploadedFile(null)}
                       >
                         ×
                       </button>
                     </div>
                   )}
                 </div>

                 <div className="submit-section">
                   <button 
                     className="submit-payment-btn"
                     onClick={handleSubmitPayment}
                     disabled={!uploadedFile || uploading}
                   >
                     {uploading ? (
                       <>
                         <div className="loading-spinner-small"></div>
                         Enviando...
                       </>
                     ) : (
                       'Enviar Comprobante'
                     )}
                   </button>
                 </div>

                <div className="payment-note">
                  <p><strong>Nota:</strong> Una vez confirmado el pago, tu cuenta será actualizada automáticamente y tendrás acceso inmediato a todo el contenido del plan seleccionado.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .hero {
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
          color: white;
          padding: 2rem 0;
          text-align: center;
        }

        .hero-content {
          max-width: 800px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .hero-title {
          font-size: 2rem;
          font-weight: bold;
          margin-bottom: 0.5rem;
        }

        .hero-subtitle {
          font-size: 1rem;
          margin-bottom: 1rem;
          opacity: 0.9;
        }

        .plan-info {
          margin-bottom: 1rem;
        }

        .plan-badge {
          padding: 0.5rem 1rem;
          border-radius: 2rem;
          font-weight: 600;
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .plan-guest {
          background: #6b7280;
          color: white;
        }

        .plan-premium {
          background: #f59e0b;
          color: white;
        }

        .plan-exclusive {
          background: #ec4899;
          color: white;
        }



        .videos-section {
          padding: 3rem 0;
        }



        

        .video-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 2rem;
          margin: 2rem 0;
        }

        .pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 1rem;
          margin-top: 2rem;
        }

        .page-numbers {
          display: flex;
          gap: 0.5rem;
        }

        .loading {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 3rem;
          color: #a0a0a0;
          gap: 1rem;
        }

        .loading-spinner {
          width: 2rem;
          height: 2rem;
          border: 2px solid #2a2a3a;
          border-top: 2px solid #8b5cf6;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .empty-state {
          text-align: center;
          padding: 3rem 1rem;
          color: #a0a0a0;
        }

        .empty-state-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
          opacity: 0.5;
        }

        .empty-state-title {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
          color: #ffffff;
        }

        .empty-state-description {
          margin-bottom: 2rem;
        }



        .subscription-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
        }

                                   .subscription-modal {
            background: #1a1a2e;
            border-radius: 16px;
            max-width: 550px;
            width: 100%;
            max-height: 85vh;
            overflow-y: auto;
            border: 1px solid #2a2a3a;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);
          }

                 .subscription-modal .modal-header {
           display: flex;
           justify-content: space-between;
           align-items: center;
           padding: 1rem 1.5rem;
           border-bottom: 1px solid #2a2a3a;
           background: linear-gradient(135deg, #8b5cf6, #7c3aed);
           color: white;
           border-radius: 16px 16px 0 0;
         }

                 .subscription-modal .modal-header h2 {
           margin: 0;
           font-size: 1.25rem;
         }

                 .subscription-modal .close-btn {
           background: none;
           border: none;
           color: white;
           font-size: 1.5rem;
           cursor: pointer;
           padding: 0.25rem;
           border-radius: 50%;
           transition: background-color 0.2s ease;
           line-height: 1;
         }

        .subscription-modal .close-btn:hover {
          background: rgba(255, 255, 255, 0.1);
        }

                                   .subscription-modal .modal-content {
            padding: 2rem;
          }

                         .subscription-modal .modal-content p {
          color: #a0a0a0;
          font-size: 1rem;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .selected-plan-details {
          text-align: center;
        }

                 .selected-plan-details .plan-header {
           margin-bottom: 1.5rem;
         }

                 .selected-plan-details .plan-icon {
           font-size: 2.5rem;
           margin-bottom: 0.75rem;
         }

                 .selected-plan-details h3 {
           color: #ffffff;
           font-size: 1.25rem;
           margin-bottom: 0.75rem;
         }

        .selected-plan-details .plan-price {
          display: flex;
          align-items: baseline;
          justify-content: center;
          gap: 0.5rem;
        }

                 .selected-plan-details .price-amount {
           font-size: 2rem;
           font-weight: bold;
           color: #8b5cf6;
         }

        .selected-plan-details .price-period {
          font-size: 1rem;
          color: #a0a0a0;
        }

                 .selected-plan-details .plan-features {
           margin-bottom: 1.5rem;
           text-align: left;
         }

                 .selected-plan-details .plan-features h4 {
           color: #ffffff;
           font-size: 1.125rem;
           margin-bottom: 0.75rem;
           text-align: center;
         }

                 .selected-plan-details .features-list {
           list-style: none;
           padding: 0;
           display: grid;
           grid-template-columns: 1fr;
           gap: 0.5rem;
         }

                 .selected-plan-details .feature-item {
           display: flex;
           align-items: center;
           gap: 0.5rem;
           padding: 0.5rem;
           background: #2a2a3a;
           border-radius: 6px;
           border: 1px solid #3a3a4a;
         }

        .selected-plan-details .feature-icon {
          color: #10b981;
          font-weight: bold;
          font-size: 1rem;
        }

        .selected-plan-details .feature-text {
          color: #ffffff;
          font-size: 0.9rem;
        }

                 .selected-plan-details .crypto-prices {
           margin-bottom: 1.5rem;
         }

                 .selected-plan-details .crypto-prices h4 {
           color: #ffffff;
           font-size: 1.125rem;
           margin-bottom: 0.75rem;
         }

                 .selected-plan-details .crypto-grid {
           display: grid;
           grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
           gap: 0.5rem;
           max-width: 280px;
           margin: 0 auto;
         }

                 .selected-plan-details .crypto-item {
           display: flex;
           flex-direction: column;
           align-items: center;
           padding: 0.5rem;
           background: #2a2a3a;
           border-radius: 6px;
           border: 1px solid #3a3a4a;
         }

        .selected-plan-details .crypto-symbol {
          color: #8b5cf6;
          font-weight: bold;
          font-size: 0.9rem;
          margin-bottom: 0.25rem;
        }

        .selected-plan-details .crypto-amount {
          color: #ffffff;
          font-size: 0.8rem;
        }

        .selected-plan-details .plan-actions {
          text-align: center;
        }

        .selected-plan-details .unlock-plan-btn {
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
          color: white;
          border: none;
          padding: 0.875rem 1.5rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin: 0 auto 1rem;
          font-size: 1rem;
        }

        .selected-plan-details .unlock-plan-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
          background: linear-gradient(135deg, #7c3aed, #6d28d9);
        }

                 .selected-plan-details .plan-note {
           color: #a0a0a0;
           font-size: 0.8rem;
           margin: 0;
         }

         /* Payment Form Modal Styles */
         .payment-form-overlay {
           position: fixed;
           top: 0;
           left: 0;
           right: 0;
           bottom: 0;
           background: rgba(0, 0, 0, 0.9);
           display: flex;
           align-items: center;
           justify-content: center;
           z-index: 1100;
           padding: 1rem;
         }

         .payment-form-modal {
           background: #1a1a2e;
           border-radius: 16px;
           max-width: 700px;
           width: 100%;
           max-height: 90vh;
           overflow-y: auto;
           border: 1px solid #2a2a3a;
           box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8);
         }

         .payment-form-modal .modal-header {
           display: flex;
           justify-content: space-between;
           align-items: center;
           padding: 1.5rem 2rem;
           border-bottom: 1px solid #2a2a3a;
           background: linear-gradient(135deg, #8b5cf6, #7c3aed);
           color: white;
           border-radius: 16px 16px 0 0;
         }

         .payment-form-modal .modal-header h2 {
           margin: 0;
           font-size: 1.5rem;
         }

         .payment-form-modal .modal-content {
           padding: 2rem;
         }

                   .payment-instructions {
            color: #ffffff;
          }

          .selected-plan-summary {
            text-align: center;
            margin-bottom: 2rem;
            padding: 1.5rem;
            background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(124, 58, 237, 0.1));
            border-radius: 12px;
            border: 1px solid rgba(139, 92, 246, 0.3);
          }

          .selected-plan-summary .plan-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
          }

          .selected-plan-summary h3 {
            color: #ffffff;
            font-size: 1.5rem;
            margin-bottom: 1rem;
          }

          .selected-plan-summary .plan-price {
            display: flex;
            align-items: baseline;
            justify-content: center;
            gap: 0.5rem;
          }

          .selected-plan-summary .price-amount {
            font-size: 2.5rem;
            font-weight: bold;
            color: #8b5cf6;
          }

          .selected-plan-summary .price-period {
            font-size: 1.125rem;
            color: #a0a0a0;
          }

         .payment-method-section {
           margin-bottom: 2rem;
           padding: 1.5rem;
           background: #2a2a3a;
           border-radius: 12px;
           border: 1px solid #3a3a4a;
         }

         .payment-method-section h3 {
           color: #8b5cf6;
           font-size: 1.25rem;
           margin-bottom: 1rem;
           display: flex;
           align-items: center;
           gap: 0.5rem;
         }

                   .crypto-details {
            display: grid;
            gap: 0.75rem;
          }

         .detail-item {
           display: flex;
           justify-content: space-between;
           align-items: center;
           padding: 0.75rem;
           background: #1a1a2e;
           border-radius: 8px;
           border: 1px solid #3a3a4a;
         }

         .detail-label {
           font-weight: 600;
           color: #a0a0a0;
           font-size: 0.9rem;
         }

         .detail-value {
           color: #ffffff;
           font-weight: 500;
           font-size: 0.9rem;
           text-align: right;
         }

         .detail-value.amount {
           color: #10b981;
           font-weight: bold;
           font-size: 1.1rem;
         }

         .detail-value.address {
           font-family: 'Courier New', monospace;
           font-size: 0.8rem;
           color: #8b5cf6;
           word-break: break-all;
         }

         .payment-steps {
           margin-bottom: 2rem;
           padding: 1.5rem;
           background: #2a2a3a;
           border-radius: 12px;
           border: 1px solid #3a3a4a;
         }

         .payment-steps h3 {
           color: #8b5cf6;
           font-size: 1.25rem;
           margin-bottom: 1rem;
           display: flex;
           align-items: center;
           gap: 0.5rem;
         }

         .steps-list {
           list-style: none;
           padding: 0;
           counter-reset: step-counter;
         }

         .steps-list li {
           counter-increment: step-counter;
           position: relative;
           padding: 0.75rem 0 0.75rem 2.5rem;
           margin-bottom: 0.5rem;
           background: #1a1a2e;
           border-radius: 8px;
           border: 1px solid #3a3a4a;
         }

         .steps-list li::before {
           content: counter(step-counter);
           position: absolute;
           left: 0.75rem;
           top: 50%;
           transform: translateY(-50%);
           background: #8b5cf6;
           color: white;
           width: 1.5rem;
           height: 1.5rem;
           border-radius: 50%;
           display: flex;
           align-items: center;
           justify-content: center;
           font-size: 0.8rem;
           font-weight: bold;
         }

         .payment-note {
           padding: 1rem;
           background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(124, 58, 237, 0.1));
           border-radius: 8px;
           border: 1px solid rgba(139, 92, 246, 0.3);
         }

                   .payment-note p {
            color: #a0a0a0;
            font-size: 0.9rem;
            margin: 0;
            text-align: center;
          }

          /* Upload Section Styles */
          .upload-section {
            margin-bottom: 2rem;
            padding: 1.5rem;
            background: #2a2a3a;
            border-radius: 12px;
            border: 1px solid #3a3a4a;
          }

          .upload-section h3 {
            color: #8b5cf6;
            font-size: 1.25rem;
            margin-bottom: 1rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
          }

          .file-upload-area {
            position: relative;
            margin-bottom: 1rem;
          }

          .file-input {
            position: absolute;
            opacity: 0;
            width: 100%;
            height: 100%;
            cursor: pointer;
          }

          .file-upload-label {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            border: 2px dashed #8b5cf6;
            border-radius: 12px;
            background: rgba(139, 92, 246, 0.05);
            cursor: pointer;
            transition: all 0.3s ease;
            min-height: 120px;
          }

          .file-upload-label:hover {
            border-color: #7c3aed;
            background: rgba(139, 92, 246, 0.1);
          }

          .upload-icon {
            font-size: 2rem;
            margin-bottom: 0.5rem;
          }

          .file-upload-label span {
            color: #ffffff;
            font-weight: 600;
            margin-bottom: 0.25rem;
          }

          .file-upload-label small {
            color: #a0a0a0;
            font-size: 0.8rem;
          }

          .uploaded-file {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 1rem;
            background: #1a1a2e;
            border-radius: 8px;
            border: 1px solid #3a3a4a;
            margin-top: 1rem;
          }

          .file-info {
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
          }

          .file-name {
            color: #10b981;
            font-weight: 600;
            font-size: 0.9rem;
          }

          .file-size {
            color: #a0a0a0;
            font-size: 0.8rem;
          }

          .remove-file-btn {
            background: #ef4444;
            color: white;
            border: none;
            width: 2rem;
            height: 2rem;
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.2rem;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background-color 0.2s ease;
          }

          .remove-file-btn:hover {
            background: #dc2626;
          }

          /* Submit Section Styles */
          .submit-section {
            margin-bottom: 2rem;
            text-align: center;
          }

          .submit-payment-btn {
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            border: none;
            padding: 1rem 2rem;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin: 0 auto;
            font-size: 1rem;
            min-width: 200px;
            justify-content: center;
          }

          .submit-payment-btn:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
            background: linear-gradient(135deg, #059669, #047857);
          }

          .submit-payment-btn:disabled {
            background: #6b7280;
            cursor: not-allowed;
            transform: none;
            box-shadow: none;
          }

          .loading-spinner-small {
            width: 1rem;
            height: 1rem;
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-top: 2px solid white;
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }

         @media (max-width: 768px) {
           .payment-form-modal {
             max-width: 95vw;
             max-height: 95vh;
           }

           .payment-form-modal .modal-header {
             padding: 1rem 1.5rem;
           }

           .payment-form-modal .modal-header h2 {
             font-size: 1.25rem;
           }

           .payment-form-modal .modal-content {
             padding: 1.5rem;
           }

           .detail-item {
             flex-direction: column;
             align-items: flex-start;
             gap: 0.5rem;
           }

           .detail-value {
             text-align: left;
           }
         }

        @media (max-width: 768px) {
          .hero {
            padding: 1.5rem 0;
          }

          .hero-title {
            font-size: 1.5rem;
          }

          .hero-subtitle {
            font-size: 0.875rem;
          }



          

          .video-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .pagination {
            flex-direction: column;
            gap: 1rem;
          }

          .page-numbers {
            flex-wrap: wrap;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default Home; 