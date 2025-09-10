import React, { useState } from 'react';
import Sidebar from '../Sidebar/Sidebar';
import './RegistrarCliente.css';

const RegistrarCliente = ({ onLogout, onChangeVista }) => {
  // Estados para todos los campos
  const [cliente, setCliente] = useState({
    nombre: '',
    apellido: '',
    correo: '',
    edad: '',
    cedula: '',
    pais: 'Seleccionar', // Valor por defecto
    telefono: '',
    direccion: '',
    tipoCliente: 'regular' // Nuevo campo: tipo de cliente
  });

  const [errores, setErrores] = useState({});
  const [clienteRegistrado, setClienteRegistrado] = useState(false);

  // Lista de países para el dropdown
  const paises = [
    'Seleccionar',
    'Colombia',
    'México',
    'Argentina',
    'Chile',
    'Perú',
    'España',
    'Estados Unidos',
    'Ecuador',
    'Venezuela',
    'Otro'
  ];

  // Tipos de cliente
  const tiposCliente = [
    { value: 'regular', label: 'Regular' },
    { value: 'frecuente', label: 'Frecuente' },
    { value: 'mayorista', label: 'Mayorista' },
    { value: 'minorista', label: 'Minorista' }
  ];

  const validarFormulario = () => {
    const nuevosErrores = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const cedulaRegex = /^[0-9]{6,12}$/;
    const telefonoRegex = /^[0-9]{7,15}$/;

    if (!cliente.nombre.trim()) nuevosErrores.nombre = "El nombre es requerido";
    if (!cliente.apellido.trim()) nuevosErrores.apellido = "El apellido es requerido";
    
    if (!cliente.correo.trim()) {
      nuevosErrores.correo = "El correo es requerido";
    } else if (!emailRegex.test(cliente.correo)) {
      nuevosErrores.correo = "El formato del correo no es válido";
    }

    if (!cliente.edad) {
      nuevosErrores.edad = "La edad es requerida";
    } else if (cliente.edad < 18 || cliente.edad > 120) {
      nuevosErrores.edad = "La edad debe estar entre 18 y 120 años";
    }

    if (!cliente.cedula.trim()) {
      nuevosErrores.cedula = "La cédula es requerida";
    } else if (!cedulaRegex.test(cliente.cedula)) {
      nuevosErrores.cedula = "La cédula debe contener entre 6 y 12 dígitos";
    }

    if (cliente.pais === 'Seleccionar') {
      nuevosErrores.pais = "Debe seleccionar un país";
    }

    if (!cliente.telefono.trim()) {
      nuevosErrores.telefono = "El teléfono es requerido";
    } else if (!telefonoRegex.test(cliente.telefono)) {
      nuevosErrores.telefono = "El formato del teléfono no es válido";
    }

    if (!cliente.direccion.trim()) nuevosErrores.direccion = "La dirección es requerida";

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCliente(prev => ({
      ...prev,
      [name]: value
    }));

    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errores[name]) {
      setErrores(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validarFormulario()) {
      // Aquí iría la lógica para guardar en la base de datos
      console.log('Cliente a registrar:', cliente);
      
      // Simular registro exitoso
      setClienteRegistrado(true);
      
      // Opcional: limpiar formulario después de 2 segundos
      setTimeout(() => {
        handleRefresh();
        setClienteRegistrado(false);
        // onChangeVista('dashboard'); // Descomenta si quieres volver al dashboard
      }, 2000);
    }
  };

  const handleRefresh = () => {
    setCliente({
      nombre: '',
      apellido: '',
      correo: '',
      edad: '',
      cedula: '',
      pais: 'Seleccionar',
      telefono: '',
      direccion: '',
      tipoCliente: 'regular'
    });
    setErrores({});
    setClienteRegistrado(false);
  };

  const generarCedulaAleatoria = () => {
    const cedulaAleatoria = Math.floor(100000 + Math.random() * 900000).toString();
    setCliente(prev => ({
      ...prev,
      cedula: cedulaAleatoria
    }));
  };

  return (
    <div className="dashboard-container">
      <Sidebar onLogout={onLogout} onChangeVista={onChangeVista} />
      
      <div className="cliente-container">
        <div className="cliente-header">
          <h2>Registrar Nuevo Cliente</h2>
          <p>Complete todos los campos para registrar un nuevo cliente en el sistema</p>
        </div>

        {clienteRegistrado && (
          <div className="mensaje-exito">
            ✅ Cliente registrado exitosamente
          </div>
        )}

        <form onSubmit={handleSubmit} className="cliente-form">
          <div className="cliente-grid">
            {/* Columna 1 */}
            <div className="form-group">
              <label htmlFor="nombre">Nombre *</label>
              <input
                id="nombre"
                type="text"
                name="nombre"
                value={cliente.nombre}
                onChange={handleChange}
                className={errores.nombre ? 'error-input' : ''}
                placeholder="Ingrese el nombre"
              />
              {errores.nombre && <span className="error-message">{errores.nombre}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="apellido">Apellido *</label>
              <input
                id="apellido"
                type="text"
                name="apellido"
                value={cliente.apellido}
                onChange={handleChange}
                className={errores.apellido ? 'error-input' : ''}
                placeholder="Ingrese el apellido"
              />
              {errores.apellido && <span className="error-message">{errores.apellido}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="correo">Correo Electrónico *</label>
              <input
                id="correo"
                type="email"
                name="correo"
                value={cliente.correo}
                onChange={handleChange}
                className={errores.correo ? 'error-input' : ''}
                placeholder="ejemplo@correo.com"
              />
              {errores.correo && <span className="error-message">{errores.correo}</span>}
            </div>

            {/* Columna 2 */}
            <div className="form-group">
              <label htmlFor="edad">Edad *</label>
              <input
                id="edad"
                type="number"
                name="edad"
                value={cliente.edad}
                onChange={handleChange}
                min="18"
                max="120"
                className={errores.edad ? 'error-input' : ''}
                placeholder="18"
              />
              {errores.edad && <span className="error-message">{errores.edad}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="cedula">
                Cédula * 
                <button 
                  type="button" 
                  className="btn-generar"
                  onClick={generarCedulaAleatoria}
                  title="Generar cédula aleatoria"
                >
                  🎲
                </button>
              </label>
              <input
                id="cedula"
                type="text"
                name="cedula"
                value={cliente.cedula}
                onChange={handleChange}
                className={errores.cedula ? 'error-input' : ''}
                placeholder="Número de cédula"
                maxLength="12"
              />
              {errores.cedula && <span className="error-message">{errores.cedula}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="pais">País *</label>
              <select
                id="pais"
                name="pais"
                value={cliente.pais}
                onChange={handleChange}
                className={errores.pais ? 'error-input' : ''}
              >
                {paises.map(pais => (
                  <option key={pais} value={pais}>
                    {pais}
                  </option>
                ))}
              </select>
              {errores.pais && <span className="error-message">{errores.pais}</span>}
            </div>

            {/* Columna 3 */}
            <div className="form-group">
              <label htmlFor="telefono">Teléfono *</label>
              <input
                id="telefono"
                type="tel"
                name="telefono"
                value={cliente.telefono}
                onChange={handleChange}
                className={errores.telefono ? 'error-input' : ''}
                placeholder="+1234567890"
              />
              {errores.telefono && <span className="error-message">{errores.telefono}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="tipoCliente">Tipo de Cliente</label>
              <select
                id="tipoCliente"
                name="tipoCliente"
                value={cliente.tipoCliente}
                onChange={handleChange}
              >
                {tiposCliente.map(tipo => (
                  <option key={tipo.value} value={tipo.value}>
                    {tipo.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group full-width">
              <label htmlFor="direccion">Dirección *</label>
              <textarea
                id="direccion"
                name="direccion"
                value={cliente.direccion}
                onChange={handleChange}
                className={errores.direccion ? 'error-input' : ''}
                placeholder="Ingrese la dirección completa"
                rows="3"
              />
              {errores.direccion && <span className="error-message">{errores.direccion}</span>}
            </div>
          </div>

          <div className="cliente-botones">
            <button type="submit" className="btn-primary">
              Registrar Cliente
            </button>
            <button type="button" onClick={handleRefresh} className="btn-secondary">
              Limpiar Formulario
            </button>
            <button 
              type="button" 
              onClick={() => onChangeVista('dashboard')} 
              className="btn-cancel"
            >
              Volver al Dashboard
            </button>
          </div>
        </form>

        <div className="cliente-info">
          <h4>💡 Información importante</h4>
          <ul>
            <li>Los campos marcados con * son obligatorios</li>
            <li>Verifique que los datos sean correctos antes de registrar</li>
            <li>Los clientes frecuentes obtienen descuentos especiales</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RegistrarCliente;