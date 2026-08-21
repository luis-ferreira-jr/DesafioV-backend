# Desafio V — API de Turismo do Maranhão

API REST com destinos e pontos turísticos do Maranhão, feita na Trilha Backend
do programa **Trilhas Inova Maranhão** (SECTI/FAPEMA).

O frontend que consome esta API está em
[DesafioV-frontend](https://github.com/luis-ferreira-jr/DesafioV-frontend).

## Tecnologias

- **Node.js** + **Express** — servidor e rotas
- **PostgreSQL** ([Neon](https://neon.com)) — banco de dados
- **pg** — driver de conexão com o Postgres
- **Vercel** — hospedagem (funções serverless)

## Rotas

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/` | Verifica se a API está no ar |
| GET | `/api/destinations` | Lista todos os destinos |
| GET | `/api/attractions?destination_id=1` | Lista as atrações de um destino |

## Rodando localmente

**1. Instale as dependências**

```bash
npm install
```

**2. Crie o banco no Neon**

Crie uma conta gratuita em [neon.com](https://neon.com) e um projeto novo.
Em *Connection Details*, copie a string de conexão (use a opção **Pooled
connection**).

**3. Configure o `.env`**

```bash
cp .env.example .env
```

Abra o `.env` e cole a string de conexão em `DATABASE_URL`.

**4. Popule o banco**

```bash
npm run seed
```

Esse comando cria as tabelas e insere os destinos e atrações.

> ⚠️ O seed **apaga e recria** as tabelas. Rodar de novo zera os dados
> e insere tudo do começo.

**5. Suba o servidor**

```bash
npm start
```

A API fica disponível em `http://localhost:3000`.

## Estrutura dos arquivos

```
├── api/index.js    # ponto de entrada da Vercel (função serverless)
├── db.js           # conexão com o PostgreSQL
├── index.js        # app Express com as rotas
├── schema.sql      # criação das tabelas
├── seed.js         # dados iniciais + script que popula o banco
└── vercel.json     # manda todas as rotas para api/index.js
```

## Deploy na Vercel

1. Importe este repositório em [vercel.com/new](https://vercel.com/new).
2. Em *Settings > Environment Variables*, adicione `DATABASE_URL` com a mesma
   string de conexão do `.env`.
3. Faça o deploy.

O `vercel.json` já redireciona todas as requisições para o app Express.

## Por que PostgreSQL e não MongoDB?

A primeira versão deste projeto usava MongoDB Atlas. O cluster gratuito foi
**apagado automaticamente por inatividade**, e com ele todos os dados —
a API ficou no ar respondendo erro 500 por meses.

A migração resolveu isso em dois pontos:

- O plano gratuito do **Neon não pausa nem apaga projetos inativos**: o
  compute apenas "dorme" e acorda em milissegundos na consulta seguinte.
- Os **dados agora estão versionados** aqui no repositório (`seed.js`). Se o
  banco cair de novo, um `npm run seed` recupera tudo.

## Créditos das imagens

As fotos dos destinos e atrações vêm do
[Wikimedia Commons](https://commons.wikimedia.org), sob licenças livres.
