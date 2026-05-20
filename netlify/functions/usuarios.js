const { createClient } = require("@libsql/client");

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

exports.handler = async () => {

  try {

    // Crear tabla
    await db.execute(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT
      )
    `);

    // Insertar usuario ejemplo
    await db.execute({
      sql: "INSERT INTO usuarios(nombre) VALUES (?)",
      args: ["Juan"],
    });

    // Leer usuarios
    const result = await db.execute(
      "SELECT * FROM usuarios"
    );

    return {
      statusCode: 200,
      body: JSON.stringify(result.rows),
    };

  } catch (error) {

    return {
      statusCode: 500,
      body: JSON.stringify({
        error: error.message
      }),
    };

  }

};
