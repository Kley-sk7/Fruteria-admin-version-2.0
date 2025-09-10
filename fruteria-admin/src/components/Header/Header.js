import React from 'react';
import './Header.css'; // ← Esta importación debe ser exactamente así

const Header = ({ user, onToggleSidebar }) => {
  return (
    <div className="header">
      <div>
        <button className="mobile-menu-btn" onClick={onToggleSidebar}>
          <i className="fas fa-bars"></i>
        </button>
        <h4>Panel de Administración</h4>
      </div>
      <div className="user-info">
        <span className="me-3">
          <i className="fas fa-user-circle"></i> {user?.name}
        </span>
        <button className="btn btn-sm btn-outline-secondary">
          <i className="fas fa-bell"></i>
        </button>
      </div>
    </div>
  );
};

export default Header;