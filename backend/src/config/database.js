import Database from 'better-sqlite3';

const db = new Database('mini_core.db');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS repartidores (
    id_repartidor INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    email TEXT
  );

  CREATE TABLE IF NOT EXISTS zonas (
    id_zona INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre_zona TEXT NOT NULL,
    tarifa_por_kg REAL NOT NULL CHECK (tarifa_por_kg >= 0)
  );

  CREATE TABLE IF NOT EXISTS envios (
    id_envio INTEGER PRIMARY KEY AUTOINCREMENT,
    id_repartidor INTEGER NOT NULL,
    id_zona INTEGER NOT NULL,
    peso_kg REAL NOT NULL CHECK (peso_kg > 0),
    fecha_envio TEXT NOT NULL,
    FOREIGN KEY (id_repartidor) REFERENCES repartidores(id_repartidor),
    FOREIGN KEY (id_zona) REFERENCES zonas(id_zona)
  );
`);

const totalRepartidores = db
  .prepare('SELECT COUNT(*) AS total FROM repartidores')
  .get().total;

if (totalRepartidores === 0) {
  const insertarRepartidor = db.prepare(`
    INSERT INTO repartidores (nombre, email)
    VALUES (?, ?)
  `);

  const insertarZona = db.prepare(`
    INSERT INTO zonas (nombre_zona, tarifa_por_kg)
    VALUES (?, ?)
  `);

  const insertarEnvio = db.prepare(`
    INSERT INTO envios (
      id_repartidor,
      id_zona,
      peso_kg,
      fecha_envio
    )
    VALUES (?, ?, ?, ?)
  `);

  const cargarDatos = db.transaction(() => {
    insertarRepartidor.run('Andrés Morales', 'andres@correo.com');
    insertarRepartidor.run('Camila Torres', 'camila@correo.com');
    insertarRepartidor.run('Luis Herrera', 'luis@correo.com');
    insertarRepartidor.run('Sofía Pérez', 'sofia@correo.com');

    insertarZona.run('Norte', 1.50);
    insertarZona.run('Sur', 2.00);
    insertarZona.run('Centro', 1.75);

    insertarEnvio.run(1, 1, 8, '2025-05-03');
    insertarEnvio.run(1, 1, 6, '2025-05-08');
    insertarEnvio.run(1, 1, 5, '2025-05-14');
    insertarEnvio.run(1, 1, 7, '2025-05-21');
    insertarEnvio.run(1, 1, 6, '2025-05-29');

    insertarEnvio.run(2, 2, 7, '2025-05-05');
    insertarEnvio.run(2, 2, 5, '2025-05-17');
    insertarEnvio.run(2, 2, 6, '2025-05-27');

    insertarEnvio.run(4, 1, 10, '2025-05-10');
    insertarEnvio.run(4, 3, 4, '2025-05-18');
    insertarEnvio.run(4, 2, 3, '2025-05-25');

    insertarEnvio.run(3, 3, 9, '2025-06-06');
  });

  cargarDatos();
}

export default db;
