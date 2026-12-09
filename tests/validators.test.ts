import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calcularTotalCarrito,
  validarCantidadCarrito,
  validarComentario,
  validarEmail,
  validarPassword,
  validarPlato,
} from '../src/utils/validators.js';

test('calcula correctamente el total del pedido', () => {
  const items = [
    { precio: 12500, cantidad: 2 },
    { precio: 3500, cantidad: 1 },
  ];
  assert.equal(calcularTotalCarrito(items), 28500);
});

test('rechaza cantidades invalidas en el carrito', () => {
  assert.throws(() => validarCantidadCarrito(0), /entre 1 y 20/);
  assert.throws(() => validarCantidadCarrito(-3), /entre 1 y 20/);
  assert.throws(() => validarCantidadCarrito(25), /entre 1 y 20/);
  assert.equal(validarCantidadCarrito(2), 2);
});

test('valida y limpia datos de un plato de la carta', () => {
  const res = validarPlato({
    nombre: '  Lomo a lo Pobre  ',
    precio: '12500',
    tiempo: '30 minutos',
    puntuacion: 5,
    categorias_id: 3,
    descripcion: 'Lomo con papas fritas, huevo y cebolla',
  });
  assert.equal(res.nombre, 'Lomo a lo Pobre');
  assert.equal(res.precio, 12500);
});

test('rechaza platos con precio o puntuacion invalida', () => {
  assert.throws(
    () => validarPlato({ nombre: 'Pisco Sour', precio: 0, puntuacion: 4, categorias_id: 10 }),
    /mayor a 0/
  );
  assert.throws(
    () => validarPlato({ nombre: 'Pisco Sour', precio: 3500, puntuacion: 9, categorias_id: 10 }),
    /entre 0 y 5/
  );
});

test('valida comentarios y rechaza textos muy cortos o vacios', () => {
  const ok = validarComentario({ usuario: 'Alondra', comentario: 'Excelente lomo a lo pobre!' });
  assert.equal(ok.usuario, 'Alondra');
  assert.throws(() => validarComentario({ usuario: 'A', comentario: 'Muy rico' }), /entre 2 y 60/);
  assert.throws(() => validarComentario({ usuario: 'Alondra', comentario: 'Ok' }), /entre 5 y 300/);
});

test('valida formato de email y largo minimo de contraseña', () => {
  assert.equal(validarEmail('admin@gmail.com'), true);
  assert.equal(validarEmail('no-es-correo'), false);
  assert.equal(validarPassword('Inacap2026.'), true);
  assert.equal(validarPassword('1234'), false);
});
