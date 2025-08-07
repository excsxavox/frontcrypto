import React from 'react';

const VideoModal = ({ video, isOpen, onClose }) => {
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleEscapeKey = (e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  React.useEffect(() => {
    document.addEventListener('keydown', handleEscapeKey);
    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, []);

  if (!isOpen || !video) return null;

  return (
    <div 
      className="video-modal-overlay"
      onClick={handleBackdropClick}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        padding: '20px'
      }}
    >
      <div 
        className="video-modal-content"
        style={{
          backgroundColor: '#1a1a1a',
          borderRadius: '12px',
          maxWidth: '90vw',
          maxHeight: '90vh',
          width: '100%',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px',
          borderBottom: '1px solid #333'
        }}>
          <h2 style={{ 
            color: 'white', 
            margin: 0, 
            fontSize: '1.5rem',
            fontWeight: '600'
          }}>
            {video.title}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              fontSize: '24px',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#333'}
            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
          >
            ✕
          </button>
        </div>

        {/* Video Player */}
        <div style={{ padding: '20px' }}>
          <video
            controls
            autoPlay
            style={{
              width: '100%',
              maxHeight: '60vh',
              borderRadius: '8px',
              backgroundColor: '#000'
            }}
            src={video.videoUrl.startsWith('http') ? video.videoUrl : `http://localhost:5000${video.videoUrl}`}
          >
            Tu navegador no soporta el elemento de video.
          </video>
        </div>

        {/* Video Info */}
        <div style={{ padding: '0 20px 20px' }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '15px',
            marginBottom: '15px'
          }}>
            <span style={{
              backgroundColor: video.category === 'premium' ? '#f59e0b' : 
                              video.category === 'exclusive' ? '#10b981' : '#8b5cf6',
              color: 'white',
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: '600',
              textTransform: 'uppercase'
            }}>
              {video.category === 'premium' ? 'Premium' : 
               video.category === 'exclusive' ? 'Exclusivo' : 'Básico'}
            </span>
            <span style={{ color: '#888', fontSize: '0.9rem' }}>
              {Math.floor(video.duration / 60)}:{(video.duration % 60).toString().padStart(2, '0')}
            </span>
            <span style={{ color: '#888', fontSize: '0.9rem' }}>
              👁️ {video.views || 0} vistas
            </span>
            <span style={{ color: '#888', fontSize: '0.9rem' }}>
              ⭐ {video.rating?.average || 0}
            </span>
          </div>

          <p style={{ 
            color: '#ccc', 
            lineHeight: '1.6',
            marginBottom: '15px'
          }}>
            {video.description}
          </p>

          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            paddingTop: '15px',
            borderTop: '1px solid #333'
          }}>
            <span style={{ color: '#888', fontSize: '0.9rem' }}>
              Por: {video.creator}
            </span>
            {!video.isFree && (
              <span style={{ 
                color: '#f59e0b', 
                fontSize: '1.1rem',
                fontWeight: '600'
              }}>
                ${video.priceUSD || 0} USD
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoModal; 