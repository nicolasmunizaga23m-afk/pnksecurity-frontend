export interface Restaurante {
  id: number;
  nombre: string;
  fono: string;
  email: string;
  foto: string;
  calle: string;
  numero: string;
  comuna: string;
  region: string;
}

export interface Carta {
  id: number;
  nombre: string;
  orden: number;
  restautantes_id: number;
}

export interface Categoria {
  id: number;
  nombre: string;
  orden: number;
  cartas_id: number;
}

export interface Plato {
  id: number;
  nombre: string;
  descripcion: string;
  tiempo: string;
  observaciones: string;
  precio: number;
  destacado: boolean;
  puntuacion: number;
  foto: string;
  categorias_id: number;
}

export interface PlatoForm {
  nombre: string;
  categorias_id: number;
  precio: string | number;
  tiempo: string;
  puntuacion: number;
  destacado: boolean;
  descripcion: string;
  observaciones: string;
}

export interface Comentario {
  id: number;
  usuario: string;
  comentario: string;
  id_restaurante: number;
  fecha: string;
}

export interface Sesion {
  id: number;
  nombre: string;
  email: string;
  rol: 'admin' | 'cliente';
}

export interface ItemCarrito {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
}
