const sql = require("mssql");
require('dotenv').config();

const config = {
  user: "web",
  password: "123456",
  server: "187.85.207.115",
  database: "aula",
  options: {
  encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: process.env.DB_TRUST_CERT === 'true'
  }
};

async function getConnection() {
  try {
    return await sql.connect(config);
  } catch (err) {
    console.log("Erro ao conectar:", err);
  }
}

module.exports = { sql, getConnection };
