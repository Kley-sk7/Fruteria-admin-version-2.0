import React, { useState, useEffect } from 'react';
import Sidebar from '../Sidebar/Sidebar';
import './ReportesVentas.css';
import { filtrarVentas, calcularMetricasVentas } from '../utils/storage';

const ReportesVentas = ({ onLogout, onChangeVista }) => {
  const [reportes, setReportes] = useState({ ventas: [], metricas: {} });
  const [filtros, setFiltros] = useState({
    fechaInicio: '',
    fechaFin: '',
    categoria: 'todos',
    tipoReporte: 'ventas'
  });
  const [cargando, setCargando] = useState(true);
  const [sidebarAbierto, setSidebarAbierto] = useState(false);
  const [reporteSeleccionado, setReporteSeleccionado] = useState(null);

  useEffect(() => {
    const cargarDatos = () => {
      const ventas = filtrarVentas(filtros);
      const metricas = calcularMetricasVentas(ventas);
      
      setReportes({
        ventas: ventas,
        metricas: metricas
      });
      setCargando(false);
    };

    cargarDatos();
  }, [filtros.fechaInicio, filtros.fechaFin, filtros.categoria, filtros.tipoReporte]);

  const handleFiltroChange = (e) => {
    const { name, value } = e.target;
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generarReporte = () => {
    setCargando(true);
    setTimeout(() => {
      const ventasFiltradas = filtrarVentas(filtros);
      const metricas = calcularMetricasVentas(ventasFiltradas);
      
      setReportes({
        ventas: ventasFiltradas,
        metricas: metricas
      });
      setCargando(false);
    }, 500);
  };

  const exportarPDF = () => {
    alert('Función de exportación a PDF será implementada pronto');
  };

  const exportarExcel = () => {
    alert('Función de exportación a Excel será implementada pronto');
  };

  const verDetalleVenta = (venta) => {
    setReporteSeleccionado(venta);
  };

  if (cargando) {
    return (
      <div className="dashboard-container">
        <Sidebar onLogout={onLogout} onChangeVista={onChangeVista} isOpen={sidebarAbierto} />
        <div className="main-content">
          <div className="cargando">
            <div className="spinner"></div>
            <p>Cargando reportes...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Sidebar onLogout={onLogout} onChangeVista={onChangeVista} isOpen={sidebarAbierto} />
      
      <div className="main-content">
        <div className="reportes-ventas-container">
          <div className="reportes-header">
            <h2>📊 Reportes y Ventas</h2>
            <p>Analiza el desempeño de tu negocio</p>
          </div>

          <div className="metricas-rapidas">
            <div className="metrica-card">
              <div className="metrica-icon" style={{background: '#dcfce7'}}>
                <i className="fas fa-dollar-sign" style={{color: '#166534'}}></i>
              </div>
              <div className="metrica-info">
                <h3>${reportes.metricas?.totalVentas?.toFixed(2) || '0.00'}</h3>
                <p>Ventas Totales</p>
              </div>
            </div>

            <div className="metrica-card">
              <div className="metrica-icon" style={{background: '#dbeafe'}}>
                <i className="fas fa-shopping-cart" style={{color: '#1d4ed8'}}></i>
              </div>
              <div className="metrica-info">
                <h3>${reportes.metricas?.ventasHoy?.toFixed(2) || '0.00'}</h3>
                <p>Ventas Hoy</p>
              </div>
            </div>

            <div className="metrica-card">
              <div className="metrica-icon" style={{background: '#fef3c7'}}>
                <i className="fas fa-users" style={{color: '#d97706'}}></i>
              </div>
              <div className="metrica-info">
                <h3>{reportes.metricas?.clientesAtendidos || 0}</h3>
                <p>Clientes Atendidos</p>
              </div>
            </div>

            <div className="metrica-card">
              <div className="metrica-icon" style={{background: '#fce7f3'}}>
                <i className="fas fa-chart-line" style={{color: '#be185d'}}></i>
              </div>
              <div className="metrica-info">
                <h3>${reportes.metricas?.promedioVenta?.toFixed(2) || '0.00'}</h3>
                <p>Promedio por Venta</p>
              </div>
            </div>
          </div>

          <div className="panel-filtros">
            <h3>Filtrar Reportes</h3>
            <div className="filtros-grid">
              <div className="filtro-group">
                <label>Fecha Inicio:</label>
                <input
                  type="date"
                  name="fechaInicio"
                  value={filtros.fechaInicio}
                  onChange={handleFiltroChange}
                />
              </div>

              <div className="filtro-group">
                <label>Fecha Fin:</label>
                <input
                  type="date"
                  name="fechaFin"
                  value={filtros.fechaFin}
                  onChange={handleFiltroChange}
                />
              </div>

              <div className="filtro-group">
                <label>Categoría:</label>
                <select
                  name="categoria"
                  value={filtros.categoria}
                  onChange={handleFiltroChange}
                >
                  <option value="todos">Todas las categorías</option>
                  <option value="frutas">Frutas</option>
                  <option value="verduras">Verduras</option>
                </select>
              </div>

              <div className="filtro-group">
                <label>Tipo de Reporte:</label>
                <select
                  name="tipoReporte"
                  value={filtros.tipoReporte}
                  onChange={handleFiltroChange}
                >
                  <option value="ventas">Ventas</option>
                  <option value="clientes">Clientes</option>
                  <option value="productos">Productos</option>
                </select>
              </div>
            </div>

            <div className="acciones-filtros">
              <button className="btn btn-generar" onClick={generarReporte}>
                <i className="fas fa-sync"></i> Generar Reporte
              </button>
              <button className="btn btn-exportar" onClick={exportarPDF}>
                <i className="fas fa-file-pdf"></i> Exportar PDF
              </button>
              <button className="btn btn-exportar" onClick={exportarExcel}>
                <i className="fas fa-file-excel"></i> Exportar Excel
              </button>
            </div>
          </div>

          <div className="seccion-graficos">
            <h3>Estadísticas por Categoría</h3>
            <div className="graficos-grid">
              <div className="grafico-card">
                <h4>Distribución de Ventas</h4>
                <div className="grafico-barras">
                  {reportes.metricas?.ventasPorCategoria?.map((item, index) => (
                    <div key={index} className="barra-container">
                      <div className="barra-label">{item.categoria}</div>
                      <div className="barra">
                        <div 
                          className="barra-progreso"
                          style={{width: `${item.porcentaje}%`}}
                        ></div>
                      </div>
                      <div className="barra-valor">${item.total.toFixed(2)} ({item.porcentaje}%)</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grafico-card">
                <h4>Resumen de Métricas</h4>
                <div className="metricas-detalladas">
                  <div className="metrica-detalle">
                    <span>Producto Más Vendido:</span>
                    <strong>{reportes.metricas?.productoMasVendido || 'N/A'}</strong>
                  </div>
                  <div className="metrica-detalle">
                    <span>Total de Transacciones:</span>
                    <strong>{reportes.ventas?.length || 0}</strong>
                  </div>
                  <div className="metrica-detalle">
                    <span>Vendedor Destacado:</span>
                    <strong>Sistema</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="tabla-ventas">
            <div className="tabla-header">
              <h3>Ventas Detalladas</h3>
              <span>{reportes.ventas?.length || 0} transacciones</span>
            </div>

            <div className="tabla-container">
              <table>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Productos</th>
                    <th>Cantidad Total</th>
                    <th>Precio Promedio</th>
                    <th>Total</th>
                    <th>Cliente</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {reportes.ventas?.map(venta => (
                    <tr key={venta.id}>
                      <td>{venta.fecha}</td>
                      <td>
                        <div className="producto-info">
                          <span className="producto-nombre">
                            {venta.productos.length} producto(s)
                          </span>
                          <span className="producto-categoria">
                            {venta.productos.map(p => p.nombre).join(', ')}
                          </span>
                        </div>
                      </td>
                      <td>{venta.productos.reduce((sum, p) => sum + p.cantidad, 0)}</td>
                      <td>${(venta.total / venta.productos.reduce((sum, p) => sum + p.cantidad, 0)).toFixed(2)}</td>
                      <td>
                        <strong>${venta.total.toFixed(2)}</strong>
                      </td>
                      <td>{venta.cliente_nombre || `Cliente #${venta.cliente_id}`}</td>
                      <td>
                        <button 
                          className="btn btn-detalle"
                          onClick={() => verDetalleVenta(venta)}
                          title="Ver detalles"
                        >
                          <i className="fas fa-eye"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {reporteSeleccionado && (
            <div className="modal-overlay">
              <div className="modal-detalle-venta">
                <div className="modal-header">
                  <h3>Detalles de Venta #{reporteSeleccionado.id}</h3>
                  <button onClick={() => setReporteSeleccionado(null)}>×</button>
                </div>
                <div className="modal-body">
                  <p><strong>Fecha:</strong> {reporteSeleccionado.fecha}</p>
                  <p><strong>Cliente:</strong> {reporteSeleccionado.cliente_nombre}</p>
                  <p><strong>Total:</strong> ${reporteSeleccionado.total.toFixed(2)}</p>
                  
                  <h4>Productos:</h4>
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
                      {reporteSeleccionado.productos.map((producto, index) => (
                        <tr key={index}>
                          <td>{producto.nombre}</td>
                          <td>{producto.cantidad}</td>
                          <td>${producto.precio.toFixed(2)}</td>
                          <td>${(producto.precio * producto.cantidad).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="modal-footer">
                  <button onClick={() => setReporteSeleccionado(null)}>Cerrar</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportesVentas;