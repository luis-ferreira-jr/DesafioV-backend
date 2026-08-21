// db.js
// Conexão com o banco de dados PostgreSQL (hospedado no Neon).

const { Pool } = require("pg");
require("dotenv").config();

// Sem a string de conexão não tem como o app funcionar, então avisamos logo.
// É melhor quebrar aqui, com uma mensagem clara, do que só descobrir o
// problema depois quando alguma rota der erro.
if (!process.env.DATABASE_URL) {
  console.error("ERRO: a variável DATABASE_URL não foi definida.");
  console.error("Crie um arquivo .env com a string de conexão do Neon.");
  console.error("Veja o .env.example para o formato esperado.");
  process.exit(1);
}

// O Pool cuida de abrir e reaproveitar as conexões com o banco.
// Usar o Pool é melhor do que abrir uma conexão nova a cada consulta.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // O Neon só aceita conexão com SSL, e a string dele já vem com
  // "?sslmode=require". Já um Postgres rodando na própria máquina
  // normalmente não usa SSL. Por isso ligamos o SSL só quando a
  // string de conexão pedir - assim o mesmo código roda nos dois casos.
  ssl: process.env.DATABASE_URL.includes("sslmode=require"),
});

module.exports = pool;
