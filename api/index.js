// api/index.js
// Ponto de entrada da Vercel.
//
// A Vercel procura os arquivos dentro da pasta /api e transforma cada um
// em uma função serverless. Aqui a gente só reaproveita o mesmo app Express
// que está em index.js, então o código das rotas não fica duplicado.
//
// Quem manda todas as requisições para cá é o vercel.json.

module.exports = require("../index.js");
