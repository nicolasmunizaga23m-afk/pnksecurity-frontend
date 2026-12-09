import type { Carta, Categoria, Comentario, Plato, PlatoForm, Restaurante, Sesion } from '../types.js';
import { validarComentario, validarEmail, validarPassword, validarPlato } from '../utils/validators.js';

export const API_URL = import.meta.env.VITE_API_URL || '/api';

const TOKEN_KEY = 'pnk_token_v3';
const SESION_KEY = 'pnk_sesion_v3';

function getToken(): string | null {
  return sessionStorage.getItem(TOKEN_KEY);
}

function guardarSesion(token: string, user: Sesion): void {
  sessionStorage.setItem(TOKEN_KEY, token);
  sessionStorage.setItem(SESION_KEY, JSON.stringify(user));
}

export function getSesionActual(): Sesion | null {
  try {
    const raw = sessionStorage.getItem(SESION_KEY);
    return raw ? (JSON.parse(raw) as Sesion) : null;
  } catch {
    return null;
  }
}

export function cerrarSesion(): void {
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(SESION_KEY);
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  if (res.status === 204) return undefined as T;

  const data = (await res.json().catch(() => ({}))) as { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Error HTTP ${res.status}`);
  }
  return data as T;
}

export interface CatalogoResponse {
  restaurantes: Restaurante[];
  cartas: Carta[];
  categorias: Categoria[];
  platos: Plato[];
}

export function fetchCatalogo(): Promise<CatalogoResponse> {
  return request<CatalogoResponse>('/catalogo');
}

export async function loginUsuario(email: string, password: string): Promise<Sesion> {
  if (!validarEmail(email)) throw new Error('Ingrese un correo electrónico válido.');
  const res = await request<{ token: string; user: Sesion }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  guardarSesion(res.token, res.user);
  return res.user;
}

export async function registrarUsuario(datos: { nombre: string; email: string; password: string }): Promise<Sesion> {
  if (datos.nombre.trim().length < 3) throw new Error('El nombre debe tener al menos 3 caracteres.');
  if (!validarEmail(datos.email)) throw new Error('Ingrese un correo electrónico válido.');
  if (!validarPassword(datos.password)) throw new Error('La contraseña debe tener entre 8 y 64 caracteres.');

  const res = await request<{ token: string; user: Sesion }>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(datos),
  });
  guardarSesion(res.token, res.user);
  return res.user;
}

export async function crearPlato(datos: PlatoForm): Promise<Plato> {
  const valido = validarPlato(datos);
  return request<Plato>('/platos', {
    method: 'POST',
    body: JSON.stringify({ ...valido, destacado: Boolean(datos.destacado) }),
  });
}

export async function actualizarPlato(id: number, datos: PlatoForm): Promise<Plato> {
  const valido = validarPlato(datos);
  return request<Plato>(`/platos/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ ...valido, destacado: Boolean(datos.destacado) }),
  });
}

export async function eliminarPlato(id: number): Promise<void> {
  return request<void>(`/platos/${id}`, { method: 'DELETE' });
}

export function getComentarios(restauranteId: number): Promise<Comentario[]> {
  return request<Comentario[]>(`/comentarios/${restauranteId}`);
}

export async function agregarComentario(
  datos: { usuario: string; comentario: string },
  restauranteId: number
): Promise<Comentario> {
  const valido = validarComentario(datos);
  return request<Comentario>('/comentarios', {
    method: 'POST',
    body: JSON.stringify({ ...valido, id_restaurante: restauranteId }),
  });
}
