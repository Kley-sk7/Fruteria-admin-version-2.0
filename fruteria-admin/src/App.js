import React, { useState } from 'react';
import Login from './components/Login/Login';
import Dashboard from './components/Dashboard/Dashboard';
import RegistrarVenta from './components/RegistrarVenta/RegistrarVenta';
import RegistrarCliente from './components/RegistrarCliente/RegistrarCliente';
import GestionarProductos from './components/GestionarProductos/GestionarProductos';
import BuscarCliente from './components/BuscarCliente/BuscarCliente';
import ReportesVentas from './components/ReportesVentas/ReportesVentas';
import PedidosUsuarios from './components/PedidosUsuario/PedidosUsuarios';

import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [vista, setVista] = useState('dashboard'); // o 'login', 'registrarVenta', etc.

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setVista('dashboard');
  };

  const handleChangeVista = (nuevaVista) => {
    setVista(nuevaVista);
  };

  return (
    <div className="App">
      {!isLoggedIn ? (
        <Login onLogin={handleLogin} />
      ) : (
        vista === 'pedidosUsuarios' ? (
          <PedidosUsuarios user={user} onLogout={handleLogout} onChangeVista={handleChangeVista} />
        ) :
        vista === 'reportesVentas' ? (
          <ReportesVentas user={user} onLogout={handleLogout} onChangeVista={handleChangeVista} />
        ) :
        vista === 'buscarCliente' ? (
          <BuscarCliente user={user} onLogout={handleLogout} onChangeVista={handleChangeVista} />
        ) :
        vista === 'gestionarProductos' ? (
          <GestionarProductos user={user} onLogout={handleLogout} onChangeVista={handleChangeVista} />
        ) :
        vista === 'registrarVenta' ? (
          <RegistrarVenta  user={user} onLogout={handleLogout} onChangeVista={handleChangeVista}/>
        ) : vista === 'registrarCliente' ? (
          <RegistrarCliente user={user} onLogout={handleLogout} onChangeVista={handleChangeVista} />
        ) :
        (
          <Dashboard user={user} onLogout={handleLogout} onChangeVista={handleChangeVista} />
        )
      )}
    </div>
  );
}

export default App;