import { type FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUsuario, registrarUsuario } from '../services/apiService.js';
import type { Sesion } from '../types.js';

interface Props {
  onAuthSuccess: (sesion: Sesion) => void;
}

export default function Auth({ onAuthSuccess }: Props) {
  const [modo, setModo] = useState<'login' | 'registro'>('login');
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();

  async function manejarSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setCargando(true);
    try {
      const sesion =
        modo === 'login'
          ? await loginUsuario(email, password)
          : await registrarUsuario({ nombre, email, password });
      onAuthSuccess(sesion);
      navigate(sesion.rol === 'admin' ? '/admin' : '/');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <section className="auth-wrap">
      <div className="panel">
        <div className="tabs">
          <button type="button" className={modo === 'login' ? 'tab active' : 'tab'} onClick={() => { setModo('login'); setError(''); }}>Iniciar Sesión</button>
          <button type="button" className={modo === 'registro' ? 'tab active' : 'tab'} onClick={() => { setModo('registro'); setError(''); }}>Crear Cuenta</button>
        </div>
        {error && <div className="alert error">{error}</div>}
        <form onSubmit={manejarSubmit} className="form">
          {modo === 'registro' && (
            <label>Nombre completo<input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej: Nicolás Munizaga" required /></label>
          )}
          <label>Correo electrónico<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="correo@ejemplo.com" required /></label>
          <label>Contraseña<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Mínimo 8 caracteres" required /></label>
          <button type="submit" className="btn-primary" disabled={cargando}>
            {cargando ? 'Procesando...' : modo === 'login' ? 'Ingresar' : 'Registrarme'}
          </button>
        </form>
        <p className="muted" style={{ marginTop: '1rem', textAlign: 'center' }}>
          Demo Admin: <code>admin@gmail.com</code> · Cliente: <code>alondra@gmail.com</code> (clave: <code>Inacap2026.</code>)
        </p>
      </div>
    </section>
  );
}
