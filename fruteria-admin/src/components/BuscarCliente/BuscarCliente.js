import React, { useState, useEffect } from 'react';
import Sidebar from '../Sidebar/Sidebar'; // Importa el Sidebar
import './BuscarCliente.css';

const BuscarCliente = ({ onLogout, onChangeVista }) => {
  const [clientes, setClientes] = useState([]);
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
  const [terminoBusqueda, setTerminoBusqueda] = useState('');
  const [criterioBusqueda, setCriterioBusqueda] = useState('nombre');
  const [mostrarDetalles, setMostrarDetalles] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [sidebarAbierto, setSidebarAbierto] = useState(false); // Estado para el sidebar

  // Datos de ejemplo de clientes
  useEffect(() => {
    const cargarClientes = () => {
      setTimeout(() => {
        const clientesEjemplo = [
          {
            id: 1,
            nombre: 'Juan Pérez',
            email: 'juan@email.com',
            telefono: '+1234567890',
            direccion: 'Calle Principal 123',
            fechaRegistro: '2024-01-15',
            totalCompras: 1250.75,
            ultimaCompra: '2024-03-10',
            pedidosPendientes: 2
          },
          {
            id: 2,
            nombre: 'María García',
            email: 'maria@email.com',
            telefono: '+0987654321',
            direccion: 'Avenida Central 456',
            fechaRegistro: '2024-02-20',
            totalCompras: 890.50,
            ultimaCompra: '2024-03-08',
            pedidosPendientes: 0
          },
          {
            id: 3,
            nombre: 'Carlos López',
            email: 'carlos@email.com',
            telefono: '+1122334455',
            direccion: 'Plaza Mayor 789',
            fechaRegistro: '2024-01-30',
            totalCompras: 2100.25,
            ultimaCompra: '2024-03-12',
            pedidosPendientes: 1
          }
        ];
        setClientes(clientesEjemplo);
        setCargando(false);
      }, 1000);
    };

    cargarClientes();
  }, []);

  // Filtrar clientes según búsqueda
  const clientesFiltrados = clientes.filter(cliente => {
    if (!terminoBusqueda) return true;
    
    const termino = terminoBusqueda.toLowerCase();
    
    switch (criterioBusqueda) {
      case 'nombre':
        return cliente.nombre.toLowerCase().includes(termino);
      case 'email':
        return cliente.email.toLowerCase().includes(termino);
      case 'telefono':
        return cliente.telefono.includes(termino);
      case 'id':
        return cliente.id.toString().includes(termino);
      default:
        return true;
    }
  });

  const verDetallesCliente = (cliente) => {
    setClienteSeleccionado(cliente);
    setMostrarDetalles(true);
  };

  const cerrarDetalles = () => {
    setMostrarDetalles(false);
    setClienteSeleccionado(null);
  };

  // Funciones futuras
  const editarCliente = (cliente) => {
    console.log('Editar cliente:', cliente);
    alert(`Función de edición para ${cliente.nombre} será implementada pronto`);
  };

  const verHistorialCompras = (cliente) => {
    console.log('Ver historial de:', cliente);
    alert(`Historial de compras de ${cliente.nombre} será implementado pronto`);
  };

  const contactarCliente = (cliente) => {
    console.log('Contactar a:', cliente);
    alert(`Sistema de contacto para ${cliente.nombre} será implementado pronto`);
  };

  if (cargando) {
    return (
      <div className="dashboard-container">
        <Sidebar onLogout={onLogout} onChangeVista={onChangeVista} isOpen={sidebarAbierto} />
        <div className="main-content">
          <div className="cargando">
            <div className="spinner"></div>
            <p>Cargando clientes...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Agrega el Sidebar aquí */}
      <Sidebar onLogout={onLogout} onChangeVista={onChangeVista} isOpen={sidebarAbierto} />
      
      <div className="main-content">
        <div className="buscar-cliente-container">
          {/* Agrega botón para toggle del sidebar */}
          <div className="cliente-header">
            
            <h2>🔍 Buscar Cliente</h2>
            <p>Encuentra y gestiona la información de tus clientes</p>
          </div>

          {/* Resto del código permanece igual */}
          <div className="panel-busqueda">
            <div className="busqueda-superior">
              <div className="filtro-grupo">
                <label>Buscar por:</label>
                <select 
                  value={criterioBusqueda} 
                  onChange={(e) => setCriterioBusqueda(e.target.value)}
                  className="select-filtro"
                >
                  <option value="nombre">Nombre</option>
                  <option value="email">Email</option>
                  <option value="telefono">Teléfono</option>
                  <option value="id">ID Cliente</option>
                </select>
              </div>

              <div className="busqueda-grupo">
                <input
                  type="text"
                  placeholder={`Buscar por ${criterioBusqueda}...`}
                  value={terminoBusqueda}
                  onChange={(e) => setTerminoBusqueda(e.target.value)}
                  className="input-busqueda"
                />
                <button className="btn-buscar">
                  <i className="fas fa-search"></i>
                </button>
              </div>
            </div>

            <div className="estadisticas-rapidas">
              <div className="estadistica-item">
                <span className="estadistica-valor">{clientes.length}</span>
                <span className="estadistica-label">Clientes Totales</span>
              </div>
              <div className="estadistica-item">
                <span className="estadistica-valor">
                  {clientes.filter(c => c.pedidosPendientes > 0).length}
                </span>
                <span className="estadistica-label">Con Pedidos Pendientes</span>
              </div>
              <div className="estadistica-item">
                <span className="estadistica-valor">
                  {clientes.filter(c => c.totalCompras > 1000).length}
                </span>
                <span className="estadistica-label">Clientes VIP</span>
              </div>
            </div>
          </div>

          {/* Resultados de Búsqueda */}
          <div className="resultados-container">
            <h3>Resultados de Búsqueda ({clientesFiltrados.length})</h3>
            
            {clientesFiltrados.length === 0 ? (
              <div className="sin-resultados">
                <i className="fas fa-users"></i>
                <p>No se encontraron clientes</p>
                <small>Intenta con otros términos de búsqueda</small>
              </div>
            ) : (
              <div className="lista-clientes">
                {clientesFiltrados.map(cliente => (
                  <div key={cliente.id} className="tarjeta-cliente">
                    <div className="cliente-info">
                      <div className="cliente-header-info">
                        <h4>{cliente.nombre}</h4>
                        <span className={`badge ${cliente.pedidosPendientes > 0 ? 'badge-warning' : 'badge-success'}`}>
                          {cliente.pedidosPendientes} pendientes
                        </span>
                      </div>
                      <p className="cliente-email">{cliente.email}</p>
                      <p className="cliente-telefono">{cliente.telefono}</p>
                      <div className="cliente-stats">
                        <span className="stat">💵 ${cliente.totalCompras}</span>
                        <span className="stat">📅 {cliente.fechaRegistro}</span>
                      </div>
                    </div>
                    
                    <div className="cliente-acciones">
                      <button 
                        className="btn btn-detalles"
                        onClick={() => verDetallesCliente(cliente)}
                        title="Ver detalles"
                      >
                        <i className="fas fa-eye"></i>
                      </button>
                      <button 
                        className="btn btn-editar"
                        onClick={() => editarCliente(cliente)}
                        title="Editar cliente"
                      >
                        <i className="fas fa-edit"></i>
                      </button>
                      <button 
                        className="btn btn-historial"
                        onClick={() => verHistorialCompras(cliente)}
                        title="Historial de compras"
                      >
                        <i className="fas fa-history"></i>
                      </button>
                      <button 
                        className="btn btn-contactar"
                        onClick={() => contactarCliente(cliente)}
                        title="Contactar cliente"
                      >
                        <i className="fas fa-envelope"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Modal de Detalles del Cliente */}
          {mostrarDetalles && clienteSeleccionado && (
            <div className="modal-overlay">
              <div className="modal-detalles">
                <div className="modal-header">
                  <h3>Detalles del Cliente</h3>
                  <button className="btn-cerrar" onClick={cerrarDetalles}>
                    <i className="fas fa-times"></i>
                  </button>
                </div>
                
                <div className="modal-content">
                  <div className="detalles-section">
                    <h4>Información Personal</h4>
                    <div className="detalles-grid">
                      <div className="detalle-item">
                        <label>Nombre:</label>
                        <span>{clienteSeleccionado.nombre}</span>
                      </div>
                      <div className="detalle-item">
                        <label>Email:</label>
                        <span>{clienteSeleccionado.email}</span>
                      </div>
                      <div className="detalle-item">
                        <label>Teléfono:</label>
                        <span>{clienteSeleccionado.telefono}</span>
                      </div>
                      <div className="detalle-item">
                        <label>Dirección:</label>
                        <span>{clienteSeleccionado.direccion}</span>
                      </div>
                    </div>
                  </div>

                  <div className="detalles-section">
                    <h4>Estadísticas</h4>
                    <div className="detalles-grid">
                      <div className="detalle-item">
                        <label>Total Compras:</label>
                        <span className="destacado">${clienteSeleccionado.totalCompras}</span>
                      </div>
                      <div className="detalle-item">
                        <label>Última Compra:</label>
                        <span>{clienteSeleccionado.ultimaCompra}</span>
                      </div>
                      <div className="detalle-item">
                        <label>Pedidos Pendientes:</label>
                        <span className={clienteSeleccionado.pedidosPendientes > 0 ? 'texto-advertencia' : 'texto-exito'}>
                          {clienteSeleccionado.pedidosPendientes}
                        </span>
                      </div>
                      <div className="detalle-item">
                        <label>Fecha Registro:</label>
                        <span>{clienteSeleccionado.fechaRegistro}</span>
                      </div>
                    </div>
                  </div>

                  <div className="modal-acciones">
                    <button className="btn btn-primario" onClick={() => editarCliente(clienteSeleccionado)}>
                      <i className="fas fa-edit"></i> Editar Cliente
                    </button>
                    <button className="btn btn-secundario" onClick={() => verHistorialCompras(clienteSeleccionado)}>
                      <i className="fas fa-history"></i> Ver Historial
                    </button>
                    <button className="btn btn-terciario" onClick={cerrarDetalles}>
                      Cerrar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BuscarCliente;