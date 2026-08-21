// seed.js
// Cria as tabelas e popula o banco com os dados iniciais.
//
// Rode com: npm run seed
//
// ATENÇÃO: este script apaga as tabelas antes de recriar (ver schema.sql).
// Ou seja, ele zera os dados e insere tudo de novo do zero.
//
// Deixar os dados aqui, versionados no Git, é proposital: se o banco cair
// ou for recriado, basta rodar este comando para ter tudo de volta.

const fs = require("fs");
const path = require("path");
const pool = require("./db");

// Observação sobre as coordenadas: são aproximadas, suficientes para
// posicionar o marcador no mapa, mas não são medições precisas.
// As fotos vêm do Wikimedia Commons (licença livre).

const destinos = [
  {
    id: 1,
    name: "São Luís",
    description:
      "Capital do Maranhão, conhecida pelo seu centro histórico com casarões coloniais revestidos de azulejos portugueses, reconhecido como Patrimônio Mundial pela UNESCO.",
    location: "São Luís, Maranhão",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Travessa_Couto_Fernandes_60_Centro_S%C3%A3o_Lu%C3%ADs_2025-6016_%28pcorr%2C_crop%29.jpg/960px-Travessa_Couto_Fernandes_60_Centro_S%C3%A3o_Lu%C3%ADs_2025-6016_%28pcorr%2C_crop%29.jpg",
    latitude: -2.5307,
    longitude: -44.3068,
  },
  {
    id: 2,
    name: "Barreirinhas",
    description:
      "Principal porta de entrada para o Parque Nacional dos Lençóis Maranhenses, famoso pelas dunas de areia branca que formam lagoas de água doce no período das chuvas.",
    location: "Barreirinhas, Maranhão",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Len%C3%A7%C3%B3is_Maranhenses_2018.jpg/960px-Len%C3%A7%C3%B3is_Maranhenses_2018.jpg",
    latitude: -2.7519,
    longitude: -42.8258,
  },
  {
    id: 3,
    name: "Alcântara",
    description:
      "Cidade histórica em frente à baía de São Marcos, com ruínas coloniais preservadas e o centro de lançamento de foguetes da Força Aérea Brasileira.",
    location: "Alcântara, Maranhão",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Igreja_dos_Jesuitas_Alcantara_Maranhao.jpg/960px-Igreja_dos_Jesuitas_Alcantara_Maranhao.jpg",
    latitude: -2.4064,
    longitude: -44.4158,
  },
  {
    id: 4,
    name: "Carolina",
    description:
      "Cidade no sul do estado que dá acesso ao Parque Nacional da Chapada das Mesas, região de cachoeiras, cânions e formações rochosas em forma de mesa.",
    location: "Carolina, Maranhão",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/C%C3%A2nion_do_Santu%C3%A1rio_em_Pedra_Ca%C3%ADda_-_Carolina-MA.jpg/960px-C%C3%A2nion_do_Santu%C3%A1rio_em_Pedra_Ca%C3%ADda_-_Carolina-MA.jpg",
    latitude: -7.335,
    longitude: -47.4658,
  },
  {
    id: 5,
    name: "Tutóia",
    description:
      "Município no litoral leste do Maranhão, ponto de partida para passeios pelo Delta do Parnaíba, região de manguezais e ilhas entre o Maranhão e o Piauí.",
    location: "Tutóia, Maranhão",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/ChicoRasta_Melancieiras_DeltaDoParnaiba_Parnaiba_PI.jpg/960px-ChicoRasta_Melancieiras_DeltaDoParnaiba_Parnaiba_PI.jpg",
    latitude: -2.7619,
    longitude: -42.2744,
  },
];

const atracoes = [
  // ---------- São Luís (destino 1) ----------
  {
    id: 1,
    name: "Palácio dos Leões",
    type: "Histórico",
    description:
      "Sede do governo do estado do Maranhão, construído sobre um antigo forte francês. Reúne mobiliário e obras de arte dos séculos XVIII e XIX.",
    tips: "A visitação costuma acontecer em dias específicos da semana. Confirme os horários antes de ir.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Mar2024._S%C3%A3o_Lu%C3%ADs%2C_Maranh%C3%A3o._Pal%C3%A1cio_dos_Le%C3%B5es_03.jpg/960px-Mar2024._S%C3%A3o_Lu%C3%ADs%2C_Maranh%C3%A3o._Pal%C3%A1cio_dos_Le%C3%B5es_03.jpg",
    destination_id: 1,
    latitude: -2.5285,
    longitude: -44.3059,
  },
  {
    id: 2,
    name: "Teatro Arthur Azevedo",
    type: "Cultural",
    description:
      "Um dos teatros mais antigos ainda em funcionamento no Brasil, inaugurado no século XIX. Mantém a programação cultural ativa até hoje.",
    tips: "Vale conferir a programação do mês: assistir a um espetáculo é a melhor forma de conhecer o espaço.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Teatro_Artur_Azevedo%2C_S%C3%A3o_Lu%C3%ADs%2C_facade.jpg/960px-Teatro_Artur_Azevedo%2C_S%C3%A3o_Lu%C3%ADs%2C_facade.jpg",
    destination_id: 1,
    latitude: -2.5297,
    longitude: -44.304,
  },
  {
    id: 3,
    name: "Catedral da Sé",
    type: "Religioso",
    description:
      "Igreja histórica localizada no centro de São Luís, próxima ao Palácio dos Leões, com interior em estilo neoclássico.",
    tips: "Fica no mesmo quarteirão do Palácio dos Leões, dá para visitar os dois na mesma caminhada.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/DouglasJunior_Catedral_da_S%C3%A9_S%C3%A3o_Luis_MA_%2840823313782%29.jpg/960px-DouglasJunior_Catedral_da_S%C3%A9_S%C3%A3o_Luis_MA_%2840823313782%29.jpg",
    destination_id: 1,
    latitude: -2.529,
    longitude: -44.3053,
  },
  {
    id: 4,
    name: "Praia do Calhau",
    type: "Praia",
    description:
      "Uma das praias mais movimentadas de São Luís, com orla urbanizada, quiosques e boa estrutura para quem quer passar o dia.",
    tips: "A maré na região varia bastante ao longo do dia. Consulte a tábua de marés para aproveitar melhor.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/DouglasJunior_Praia_do_Calhau_S%C3%A3o_Luis_MA_%2825992414547%29.jpg/960px-DouglasJunior_Praia_do_Calhau_S%C3%A3o_Luis_MA_%2825992414547%29.jpg",
    destination_id: 1,
    latitude: -2.4869,
    longitude: -44.2394,
  },

  // ---------- Barreirinhas / Lençóis Maranhenses (destino 2) ----------
  {
    id: 5,
    name: "Lagoa Azul",
    type: "Natureza",
    description:
      "Uma das lagoas mais visitadas dos Lençóis Maranhenses, cercada por dunas de areia branca e com água de tom azul-esverdeado.",
    tips: "As lagoas se formam com as chuvas: o período de maior volume de água costuma ser entre junho e setembro.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Mar2024._Len%C3%A7%C3%B3is_Maranhenses%2C_Maranh%C3%A3o%2C_Brazil_Lencois._Lagoa_Azul_starting_point_06.jpg/960px-Mar2024._Len%C3%A7%C3%B3is_Maranhenses%2C_Maranh%C3%A3o%2C_Brazil_Lencois._Lagoa_Azul_starting_point_06.jpg",
    destination_id: 2,
    latitude: -2.4856,
    longitude: -43.1281,
  },
  {
    id: 6,
    name: "Lagoa Bonita",
    type: "Natureza",
    description:
      "Circuito de lagoas conhecido pela duna alta na entrada, de onde se tem uma vista ampla do campo de dunas do parque.",
    tips: "A subida da duna é puxada, mas o pôr do sol visto lá de cima compensa o esforço.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Len%C3%A7%C3%B3is_Maranhenses_Roberto_Silva_20.jpg/960px-Len%C3%A7%C3%B3is_Maranhenses_Roberto_Silva_20.jpg",
    destination_id: 2,
    latitude: -2.5758,
    longitude: -42.9436,
  },
  {
    id: 7,
    name: "Rio Preguiças",
    type: "Natureza",
    description:
      "Rio que corta a região de Barreirinhas até o mar, principal via dos passeios de lancha que ligam os povoados e os pequenos lençóis.",
    tips: "O passeio de lancha costuma incluir várias paradas. Leve protetor solar e água.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/%C3%81rea_de_Prote%C3%A7%C3%A3o_Ambiental_da_Foz_do_Rio_das_Pregui%C3%A7as_-_Pequenos_Len%C3%A7%C3%B3is_-_Regi%C3%A3o_Lagunar_Adjacente_-_Elcio_Omar_Diniz_Junior_%2801%29.jpg/960px-%C3%81rea_de_Prote%C3%A7%C3%A3o_Ambiental_da_Foz_do_Rio_das_Pregui%C3%A7as_-_Pequenos_Len%C3%A7%C3%B3is_-_Regi%C3%A3o_Lagunar_Adjacente_-_Elcio_Omar_Diniz_Junior_%2801%29.jpg",
    destination_id: 2,
    latitude: -2.6839,
    longitude: -42.7431,
  },
  {
    id: 8,
    name: "Farol de Mandacaru",
    type: "Mirante",
    description:
      "Farol localizado no povoado de Mandacaru, às margens do Rio Preguiças. Do alto se vê o encontro do rio com o oceano e os pequenos lençóis.",
    tips: "São muitos degraus até o topo, mas a vista panorâmica é o ponto alto do passeio de lancha.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Brasil_-_Maranh%C3%A3o_-_Barreirinhas_-_Povoado_Mandacaru_-_Farol_Pregui%C3%A7as.JPG/960px-Brasil_-_Maranh%C3%A3o_-_Barreirinhas_-_Povoado_Mandacaru_-_Farol_Pregui%C3%A7as.JPG",
    destination_id: 2,
    latitude: -2.5453,
    longitude: -42.7169,
  },

  // ---------- Alcântara (destino 3) ----------
  {
    id: 9,
    name: "Ruínas da Igreja de São Matias",
    type: "Histórico",
    description:
      "Ruínas de uma igreja do período colonial, com as paredes de pedra preservadas a céu aberto. Um dos cartões-postais da cidade.",
    tips: "A luz do fim da tarde deixa as ruínas ainda mais bonitas para fotografar.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Igreja_de_S%C3%A3o_Matias%2C_-_Alc%C3%A2ntara.jpg/960px-Igreja_de_S%C3%A3o_Matias%2C_-_Alc%C3%A2ntara.jpg",
    destination_id: 3,
    latitude: -2.4083,
    longitude: -44.4147,
  },
  {
    id: 10,
    name: "Pelourinho de Alcântara",
    type: "Histórico",
    description:
      "Marco de pedra na praça central da cidade, um dos poucos pelourinhos originais ainda de pé no Brasil. Testemunha do período escravista.",
    tips: "Fica na praça principal, ao lado das ruínas da igreja.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Pelourinho%2C_Alc%C3%A2ntara%2C_Maranh%C3%A3o.jpg/960px-Pelourinho%2C_Alc%C3%A2ntara%2C_Maranh%C3%A3o.jpg",
    destination_id: 3,
    latitude: -2.408,
    longitude: -44.415,
  },
  {
    id: 11,
    name: "Centro de Lançamento de Alcântara",
    type: "Ciência e Tecnologia",
    description:
      "Base de lançamento de foguetes da Força Aérea Brasileira. Por estar perto da linha do Equador, é uma das localizações mais vantajosas do mundo para lançamentos espaciais.",
    tips: "O acesso é restrito e depende de autorização prévia. Informe-se com antecedência.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Lan%C3%A7amento_do_foguete_brasileiro_de_m%C3%A9dio_porte_VSB-30_V07_da_Base_de_Alc%C3%A2ntara.jpg/960px-Lan%C3%A7amento_do_foguete_brasileiro_de_m%C3%A9dio_porte_VSB-30_V07_da_Base_de_Alc%C3%A2ntara.jpg",
    destination_id: 3,
    latitude: -2.3733,
    longitude: -44.3967,
  },

  // ---------- Carolina / Chapada das Mesas (destino 4) ----------
  {
    id: 12,
    name: "Cachoeira de São Romão",
    type: "Natureza",
    description:
      "Uma das quedas d'água mais conhecidas da Chapada das Mesas, com um paredão largo despejando água numa piscina natural.",
    tips: "O acesso é por estrada de terra. Um veículo mais alto ajuda, principalmente na época de chuva.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Cachoeira_de_Sao_Romao.jpg/960px-Cachoeira_de_Sao_Romao.jpg",
    destination_id: 4,
    latitude: -7.0872,
    longitude: -47.1897,
  },
  {
    id: 13,
    name: "Cachoeira da Prata",
    type: "Natureza",
    description:
      "Cachoeira cercada por vegetação nativa, com poço de água transparente muito procurado para banho.",
    tips: "Leve calçado que possa molhar: parte do caminho é feito dentro da água.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Cachoeira_da_Prata_-_Chapada_das_Mesas_%282234057355%29.jpg/960px-Cachoeira_da_Prata_-_Chapada_das_Mesas_%282234057355%29.jpg",
    destination_id: 4,
    latitude: -7.1439,
    longitude: -47.2472,
  },
  {
    id: 14,
    name: "Morro do Chapéu",
    type: "Mirante",
    description:
      "Formação rochosa isolada que virou símbolo da região de Carolina, com formato que lembra um chapéu visto de longe.",
    tips: "Um dos melhores lugares da região para ver o pôr do sol.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Carolina_Morro_Chapeu.jpg/960px-Carolina_Morro_Chapeu.jpg",
    destination_id: 4,
    latitude: -7.0197,
    longitude: -47.2264,
  },
  {
    id: 15,
    name: "Complexo da Pedra Caída",
    type: "Natureza",
    description:
      "Conjunto de cânions, trilhas e cachoeiras em área particular com estrutura de visitação, incluindo o Cânion do Santuário.",
    tips: "É um complexo com várias trilhas: reserve um dia inteiro para aproveitar com calma.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Pedra_Caida.jpg/960px-Pedra_Caida.jpg",
    destination_id: 4,
    latitude: -6.9878,
    longitude: -47.2703,
  },

  // ---------- Tutóia / Delta do Parnaíba (destino 5) ----------
  {
    id: 16,
    name: "Praia de Tutóia",
    type: "Praia",
    description:
      "Praia de águas calmas na foz do Delta, com dunas ao redor e clima de cidade pequena, bem menos movimentada que as praias da capital.",
    tips: "O trecho de estrada entre Paulino Neves e Tutóia atravessa dunas e é um passeio à parte.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Entre_Paulino_Neves_e_Tut%C3%B3ia_%288349872748%29.jpg/960px-Entre_Paulino_Neves_e_Tut%C3%B3ia_%288349872748%29.jpg",
    destination_id: 5,
    latitude: -2.7619,
    longitude: -42.2744,
  },
  {
    id: 17,
    name: "Delta do Parnaíba",
    type: "Natureza",
    description:
      "Delta em mar aberto formado pelo Rio Parnaíba na divisa do Maranhão com o Piauí, com dezenas de ilhas, manguezais e rica fauna local.",
    tips: "O passeio de barco entre as ilhas é a forma mais comum de conhecer a região.",
    image_url:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/ChicoRasta_Melancieiras_DeltaDoParnaiba_Parnaiba_PI.jpg/960px-ChicoRasta_Melancieiras_DeltaDoParnaiba_Parnaiba_PI.jpg",
    destination_id: 5,
    latitude: -2.7,
    longitude: -42.05,
  },
];

async function popularBanco() {
  try {
    // 1) Cria as tabelas (o schema.sql apaga as antigas antes)
    console.log("Criando as tabelas...");
    const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
    await pool.query(schema);

    // 2) Insere os destinos
    console.log("Inserindo destinos...");
    for (const d of destinos) {
      await pool.query(
        `INSERT INTO destinations (id, name, description, location, image_url, latitude, longitude)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [d.id, d.name, d.description, d.location, d.image_url, d.latitude, d.longitude]
      );
    }

    // 3) Insere as atrações
    console.log("Inserindo atrações...");
    for (const a of atracoes) {
      await pool.query(
        `INSERT INTO attractions (id, name, type, description, tips, image_url, destination_id, latitude, longitude)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [a.id, a.name, a.type, a.description, a.tips, a.image_url, a.destination_id, a.latitude, a.longitude]
      );
    }

    // 4) Ajusta as sequências dos ids.
    // Como inserimos os ids na mão, o contador automático do Postgres
    // continua em 1. Sem esse ajuste, um INSERT futuro sem id tentaria
    // usar o id 1 e daria erro de chave duplicada.
    await pool.query(
      "SELECT setval('destinations_id_seq', (SELECT MAX(id) FROM destinations))"
    );
    await pool.query(
      "SELECT setval('attractions_id_seq', (SELECT MAX(id) FROM attractions))"
    );

    console.log(
      `\nPronto! ${destinos.length} destinos e ${atracoes.length} atrações inseridos.`
    );
  } catch (erro) {
    console.error("Erro ao popular o banco:", erro);
    process.exitCode = 1; // sinaliza falha para quem rodou o comando
  } finally {
    // Fecha as conexões, senão o script fica preso e não encerra.
    await pool.end();
  }
}

popularBanco();
