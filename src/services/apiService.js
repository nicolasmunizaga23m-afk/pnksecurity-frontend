import { validarComentario, validarEmail, validarPassword, validarPlato } from '../utils/validators.js';

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const KEYS = {
  PLATOS: 'pnk_platos_v2',
  COMENTARIOS: 'pnk_comentarios_v2',
  USUARIOS: 'pnk_usuarios_v2',
  SESION: 'pnk_sesion_v2',
};

const RESTAURANTES = [
  {
    id: 1,
    nombre: 'Afríca Restobar',
    fono: '22334455',
    email: 'mail@correo.cl',
    foto: 'resto1.jpg',
    calle: 'Avenida Argentina',
    numero: '951',
    comuna: 'La Serena',
    region: 'Coquimbo',
  },
  {
    id: 2,
    nombre: 'Restaurant la Bahía',
    fono: '512323232',
    email: 'mail1@correo.cl',
    foto: 'resto2.png',
    calle: 'Balmaceda',
    numero: '357',
    comuna: 'La Serena',
    region: 'Coquimbo',
  },
];

const CARTAS = [
  { id: 1, nombre: 'Vinos', orden: 1, restautantes_id: 1 },
  { id: 2, nombre: 'Bebidas', orden: 2, restautantes_id: 1 },
  { id: 3, nombre: 'Entradas', orden: 3, restautantes_id: 1 },
  { id: 4, nombre: 'Principales', orden: 4, restautantes_id: 1 },
  { id: 5, nombre: 'Postres', orden: 5, restautantes_id: 1 },
  { id: 7, nombre: 'Pizzas', orden: 6, restautantes_id: 1 },
  { id: 8, nombre: 'Dulces', orden: 7, restautantes_id: 1 },
  { id: 6, nombre: 'Helados', orden: 9, restautantes_id: 1 },
  { id: 10, nombre: 'Vinos', orden: 1, restautantes_id: 2 },
  { id: 11, nombre: 'Principal', orden: 2, restautantes_id: 2 },
  { id: 12, nombre: 'Comiditas', orden: 3, restautantes_id: 2 },
];

const CATEGORIAS = [
  { id: 1, nombre: 'Blancos', cartas_id: 1, orden: 1 },
  { id: 2, nombre: 'Tintos', cartas_id: 1, orden: 2 },
  { id: 10, nombre: 'Con Alcohol', cartas_id: 2, orden: 1 },
  { id: 11, nombre: 'Sin Alcohol', cartas_id: 2, orden: 2 },
  { id: 7, nombre: 'Frías', cartas_id: 3, orden: 1 },
  { id: 8, nombre: 'Calientes', cartas_id: 3, orden: 2 },
  { id: 3, nombre: 'Carnes', cartas_id: 4, orden: 1 },
  { id: 4, nombre: 'Pescados', cartas_id: 4, orden: 2 },
  { id: 5, nombre: 'Mariscos', cartas_id: 4, orden: 3 },
  { id: 6, nombre: 'Pastas', cartas_id: 4, orden: 4 },
  { id: 12, nombre: 'Blancos', cartas_id: 10, orden: 1 },
  { id: 13, nombre: 'Tintos', cartas_id: 10, orden: 2 },
  { id: 14, nombre: 'Carnes', cartas_id: 11, orden: 1 },
];

const PLATOS_INICIALES = [
  {
    id: 1,
    nombre: 'Ensalada Cesar',
    descripcion: 'Ensalada con queso',
    tiempo: '15 minutos',
    observaciones: '',
    precio: 3500,
    destacado: false,
    puntuacion: 4,
    foto: 'item1.jpg',
    categorias_id: 7,
  },
  {
    id: 2,
    nombre: 'Crema de espinacas',
    descripcion: 'Crema a base de espinacas y finas hierbas',
    tiempo: '20 minutos',
    observaciones: '',
    precio: 2000,
    destacado: true,
    puntuacion: 4,
    foto: 'item2.jpg',
    categorias_id: 8,
  },
  {
    id: 4,
    nombre: 'Pisco Sour',
    descripcion: 'Pisco sour casero',
    tiempo: '15 minutos',
    observaciones: '',
    precio: 3500,
    destacado: false,
    puntuacion: 4,
    foto: 'item4.jpg',
    categorias_id: 10,
  },
  {
    id: 5,
    nombre: 'Lomo a lo Pobre',
    descripcion: 'Lomo con papas fritas, huevo y cebolla',
    tiempo: '30 minutos',
    observaciones: 'Muy sabroso',
    precio: 12500,
    destacado: true,
    puntuacion: 5,
    foto: 'item5.jpg',
    categorias_id: 3,
  },
  {
    id: 7,
    nombre: 'Lomo a lo Pobre Especial',
    descripcion: 'Lomo a lo Pobre',
    tiempo: '20 minutos',
    observaciones: 'Rico Lomo a lo Pobre',
    precio: 9900,
    destacado: true,
    puntuacion: 3,
    foto: 'item3.jpg',
    categorias_id: 3,
  },
];

const COMENTARIOS_INICIALES = [
  {
    id: 1,
    usuario: 'Alondra',
    comentario: 'Muy rico el Lomo a lo Pobre y excelente atención.',
    id_restaurante: 1,
    fecha: '2026-11-28',
  },
];

const USUARIOS_INICIALES = [
  { id: 1, nombre: 'Administrador', email: 'admin@gmail.com', pass: 'Inacap2026.', rol: 'admin' },
  { id: 2, nombre: 'Alondra', email: 'alondra@gmail.com', pass: 'Inacap2026.', rol: 'cliente' },
];

function leer(clave, fallback) {
  try {
    const raw = localStorage.getItem(clave);
    if (!raw) {
      localStorage.setItem(clave, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function guardar(clave, valor) {
  localStorage.setItem(clave, JSON.stringify(valor));
}

export function getRestaurantes() { return RESTAURANTES; }
export function getCartasPorRestaurante(restauranteId) {
  return CARTAS.filter((c) => c.restautantes_id === restauranteId).sort((a, b) => a.orden - b.orden);
}
export function getCategorias() { return CATEGORIAS; }
export function getPlatos() { return leer(KEYS.PLATOS, PLATOS_INICIALES); }

export function crearPlato(datos) {
  const valido = validarPlato(datos);
  const lista = getPlatos();
  const nuevo = { id: Date.now(), ...valido, destacado: Boolean(datos.destacado), foto: '' };
  guardar(KEYS.PLATOS, [nuevo, ...lista]);
  return nuevo;
}

export function actualizarPlato(id, datos) {
  const valido = validarPlato(datos);
  const lista = getPlatos().map((p) =>
    p.id === id ? { ...p, ...valido, destacado: Boolean(datos.destacado) } : p
  );
  guardar(KEYS.PLATOS, lista);
}

export function eliminarPlato(id) {
  guardar(KEYS.PLATOS, getPlatos().filter((p) => p.id !== id));
}

export function getComentarios(restauranteId) {
  return leer(KEYS.COMENTARIOS, COMENTARIOS_INICIALES).filter((c) => c.id_restaurante === restauranteId);
}

export function agregarComentario(datos, restauranteId) {
  const valido = validarComentario(datos);
  const todos = leer(KEYS.COMENTARIOS, COMENTARIOS_INICIALES);
  const nuevo = { id: Date.now(), ...valido, id_restaurante: restauranteId, fecha: new Date().toISOString().slice(0, 10) };
  guardar(KEYS.COMENTARIOS, [nuevo, ...todos]);
  return nuevo;
}

export function getSesionActual() {
  try {
    const raw = localStorage.getItem(KEYS.SESION);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function loginUsuario(email, password) {
  if (!validarEmail(email)) throw new Error('Ingrese un correo electrónico válido.');
  const usuarios = leer(KEYS.USUARIOS, USUARIOS_INICIALES);
  const encontrado = usuarios.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.pass === password
  );
  if (!encontrado) throw new Error('Usuario o contraseña incorrectos.');
  const sesion = { id: encontrado.id, nombre: encontrado.nombre, email: encontrado.email, rol: encontrado.rol };
  guardar(KEYS.SESION, sesion);
  return sesion;
}

export function registrarUsuario({ nombre, email, password }) {
  const nombreLimpio = typeof nombre === 'string' ? nombre.trim() : '';
  if (nombreLimpio.length < 3) throw new Error('El nombre debe tener al menos 3 caracteres.');
  if (!validarEmail(email)) throw new Error('Ingrese un correo electrónico válido.');
  if (!validarPassword(password)) throw new Error('La contraseña debe tener entre 8 y 64 caracteres.');

  const usuarios = leer(KEYS.USUARIOS, USUARIOS_INICIALES);
  if (usuarios.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
    throw new Error('Ya existe una cuenta registrada con ese correo.');
  }

  const nuevo = { id: Date.now(), nombre: nombreLimpio, email: email.trim().toLowerCase(), pass: password, rol: 'cliente' };
  guardar(KEYS.USUARIOS, [...usuarios, nuevo]);
  const sesion = { id: nuevo.id, nombre: nuevo.nombre, email: nuevo.email, rol: nuevo.rol };
  guardar(KEYS.SESION, sesion);
  return sesion;
}

export function cerrarSesion() {
  localStorage.removeItem(KEYS.SESION);
}
