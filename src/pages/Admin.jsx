import { useState } from 'react';
import { Navigate } from 'react-router-dom';

const FORM_INICIAL = { nombre: '', categorias_id: 3, precio: '', tiempo: '20 minutos', puntuacion: 5, destacado: false, descripcion: '', observaciones: '' };

export default function Admin({ sesion, categorias, platos, onCrear, onActualizar, onEliminar }) {
  const [form, setForm] = useState(FORM_INICIAL);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');

  if (!sesion || sesion.rol !== 'admin') return <Navigate to="/auth" replace />;

  function manejarSubmit(e) {
    e.preventDefault();
    setError('');
    setExito('');
    try {
      if (editId) {
        onActualizar(editId, form);
        setExito('Plato actualizado correctamente.');
      } else {
        onCrear(form);
        setExito('Plato agregado a la carta.');
      }
      setForm(FORM_INICIAL);
      setEditId(null);
    } catch (err) {
      setError(err.message);
    }
  }

  function cargarEdicion(p) {
    setEditId(p.id);
    setForm({ nombre: p.nombre, categorias_id: p.categorias_id, precio: String(p.precio), tiempo: p.tiempo || '', puntuacion: p.puntuacion, destacado: Boolean(p.destacado), descripcion: p.descripcion || '', observaciones: p.observaciones || '' });
  }

  return (
    <section className="two-col">
      <div className="panel">
        <h2>{editId ? 'Editar plato' : 'Nuevo plato'}</h2>
        {error && <div className="alert error">{error}</div>}
        {exito && <div className="alert success">{exito}</div>}
        <form onSubmit={manejarSubmit} className="form">
          <label>Nombre del plato<input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required /></label>
          <label>Categoría
            <select value={form.categorias_id} onChange={(e) => setForm({ ...form, categorias_id: Number(e.target.value) })}>
              {categorias.map((c) => <option key={c.id} value={c.id}>{c.nombre} (Cat #{c.id})</option>)}
            </select>
          </label>
          <div className="row">
            <label>Precio (CLP)<input type="number" min="1" value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} required /></label>
            <label>Tiempo preparación<input value={form.tiempo} onChange={(e) => setForm({ ...form, tiempo: e.target.value })} /></label>
          </div>
          <div className="row">
            <label>Puntuación (0-5)<input type="number" min="0" max="5" value={form.puntuacion} onChange={(e) => setForm({ ...form, puntuacion: Number(e.target.value) })} /></label>
            <label className="checkbox-row"><input type="checkbox" checked={form.destacado} onChange={(e) => setForm({ ...form, destacado: e.target.checked })} />Mostrar en Menús Destacados</label>
          </div>
          <label>Descripción<textarea rows={2} value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} /></label>
          <label>Observaciones<input value={form.observaciones} onChange={(e) => setForm({ ...form, observaciones: e.target.value })} /></label>
          <div className="row">
            <button type="submit" className="btn-primary">{editId ? 'Guardar cambios' : 'Crear plato'}</button>
            {editId && <button type="button" className="btn-outline" onClick={() => { setEditId(null); setForm(FORM_INICIAL); }}>Cancelar</button>}
          </div>
        </form>
      </div>
      <div className="panel">
        <h2>Platos registrados ({platos.length})</h2>
        <table className="table">
          <thead><tr><th>Plato</th><th>Precio</th><th>Destacado</th><th>Acciones</th></tr></thead>
          <tbody>
            {platos.map((p) => (
              <tr key={p.id}>
                <td><strong>{p.nombre}</strong></td>
                <td>${p.precio.toLocaleString('es-CL')}</td>
                <td>{p.destacado ? 'Sí' : 'No'}</td>
                <td className="actions">
                  <button type="button" className="btn-outline" onClick={() => cargarEdicion(p)}>Editar</button>
                  <button type="button" className="btn-danger" onClick={() => onEliminar(p.id)}>Borrar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
