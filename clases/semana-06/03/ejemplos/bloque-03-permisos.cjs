// Laboratorio de decisiones del servidor: sin red ni usuarios reales.
// No implementa un inicio de sesión ni un gestor de sesiones de producción.
// Fuentes:
// https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
// https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
const { DatabaseSync } = require('node:sqlite');
const { randomBytes } = require('node:crypto');
const assert = require('node:assert/strict');

const db = new DatabaseSync(':memory:');
db.exec(`
  CREATE TABLE pedido (
    numero INTEGER PRIMARY KEY,
    cliente_id INTEGER NOT NULL,
    estado TEXT NOT NULL
  );
  INSERT INTO pedido VALUES (1042, 1, 'pendiente'), (1043, 2, 'pendiente');
`);

// Supuesto del laboratorio: Ana ya se autenticó como cliente 1.
// Son valores nuevos en cada ejecución y nunca se imprimen.
const idSesionAna = randomBytes(32).toString('hex');
const tokenAna = randomBytes(32).toString('hex');
const sesiones = new Map([
  [idSesionAna, { usuarioId: 1, csrfToken: tokenAna }],
]);

function resolverSesion(idSesion) {
  return sesiones.get(idSesion) ?? null;
}

function consultarInseguro(idSesion, numero) {
  const sesion = resolverSesion(idSesion);
  if (!sesion) return { codigo: 401 };
  const pedido = db.prepare('SELECT * FROM pedido WHERE numero = ?').get(numero);
  if (!pedido) return { codigo: 404 };
  return { codigo: 200, pedido };
}

function consultarSeguro(idSesion, numero) {
  const sesion = resolverSesion(idSesion);
  if (!sesion) return { codigo: 401 };
  const pedido = db.prepare(
    'SELECT * FROM pedido WHERE numero = ? AND cliente_id = ?'
  ).get(numero, sesion.usuarioId);
  if (!pedido) return { codigo: 404 };
  return { codigo: 200, pedido };
}

function cancelarInseguro(idSesion, numero) {
  const consulta = consultarSeguro(idSesion, numero);
  if (consulta.codigo !== 200) return consulta;
  db.prepare('UPDATE pedido SET estado = ? WHERE numero = ? AND cliente_id = ?')
    .run('cancelado', numero, consulta.pedido.cliente_id);
  return { codigo: 200, estado: 'cancelado' };
}

function cancelarSeguro(idSesion, numero, tokenRecibido) {
  const sesion = resolverSesion(idSesion);
  if (!sesion) return { codigo: 401 };
  if (typeof tokenRecibido !== 'string' || tokenRecibido !== sesion.csrfToken) {
    return { codigo: 403 };
  }
  return cancelarInseguro(idSesion, numero);
}

function estadoDe(numero) {
  return db.prepare('SELECT estado FROM pedido WHERE numero = ?').get(numero).estado;
}

function restablecerPedidos() {
  db.prepare('UPDATE pedido SET estado = ?').run('pendiente');
}

function mostrar(etiqueta, resultado) {
  console.log(etiqueta + ': ' + JSON.stringify(resultado));
}

const ajenoInseguro = consultarInseguro(idSesionAna, 1043);
assert.equal(ajenoInseguro.pedido.cliente_id, 2);
mostrar('Consulta ajena insegura', ajenoInseguro);

const ajenoSeguro = consultarSeguro(idSesionAna, 1043);
assert.equal(ajenoSeguro.codigo, 404);
assert.equal(ajenoSeguro.pedido, undefined);
mostrar('Consulta ajena protegida', ajenoSeguro);

const propioSeguro = consultarSeguro(idSesionAna, 1042);
assert.equal(propioSeguro.pedido.cliente_id, 1);
mostrar('Consulta propia protegida', propioSeguro);

const sinSesion = consultarSeguro('sesion-inexistente', 1042);
assert.equal(sinSesion.codigo, 401);
mostrar('Consulta sin sesion valida', sinSesion);

restablecerPedidos();
const sinTokenInseguro = cancelarInseguro(idSesionAna, 1042);
assert.equal(estadoDe(1042), 'cancelado');
mostrar('Cancelacion insegura sin token', sinTokenInseguro);

restablecerPedidos();
const sinTokenSeguro = cancelarSeguro(idSesionAna, 1042, undefined);
assert.equal(sinTokenSeguro.codigo, 403);
assert.equal(estadoDe(1042), 'pendiente');
mostrar('Cancelacion protegida sin token', { ...sinTokenSeguro, estado: estadoDe(1042) });

const tokenErroneo = cancelarSeguro(idSesionAna, 1042, 'token-incorrecto');
assert.equal(tokenErroneo.codigo, 403);
assert.equal(estadoDe(1042), 'pendiente');
mostrar('Cancelacion protegida con token incorrecto', { ...tokenErroneo, estado: estadoDe(1042) });

const tokenSinPermiso = cancelarSeguro(idSesionAna, 1043, tokenAna);
assert.equal(tokenSinPermiso.codigo, 404);
assert.equal(estadoDe(1043), 'pendiente');
mostrar('Token valido sobre pedido ajeno', { ...tokenSinPermiso, estado: estadoDe(1043) });

const legitimo = cancelarSeguro(idSesionAna, 1042, tokenAna);
assert.equal(estadoDe(1042), 'cancelado');
mostrar('Cancelacion legitima protegida', legitimo);

sesiones.delete(idSesionAna);
const invalidada = consultarSeguro(idSesionAna, 1042);
assert.equal(invalidada.codigo, 401);
mostrar('Consulta tras invalidar sesion', invalidada);
db.close();
