// Caso didáctico local. Solo utiliza una base de datos ficticia en memoria.
// Fuentes: https://nodejs.org/api/sqlite.html
// https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
const { DatabaseSync } = require('node:sqlite');
const db = new DatabaseSync(':memory:');
db.exec(`
  CREATE TABLE producto (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);
  INSERT INTO producto VALUES (1, 'Cemento'), (2, 'Brocha');
`);

function buscarInseguro(nombre) {
  const sql = "SELECT id, nombre FROM producto WHERE nombre = '" + nombre + "' ORDER BY id";
  return db.prepare(sql).all();
}

function buscarSeguro(nombre) {
  const sql = 'SELECT id, nombre FROM producto WHERE nombre = ? ORDER BY id';
  return db.prepare(sql).all(nombre);
}

for (const entrada of ['Cemento', "' OR 1=1 --", "Brocha d'oro"]) {
  console.log('Entrada:', JSON.stringify(entrada));
  try {
    console.log('Inseguro:', JSON.stringify(buscarInseguro(entrada)));
  } catch (error) {
    console.log('Inseguro: error SQL');
  }
  console.log('Seguro:', JSON.stringify(buscarSeguro(entrada)));
}
db.close();
