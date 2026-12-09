export function validarEmail(email: unknown): boolean {
  if (typeof email !== 'string') return false;
  const limpio = email.trim();
  if (!limpio || limpio.length > 120) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(limpio);
}

export function validarPassword(password: unknown): boolean {
  if (typeof password !== 'string') return false;
  return password.length >= 8 && password.length <= 64;
}

export interface PlatoValidado {
  nombre: string;
  precio: number;
  tiempo: string;
  puntuacion: number;
  categorias_id: number;
  descripcion: string;
  observaciones: string;
}

export function validarPlato(datos: {
  nombre?: unknown;
  precio?: unknown;
  tiempo?: unknown;
  puntuacion?: unknown;
  categorias_id?: unknown;
  descripcion?: unknown;
  observaciones?: unknown;
}): PlatoValidado {
  const nombreLimpio = typeof datos.nombre === 'string' ? datos.nombre.trim() : '';
  const descLimpia = typeof datos.descripcion === 'string' ? datos.descripcion.trim() : '';
  const obsLimpia = typeof datos.observaciones === 'string' ? datos.observaciones.trim() : '';
  const tiempoLimpio = typeof datos.tiempo === 'string' ? datos.tiempo.trim() : '';
  const precioNum = Number(datos.precio);
  const notaNum = datos.puntuacion === undefined ? 5 : Number(datos.puntuacion);
  const catId = Number(datos.categorias_id);

  if (nombreLimpio.length < 3 || nombreLimpio.length > 100) {
    throw new Error('El nombre del plato debe tener entre 3 y 100 caracteres.');
  }
  if (!Number.isFinite(precioNum) || precioNum <= 0) {
    throw new Error('El precio debe ser un número mayor a 0.');
  }
  if (!Number.isInteger(notaNum) || notaNum < 0 || notaNum > 5) {
    throw new Error('La puntuación debe estar entre 0 y 5.');
  }
  if (!Number.isInteger(catId) || catId < 1) {
    throw new Error('Debe seleccionar una categoría válida.');
  }
  if (descLimpia.length > 300 || obsLimpia.length > 300) {
    throw new Error('La descripción y observaciones no pueden superar los 300 caracteres.');
  }

  return {
    nombre: nombreLimpio,
    precio: Math.round(precioNum),
    tiempo: tiempoLimpio,
    puntuacion: notaNum,
    categorias_id: catId,
    descripcion: descLimpia,
    observaciones: obsLimpia,
  };
}

export function validarCantidadCarrito(cantidad: unknown): number {
  const cant = Number(cantidad);
  if (!Number.isInteger(cant) || cant < 1 || cant > 20) {
    throw new Error('La cantidad debe ser un entero entre 1 y 20.');
  }
  return cant;
}

export function calcularTotalCarrito(items: Array<{ precio: unknown; cantidad: unknown }>): number {
  if (!Array.isArray(items)) {
    throw new Error('El carrito debe ser una lista válida.');
  }
  return items.reduce((total, item) => {
    const precio = Number(item.precio);
    const cantidad = Number(item.cantidad);
    if (!Number.isFinite(precio) || precio < 0 || !Number.isInteger(cantidad) || cantidad < 1) {
      throw new Error('Item inválido en el carrito.');
    }
    return total + precio * cantidad;
  }, 0);
}

export function validarComentario(datos: { usuario?: unknown; comentario?: unknown }): { usuario: string; comentario: string } {
  const autorLimpio = typeof datos.usuario === 'string' ? datos.usuario.trim() : '';
  const textoLimpio = typeof datos.comentario === 'string' ? datos.comentario.trim() : '';

  if (autorLimpio.length < 2 || autorLimpio.length > 60) {
    throw new Error('El nombre debe tener entre 2 y 60 caracteres.');
  }
  if (textoLimpio.length < 5 || textoLimpio.length > 300) {
    throw new Error('El comentario debe tener entre 5 y 300 caracteres.');
  }

  return { usuario: autorLimpio, comentario: textoLimpio };
}
