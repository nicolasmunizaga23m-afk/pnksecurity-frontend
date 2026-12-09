import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Catalogo from './pages/Catalogo.jsx';
import Carrito from './pages/Carrito.jsx';
import Auth from './pages/Auth.jsx';
import Admin from './pages/Admin.jsx';
import { actualizarPlato, cerrarSesion, crearPlato, eliminarPlato, getCartasPorRestaurante, getCategorias, getPlatos, getRestaurantes, getSesionActual } from './services/apiService.js';
import { validarCantidadCarrito } from './utils/validators.js';

export default function App() {
  const restaurantes = getRestaurantes();
  const categorias = getCategorias();
  const [restauranteId, setRestauranteId] = useState(restaurantes[0].id);
  const [platos, setPlatos] = useState(() => getPlatos());
  const [sesion, setSesion] = useState(() => getSesionActual());
  const [carrito, setCarrito] = useState([]);

  const restauranteActual = restaurantes.find((r) => r.id === restauranteId) || restaurantes[0];
  const cartas = getCartasPorRestaurante(restauranteActual.id);

  function agregarAlCarrito(plato) {
    const existente = carrito.find((i) => i.id === plato.id);
    const nuevaCantidad = existente ? existente.cantidad + 1 : 1;
    try { validarCantidadCarrito(nuevaCantidad); } catch (err) { return { ok: false, error: err.message }; }
    setCarrito((prev) =>
      existente ? prev.map((i) => (i.id === plato.id ? { ...i, cantidad: nuevaCantidad } : i)) : [...prev, { id: plato.id, nombre: plato.nombre, precio: plato.precio, cantidad: 1 }]
    );
    return { ok: true };
  }

  function cambiarCantidad(id, nuevaCantidad) {
    if (nuevaCantidad <= 0) { setCarrito((prev) => prev.filter((i) => i.id !== id)); return { ok: true }; }
    try {
      validarCantidadCarrito(nuevaCantidad);
      setCarrito((prev) => prev.map((i) => (i.id === id ? { ...i, cantidad: nuevaCantidad } : i)));
      return { ok: true };
    } catch (err) { return { ok: false, error: err.message }; }
  }

  function manejarCrear(datos) { crearPlato(datos); setPlatos(getPlatos()); }
  function manejarActualizar(id, datos) { actualizarPlato(id, datos); setPlatos(getPlatos()); }
  function manejarEliminar(id) { eliminarPlato(id); setPlatos(getPlatos()); setCarrito((prev) => prev.filter((i) => i.id !== id)); }
  function manejarLogout() { cerrarSesion(); setSesion(null); }

  const totalItems = carrito.reduce((acc, i) => acc + i.cantidad, 0);

  return (
    <BrowserRouter>
      <Navbar sesion={sesion} totalItems={totalItems} onLogout={manejarLogout} restaurantes={restaurantes} restauranteId={restauranteId} onCambiarRestaurante={(id) => { setRestauranteId(id); setCarrito([]); }} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Catalogo restaurante={restauranteActual} cartas={cartas} categorias={categorias} platos={platos} sesion={sesion} onAgregar={agregarAlCarrito} />} />
          <Route path="/carrito" element={<Carrito restaurante={restauranteActual} carrito={carrito} onCambiarCantidad={cambiarCantidad} onQuitar={(id) => setCarrito((prev) => prev.filter((i) => i.id !== id))} onVaciar={() => setCarrito([])} />} />
          <Route path="/auth" element={<Auth onAuthSuccess={setSesion} />} />
          <Route path="/admin" element={<Admin sesion={sesion} categorias={categorias} platos={platos} onCrear={manejarCrear} onActualizar={manejarActualizar} onEliminar={manejarEliminar} />} />
        </Routes>
      </main>
      <footer className="footer">
        <p>Copyright 2026, Todos los Derechos reservados PNK · Laboratorio de Programación Segura<br /><strong>Área Tecnologías de Información y Ciberseguridad - INACAP Sede La Serena</strong></p>
      </footer>
    </BrowserRouter>
  );
}
