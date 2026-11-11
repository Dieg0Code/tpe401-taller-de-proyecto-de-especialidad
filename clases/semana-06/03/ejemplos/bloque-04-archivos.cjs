// Laboratorio de decisiones: no lee ni escribe archivos ni inicia un servidor.
// Las rutas, los registros y el error son datos ficticios.
// Fuentes: https://nodejs.org/api/path.html
// https://owasp.org/www-community/attacks/Path_Traversal
// https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html
const path = require('node:path');
const assert = require('node:assert/strict');
const carpetaPrivada = '/srv/ferreteria/comprobantes';
const archivos = new Map([
  ['c1042', { clienteId: 1, nombreInterno: 'archivo-001.pdf' }],
  ['c1043', { clienteId: 2, nombreInterno: 'archivo-002.pdf' }],
]);

function rutaInsegura(nombreRecibido) {
  return path.posix.resolve(carpetaPrivada, nombreRecibido);
}

function resolverArchivo(usuarioId, archivoId) {
  const archivo = archivos.get(archivoId);
  if (!archivo || archivo.clienteId !== usuarioId) return { codigo: 404 };
  return {
    codigo: 200,
    rutaInterna: path.posix.resolve(carpetaPrivada, archivo.nombreInterno),
  };
}

function errorInseguro(error) {
  return { codigo: 500, mensaje: error.stack };
}

function errorPublico() {
  return { codigo: 500, mensaje: 'No se pudo completar la operación.' };
}

const ruta = rutaInsegura('../.env');
assert.equal(ruta, '/srv/ferreteria/.env');
console.log('Ruta manipulada: ' + ruta);

const propio = resolverArchivo(1, 'c1042');
assert.equal(propio.codigo, 200);
assert.equal(propio.rutaInterna, '/srv/ferreteria/comprobantes/archivo-001.pdf');
console.log('Archivo propio: ' + JSON.stringify(propio));

for (const archivoId of ['c1043', '../.env']) {
  const resultado = resolverArchivo(1, archivoId);
  assert.equal(resultado.codigo, 404);
  assert.equal(resultado.rutaInterna, undefined);
  console.log('Referencia ' + archivoId + ': ' + JSON.stringify(resultado));
}

const error = { stack: 'Error ficticio en /srv/ferreteria/configuracion.js:12' };
const inseguro = errorInseguro(error);
const publico = errorPublico();
assert.match(inseguro.mensaje, /\/srv\/ferreteria/);
assert.doesNotMatch(publico.mensaje, /\/srv\/ferreteria/);
console.log('Error expuesto: ' + JSON.stringify(inseguro));
console.log('Error público: ' + JSON.stringify(publico));
