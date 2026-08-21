-- schema.sql
-- Estrutura das tabelas do banco.
-- Este arquivo é executado pelo seed.js antes de inserir os dados.

-- Apagamos as tabelas antes de criar para poder rodar o seed várias vezes
-- sem dar erro de "tabela já existe".
-- A ordem importa: attractions depende de destinations, então ela sai primeiro.
DROP TABLE IF EXISTS attractions;
DROP TABLE IF EXISTS destinations;

-- Tabela dos destinos (as cidades / regiões turísticas)
CREATE TABLE destinations (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  location TEXT,
  image_url TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tabela das atrações (os pontos turísticos dentro de cada destino)
CREATE TABLE attractions (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT,
  description TEXT,
  tips TEXT,
  image_url TEXT,
  -- A chave estrangeira liga cada atração ao seu destino.
  -- O ON DELETE CASCADE faz com que, ao apagar um destino,
  -- as atrações dele sejam apagadas junto (não sobra dado órfão).
  destination_id INTEGER NOT NULL REFERENCES destinations(id) ON DELETE CASCADE,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Índice para acelerar a busca das atrações por destino,
-- que é exatamente o que a rota /api/attractions faz.
CREATE INDEX idx_attractions_destination_id ON attractions(destination_id);
