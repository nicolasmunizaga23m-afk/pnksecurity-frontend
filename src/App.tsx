import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.js';
import Catalogo from './pages/Catalogo.js';
import Carrito from './pages/Carrito.js';
import Auth from './pages/Auth.js';
import Admin from './pages/Admin.js';
import {
  actualizarPlato,
  cerrarSesion,
  crearPlato,
  eliminarPlato,
  fetchCatalogo,
  getSesionActual,
} from './services/apiService.js';
import type { Carta, Categoria, ItemCarrito, Plato, PlatoForm, Restaurante, Sesion } from './types.js';
import { validarCantidadCarrito } from './utils/validators.js';

export default function App() {
  const [restaurantes, setRestaurantes] = useState<Restaurante[]>([]);
  const [cartas, setCartas] = useState<Carta[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [platos, setPlatos] = useState<Plato[]>([]);
  const [restauranteId, setRestauranteId] = useState<number>(1);
  const [sesion, setSesion] = useState<Sesion | null>(() => getSesionActual());
  const [carrito, setCarrito] = useState<ItemCarrito[]>([]);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState('');

  async function cargarCatalogo() {
    setErrorCarga('');
    try {
      const data = await fetchCatalogo();
      setRestaurantes(data.restaurantes);
      setCartas(data.cartas);
      setCategorias(data.categorias);
      setPlatos(data.platos);
      if (data.restaurantes.length > 0) {
        setRestauranteId((prev) =>
          data.restaurantes.some((r) => r.id === prev) ? prev : data.restaurantes[0].id
        );
      }
    } catch (err) {
      setErrorCarga((err as Error).message || 'No se pudo conectar con la API.');
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    void cargarCatalogo();
  }, []);

  const restauranteActual = restaurantes.find((r) => r.id === restauranteId) || restaurantes[0];
  const cartasResto = restauranteActual
    ? cartas.filter((c) => c.restautantes_id === restauranteActual.id).sort((a, b) => a.orden - b.orden)
    : [];

  function agregarAlCarrito(plato: Plato) {
    const existente = carrito.find((i) => i.id === plato.id);
    const nuevaCantidad = existente ? existente.cantidad + 1 : 1;
    try { validarCantidadCarrito(nuevaCantidad); } catch (err) { return { ok: false, error: (err as Error).message }; }
    setCarrito((prev) =>
      existente
        ? prev.map((i) => (i.id === plato.id ? { ...i, cantidad: nuevaCantidad } : i))
        : [...prev, { id: plato.id, nombre: plato.nombre, precio: plato.precio, cantidad: 1 }]
    );
    return { ok: true };
  }

  function cambiarCantidad(id: number, nuevaCantidad: number) {
    if (nuevaCantidad <= 0) { setCarrito((prev) => prev.filter((i) => i.id !== id)); return { ok: true }; }
    try {
      validarCantidadCarrito(nuevaCantidad);
      setCarrito((prev) => prev.map((i) => (i.id === id ? { ...i, cantidad: nuevaCantidad } : i)));
      return { ok: true };
    } catch (err) { return { ok: false, error: (err as Error).message }; }
  }

  async function manejarCrear(datos: PlatoForm) {
    const nuevo = await crearPlato(datos);
    setPlatos((prev) => [nuevo, ...prev]);
  }

  async function manejarActualizar(id: number, datos: PlatoForm) {
    const actualizado = await actualizarPlato(id, datos);
    setPlatos((prev) => prev.map((p) => (p.id === id ? actualizado : p)));
  }

  async function manejarEliminar(id: number) {
    await eliminarPlato(id);
    setPlatos((prev) => prev.filter((p) => p.id !== id));
    setCarrito((prev) => prev.filter((i) => i.id !== id));
  }

  function manejarLogout() {
    cerrarSesion();
    setSesion(null);
  }

  const totalItems = carrito.reduce((acc, i) => acc + i.cantidad, 0);

  return (
    <BrowserRouter>
      <Navbar
        sesion={sesion}
        totalItems={totalItems}
        onLogout={manejarLogout}
        restaurantes={restaurantes}
        restauranteId={restauranteId}
        onCambiarRestaurante={(id) => { setRestauranteId(id); setCarrito([]); }}
      />
      <main className="container">
        {cargando ? (
          <div className="panel center"><p>Cargando carta desde PostgreSQL...</p></div>
        ) : errorCarga ? (
          <div className="alert error">{errorCarga}</div>
        ) : restauranteActual ? (
          <Routes>
            <Route path="/" element={<Catalogo restaurante={restauranteActual} cartas={cartasResto} categorias={categorias} platos={platos} sesion={sesion} onAgregar={agregarAlCarrito} />} />
            <Route path="/carrito" element={<Carrito restaurante={restauranteActual} carrito={carrito} onCambiarCantidad={cambiarCantidad} onQuitar={(id) => setCarrito((prev) => prev.filter((i) => i.id !== id))} onVaciar={() => setCarrito([])} />} />
            <Route path="/auth" element={<Auth onAuthSuccess={setSesion} />} />
            <Route path="/admin" element={<Admin sesion={sesion} categorias={categorias} platos={platos} onCrear={manejarCrear} onActualizar={manejarActualizar} onEliminar={manejarEliminar} />} />
          </Routes>
        ) : (
          <div className="panel center"><p>No hay restaurantes registrados.</p></div>
        )}
      </main>
      <footer className="footer">
        <p>Copyright 2026, Todos los Derechos reservados PNK · Laboratorio de Programación Segura<br /><strong>Área Tecnologías de Información y Ciberseguridad - INACAP Sede La Serena</strong></p>
      </footer>
    </BrowserRouter>
  );
}
