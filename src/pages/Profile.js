import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { FaUser, FaEnvelope, FaWallet, FaSave, FaEdit, FaTimes } from 'react-icons/fa';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    username: user?.username || '',
    walletAddress: user?.walletAddress || ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username) {
      newErrors.username = 'El nombre de usuario es requerido';
    } else if (formData.username.length < 3) {
      newErrors.username = 'El nombre de usuario debe tener al menos 3 caracteres';
    } else if (formData.username.length > 30) {
      newErrors.username = 'El nombre de usuario no puede tener más de 30 caracteres';
    }

    if (formData.walletAddress && formData.walletAddress.length < 10) {
      newErrors.walletAddress = 'La dirección de wallet debe ser válida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    try {
      const result = await updateProfile(formData);
      if (result.success) {
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      username: user?.username || '',
      walletAddress: user?.walletAddress || ''
    });
    setErrors({});
    setIsEditing(false);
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

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <h1>Mi Perfil</h1>
          <p>Gestiona tu información personal y configuración</p>
        </div>

        <div className="profile-content">
          {/* Profile Card */}
          <div className="profile-card">
            <div className="profile-avatar">
              <div className="avatar-circle">
                {user?.username?.charAt(0).toUpperCase()}
              </div>
            </div>

            <div className="profile-info">
              <h2>{user?.username}</h2>
              <p className="user-email">{user?.email}</p>
              <p className="member-since">
                Miembro desde: {formatDate(user?.createdAt)}
              </p>
              {user?.lastLogin && (
                <p className="last-login">
                  Último acceso: {formatDate(user?.lastLogin)}
                </p>
              )}
            </div>
          </div>

          {/* Settings Form */}
          <div className="settings-card">
            <div className="card-header">
              <h3>Configuración de Cuenta</h3>
              {!isEditing && (
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => setIsEditing(true)}
                >
                  <FaEdit />
                  Editar
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="settings-form">
              <div className="form-group">
                <label htmlFor="username" className="form-label">
                  <FaUser />
                  Nombre de Usuario
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className={`form-input ${errors.username ? 'error' : ''}`}
                  disabled={!isEditing || loading}
                />
                {errors.username && <div className="form-error">{errors.username}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  <FaEnvelope />
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={user?.email}
                  className="form-input"
                  disabled
                />
                <small className="form-help">
                  El email no se puede cambiar por seguridad
                </small>
              </div>

              <div className="form-group">
                <label htmlFor="walletAddress" className="form-label">
                  <FaWallet />
                  Dirección de Wallet (Opcional)
                </label>
                <input
                  type="text"
                  id="walletAddress"
                  name="walletAddress"
                  value={formData.walletAddress}
                  onChange={handleChange}
                  className={`form-input ${errors.walletAddress ? 'error' : ''}`}
                  placeholder="0x..."
                  disabled={!isEditing || loading}
                />
                {errors.walletAddress && <div className="form-error">{errors.walletAddress}</div>}
                <small className="form-help">
                  Dirección de tu wallet para recibir pagos
                </small>
              </div>

              {isEditing && (
                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="loading-spinner"></div>
                        Guardando...
                      </>
                    ) : (
                      <>
                        <FaSave />
                        Guardar Cambios
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCancel}
                    disabled={loading}
                  >
                    <FaTimes />
                    Cancelar
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Account Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <FaUser />
              </div>
              <div className="stat-content">
                <h4>Videos Comprados</h4>
                <p className="stat-number">{user?.purchasedVideos?.length || 0}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <FaWallet />
              </div>
              <div className="stat-content">
                <h4>Total Gastado</h4>
                <p className="stat-number">
                  ${user?.purchasedVideos?.reduce((total, purchase) => total + purchase.price, 0).toFixed(2) || '0.00'}
                </p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <FaEnvelope />
              </div>
              <div className="stat-content">
                <h4>Estado de Cuenta</h4>
                <p className="stat-status">
                  <span className="status-active">Activa</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .profile-page {
          padding: 2rem 0;
        }

        .profile-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .profile-header h1 {
          font-size: 2.5rem;
          font-weight: bold;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .profile-header p {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }

        .profile-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .profile-card {
          background: white;
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-md);
          padding: 2rem;
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .profile-avatar {
          flex-shrink: 0;
        }

        .avatar-circle {
          width: 5rem;
          height: 5rem;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          font-weight: bold;
        }

        .profile-info h2 {
          font-size: 1.75rem;
          font-weight: bold;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .user-email {
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }

        .member-since,
        .last-login {
          color: var(--text-light);
          font-size: 0.875rem;
          margin-bottom: 0.25rem;
        }

        .settings-card {
          background: white;
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-md);
          margin-bottom: 2rem;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid var(--border-color);
        }

        .card-header h3 {
          margin: 0;
          color: var(--text-primary);
          font-size: 1.25rem;
        }

        .settings-form {
          padding: 1.5rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .form-input {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius);
          font-size: 1rem;
          transition: border-color 0.2s ease;
        }

        .form-input:focus {
          outline: none;
          border-color: var(--primary-color);
          box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
        }

        .form-input.error {
          border-color: var(--error-color);
        }

        .form-input:disabled {
          background-color: var(--bg-secondary);
          cursor: not-allowed;
        }

        .form-error {
          color: var(--error-color);
          font-size: 0.875rem;
          margin-top: 0.25rem;
        }

        .form-help {
          color: var(--text-light);
          font-size: 0.875rem;
          margin-top: 0.25rem;
        }

        .form-actions {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
        }

        .stat-card {
          background: white;
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-md);
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .stat-icon {
          width: 3rem;
          height: 3rem;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          flex-shrink: 0;
        }

        .stat-content h4 {
          margin: 0 0 0.5rem 0;
          color: var(--text-secondary);
          font-size: 0.875rem;
          font-weight: 600;
          text-transform: uppercase;
        }

        .stat-number {
          margin: 0;
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--text-primary);
        }

        .stat-status {
          margin: 0;
        }

        .status-active {
          background: var(--success-color);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 1rem;
          font-size: 0.875rem;
          font-weight: 600;
        }

        .loading-spinner {
          width: 1rem;
          height: 1rem;
          border: 2px solid transparent;
          border-top: 2px solid currentColor;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .profile-header h1 {
            font-size: 2rem;
          }

          .profile-card {
            flex-direction: column;
            text-align: center;
            gap: 1rem;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .form-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
};

export default Profile; 