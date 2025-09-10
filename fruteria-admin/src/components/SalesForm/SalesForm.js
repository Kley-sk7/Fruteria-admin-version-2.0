import React, { useState } from 'react';
import './SalesForm.css';

const SalesForm = () => {
  const [products, setProducts] = useState([
    { id: 1, name: 'Manzanas', price: 2.50, quantity: 3, subtotal: 7.50 },
    { id: 2, name: 'Naranjas', price: 1.80, quantity: 2, subtotal: 3.60 }
  ]);

  const subtotal = products.reduce((sum, product) => sum + product.subtotal, 0);
  const tax = subtotal * 0.10;
  const total = subtotal + tax;

  return (
    <div className="sales-container">
      <div className="row">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <i className="fas fa-cash-register"></i> Registrar Venta
            </div>
            <div className="card-body">
              {/* Formulario de venta */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="form-label">Buscar producto</label>
                  <div className="input-group">
                    <input type="text" className="form-control" placeholder="Nombre del producto" />
                    <button className="btn btn-outline-secondary" type="button">
                      <i className="fas fa-search"></i>
                    </button>
                  </div>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Buscar cliente</label>
                  <div className="input-group">
                    <input type="text" className="form-control" placeholder="Nombre del cliente" />
                    <button className="btn btn-outline-secondary" type="button">
                      <i className="fas fa-search"></i>
                    </button>
                  </div>
                </div>
              </div>

              {/* Tabla de productos */}
              <table className="table">
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>Precio</th>
                    <th>Cantidad</th>
                    <th>Subtotal</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(product => (
                    <tr key={product.id}>
                      <td>{product.name}</td>
                      <td>${product.price.toFixed(2)}</td>
                      <td>{product.quantity}</td>
                      <td>${product.subtotal.toFixed(2)}</td>
                      <td>
                        <button className="btn btn-sm btn-danger">
                          <i className="fas fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <i className="fas fa-receipt"></i> Resumen de Venta
            </div>
            <div className="card-body sale-summary">
              <div className="mb-3">
                <label className="form-label">Fecha de venta</label>
                <input type="date" className="form-control" defaultValue="2023-09-03" />
              </div>
              <div className="mb-3">
                <label className="form-label">Método de pago</label>
                <select className="form-select">
                  <option>Efectivo</option>
                  <option>Tarjeta de crédito</option>
                  <option>Transferencia</option>
                </select>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Impuesto (10%):</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3 fw-bold">
                <span>Total a pagar:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="d-grid gap-2">
                <button className="btn btn-action">
                  <i className="fas fa-refresh"></i> Refrescar
                </button>
                <button className="btn btn-primary">
                  <i className="fas fa-receipt"></i> Generar Factura
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesForm;