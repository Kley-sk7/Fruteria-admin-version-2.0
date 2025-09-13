import React, { useState, useEffect } from 'react';
import Sidebar from '../Sidebar/Sidebar';
import './RegistrarVenta.css';
import { guardarVenta, obtenerClientes, obtenerProductosPorCategoria } from '../utils/storage';

const RegistrarVenta = ({ onLogout, onChangeVista }) => {
  const [cliente, setCliente] = useState('');
  const [fechaVenta, setFechaVenta] = useState(new Date().toISOString().split('T')[0]);
  const [clientes, setClientes] = useState([]);
  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(false);
  const [terminoBusqueda, setTerminoBusqueda] = useState('');
  
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('frutas');
  const [productosSeleccionados, setProductosSeleccionados] = useState([]);
  const [mostrarTodos, setMostrarTodos] = useState(false);
  
  const [productos, setProductos] = useState({
    frutas: [],
    verduras: []
  });

  // Cargar clientes y productos al iniciar
  useEffect(() => {
    cargarDatosIniciales();
  }, []);

  const cargarDatosIniciales = () => {
    // Cargar clientes desde el almacenamiento
    const clientesRegistrados = obtenerClientes();
    setClientes(clientesRegistrados);
    
    // Cargar productos desde el almacenamiento
    const frutas = obtenerProductosPorCategoria('frutas');
    const verduras = obtenerProductosPorCategoria('verduras');
    
    setProductos({
      frutas: frutas,
      verduras: verduras
    });
  };

  // Filtrar productos según término de búsqueda
  const productosFiltrados = productos[categoriaSeleccionada].filter(producto =>
    producto.nombre.toLowerCase().includes(terminoBusqueda.toLowerCase())
  );

  const productosMostrados = mostrarTodos ? productosFiltrados : productosFiltrados.slice(0, 3);

  const total = productosSeleccionados.reduce((sum, item) => {
    return sum + (item.precio * item.cantidad);
  }, 0);

  const validarFormulario = () => {
    const nuevosErrores = {};
    
    if (!cliente) nuevosErrores.cliente = "Seleccione un cliente";
    if (productosSeleccionados.length === 0) nuevosErrores.productos = "Seleccione al menos un producto";
    if (!fechaVenta) nuevosErrores.fechaVenta = "Seleccione una fecha";
    
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleRefresh = () => {
    if (window.confirm("¿Está seguro de que desea limpiar el formulario? Se perderán todos los datos.")) {
      setCliente('');
      setProductosSeleccionados([]);
      setFechaVenta(new Date().toISOString().split('T')[0]);
      setTerminoBusqueda('');
      setMostrarTodos(false);
      setErrores({});
    }
  };

  const agregarProducto = (producto) => {
    const existe = productosSeleccionados.findIndex(p => p.id === producto.id);
    
    if (existe >= 0) {
      const nuevosProductos = [...productosSeleccionados];
      nuevosProductos[existe].cantidad += 1;
      setProductosSeleccionados(nuevosProductos);
    } else {
      setProductosSeleccionados([...productosSeleccionados, { ...producto, cantidad: 1 }]);
    }
  };

  const cambiarCantidad = (id, nuevaCantidad) => {
    if (nuevaCantidad < 1) {
      setProductosSeleccionados(productosSeleccionados.filter(p => p.id !== id));
    } else {
      setProductosSeleccionados(
        productosSeleccionados.map(p => 
          p.id === id ? { ...p, cantidad: nuevaCantidad } : p
        )
      );
    }
  };

  const eliminarProducto = (id) => {
    setProductosSeleccionados(productosSeleccionados.filter(p => p.id !== id));
  };

  const handleFactura = () => {
    if (!validarFormulario()) {
      alert("Complete todos los campos correctamente antes de generar la factura");
      return;
    }
    
    const datosFactura = {
      cliente: clientes.find(c => c.id === parseInt(cliente))?.nombre || "Cliente no especificado",
      productos: productosSeleccionados,
      total: total.toFixed(2),
      fecha: fechaVenta,
      numeroFactura: "F-" + Date.now()
    };
    
    alert(`Factura ${datosFactura.numeroFactura} generada para ${datosFactura.cliente}\nTotal: $${datosFactura.total}`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validarFormulario()) {
      alert("Por favor, complete todos los campos requeridos");
      return;
    }

    setCargando(true);
    
    try {
      const datosVenta = {
        cliente_id: parseInt(cliente),
        cliente_nombre: clientes.find(c => c.id === parseInt(cliente))?.nombre || "Cliente no especificado",
        productos: productosSeleccionados.map(p => ({
          ...p,
          categoria: categoriaSeleccionada
        })),
        total: total,
        fecha: fechaVenta,
        id: Date.now()
      };

      guardarVenta(datosVenta);
      alert('Venta registrada exitosamente');
      
      setCliente('');
      setProductosSeleccionados([]);
      setTerminoBusqueda('');
      setMostrarTodos(false);
      setErrores({});
      
    } catch (error) {
      alert('Error al registrar la venta: ' + error.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className='dashboard-container'>
      <Sidebar onLogout={onLogout} onChangeVista={onChangeVista}/>
      <div className="venta-container">     
        <div className="venta-layout">
          <div className="productos-panel">
            <h3>Seleccionar Productos</h3>
            
            <div className="barra-busqueda">
              <input
                type="text"
                placeholder="Buscar frutas o verduras..."
                value={terminoBusqueda}
                onChange={(e) => {
                  setTerminoBusqueda(e.target.value);
                  setMostrarTodos(false);
                }}
                className="input-busqueda"
              />
              <span className="icono-busqueda">🔍</span>
            </div>
            
            <div className="categoria-selector">
              <button 
                className={categoriaSeleccionada === 'frutas' ? 'active' : ''}
                onClick={() => {
                  setCategoriaSeleccionada('frutas');
                  setTerminoBusqueda('');
                  setMostrarTodos(false);
                }}
              >
                Frutas
              </button>
              <button 
                className={categoriaSeleccionada === 'verduras' ? 'active' : ''}
                onClick={() => {
                  setCategoriaSeleccionada('verduras');
                  setTerminoBusqueda('');
                  setMostrarTodos(false);
                }}
              >
                Verduras
              </button>
            </div>
            
            <div className="lista-productos">
              {productosMostrados.length === 0 ? (
                <p className="sin-resultados">
                  {terminoBusqueda ? 
                    `No se encontraron resultados para "${terminoBusqueda}"` : 
                    'No hay productos disponibles'
                  }
                </p>
              ) : (
                <>
                  {productosMostrados.map(producto => (
                    <div key={producto.id} className="producto-item">
                      <div className="producto-info">
                        <span className="producto-nombre">{producto.nombre}</span>
                        <span className="producto-precio">${producto.precio.toFixed(2)}</span>
                      </div>
                      <button 
                        onClick={() => agregarProducto(producto)}
                        disabled={!producto.disponible}
                      >
                        {producto.disponible ? 'Agregar' : 'Agotado'}
                      </button>
                    </div>
                  ))}
                  
                  {productosFiltrados.length > 3 && (
                    <button 
                      className="ver-mas-btn"
                      onClick={() => setMostrarTodos(!mostrarTodos)}
                    >
                      {mostrarTodos ? 'Ver menos' : `Ver más (${productosFiltrados.length - 3} más)`}
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
          
          <div className="formulario-venta">
            <h2>Registrar Venta</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div>
                  <label>Cliente:</label>
                  <select 
                    value={cliente} 
                    onChange={e => setCliente(e.target.value)}
                    required
                  >
                    <option value="">Seleccione un cliente</option>
                    {clientes.map(cliente => (
                      <option key={cliente.id} value={cliente.id}>
                        {cliente.nombre} {cliente.apellido} - {cliente.cedula}
                      </option>
                    ))}
                  </select>
                  {errores.cliente && <span className="error">{errores.cliente}</span>}
                </div>
                
                <div>
                  <label>Fecha de venta:</label>
                  <input 
                    type="date" 
                    value={fechaVenta} 
                    onChange={e => setFechaVenta(e.target.value)} 
                    required 
                  />
                  {errores.fechaVenta && <span className="error">{errores.fechaVenta}</span>}
                </div>
              </div>
              
              <div className="productos-seleccionados">
                <h3>Productos en la venta</h3>
                {productosSeleccionados.length === 0 ? (
                  <p className="sin-productos">No hay productos seleccionados</p>
                ) : (
                  <div className="lista-seleccionados">
                    {productosSeleccionados.map(producto => (
                      <div key={producto.id} className="producto-seleccionado">
                        <div className="producto-detalle">
                          <span className="nombre">{producto.nombre}</span>
                          <span className="precio-unit">${producto.precio.toFixed(2)} c/u</span>
                        </div>
                        <div className="controles-cantidad">
                          <button onClick={() => cambiarCantidad(producto.id, producto.cantidad - 1)}>
                            -
                          </button>
                          <span className="cantidad">{producto.cantidad}</span>
                          <button onClick={() => cambiarCantidad(producto.id, producto.cantidad + 1)}>
                            +
                          </button>
                        </div>
                        <div className="subtotal">
                          ${(producto.precio * producto.cantidad).toFixed(2)}
                        </div>
                        <button 
                          className="eliminar"
                          onClick={() => eliminarProducto(producto.id)}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="total-venta">
                  <h3>Total: ${total.toFixed(2)}</h3>
                </div>
              </div>
              
              {errores.productos && <span className="error">{errores.productos}</span>}
              
              <div className="venta-botones">
                <button type="submit" disabled={cargando}>
                  {cargando ? 'Registrando...' : 'Registrar Venta'}
                </button>
                <button type="button" onClick={handleRefresh}>Refrescar</button>
                <button type="button" onClick={handleFactura}>Generar Factura</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrarVenta;