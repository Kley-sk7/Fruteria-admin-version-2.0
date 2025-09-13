import React, { useState, useEffect } from 'react';
import './SalesForm.css';
import { obtenerDatosParaGraficas } from '../utils/storage';

const SalesForm = ({ onChangeVista }) => {
  const [metricas, setMetricas] = useState({
    ventasTotales: 0,
    clientesRegistrados: 0,
    productosVendidos: 0,
    promedioVenta: 0
  });
  
  const [ventasMensuales, setVentasMensuales] = useState([]);
  const [productosPopulares, setProductosPopulares] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarDatosReales = () => {
      try {
        const { ventasPorMes, productosPopulares: productosData, metricas: metricasData } = obtenerDatosParaGraficas();
        
        setMetricas(metricasData);
        setVentasMensuales(ventasPorMes);
        setProductosPopulares(productosData);
        setCargando(false);
        
      } catch (error) {
        console.error("Error cargando datos:", error);
        setCargando(false);
      }
    };
    
    cargarDatosReales();
    
    // Recargar datos cada 30 segundos para actualizaciones en tiempo real
    const interval = setInterval(cargarDatosReales, 30000);
    
    return () => clearInterval(interval);
  }, []);

  // Calcular altura máxima para gráfica de barras
  const maxVentas = Math.max(...ventasMensuales.map(item => item.ventas), 1);

  if (cargando) {
    return (
      <div className="dashboard-cargando">
        <div className="spinner"></div>
        <p>Cargando dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-main">
      <div className="dashboard-header">
        <h1>Dashboard Principal</h1>
        <p>Resumen general de tu negocio</p>
      </div>

      {/* Tarjetas de métricas */}
      <div className="metricas-grid">
        <div className="metrica-card">
          <div className="metrica-icon" style={{background: '#e3f2fd'}}>
            <i className="fas fa-dollar-sign" style={{color: '#1565c0'}}></i>
          </div>
          <div className="metrica-info">
            <h3>${metricas.ventasTotales.toLocaleString()}</h3>
            <p>Ventas Totales</p>
          </div>
        </div>

        <div className="metrica-card">
          <div className="metrica-icon" style={{background: '#e8f5e9'}}>
            <i className="fas fa-users" style={{color: '#2e7d32'}}></i>
          </div>
          <div className="metrica-info">
            <h3>{metricas.clientesRegistrados}</h3>
            <p>Clientes Registrados</p>
          </div>
        </div>

        <div className="metrica-card">
          <div className="metrica-icon" style={{background: '#fff3e0'}}>
            <i className="fas fa-shopping-basket" style={{color: '#ef6c00'}}></i>
          </div>
          <div className="metrica-info">
            <h3>{metricas.productosVendidos}</h3>
            <p>Productos Vendidos</p>
          </div>
        </div>

        <div className="metrica-card">
          <div className="metrica-icon" style={{background: '#fbe9e7'}}>
            <i className="fas fa-chart-line" style={{color: '#d84315'}}></i>
          </div>
          <div className="metrica-info">
            <h3>${metricas.promedioVenta.toFixed(2)}</h3>
            <p>Promedio por Venta</p>
          </div>
        </div>
      </div>

      {/* Gráficas con datos reales */}
      <div className="graficas-grid">
        {/* Resumen del mes */}
        <div className="grafica-card">
          <h3>Resumen del Mes Actual</h3>
          <div className="resumen-mensual">
            <div className="resumen-item">
              <span className="resumen-label">Ventas del mes:</span>
              <span className="resumen-valor">
                ${ventasMensuales.find(v => v.esMesActual)?.ventas.toLocaleString() || '0'}
              </span>
            </div>
            <div className="resumen-item">
              <span className="resumen-label">Producto top:</span>
              <span className="resumen-valor">
                {productosPopulares[0]?.nombre || 'N/A'} ({productosPopulares[0]?.ventas || 0} und)
              </span>
            </div>
            <div className="resumen-item">
              <span className="resumen-label">Total ventas:</span>
              <span className="resumen-valor">{ventasMensuales.reduce((sum, item) => sum + (item.ventas > 0 ? 1 : 0), 0)}</span>
            </div>
            <div className="resumen-item">
              <span className="resumen-label">Estado:</span>
              <span className="resumen-valor positivo">
                {ventasMensuales.find(v => v.esMesActual)?.ventas > 0 ? 'Activo' : 'Sin ventas'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesForm;