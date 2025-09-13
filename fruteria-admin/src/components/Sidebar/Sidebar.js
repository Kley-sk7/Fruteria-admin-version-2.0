import React from 'react';
import './Sidebar.css';

const Sidebar = ({ onLogout, isOpen, onChangeVista }) => {
  return (
    <>
      <div className={`sidebar ${isOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <h3>Frutería Fresca</h3>
        </div>
        <ul className="sidebar-menu">
          <li><a href="#" className="active" onClick={() => onChangeVista('dashboard')}>
            <i className="fas fa-home"></i> <span className="menu-text">Inicio</span></a></li>
            <li><a href="#" onClick={() => onChangeVista('registrarCliente')}>
          <i className="fas fa-user-plus"></i> <span className="menu-text">Registrar cliente</span></a></li>
           <li><a href="#" onClick={() => onChangeVista('gestionarProductos')}>
          <i className="fas fa-box"></i> <span className="menu-text">Gestionar productos</span></a></li>
          <li><a href="#" onClick={() => onChangeVista('registrarVenta')}>
          <i className="fas fa-cash-register"></i> <span className="menu-text">Registrar venta</span></a></li>        
          <li><a href="#" onClick={() => onChangeVista('buscarCliente')}>
            <i className="fas fa-search"></i> <span className="menu-text">Buscar cliente</span></a></li>
          <li><a href="#" onClick={() => onChangeVista('reportesVentas')}>
            <i className="fas fa-chart-bar"></i> <span className="menu-text">Reportes/Ventas</span></a></li>
          <li><a href="#" onClick={() => onChangeVista('pedidosUsuarios')}>
            <i className="fas fa-shopping-cart"></i> <span className="menu-text">Pedidos de los usuarios</span></a></li>
          <li><a href="#" onClick={onLogout}><i className="fas fa-sign-out-alt"></i> <span className="menu-text">Salir</span></a></li>
        </ul>
      </div>
      
      {isOpen && (
        <div 
          className="sidebar-overlay"
          onClick={() => {/* cerrar sidebar */}}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 999,
            display: isOpen ? 'block' : 'none'
          }}
        />
      )}
    </>
  );
};

export default Sidebar;