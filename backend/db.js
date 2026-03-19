const sql = require("mssql");

const config = {
  user: "TU_USUARIO",
  password: "TU_PASSWORD",
  server: "TU_SERVIDOR", // ej: localhost o IP
  database: "WorkerAssistance",
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

async function getConnection() {
  try {
    const pool = await sql.connect(config);
    return pool;
  } catch (error) {
    console.error("Error de conexión:", error);
  }
}

module.exports = { getConnection, sql };