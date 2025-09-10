import React, { useState, useEffect } from 'react';
import Sidebar from '../Sidebar/Sidebar';
import './ReportesVentas.css';

const ReportesVentas = ({ onLogout, onChangeVista }) => {
  const [reportes, setReportes] = useState([]);
  const [filtros, setFiltros] = useState({
    fechaInicio: '',
    fechaFin: '',
    categoria: 'todos',
    tipoReporte: 'ventas'
  });
  const [cargando, setCargando] = useState(true);
  const [sidebarAbierto, setSidebarAbierto] = useState(false);
  const [reporteSeleccionado, setReporteSeleccionado] = useState(null);

  // Datos de ejemplo para reportes
  useEffect(() => {
    const cargarDatos = () => {
      setTimeout(() => {
        const datosEjemplo = {
          ventas: [
            {
              id: 1,
              fecha: '2024-03-15',
              producto: 'Manzana',
              cantidad: 50,
              precioUnitario: 1.50,
              total: 75.00,
              cliente: 'Juan Pérez',
              vendedor: 'Ana García',
              categoria: 'Frutas'
            },
            {
              id: 2,
              fecha: '2024-03-15',
              producto: 'Lechuga',
              cantidad: 20,
              precioUnitario: 1.80,
              total: 36.00,
              cliente: 'María López',
              vendedor: 'Carlos Rodríguez',
              categoria: 'Verduras'
            },
            {
              id: 3,
              fecha: '2024-03-14',
              producto: 'Plátano',
              cantidad: 30,
              precioUnitario: 0.75,
              total: 22.50,
              cliente: 'Pedro Sánchez',
              vendedor: 'Ana García',
              categoria: 'Frutas'
            }
          ],
          metricas: {
            totalVentas: 133.50,
            ventasHoy: 111.00,
            clientesAtendidos: 3,
            productoMasVendido: 'Manzana',
            promedioVenta: 44.50,
            ventasPorCategoria: [
              { categoria: 'Frutas', total: 97.50, porcentaje: 73 },
              { categoria: 'Verduras', total: 36.00, porcentaje: 27 }
            ]
          }
        };
        setReportes(datosEjemplo);
        setCargando(false);
      }, 1500);
    };

    cargarDatos();
  }, []);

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
      // Simular generación de reporte filtrado
      alert(`Reporte generado para: ${filtros.fechaInicio} - ${filtros.fechaFin}`);
      setCargando(false);
    }, 1000);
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
          {/* Header */}
          <div className="reportes-header">
            
            <h2>📊 Reportes y Ventas</h2>
            <p>Analiza el desempeño de tu negocio</p>
          </div>

          {/* Panel de Métricas Rápidas */}
          <div className="metricas-rapidas">
            <div className="metrica-card">
              <div className="metrica-icon" style={{background: '#dcfce7'}}>
                <i className="fas fa-dollar-sign" style={{color: '#166534'}}></i>
              </div>
              <div className="metrica-info">
                <h3>${reportes.metricas?.totalVentas?.toFixed(2)}</h3>
                <p>Ventas Totales</p>
              </div>
            </div>

            <div className="metrica-card">
              <div className="metrica-icon" style={{background: '#dbeafe'}}>
                <i className="fas fa-shopping-cart" style={{color: '#1d4ed8'}}></i>
              </div>
              <div className="metrica-info">
                <h3>${reportes.metricas?.ventasHoy?.toFixed(2)}</h3>
                <p>Ventas Hoy</p>
              </div>
            </div>

            <div className="metrica-card">
              <div className="metrica-icon" style={{background: '#fef3c7'}}>
                <i className="fas fa-users" style={{color: '#d97706'}}></i>
              </div>
              <div className="metrica-info">
                <h3>{reportes.metricas?.clientesAtendidos}</h3>
                <p>Clientes Atendidos</p>
              </div>
            </div>

            <div className="metrica-card">
              <div className="metrica-icon" style={{background: '#fce7f3'}}>
                <i className="fas fa-chart-line" style={{color: '#be185d'}}></i>
              </div>
              <div className="metrica-info">
                <h3>${reportes.metricas?.promedioVenta?.toFixed(2)}</h3>
                <p>Promedio por Venta</p>
              </div>
            </div>
          </div>

          {/* Panel de Filtros */}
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
                  <option value="Frutas">Frutas</option>
                  <option value="Verduras">Verduras</option>
                  <option value="Otros">Otros</option>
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
                  <option value="vendedores">Vendedores</option>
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

          {/* Gráficos y Estadísticas */}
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
                    <strong>{reportes.metricas?.productoMasVendido}</strong>
                  </div>
                  <div className="metrica-detalle">
                    <span>Total de Transacciones:</span>
                    <strong>{reportes.ventas?.length}</strong>
                  </div>
                  <div className="metrica-detalle">
                    <span>Vendedor Destacado:</span>
                    <strong>Ana García</strong>
                  </div>
                  <div className="metrica-detalle">
                    <span>Mejor Cliente:</span>
                    <strong>Juan Pérez</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabla de Ventas Detalladas */}
          <div className="tabla-ventas">
            <div className="tabla-header">
              <h3>Ventas Detalladas</h3>
              <span>{reportes.ventas?.length} transacciones</span>
            </div>

            <div className="tabla-container">
              <table>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Producto</th>
                    <th>Cantidad</th>
                    <th>Precio Unit.</th>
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
                          <span className="producto-nombre">{venta.producto}</span>
                          <span className="producto-categoria">{venta.categoria}</span>
                        </div>
                      </td>
                      <td>{venta.cantidad}</td>
                      <td>${venta.precioUnitario.toFixed(2)}</td>
                      <td>
                        <strong>${venta.total.toFixed(2)}</strong>
                      </td>
                      <td>{venta.cliente}</td>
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

          {/* Funciones Futuras */}
          <div className="funciones-futuras">
            <h3>🔮 Próximas Funcionalidades</h3>
            <div className="funciones-grid">
              <div className="funcion-card">
                <i className="fas fa-chart-pie"></i>
                <h4>Gráficos Avanzados</h4>
                <p>Gráficos circulares y de tendencia</p>
              </div>
              <div className="funcion-card">
                <i className="fas fa-calendar"></i>
                <h4>Reportes Periódicos</h4>
                <p>Reportes automáticos por email</p>
              </div>
              <div className="funcion-card">
                <i className="fas fa-bell"></i>
                <h4>Alertas</h4>
                <p>Notificaciones de metas cumplidas</p>
              </div>
              <div className="funcion-card">
                <i className="fas fa-compare"></i>
                <h4>Comparativas</h4>
                <p>Comparación con períodos anteriores</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportesVentas;