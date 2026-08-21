// index.js
// API REST com os destinos e pontos turísticos do Maranhão.
// Projeto do Desafio V - Trilha Backend (Trilhas Inova Maranhão).

const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors()); // libera o acesso para o frontend, que roda em outro domínio
app.use(express.json()); // permite ler o corpo das requisições em JSON

// Rota inicial: serve para checar rapidamente se a API está no ar.
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    mensagem: "API do Desafio V está funcionando",
    rotas: ["/api/destinations", "/api/attractions?destination_id=1"],
  });
});

// Retorna todos os destinos cadastrados.
app.get("/api/destinations", async (req, res) => {
  try {
    const resultado = await pool.query(
      "SELECT * FROM destinations ORDER BY id"
    );
    res.json(resultado.rows);
  } catch (erro) {
    console.error("Erro ao buscar destinos:", erro);
    res.status(500).json({ message: "Erro ao buscar destinos" });
  }
});

// Retorna as atrações de um destino específico.
// Exemplo de uso: /api/attractions?destination_id=1
app.get("/api/attractions", async (req, res) => {
  const { destination_id } = req.query;

  // Validamos a entrada antes de ir no banco.
  if (!destination_id) {
    return res.status(400).json({ message: "destination_id é obrigatório" });
  }

  const id = parseInt(destination_id, 10);
  if (isNaN(id)) {
    return res
      .status(400)
      .json({ message: "destination_id deve ser um número válido" });
  }

  try {
    // O $1 é um parâmetro: o valor viaja separado do texto da query.
    // Isso protege contra SQL Injection - nunca montar a query com
    // concatenação de string vinda do usuário.
    const resultado = await pool.query(
      "SELECT * FROM attractions WHERE destination_id = $1 ORDER BY id",
      [id]
    );
    res.json(resultado.rows);
  } catch (erro) {
    console.error("Erro ao buscar atrações:", erro);
    res.status(500).json({ message: "Erro ao buscar atrações" });
  }
});

// Quando rodamos localmente (npm start), este arquivo é executado direto
// e aí sim subimos o servidor numa porta.
// Na Vercel isso não acontece: lá o app é importado por api/index.js e
// executado como função serverless, sem precisar de app.listen().
if (require.main === module) {
  const porta = process.env.PORT || 3000;
  app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
  });
}

module.exports = app;
