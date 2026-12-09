import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ sesion, totalItems, onLogout, restaurantes, restauranteId, onCambiarRestaurante }) {
  const { pathname } = useLocation();
  const activo = (ruta) => (pathname === ruta ? 'nav-link active' : 'nav-link');

  return (
    <header className="navbar">
      <div className="nav-container">
        <div className="nav-left">
          <Link to="/" className="brand">PNK<span>Carta</span></Link>
          <select
            aria-label="Seleccionar restaurante"
            className="resto-select"
            value={restauranteId}
            onChange={(e) => onCambiarRestaurante(Number(e.target.value))}
          >
            {restaurantes.map((r) => (
              <option key={r.id} value={r.id}>{r.nombre}</option>
            ))}
          </select>
        </div>

        <nav className="nav-links">
          <Link to="/" className={activo('/')}>Carta</Link>
          <Link to="/carrito" className={activo('/carrito')}>
            Productos Seleccionados {totalItems > 0 && <span className="badge">{totalItems}</span>}
          </Link>
          {sesion?.rol === 'admin' && (
            <Link to="/admin" className={activo('/admin')}>Panel Admin</Link>
          )}
        </nav>

        <div className="nav-user">
          {sesion ? (
            <>
              <span className="user-pill">Bienvenido: <strong>{sesion.nombre}</strong></span>
              <button type="button" className="btn-outline" onClick={onLogout}>Cerrar Sesión</button>
            </>
          ) : (
            <Link to="/auth" className="btn-primary">Ingresar</Link>
          )}
        </div>
      </div>
    </header>
  );
}
