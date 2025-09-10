import React, { useState, useEffect } from 'react';
import Sidebar from '../Sidebar/Sidebar';
import './PedidosUsuarios.css';

const PedidosUsuarios = ({ onLogout, onChangeVista }) => {
  const [pedidos, setPedidos] = useState([]);
  const [filtros, setFiltros] = useState({
    estado: 'todos',
    fecha: '',
    cliente: ''
  });
  const [cargando, setCargando] = useState(true);
  const [sidebarAbierto, setSidebarAbierto] = useState(false);
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null);
  const [mostrarDetalles, setMostrarDetalles] = useState(false);

  // Estados para pedidos
  const ESTADOS = {
    PENDIENTE: 'pendiente',
    CONFIRMADO: 'confirmado',
    PREPARACION: 'preparacion',
    EN_CAMINO: 'en_camino',
    ENTREGADO: 'entregado',
    CANCELADO: 'cancelado'
  };

  // Datos de ejemplo de pedidos
  useEffect(() => {
    const cargarPedidos = () => {
      setTimeout(() => {
        const pedidosEjemplo = [
          {
            id: 1001,
            cliente: 'Juan Pérez',
            telefono: '+1234567890',
            direccion: 'Calle Principal 123, Ciudad',
            fecha: '2024-03-15 14:30',
            total: 45.75,
            estado: ESTADOS.PENDIENTE,
            productos: [
              { nombre: 'Manzana', cantidad: 2, precio: 1.50, subtotal: 3.00 },
              { nombre: 'Plátano', cantidad: 3, precio: 0.75, subtotal: 2.25 },
              { nombre: 'Lechuga', cantidad: 1, precio: 1.80, subtotal: 1.80 }
            ],
            metodoPago: 'Tarjeta',
            notas: 'Entregar antes de las 6pm',
            historial: [
              { fecha: '2024-03-15 14:30', accion: 'Pedido creado', usuario: 'Sistema' }
            ]
          },
          {
            id: 1002,
            cliente: 'María García',
            telefono: '+0987654321',
            direccion: 'Avenida Central 456, Ciudad',
            fecha: '2024-03-15 13:15',
            total: 89.50,
            estado: ESTADOS.CONFIRMADO,
            productos: [
              { nombre: 'Naranja', cantidad: 5, precio: 0.80, subtotal: 4.00 },
              { nombre: 'Zanahoria', cantidad: 2, precio: 1.20, subtotal: 2.40 },
              { nombre: 'Papa', cantidad: 3, precio: 0.90, subtotal: 2.70 }
            ],
            metodoPago: 'Efectivo',
            notas: 'Llamar antes de llegar',
            historial: [
              { fecha: '2024-03-15 13:15', accion: 'Pedido creado', usuario: 'Sistema' },
              { fecha: '2024-03-15 13:20', accion: 'Pedido confirmado', usuario: 'Admin' }
            ]
          },
          {
            id: 1003,
            cliente: 'Carlos López',
            telefono: '+1122334455',
            direccion: 'Plaza Mayor 789, Ciudad',
            fecha: '2024-03-15 12:45',
            total: 120.25,
            estado: ESTADOS.PREPARACION,
            productos: [
              { nombre: 'Aguacate', cantidad: 4, precio: 2.50, subtotal: 10.00 },
              { nombre: 'Tomate', cantidad: 3, precio: 1.30, subtotal: 3.90 },
              { nombre: 'Cebolla', cantidad: 2, precio: 0.95, subtotal: 1.90 }
            ],
            metodoPago: 'Transferencia',
            notas: '',
            historial: [
              { fecha: '2024-03-15 12:45', accion: 'Pedido creado', usuario: 'Sistema' },
              { fecha: '2024-03-15 12:50', accion: 'Pedido confirmado', usuario: 'Admin' },
              { fecha: '2024-03-15 13:00', accion: 'En preparación', usuario: 'Cocina' }
            ]
          }
        ];
        setPedidos(pedidosEjemplo);
        setCargando(false);
      }, 1500);
    };

    cargarPedidos();
  }, []);

  const handleFiltroChange = (e) => {
    const { name, value } = e.target;
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Filtrar pedidos
  const pedidosFiltrados = pedidos.filter(pedido => {
    if (filtros.estado !== 'todos' && pedido.estado !== filtros.estado) return false;
    if (filtros.fecha && !pedido.fecha.includes(filtros.fecha)) return false;
    if (filtros.cliente && !pedido.cliente.toLowerCase().includes(filtros.cliente.toLowerCase())) return false;
    return true;
  });

  // Cambiar estado del pedido
  const cambiarEstadoPedido = (pedidoId, nuevoEstado) => {
    setPedidos(prev => prev.map(pedido => 
      pedido.id === pedidoId 
        ? {
            ...pedido,
            estado: nuevoEstado,
            historial: [
              ...pedido.historial,
              {
                fecha: new Date().toLocaleString(),
                accion: `Estado cambiado a ${nuevoEstado}`,
                usuario: 'Administrador'
              }
            ]
          }
        : pedido
    ));
    alert(`Estado del pedido #${pedidoId} cambiado a ${nuevoEstado}`);
  };

  // Cancelar pedido
  const cancelarPedido = (pedidoId) => {
    if (window.confirm('¿Estás seguro de que deseas cancelar este pedido?')) {
      cambiarEstadoPedido(pedidoId, ESTADOS.CANCELADO);
      alert('Pedido cancelado exitosamente');
    }
  };

  // Ver detalles del pedido
  const verDetallesPedido = (pedido) => {
    setPedidoSeleccionado(pedido);
    setMostrarDetalles(true);
  };

  // Cerrar detalles
  const cerrarDetalles = () => {
    setMostrarDetalles(false);
    setPedidoSeleccionado(null);
  };

  // Funciones futuras
  const enviarNotificacion = (pedido) => {
    alert(`Función de notificación para ${pedido.cliente} será implementada pronto`);
  };

  const reasignarRepartidor = (pedido) => {
    alert(`Función de reasignación para pedido #${pedido.id} será implementada pronto`);
  };

  const generarFactura = (pedido) => {
    alert(`Función de facturación para pedido #${pedido.id} será implementada pronto`);
  };

  // Estadísticas
  const estadisticas = {
    total: pedidos.length,
    pendientes: pedidos.filter(p => p.estado === ESTADOS.PENDIENTE).length,
    enProceso: pedidos.filter(p => 
      p.estado === ESTADOS.CONFIRMADO || 
      p.estado === ESTADOS.PREPARACION || 
      p.estado === ESTADOS.EN_CAMINO
    ).length,
    completados: pedidos.filter(p => p.estado === ESTADOS.ENTREGADO).length,
    cancelados: pedidos.filter(p => p.estado === ESTADOS.CANCELADO).length
  };

  if (cargando) {
    return (
      <div className="dashboard-container">
        <Sidebar onLogout={onLogout} onChangeVista={onChangeVista} isOpen={sidebarAbierto} />
        <div className="main-content">
          <div className="cargando">
            <div className="spinner"></div>
            <p>Cargando pedidos...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Sidebar onLogout={onLogout} onChangeVista={onChangeVista} isOpen={sidebarAbierto} />
      
      <div className="main-content">
        <div className="pedidos-usuarios-container">
          {/* Header */}
          <div className="pedidos-header">
            
            <h2>📦 Pedidos de Usuarios</h2>
            <p>Gestiona los pedidos realizados desde la app móvil</p>
          </div>

          {/* Estadísticas Rápidas */}
          <div className="estadisticas-pedidos">
            <div className="estadistica-card">
              <div className="estadistica-icon total">
                <i className="fas fa-shopping-bag"></i>
              </div>
              <div className="estadistica-info">
                <h3>{estadisticas.total}</h3>
                <p>Total Pedidos</p>
              </div>
            </div>

            <div className="estadistica-card">
              <div className="estadistica-icon pendiente">
                <i className="fas fa-clock"></i>
              </div>
              <div className="estadistica-info">
                <h3>{estadisticas.pendientes}</h3>
                <p>Pendientes</p>
              </div>
            </div>

            <div className="estadistica-card">
              <div className="estadistica-icon proceso">
                <i className="fas fa-cog"></i>
              </div>
              <div className="estadistica-info">
                <h3>{estadisticas.enProceso}</h3>
                <p>En Proceso</p>
              </div>
            </div>

            <div className="estadistica-card">
              <div className="estadistica-icon completado">
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="estadistica-info">
                <h3>{estadisticas.completados}</h3>
                <p>Completados</p>
              </div>
            </div>
          </div>

          {/* Panel de Filtros */}
          <div className="panel-filtros">
            <h3>Filtrar Pedidos</h3>
            <div className="filtros-grid">
              <div className="filtro-group">
                <label>Estado:</label>
                <select
                  name="estado"
                  value={filtros.estado}
                  onChange={handleFiltroChange}
                >
                  <option value="todos">Todos los estados</option>
                  <option value={ESTADOS.PENDIENTE}>Pendiente</option>
                  <option value={ESTADOS.CONFIRMADO}>Confirmado</option>
                  <option value={ESTADOS.PREPARACION}>En preparación</option>
                  <option value={ESTADOS.EN_CAMINO}>En camino</option>
                  <option value={ESTADOS.ENTREGADO}>Entregado</option>
                  <option value={ESTADOS.CANCELADO}>Cancelado</option>
                </select>
              </div>

              <div className="filtro-group">
                <label>Fecha:</label>
                <input
                  type="date"
                  name="fecha"
                  value={filtros.fecha}
                  onChange={handleFiltroChange}
                />
              </div>

              <div className="filtro-group">
                <label>Cliente:</label>
                <input
                  type="text"
                  name="cliente"
                  value={filtros.cliente}
                  onChange={handleFiltroChange}
                  placeholder="Buscar por cliente..."
                />
              </div>
            </div>
          </div>

          {/* Lista de Pedidos */}
          <div className="lista-pedidos">
            <h3>Pedidos ({pedidosFiltrados.length})</h3>
            
            {pedidosFiltrados.length === 0 ? (
              <div className="sin-pedidos">
                <i className="fas fa-box-open"></i>
                <p>No se encontraron pedidos</p>
                <small>Intenta con otros filtros</small>
              </div>
            ) : (
              <div className="pedidos-grid">
                {pedidosFiltrados.map(pedido => (
                  <div key={pedido.id} className={`pedido-card ${pedido.estado}`}>
                    <div className="pedido-header">
                      <div className="pedido-info">
                        <h4>Pedido #{pedido.id}</h4>
                        <span className={`estado-badge ${pedido.estado}`}>
                          {pedido.estado}
                        </span>
                      </div>
                      <span className="pedido-fecha">{pedido.fecha}</span>
                    </div>

                    <div className="pedido-cliente">
                      <p><strong>{pedido.cliente}</strong></p>
                      <p>{pedido.telefono}</p>
                      <p className="pedido-direccion">{pedido.direccion}</p>
                    </div>

                    <div className="pedido-productos">
                      <p><strong>Productos:</strong></p>
                      <ul>
                        {pedido.productos.slice(0, 2).map((producto, index) => (
                          <li key={index}>
                            {producto.cantidad}x {producto.nombre} - ${producto.subtotal.toFixed(2)}
                          </li>
                        ))}
                        {pedido.productos.length > 2 && (
                          <li>+{pedido.productos.length - 2} productos más...</li>
                        )}
                      </ul>
                    </div>

                    <div className="pedido-total">
                      <strong>Total: ${pedido.total.toFixed(2)}</strong>
                      <span>{pedido.metodoPago}</span>
                    </div>

                    <div className="pedido-acciones">
                      <button 
                        className="btn btn-detalles"
                        onClick={() => verDetallesPedido(pedido)}
                        title="Ver detalles"
                      >
                        <i className="fas fa-eye"></i>
                      </button>

                      {pedido.estado !== ESTADOS.CANCELADO && pedido.estado !== ESTADOS.ENTREGADO && (
                        <>
                          <button 
                            className="btn btn-confirmar"
                            onClick={() => cambiarEstadoPedido(pedido.id, ESTADOS.CONFIRMADO)}
                            title="Confirmar pedido"
                          >
                            <i className="fas fa-check"></i>
                          </button>

                          <button 
                            className="btn btn-preparar"
                            onClick={() => cambiarEstadoPedido(pedido.id, ESTADOS.PREPARACION)}
                            title="Preparar pedido"
                          >
                            <i className="fas fa-utensils"></i>
                          </button>

                          <button 
                            className="btn btn-cancelar"
                            onClick={() => cancelarPedido(pedido.id)}
                            title="Cancelar pedido"
                          >
                            <i className="fas fa-times"></i>
                          </button>
                        </>
                      )}

                      {pedido.estado === ESTADOS.PREPARACION && (
                        <button 
                          className="btn btn-enviar"
                          onClick={() => cambiarEstadoPedido(pedido.id, ESTADOS.EN_CAMINO)}
                          title="Enviar pedido"
                        >
                          <i className="fas fa-shipping-fast"></i>
                        </button>
                      )}

                      {pedido.estado === ESTADOS.EN_CAMINO && (
                        <button 
                          className="btn btn-entregar"
                          onClick={() => cambiarEstadoPedido(pedido.id, ESTADOS.ENTREGADO)}
                          title="Marcar como entregado"
                        >
                          <i className="fas fa-check-circle"></i>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Modal de Detalles del Pedido */}
          {mostrarDetalles && pedidoSeleccionado && (
            <div className="modal-overlay">
              <div className="modal-detalles">
                <div className="modal-header">
                  <h3>Detalles del Pedido #{pedidoSeleccionado.id}</h3>
                  <button className="btn-cerrar" onClick={cerrarDetalles}>
                    <i className="fas fa-times"></i>
                  </button>
                </div>

                <div className="modal-content">
                  <div className="seccion-detalles">
                    <h4>Información del Cliente</h4>
                    <div className="detalles-grid">
                      <div className="detalle-item">
                        <label>Cliente:</label>
                        <span>{pedidoSeleccionado.cliente}</span>
                      </div>
                      <div className="detalle-item">
                        <label>Teléfono:</label>
                        <span>{pedidoSeleccionado.telefono}</span>
                      </div>
                      <div className="detalle-item">
                        <label>Dirección:</label>
                        <span>{pedidoSeleccionado.direccion}</span>
                      </div>
                      <div className="detalle-item">
                        <label>Método de Pago:</label>
                        <span>{pedidoSeleccionado.metodoPago}</span>
                      </div>
                    </div>
                  </div>

                  <div className="seccion-detalles">
                    <h4>Productos</h4>
                    <div className="tabla-productos">
                      <table>
                        <thead>
                          <tr>
                            <th>Producto</th>
                            <th>Cantidad</th>
                            <th>Precio Unit.</th>
                            <th>Subtotal</th>
                          </tr>
                        </thead>
                        <tbody>
                          {pedidoSeleccionado.productos.map((producto, index) => (
                            <tr key={index}>
                              <td>{producto.nombre}</td>
                              <td>{producto.cantidad}</td>
                              <td>${producto.precio.toFixed(2)}</td>
                              <td>${producto.subtotal.toFixed(2)}</td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          <tr>
                            <td colSpan="3"><strong>Total:</strong></td>
                            <td><strong>${pedidoSeleccionado.total.toFixed(2)}</strong></td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>

                  {pedidoSeleccionado.notas && (
                    <div className="seccion-detalles">
                      <h4>Notas Especiales</h4>
                      <p className="notas-pedido">{pedidoSeleccionado.notas}</p>
                    </div>
                  )}

                  <div className="seccion-detalles">
                    <h4>Historial del Pedido</h4>
                    <div className="historial-pedido">
                      {pedidoSeleccionado.historial.map((item, index) => (
                        <div key={index} className="historial-item">
                          <span className="historial-fecha">{item.fecha}</span>
                          <span className="historial-accion">{item.accion}</span>
                          <span className="historial-usuario">por {item.usuario}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="modal-acciones">
                    <button className="btn btn-primario" onClick={() => enviarNotificacion(pedidoSeleccionado)}>
                      <i className="fas fa-bell"></i> Enviar Notificación
                    </button>
                    <button className="btn btn-secundario" onClick={() => reasignarRepartidor(pedidoSeleccionado)}>
                      <i className="fas fa-user"></i> Reasignar Repartidor
                    </button>
                    <button className="btn btn-terciario" onClick={() => generarFactura(pedidoSeleccionado)}>
                      <i className="fas fa-file-invoice"></i> Generar Factura
                    </button>
                    <button className="btn btn-cerrar" onClick={cerrarDetalles}>
                      Cerrar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Funciones Futuras */}
          <div className="funciones-futuras">
            <h3>🔮 Próximas Funcionalidades</h3>
            <div className="funciones-grid">
              <div className="funcion-card">
                <i className="fas fa-map-marker-alt"></i>
                <h4>Seguimiento en Tiempo Real</h4>
                <p>Mapa con ubicación del repartidor</p>
              </div>
              <div className="funcion-card">
                <i className="fas fa-comment"></i>
                <h4>Chat con Clientes</h4>
                <p>Comunicación directa con el cliente</p>
              </div>
              <div className="funcion-card">
                <i className="fas fa-star"></i>
                <h4>Calificaciones</h4>
                <p>Sistema de rating de pedidos</p>
              </div>
              <div className="funcion-card">
                <i className="fas fa-robot"></i>
                <h4>Automatización</h4>
                <p>Flujos automáticos de pedidos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PedidosUsuarios;