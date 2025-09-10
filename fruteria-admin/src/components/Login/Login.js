import React, { useState } from 'react';
import './Login.css';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí iría la validación real con el backend
    if (email && password) {
      onLogin({ email, name: 'Administrador' });
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h3><i className="fas fa-store"></i> Frutería Admin</h3>
          <p>Sistema administrativo</p>
        </div>
        <div className="login-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Correo:</label>
              <input 
                type="email" 
                className="form-control" 
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@fruteria.com"
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">Contraseña:</label>
              <input 
                type="password" 
                className="form-control" 
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingresa tu contraseña"
                required
              />
            </div>
            <div className="mb-3 form-check">
              <input 
                type="checkbox" 
                className="form-check-input" 
                id="remember"
              />
              <label className="form-check-label" htmlFor="remember">
                Recordarme
              </label>
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Iniciar Sesión
            </button>
            <div className="text-center mt-3">
              <a href="#" className="forgot-password">
                <small>¿Olvidaste tu contraseña?</small>
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;