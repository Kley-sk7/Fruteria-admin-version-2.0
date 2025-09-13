import React, { useState, useEffect } from 'react';
import Sidebar from '../Sidebar/Sidebar';
import './GestionarProductos.css';
import { 
  guardarProducto, 
  obtenerProductos, 
  actualizarProducto, 
  eliminarProductoStorage 
} from '../utils/storage';

const GestionarProductos = ({ onLogout, onChangeVista }) => {
  const [productos, setProductos] = useState([]);
  const [productoEditando, setProductoEditando] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [categorias] = useState(['Frutas', 'Verduras']);
  const [sidebarAbierto, setSidebarAbierto] = useState(false);

  const [estadisticas, setEstadisticas] = useState({
    totalProductos: 0,
    productosDisponibles: 0,
    productosAgotados: 0,
    ultimosCambios: []
  });

  // Cargar productos al iniciar
  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      setCargando(true);
      const productosStorage = obtenerProductos();
      
      // Si no hay productos en storage, cargar ejemplos
      if (productosStorage.length === 0) {
        const productosEjemplo = [
          { 
            id: 1, 
            nombre: "Manzana", 
            precio: 1.50, 
            categoria: "Frutas", 
            descripcion: "Manzana roja premium", 
            disponible: true, 
            stock: 50, 
            unidadMedida: "kg" 
          },
          { 
            id: 2, 
            nombre: "Plátano", 
            precio: 0.75, 
            categoria: "Frutas", 
            descripcion: "Plátano de exportación", 
            disponible: true, 
            stock: 30, 
            unidadMedida: "kg" 
          },
          { 
            id: 3, 
            nombre: "Lechuga", 
            precio: 1.80, 
            categoria: "Verduras", 
            descripcion: "Lechuga fresca", 
            disponible: true, 
            stock: 20, 
            unidadMedida: "unidad" 
          }
        ];
        
        // Guardar productos de ejemplo
        productosEjemplo.forEach(producto => {
          guardarProducto(producto);
        });
        
        setProductos(productosEjemplo);
      } else {
        setProductos(productosStorage);
      }
      
      setCargando(false);
    } catch (error) {
      console.error("Error cargando productos:", error);
      setCargando(false);
    }
  };

  // Actualizar estadísticas cuando cambien los productos
  useEffect(() => {
    const total = productos.length;
    const disponibles = productos.filter(p => p.disponible).length;
    const agotados = productos.filter(p => p.stock <= 0).length;
    
    setEstadisticas(prev => ({
      ...prev,
      totalProductos: total,
      productosDisponibles: disponibles,
      productosAgotados: agotados
    }));
  }, [productos]);

  // Estado del formulario
  const [formulario, setFormulario] = useState({
    nombre: '',
    precio: '',
    categoria: 'Frutas',
    descripcion: '',
    disponible: true,
    stock: '',
    unidadMedida: 'kg'
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormulario(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (modoEdicion) {
        // Actualizar producto existente
        const productoActualizado = await actualizarProducto(productoEditando.id, {
          ...formulario,
          precio: parseFloat(formulario.precio),
          stock: parseInt(formulario.stock)
        });
        
        setProductos(prev => 
          prev.map(p => p.id === productoEditando.id ? productoActualizado : p)
        );
        
        alert("Producto actualizado exitosamente");
      } else {
        // Crear nuevo producto
        const nuevoProducto = await guardarProducto({
          ...formulario,
          precio: parseFloat(formulario.precio),
          stock: parseInt(formulario.stock)
        });
        
        setProductos(prev => [...prev, nuevoProducto]);
        alert("Producto creado exitosamente");
      }
      
      // Registrar cambio
      const cambio = {
        id: Date.now(),
        tipo: modoEdicion ? 'actualización' : 'creación',
        producto: formulario.nombre,
        fecha: new Date().toLocaleString(),
        detalles: modoEdicion ? 
          `Producto actualizado: ${formulario.nombre}` : 
          `Nuevo producto: ${formulario.nombre}`
      };
      
      setEstadisticas(prev => ({
        ...prev,
        ultimosCambios: [cambio, ...prev.ultimosCambios.slice(0, 4)]
      }));
      
      // Resetear formulario
      setFormulario({
        nombre: '',
        precio: '',
        categoria: 'Frutas',
        descripcion: '',
        disponible: true,
        stock: '',
        unidadMedida: 'kg'
      });
      setMostrarFormulario(false);
      setModoEdicion(false);
      setProductoEditando(null);
      
    } catch (error) {
      console.error("Error guardando producto:", error);
      alert("Error al guardar el producto");
    }
  };

  const editarProducto = (producto) => {
    setFormulario({
      nombre: producto.nombre,
      precio: producto.precio.toString(),
      categoria: producto.categoria,
      descripcion: producto.descripcion,
      disponible: producto.disponible,
      stock: producto.stock.toString(),
      unidadMedida: producto.unidadMedida
    });
    setProductoEditando(producto);
    setModoEdicion(true);
    setMostrarFormulario(true);
  };

  const eliminarProducto = async (id) => {
    const producto = productos.find(p => p.id === id);
    if (window.confirm("¿Está seguro de que desea eliminar este producto?")) {
      try {
        await eliminarProductoStorage(id);
        setProductos(prev => prev.filter(p => p.id !== id));
        
        setEstadisticas(prev => ({
          ...prev,
          ultimosCambios: [
            {
              id: Date.now(),
              tipo: 'eliminación',
              producto: producto.nombre,
              fecha: new Date().toLocaleString(),
              detalles: `Producto eliminado: ${producto.nombre}`
            },
            ...prev.ultimosCambios.slice(0, 4)
          ]
        }));
        
        alert("Producto eliminado exitosamente");
      } catch (error) {
        console.error("Error eliminando producto:", error);
        alert("Error al eliminar el producto");
      }
    }
  };

  const toggleDisponibilidad = async (id) => {
    try {
      const producto = productos.find(p => p.id === id);
      const productoActualizado = await actualizarProducto(id, {
        disponible: !producto.disponible
      });
      
      setProductos(prev => 
        prev.map(p => p.id === id ? productoActualizado : p)
      );
    } catch (error) {
      console.error("Error cambiando disponibilidad:", error);
    }
  };

  if (cargando) {
    return (
      <div className="dashboard-container">
        <Sidebar onLogout={onLogout} onChangeVista={onChangeVista} isOpen={sidebarAbierto} />
        <div className="main-content">
          <div className="cargando">
            <div className="spinner"></div>
            <p>Cargando productos...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
     <div className="dashboard-container">
    <Sidebar onLogout={onLogout} onChangeVista={onChangeVista} isOpen={sidebarAbierto} />
    
    <div className="main-content">
      <div className="gestionar-productos">
        <div className="productos-header">
            <h2>Gestión de Productos</h2>
            <button 
              className="btn-nuevo-producto"
              onClick={() => setMostrarFormulario(true)}
            >
              <i className="fas fa-plus"></i> Nuevo Producto
            </button>
          </div>
           {/* Panel de Estadísticas */}
        <div className="panel-estadisticas">
          <div className="tarjeta-estadistica total">
            <div className="valor-estadistica">{estadisticas.totalProductos}</div>
            <div className="titulo-estadistica">Total Productos</div>
            <div className="descripcion-estadistica">Todos los productos registrados</div>
          </div>

          <div className="tarjeta-estadistica disponibles">
            <div className="valor-estadistica">{estadisticas.productosDisponibles}</div>
            <div className="titulo-estadistica">Disponibles</div>
            <div className="descripcion-estadistica">Productos activos en stock</div>
          </div>

          <div className="tarjeta-estadistica agotados">
            <div className="valor-estadistica">{estadisticas.productosAgotados}</div>
            <div className="titulo-estadistica">Agotados</div>
            <div className="descripcion-estadistica">Productos sin stock</div>
          </div>

          <div className="tarjeta-estadistica cambios">
            <div className="titulo-estadistica">Últimos Cambios</div>
            <div className="lista-cambios">
              {estadisticas.ultimosCambios.length === 0 ? (
                <div className="sin-cambios">
                  <i className="fas fa-history"></i>
                  <p>No hay cambios recientes</p>
                </div>
              ) : (
                estadisticas.ultimosCambios.map(cambio => (
                  <div key={cambio.id} className={`cambio-item ${cambio.tipo}`}>
                    <div className="icono-cambio">
                      <i className={`fas ${
                        cambio.tipo === 'creación' ? 'fa-plus' :
                        cambio.tipo === 'actualización' ? 'fa-edit' :
                        'fa-trash'
                      }`}></i>
                    </div>
                    <div className="info-cambio">
                      <div className="producto-cambio">{cambio.producto}</div>
                      <div className="fecha-cambio">{cambio.fecha}</div>
                    </div>
                    <span className="tipo-cambio">
                      {cambio.tipo === 'creación' ? 'Nuevo' :
                       cambio.tipo === 'actualización' ? 'Actualizado' : 'Eliminado'}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

          {mostrarFormulario && (
            <div className="formulario-producto-overlay">
              <div className="formulario-producto">
                <div className="form-header">
                  <h3>{modoEdicion ? 'Editar Producto' : 'Nuevo Producto'}</h3>
                  <button 
                    className="btn-cerrar"
                    onClick={() => {
                      setMostrarFormulario(false);
                      setModoEdicion(false);
                      setProductoEditando(null);
                    }}
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
                
                <form onSubmit={handleSubmit}>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Nombre del Producto *</label>
                      <input
                        type="text"
                        name="nombre"
                        value={formulario.nombre}
                        onChange={handleInputChange}
                        required
                        placeholder="Ej: Manzana, Zanahoria"
                      />
                    </div>

                    <div className="form-group">
                      <label>Precio ($) *</label>
                      <input
                        type="number"
                        name="precio"
                        value={formulario.precio}
                        onChange={handleInputChange}
                        step="0.01"
                        min="0"
                        required
                        placeholder="0.00"
                      />
                    </div>

                    <div className="form-group">
                      <label>Categoría *</label>
                      <select
                        name="categoria"
                        value={formulario.categoria}
                        onChange={handleInputChange}
                        required
                      >
                        {categorias.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Unidad de Medida *</label>
                      <select
                        name="unidadMedida"
                        value={formulario.unidadMedida}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="kg">Kilogramo (kg)</option>
                        <option value="unidad">Unidad</option>
                        <option value="lb">Libra (lb)</option>
                        <option value="caja">Caja</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Stock Disponible *</label>
                      <input
                        type="number"
                        name="stock"
                        value={formulario.stock}
                        onChange={handleInputChange}
                        min="0"
                        required
                        placeholder="Cantidad disponible"
                      />
                    </div>

                    <div className="form-group">
                      <label>Descripción</label>
                      <textarea
                        name="descripcion"
                        value={formulario.descripcion}
                        onChange={handleInputChange}
                        placeholder="Descripción detallada del producto"
                        rows="3"
                      />
                    </div>

                    <div className="form-group checkbox-group">
                      <label>
                        <input
                          type="checkbox"
                          name="disponible"
                          checked={formulario.disponible}
                          onChange={handleInputChange}
                        />
                        Producto disponible para venta
                      </label>
                    </div>
                  </div>

                  <div className="form-botones">
                    <button type="submit" className="btn-guardar">
                      <i className={`fas ${modoEdicion ? 'fa-sync' : 'fa-save'}`}></i>
                      {modoEdicion ? 'Actualizar' : 'Crear'} Producto
                    </button>
                    <button 
                      type="button" 
                      className="btn-cancelar"
                      onClick={() => {
                        setMostrarFormulario(false);
                        setModoEdicion(false);
                        setProductoEditando(null);
                        setFormulario({
                          nombre: '',
                          precio: '',
                          categoria: 'Frutas',
                          descripcion: '',
                          disponible: true,
                          stock: '',
                          unidadMedida: 'kg'
                        });
                      }}
                    >
                      <i className="fas fa-times"></i> Cancelar
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <div className="productos-lista">
            {productos.length === 0 ? (
              <div className="sin-productos">
                <i className="fas fa-box-open"></i>
                <h3>No hay productos registrados</h3>
                <p>Comienza agregando tu primer producto</p>
                <button 
                  className="btn-primario"
                  onClick={() => setMostrarFormulario(true)}
                >
                  <i className="fas fa-plus"></i> Agregar Primer Producto
                </button>
              </div>
            ) : (
              <div className="tabla-container">
                <div className="tabla-header">
                  <span>Producto</span>
                  <span>Precio</span>
                  <span>Categoría</span>
                  <span>Stock</span>
                  <span>Estado</span>
                  <span>Acciones</span>
                </div>
                {productos.map(producto => (
                  <div key={producto.id} className="tabla-fila">
                    <div className="producto-info">
                      <span className="producto-nombre">{producto.nombre}</span>
                      {producto.descripcion && (
                        <span className="producto-descripcion">{producto.descripcion}</span>
                      )}
                    </div>
                    <span className="producto-precio">${producto.precio.toFixed(2)}/{producto.unidadMedida}</span>
                    <span className="producto-categoria">{producto.categoria}</span>
                    <span className="producto-stock">{producto.stock} {producto.unidadMedida}</span>
                    <span className={`producto-estado ${producto.disponible ? 'disponible' : 'no-disponible'}`}>
                      <i className={`fas ${producto.disponible ? 'fa-check-circle' : 'fa-times-circle'}`}></i>
                      {producto.disponible ? 'Disponible' : 'No Disponible'}
                    </span>
                    <div className="acciones-producto">
                      <button 
                        className="btn-editar"
                        onClick={() => editarProducto(producto)}
                        title="Editar producto"
                      >
                        <i className="fas fa-edit"></i>
                      </button>
                      <button 
                        className={`btn-toggle ${producto.disponible ? 'desactivar' : 'activar'}`}
                        onClick={() => toggleDisponibilidad(producto.id)}
                        title={producto.disponible ? 'Desactivar producto' : 'Activar producto'}
                      >
                        <i className={`fas ${producto.disponible ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                      </button>
                      <button 
                        className="btn-eliminar"
                        onClick={() => eliminarProducto(producto.id)}
                        title="Eliminar producto"
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GestionarProductos;