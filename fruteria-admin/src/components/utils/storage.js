// utils/storage.js

// Funciones para ventas
// utils/storage.js
export const guardarVenta = (venta) => {
  try {
    const ventas = obtenerVentas();
    venta.id = Date.now();
    venta.fecha = venta.fecha || new Date().toISOString().split('T')[0];
    ventas.push(venta);
    localStorage.setItem('ventas', JSON.stringify(ventas));
    
    // Actualizar estadísticas del cliente
    if (venta.cliente_id) {
      actualizarClienteDespuesVenta(venta.cliente_id, venta.total);
    }
    
    return venta;
  } catch (error) {
    console.error("Error al guardar venta:", error);
    throw error;
  }
};

export const obtenerVentas = () => {
  try {
    const ventas = localStorage.getItem('ventas');
    return ventas ? JSON.parse(ventas) : [];
  } catch (error) {
    console.error("Error al obtener ventas:", error);
    return [];
  }
};

// Nueva función para obtener datos de gráficas
export const obtenerDatosParaGraficas = () => {
  try {
    const ventas = obtenerVentas();
    const clientes = obtenerClientes();
    const productos = obtenerProductos();
    
    // Calcular ventas por mes
    const ventasPorMes = calcularVentasPorMes(ventas);
    
    // Calcular productos más vendidos
    const productosPopulares = calcularProductosPopulares(ventas);
    
    // Calcular métricas generales
    const metricas = calcularMetricasGenerales(ventas, clientes);
    
    return {
      ventasPorMes,
      productosPopulares,
      metricas
    };
  } catch (error) {
    console.error("Error obteniendo datos para gráficas:", error);
    return {
      ventasPorMes: [],
      productosPopulares: [],
      metricas: {
        ventasTotales: 0,
        clientesRegistrados: 0,
        productosVendidos: 0,
        promedioVenta: 0
      }
    };
  }
};

const calcularVentasPorMes = (ventas) => {
  const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const ahora = new Date();
  const mesActual = ahora.getMonth();
  
  return meses.map((mes, index) => {
    const ventasMes = ventas.filter(venta => {
      const fechaVenta = new Date(venta.fecha);
      return fechaVenta.getMonth() === index && fechaVenta.getFullYear() === ahora.getFullYear();
    });
    
    const totalVentas = ventasMes.reduce((sum, venta) => sum + (venta.total || 0), 0);
    
    return {
      mes,
      ventas: totalVentas,
      esMesActual: index === mesActual
    };
  });
};

const calcularProductosPopulares = (ventas) => {
  const productosVendidos = {};
  
  ventas.forEach(venta => {
    venta.productos?.forEach(producto => {
      if (!productosVendidos[producto.nombre]) {
        productosVendidos[producto.nombre] = 0;
      }
      productosVendidos[producto.nombre] += producto.cantidad || 0;
    });
  });
  
  return Object.entries(productosVendidos)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([nombre, ventas], index, array) => {
      const totalVentas = array.reduce((sum, item) => sum + item[1], 0);
      return {
        nombre,
        ventas,
        porcentaje: Math.round((ventas / totalVentas) * 100)
      };
    });
};

const calcularMetricasGenerales = (ventas, clientes) => {
  const ventasTotales = ventas.reduce((total, venta) => total + (venta.total || 0), 0);
  
  const productosVendidos = ventas.reduce((total, venta) => {
    return total + (venta.productos?.reduce((sum, producto) => sum + (producto.cantidad || 0), 0) || 0);
  }, 0);
  
  const promedioVenta = ventas.length > 0 ? ventasTotales / ventas.length : 0;
  
  return {
    ventasTotales,
    clientesRegistrados: clientes.length,
    productosVendidos,
    promedioVenta
  };
};


export const filtrarVentas = (filtros = {}) => {
  try {
    let ventas = obtenerVentas();
    
    if (filtros.fechaInicio) {
      ventas = ventas.filter(v => v.fecha >= filtros.fechaInicio);
    }
    
    if (filtros.fechaFin) {
      ventas = ventas.filter(v => v.fecha <= filtros.fechaFin);
    }
    
    if (filtros.categoria && filtros.categoria !== 'todos') {
      ventas = ventas.filter(v => 
        v.productos.some(p => p.categoria === filtros.categoria)
      );
    }
    
    return ventas;
  } catch (error) {
    console.error("Error al filtrar ventas:", error);
    return [];
  }
};

export const calcularMetricasVentas = (ventas) => {
  const hoy = new Date().toISOString().split('T')[0];
  const ventasHoy = ventas.filter(v => v.fecha === hoy);
  
  // Calcular totales por categoría
  const ventasPorCategoria = {};
  ventas.forEach(venta => {
    venta.productos.forEach(producto => {
      const categoria = producto.categoria || 'Sin categoría';
      if (!ventasPorCategoria[categoria]) {
        ventasPorCategoria[categoria] = 0;
      }
      ventasPorCategoria[categoria] += producto.precio * producto.cantidad;
    });
  });
  
  // Convertir a formato array
  const totalVentas = ventas.reduce((sum, v) => sum + v.total, 0);
  const ventasCategoriaArray = Object.entries(ventasPorCategoria).map(([categoria, total]) => ({
    categoria,
    total,
    porcentaje: totalVentas > 0 ? Math.round((total / totalVentas) * 100) : 0
  }));
  
  // Encontrar producto más vendido
  const productosVendidos = {};
  ventas.forEach(venta => {
    venta.productos.forEach(producto => {
      if (!productosVendidos[producto.nombre]) {
        productosVendidos[producto.nombre] = 0;
      }
      productosVendidos[producto.nombre] += producto.cantidad;
    });
  });
  
  const productoMasVendido = Object.keys(productosVendidos).length > 0 
    ? Object.keys(productosVendidos).reduce((a, b) => 
        productosVendidos[a] > productosVendidos[b] ? a : b
      ) 
    : 'N/A';
  
  return {
    totalVentas: totalVentas,
    ventasHoy: ventasHoy.reduce((sum, v) => sum + v.total, 0),
    clientesAtendidos: new Set(ventas.map(v => v.cliente_id)).size,
    productoMasVendido: productoMasVendido,
    promedioVenta: ventas.length > 0 ? totalVentas / ventas.length : 0,
    ventasPorCategoria: ventasCategoriaArray
  };
};

// Funciones para clientes
export const guardarCliente = (cliente) => {
  try {
    const clientes = obtenerClientes();
    cliente.id = Date.now();
    cliente.fechaRegistro = new Date().toISOString().split('T')[0];
    cliente.totalCompras = 0;
    cliente.ultimaCompra = '';
    cliente.pedidosPendientes = 0;
    
    clientes.push(cliente);
    localStorage.setItem('clientes', JSON.stringify(clientes));
    return cliente;
  } catch (error) {
    console.error("Error al guardar cliente:", error);
    throw error;
  }
};

// En utils/storage.js
export const obtenerClientes = () => {
  try {
    const clientes = localStorage.getItem('clientes');
    return clientes ? JSON.parse(clientes) : [];
  } catch (error) {
    console.error("Error al obtener clientes:", error);
    return [];
  }
};

export const buscarClientes = (termino, criterio = 'nombre') => {
  try {
    let clientes = obtenerClientes();
    
    if (!termino) return clientes;
    
    const terminoLower = termino.toLowerCase();
    
    return clientes.filter(cliente => {
      switch (criterio) {
        case 'nombre':
          return (
            cliente.nombre.toLowerCase().includes(terminoLower) || 
            cliente.apellido.toLowerCase().includes(terminoLower) ||
            `${cliente.nombre} ${cliente.apellido}`.toLowerCase().includes(terminoLower)
          );
        case 'email':
          return cliente.correo.toLowerCase().includes(terminoLower);
        case 'telefono':
          return cliente.telefono.includes(termino);
        case 'cedula':
          return cliente.cedula.includes(termino);
        case 'id':
          return cliente.id.toString().includes(termino);
        default:
          return true;
      }
    });
  } catch (error) {
    console.error("Error al buscar clientes:", error);
    return [];
  }
};

export const actualizarClienteDespuesVenta = (clienteId, montoVenta) => {
  try {
    const clientes = obtenerClientes();
    const clienteIndex = clientes.findIndex(c => c.id === clienteId);
    
    if (clienteIndex !== -1) {
      clientes[clienteIndex].totalCompras += montoVenta;
      clientes[clienteIndex].ultimaCompra = new Date().toISOString().split('T')[0];
      localStorage.setItem('clientes', JSON.stringify(clientes));
    }
  } catch (error) {
    console.error("Error al actualizar cliente:", error);
  }
};

// Función para limpiar todos los datos (útil para testing)
export const limpiarDatos = () => {
  localStorage.removeItem('ventas');
  localStorage.removeItem('clientes');
};

// utils/storage.js - Agregar estas funciones al final del archivo

// Funciones para productos
export const guardarProducto = (producto) => {
  try {
    const productos = obtenerProductos();
    producto.id = Date.now();
    productos.push(producto);
    localStorage.setItem('productos', JSON.stringify(productos));
    return producto;
  } catch (error) {
    console.error("Error al guardar producto:", error);
    throw error;
  }
};

export const obtenerProductos = () => {
  try {
    const productos = localStorage.getItem('productos');
    return productos ? JSON.parse(productos) : [];
  } catch (error) {
    console.error("Error al obtener productos:", error);
    return [];
  }
};

export const actualizarProducto = (id, datosActualizados) => {
  try {
    const productos = obtenerProductos();
    const productoIndex = productos.findIndex(p => p.id === id);
    
    if (productoIndex !== -1) {
      productos[productoIndex] = { ...productos[productoIndex], ...datosActualizados };
      localStorage.setItem('productos', JSON.stringify(productos));
      return productos[productoIndex];
    }
    return null;
  } catch (error) {
    console.error("Error al actualizar producto:", error);
    throw error;
  }
};

export const eliminarProductoStorage = (id) => {
  try {
    const productos = obtenerProductos();
    const productosFiltrados = productos.filter(p => p.id !== id);
    localStorage.setItem('productos', JSON.stringify(productosFiltrados));
    return true;
  } catch (error) {
    console.error("Error al eliminar producto:", error);
    throw error;
  }
};

export const obtenerProductosPorCategoria = (categoria) => {
  try {
    const productos = obtenerProductos();
    if (categoria === 'todos') return productos;
    return productos.filter(p => p.categoria.toLowerCase() === categoria.toLowerCase());
  } catch (error) {
    console.error("Error al obtener productos por categoría:", error);
    return [];
  }
};

// utils/storage.js - Función adicional
export const obtenerTodasLasCategorias = () => {
  try {
    const productos = obtenerProductos();
    const categorias = [...new Set(productos.map(p => p.categoria.toLowerCase()))];
    return categorias;
  } catch (error) {
    console.error("Error obteniendo categorías:", error);
    return ['frutas', 'verduras']; // Categorías por defecto
  }
};

// utils/storage.js - Función para eliminar cliente
export const eliminarClienteStorage = (clienteId) => {
  try {
    const clientes = obtenerClientes();
    const clientesFiltrados = clientes.filter(cliente => cliente.id !== clienteId);
    localStorage.setItem('clientes', JSON.stringify(clientesFiltrados));
    return true;
  } catch (error) {
    console.error("Error al eliminar cliente:", error);
    throw error;
  }
};