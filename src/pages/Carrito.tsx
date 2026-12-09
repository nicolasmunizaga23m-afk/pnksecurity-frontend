import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { ItemCarrito, Restaurante } from '../types.js';
import { calcularTotalCarrito } from '../utils/validators.js';

interface Props {
  restaurante: Restaurante;
  carrito: ItemCarrito[];
  onCambiarCantidad: (id: number, nuevaCantidad: number) => { ok: boolean; error?: string };
  onQuitar: (id: number) => void;
  onVaciar: () => void;
}

export default function Carrito({ restaurante, carrito, onCambiarCantidad, onQuitar, onVaciar }: Props) {
  const [error, setError] = useState('');
  const total = carrito.length > 0 ? calcularTotalCarrito(carrito) : 0;

  function actualizar(id: number, nuevaCantidad: number) {
    setError('');
    const res = onCambiarCantidad(id, nuevaCantidad);
    if (!res.ok) setError(res.error || 'Cantidad inválida');
  }

  return (
    <section className="panel">
      <div className="cart-header">
        <h2>Productos Agregados para Solicitar — {restaurante.nombre}</h2>
        <div className="actions">
          <Link to="/" className="btn-outline">Volver a la Carta</Link>
          {carrito.length > 0 && <button type="button" className="btn-danger" onClick={onVaciar}>Eliminar Todo</button>}
        </div>
      </div>

      {error && <div className="alert error">{error}</div>}

      {carrito.length === 0 ? (
        <div className="center">
          <p className="muted">No has seleccionado productos todavía.</p>
          <Link to="/" className="btn-primary">Ir a la Carta</Link>
        </div>
      ) : (
        <>
          <table className="table">
            <thead>
              <tr><th>Código</th><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th><th>Acción</th></tr>
            </thead>
            <tbody>
              {carrito.map((item) => (
                <tr key={item.id}>
                  <td>#{item.id}</td>
                  <td>{item.nombre}</td>
                  <td>${item.precio.toLocaleString('es-CL')}</td>
                  <td>
                    <div className="qty">
                      <button type="button" onClick={() => actualizar(item.id, item.cantidad - 1)}>-</button>
                      <span>{item.cantidad}</span>
                      <button type="button" onClick={() => actualizar(item.id, item.cantidad + 1)}>+</button>
                    </div>
                  </td>
                  <td>${(item.precio * item.cantidad).toLocaleString('es-CL')}</td>
                  <td><button type="button" className="btn-danger" onClick={() => onQuitar(item.id)}>Eliminar</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cart-footer">
            <p className="total-line">Total estimado: <strong>${total.toLocaleString('es-CL')}</strong></p>
            <h3 className="waiter-msg">¡¡¡Si estás listo con tu pedido, llama al garzón para solicitarlo!!!</h3>
          </div>
        </>
      )}
    </section>
  );
}
