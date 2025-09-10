import React, { useState, useEffect } from 'react';
import Sidebar from '../Sidebar/Sidebar';
import './RegistrarVenta.css';

const RegistrarVenta = ({ onLogout, onChangeVista }) => {
  const [cliente, setCliente] = useState('');
  const [fechaVenta, setFechaVenta] = useState(new Date().toISOString().split('T')[0]);
  const [clientes, setClientes] = useState([]);
  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(false);
  const [terminoBusqueda, setTerminoBusqueda] = useState('');
  
  // Nuevos estados para el sistema de productos
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('frutas');
  const [productosSeleccionados, setProductosSeleccionados] = useState([]);
  const [mostrarTodos, setMostrarTodos] = useState(false); // Nuevo estado
  
  const [productos, setProductos] = useState({
    frutas: [
      { id: 1, nombre: "Manzana", precio: 1.50, disponible: true },
      { id: 2, nombre: "Plátano", precio: 0.75, disponible: true },
      { id: 3, nombre: "Naranja", precio: 1.20, disponible: true },
      { id: 4, nombre: "Uva", precio: 2.30, disponible: true },
      { id: 5, nombre: "Sandía", precio: 4.50, disponible: true },
      { id: 11, nombre: "Pera", precio: 1.80, disponible: true },
      { id: 12, nombre: "Melón", precio: 3.20, disponible: true },
      { id: 13, nombre: "Mango", precio: 2.10, disponible: true },
      { id: 14, nombre: "Fresa", precio: 2.80, disponible: true },
      { id: 15, nombre: "Piña", precio: 3.50, disponible: true }
    ],
    verduras: [
      { id: 6, nombre: "Lechuga", precio: 1.80, disponible: true },
      { id: 7, nombre: "Tomate", precio: 2.00, disponible: true },
      { id: 8, nombre: "Zanahoria", precio: 1.10, disponible: true },
      { id: 9, nombre: "Cebolla", precio: 1.05, disponible: true },
      { id: 10, nombre: "Pimiento", precio: 1.90, disponible: true },
      { id: 16, nombre: "Brócoli", precio: 2.20, disponible: true },
      { id: 17, nombre: "Espinaca", precio: 1.70, disponible: true },
      { id: 18, nombre: "Papa", precio: 1.00, disponible: true },
      { id: 19, nombre: "Calabaza", precio: 2.50, disponible: true },
      { id: 20, nombre: "Pepino", precio: 1.30, disponible: true }
    ]
  });

  // Filtrar productos según término de búsqueda
  const productosFiltrados = productos[categoriaSeleccionada].filter(producto =>
    producto.nombre.toLowerCase().includes(terminoBusqueda.toLowerCase())
  );

  // Obtener productos limitados o todos según el estado
  const productosMostrados = mostrarTodos ? productosFiltrados : productosFiltrados.slice(0, 3);

  // Calcular el total automáticamente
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
      setMostrarTodos(false); // Resetear también este estado
      setErrores({});
    }
  };

  // Función para agregar producto a la venta
  const agregarProducto = (producto) => {
    // Verificar si el producto ya está en la lista
    const existe = productosSeleccionados.findIndex(p => p.id === producto.id);
    
    if (existe >= 0) {
      // Si ya existe, aumentar la cantidad
      const nuevosProductos = [...productosSeleccionados];
      nuevosProductos[existe].cantidad += 1;
      setProductosSeleccionados(nuevosProductos);
    } else {
      // Si no existe, agregarlo con cantidad 1
      setProductosSeleccionados([...productosSeleccionados, { ...producto, cantidad: 1 }]);
    }
  };

  // Función para cambiar la cantidad de un producto
  const cambiarCantidad = (id, nuevaCantidad) => {
    if (nuevaCantidad < 1) {
      // Si la cantidad es 0, eliminar el producto
      setProductosSeleccionados(productosSeleccionados.filter(p => p.id !== id));
    } else {
      // Actualizar la cantidad
      setProductosSeleccionados(
        productosSeleccionados.map(p => 
          p.id === id ? { ...p, cantidad: nuevaCantidad } : p
        )
      );
    }
  };

  // Función para eliminar un producto de la venta
  const eliminarProducto = (id) => {
    setProductosSeleccionados(productosSeleccionados.filter(p => p.id !== id));
  };

  const handleFactura = () => {
    if (!validarFormulario()) {
      alert("Complete todos los campos correctamente antes de generar la factura");
      return;
    }
    
    const datosFactura = {
      cliente: clientes.find(c => c.id === parseInt(cliente))?.nombre,
      productos: productosSeleccionados,
      total: total.toFixed(2),
      fecha: fechaVenta,
      numeroFactura: "F-" + Date.now()
    };
    
    alert(`Factura ${datosFactura.numeroFactura} generada para ${datosFactura.cliente}`);
  };

  const guardarVenta = async (datosVenta) => {
    try {
      const respuesta = await fetch('/api/ventas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(datosVenta),
      });
      
      if (respuesta.ok) {
        return await respuesta.json();
      } else {
        throw new Error('Error al guardar la venta');
      }
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validarFormulario()) {
      setCargando(true);
      try {
        const datosVenta = {
          cliente_id: parseInt(cliente),
          productos: productosSeleccionados,
          total: total,
          fecha: fechaVenta
        };
        
        await guardarVenta(datosVenta);
        alert('Venta registrada exitosamente');
        onChangeVista('dashboard');
      } catch (error) {
        alert('Error al registrar la venta: ' + error.message);
      } finally {
        setCargando(false);
      }
    }
  };

  return (
    <div className='dashboard-container'>
      <Sidebar onLogout={onLogout} onChangeVista={onChangeVista}/>
      <div className="venta-container">     
        <div className="venta-layout">
          {/* Panel de selección de productos */}
          <div className="productos-panel">
            <h3>Seleccionar Productos</h3>
            
            {/* Barra de búsqueda */}
            <div className="barra-busqueda">
              <input
                type="text"
                placeholder="Buscar frutas o verduras..."
                value={terminoBusqueda}
                onChange={(e) => {
                  setTerminoBusqueda(e.target.value);
                  setMostrarTodos(false); // Ocultar "Ver más" al buscar
                }}
                className="input-busqueda"
              />
              <span className="icono-busqueda">🔍</span>
            </div>
            
            {/* Selector de categoría */}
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
            
            {/* Lista de productos (mostrando solo 3 inicialmente) */}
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
                  
                  {/* Botón "Ver más" o "Ver menos" */}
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
          
          {/* Formulario de venta */}
          <div className="formulario-venta">
            <h2>Registrar Venta</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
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
              
              {/* Lista de productos seleccionados */}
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
                
                {/* Total */}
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