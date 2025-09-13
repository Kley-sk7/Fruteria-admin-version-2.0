import React, { useState, useEffect } from 'react';
import Sidebar from '../Sidebar/Sidebar';
import './BuscarCliente.css';
import { buscarClientes, obtenerClientes, eliminarClienteStorage } from '../utils/storage';

const BuscarCliente = ({ onLogout, onChangeVista }) => {
  const [clientes, setClientes] = useState([]);
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
  const [terminoBusqueda, setTerminoBusqueda] = useState('');
  const [criterioBusqueda, setCriterioBusqueda] = useState('nombre');
  const [mostrarDetalles, setMostrarDetalles] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [sidebarAbierto, setSidebarAbierto] = useState(false);
  const [confirmacionEliminar, setConfirmacionEliminar] = useState(null);
  const [clienteEliminando, setClienteEliminando] = useState(null);

  useEffect(() => {
    const cargarClientes = () => {
      setCargando(true);
      setTimeout(() => {
        const clientesStorage = obtenerClientes();
        setClientes(clientesStorage);
        setCargando(false);
      }, 500);
    };

    cargarClientes();
  }, []);

  const clientesFiltrados = buscarClientes(terminoBusqueda, criterioBusqueda);

  const obtenerNombreCompleto = (cliente) => {
    return `${cliente.nombre} ${cliente.apellido}`;
  };

  const verDetallesCliente = (cliente) => {
    setClienteSeleccionado(cliente);
    setMostrarDetalles(true);
  };

  const cerrarDetalles = () => {
    setMostrarDetalles(false);
    setClienteSeleccionado(null);
  };

  const editarCliente = (cliente) => {
    console.log('Editar cliente:', cliente);
    alert(`Función de edición para ${obtenerNombreCompleto(cliente)} será implementada pronto`);
  };

  const verHistorialCompras = (cliente) => {
    console.log('Ver historial de:', cliente);
    alert(`Historial de compras de ${obtenerNombreCompleto(cliente)} será implementado pronto`);
  };

  const contactarCliente = (cliente) => {
    console.log('Contactar a:', cliente);
    alert(`Sistema de contacto para ${obtenerNombreCompleto(cliente)} será implementado pronto`);
  };

  // Función para confirmar eliminación
  const confirmarEliminacion = (cliente) => {
    setClienteEliminando(cliente.id);
    
    setTimeout(() => {
      // Eliminar de localStorage
      eliminarClienteStorage(cliente.id);
      
      // Actualizar estado local
      setClientes(prev => prev.filter(c => c.id !== cliente.id));
      setConfirmacionEliminar(null);
      setClienteEliminando(null);
      
      alert(`Cliente ${obtenerNombreCompleto(cliente)} eliminado exitosamente`);
    }, 500);
  };

  // Función para solicitar eliminación
  const solicitarEliminacion = (clienteId) => {
    setConfirmacionEliminar(clienteId);
  };

  // Función para cancelar eliminación
  const cancelarEliminacion = () => {
    setConfirmacionEliminar(null);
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
      <Sidebar onLogout={onLogout} onChangeVista={onChangeVista} isOpen={sidebarAbierto} />
      
      <div className="main-content">
        <div className="buscar-cliente-container">
          <div className="cliente-header">
            <h2>🔍 Buscar Cliente</h2>
            <p>Encuentra y gestiona la información de tus clientes</p>
          </div>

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
                  <option value="cedula">Cédula</option>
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

          <div className="resultados-container">
            <h3>Resultados de Búsqueda ({clientesFiltrados.length})</h3>
            
            {clientesFiltrados.length === 0 ? (
              <div className="sin-resultados">
                <i className="fas fa-users"></i>
                <p>No se encontraron clientes</p>
                <small>Intenta con otros términos de búsqueda o registra un nuevo cliente</small>
                <button 
                  className="btn-primario"
                  onClick={() => onChangeVista('registrar-cliente')}
                >
                  Registrar Nuevo Cliente
                </button>
              </div>
            ) : (
              <div className="lista-clientes">
                {clientesFiltrados.map(cliente => (
                  <div 
                    key={cliente.id} 
                    className={`tarjeta-cliente ${clienteEliminando === cliente.id ? 'eliminando' : ''}`}
                  >
                    <div className="cliente-info">
                      <div className="cliente-header-info">
                        <h4>{obtenerNombreCompleto(cliente)}</h4>
                        <span className={`badge ${cliente.pedidosPendientes > 0 ? 'badge-warning' : 'badge-success'}`}>
                          {cliente.pedidosPendientes} pendientes
                        </span>
                      </div>
                      <p className="cliente-email">{cliente.correo}</p>
                      <p className="cliente-telefono">{cliente.telefono}</p>
                      <div className="cliente-stats">
                        <span className="stat">💵 ${cliente.totalCompras || 0}</span>
                        <span className="stat">📅 {cliente.fechaRegistro}</span>
                        <span className="stat">📋 {cliente.tipoCliente}</span>
                      </div>
                    </div>
                    
                    <div className="cliente-acciones">
                      {/* Sistema de doble confirmación para eliminar */}
                      {confirmacionEliminar === cliente.id ? (
                        <div className="confirmacion-eliminar">
                          <button 
                            className="btn btn-confirmar-eliminar"
                            onClick={() => confirmarEliminacion(cliente)}
                            title="Confirmar eliminación"
                            disabled={clienteEliminando === cliente.id}
                          >
                            <i className="fas fa-check"></i>
                          </button>
                          <button 
                            className="btn btn-cancelar-eliminar"
                            onClick={cancelarEliminacion}
                            title="Cancelar eliminación"
                            disabled={clienteEliminando === cliente.id}
                          >
                            <i className="fas fa-times"></i>
                          </button>
                        </div>
                      ) : (
                        <button 
                          className="btn btn-eliminar"
                          onClick={() => solicitarEliminacion(cliente.id)}
                          title="Eliminar cliente"
                          disabled={clienteEliminando === cliente.id}
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      )}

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
                        <label>Nombre completo:</label>
                        <span>{obtenerNombreCompleto(clienteSeleccionado)}</span>
                      </div>
                      <div className="detalle-item">
                        <label>Email:</label>
                        <span>{clienteSeleccionado.correo}</span>
                      </div>
                      <div className="detalle-item">
                        <label>Teléfono:</label>
                        <span>{clienteSeleccionado.telefono}</span>
                      </div>
                      <div className="detalle-item">
                        <label>Cédula:</label>
                        <span>{clienteSeleccionado.cedula}</span>
                      </div>
                      <div className="detalle-item">
                        <label>Edad:</label>
                        <span>{clienteSeleccionado.edad} años</span>
                      </div>
                      <div className="detalle-item">
                        <label>País:</label>
                        <span>{clienteSeleccionado.pais}</span>
                      </div>
                      <div className="detalle-item">
                        <label>Dirección:</label>
                        <span>{clienteSeleccionado.direccion}</span>
                      </div>
                      <div className="detalle-item">
                        <label>Tipo de cliente:</label>
                        <span className="badge">{clienteSeleccionado.tipoCliente}</span>
                      </div>
                    </div>
                  </div>

                  <div className="detalles-section">
                    <h4>Estadísticas</h4>
                    <div className="detalles-grid">
                      <div className="detalle-item">
                        <label>Total Compras:</label>
                        <span className="destacado">${clienteSeleccionado.totalCompras || 0}</span>
                      </div>
                      <div className="detalle-item">
                        <label>Última Compra:</label>
                        <span>{clienteSeleccionado.ultimaCompra || 'Ninguna'}</span>
                      </div>
                      <div className="detalle-item">
                        <label>Pedidos Pendientes:</label>
                        <span className={clienteSeleccionado.pedidosPendientes > 0 ? 'texto-advertencia' : 'texto-exito'}>
                          {clienteSeleccionado.pedidosPendientes || 0}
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