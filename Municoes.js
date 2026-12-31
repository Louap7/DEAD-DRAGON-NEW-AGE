window.ST0_CATALOGO = window.ST0_CATALOGO || {};
ST0_CATALOGO.municoes.push(
...[

// ==========================
//   MUNIÇÕES BALÍSTICAS
// ==========================

{
    id:"mun_pistola",

    nome:"Munição de Pistola",

    categoria:"municoes",
    subcategoria:"balisticas",

    tipoMunicao:"pistola",
    calibre:"9mm",

    quantidade:30,

    preco:20,

    peso:0.4
},

{
    id:"mun_revolver",

    nome:"Munição de Revólver",

    categoria:"municoes",
    subcategoria:"balisticas",

    tipoMunicao:"revolver",
    calibre:"Revólver",

    quantidade:30,

    preco:25,

    peso:0.5
},

{
    id:"mun_smg",

    nome:"Munição de SMG",

    categoria:"municoes",
    subcategoria:"balisticas",

    tipoMunicao:"smg",
    calibre:"9mm",

    quantidade:30,

    preco:25,

    peso:0.5
},

{
    id:"mun_rifle",

    nome:"Munição de Rifle",

    categoria:"municoes",
    subcategoria:"balisticas",

    tipoMunicao:"rifle",
    calibre:"7.62mm",

    quantidade:30,

    preco:35,

    peso:0.7
},

{
    id:"mun_escopeta",

    nome:"Cartuchos",

    categoria:"municoes",
    subcategoria:"balisticas",

    tipoMunicao:"escopeta",
    calibre:"Calibre 12",

    quantidade:12,

    preco:25,

    peso:0.8
},

{
    id:"mun_sniper",

    nome:"Munição de Precisão",

    categoria:"municoes",
    subcategoria:"balisticas",

    tipoMunicao:"precisao",
    calibre:".338",

    quantidade:10,

    preco:40,

    peso:0.5
},


// ==========================
//        FLECHAS
// ==========================

{
    id:"mun_flecha_comum",

    nome:"Flechas Comuns",

    categoria:"municoes",
    subcategoria:"flechas",

    tipoMunicao:"arco",

    tipoFlecha:"comum",

    calibre:"Flechas",

    quantidade:10,

    preco:25,

    peso:0.5
},


// ==========================
//     MUNIÇÕES PESADAS
// ==========================

{
    id:"mun_pesada",

    nome:"Munição Pesada",

    categoria:"municoes",
    subcategoria:"pesadas",

    tipoMunicao:"pesada",

    calibre:"12.7mm",

    quantidade:100,

    preco:50,

    peso:1
},

{
    id:"granada",

    nome:"Granadas",

    categoria:"municoes",
    subcategoria:"pesadas",

    tipoMunicao:"granada",

    tipoCarga:"granada",

    calibre:"40mm",

    quantidade:6,

    preco:120,

    peso:1.8
},

{
    id:"missil",

    nome:"Mísseis",

    categoria:"municoes",
    subcategoria:"pesadas",

    tipoMunicao:"missil",

    tipoCarga:"missil",

    calibre:"AT",

    quantidade:2,

    preco:250,

    peso:7
}

]
);
ST0_CATALOGO.municoes.push(
...[

// ==========================
//     MUNIÇÕES ESPECIAIS
// ==========================

{
    id:"municao_incendiaria",

    categoria:"municoes",
    subcategoria:"especial",

    nome:"Munição Incendiária",

    tipoMunicao:"balistica",

    calibre:"Universal",

    quantidade:30,

    peso:0.2,

    preco:300,

    patente:"experiente",

    traco:"Incendiária",

    efeito:"Cada acerto aplica 1 Carga de Combustão. Ao atingir 3 Cargas, o alvo fica Incendiado e todas as Cargas são removidas.",

    descricao:"Projéteis com núcleo termorreagente que liberam compostos incendiários no impacto. Embora cada disparo cause pouco efeito isoladamente, impactos consecutivos elevam rapidamente a temperatura do alvo até iniciar uma combustão."
},

{
    id:"municao_perfurante",

    categoria:"municoes",
    subcategoria:"especial",

    nome:"Munição Perfurante",

    tipoMunicao:"balistica",

    calibre:"Universal",

    quantidade:30,

    peso:0.25,

    preco:350,

    patente:"experiente",

    traco:"Perfurante",

    efeito:"Ignora 2 pontos de Armadura do alvo.",

    descricao:"Projéteis desenvolvidos com ligas de alta densidade e pontas reforçadas para atravessar blindagens, proteções táticas e materiais resistentes."
},

{
    id:"municao_explosiva",

    categoria:"municoes",
    subcategoria:"especial",

    nome:"Munição Explosiva",

    tipoMunicao:"balistica",

    calibre:"Universal",

    quantidade:20,

    peso:0.35,

    preco:500,

    patente:"veterano",

    traco:"Explosiva",

    efeito:"Ao acertar, causa uma explosão secundária de 1 metro, causando 1d6 de dano adicional aos alvos próximos.",

    descricao:"Projéteis equipados com pequenas cargas explosivas ativadas pelo impacto. Usados contra grupos de inimigos ou alvos protegidos."
},

{
    id:"municao_emp",

    categoria:"municoes",
    subcategoria:"especial",

    nome:"Munição EMP",

    tipoMunicao:"balistica",

    calibre:"Universal",

    quantidade:20,

    peso:0.3,

    preco:600,

    patente:"veterano",

    traco:"EMP",

    efeito:"Alvos tecnológicos atingidos fazem teste de Vigor. Falha causa -2 em ações envolvendo sistemas eletrônicos por 1 rodada.",

    descricao:"Projéteis contendo emissores de pulso eletromagnético miniaturizados. Criados para combater drones, androides e equipamentos tecnológicos."
},

{
    id:"municao_criogenica",

    categoria:"municoes",
    subcategoria:"especial",

    nome:"Munição Criogênica",

    tipoMunicao:"balistica",

    calibre:"Universal",

    quantidade:20,

    peso:0.3,

    preco:450,

    patente:"veterano",

    traco:"Criogênica",

    efeito:"Aplica 1 Carga de Resfriamento. Cada carga reduz o Movimento em 1. Ao atingir 3 Cargas, o alvo fica Imobilizado por 1 rodada.",

    descricao:"Projéteis contendo agentes criogênicos de expansão rápida utilizados para contenção de ameaças."
},

{
    id:"municao_corrosiva",

    categoria:"municoes",
    subcategoria:"especial",

    nome:"Munição Corrosiva",

    tipoMunicao:"balistica",

    calibre:"Universal",

    quantidade:20,

    peso:0.25,

    preco:400,

    patente:"experiente",

    traco:"Corrosiva",

    efeito:"Reduz a Armadura do alvo em 1 ponto por 3 rodadas.",

    descricao:"Projéteis com compostos químicos reativos capazes de enfraquecer blindagens e estruturas após o impacto."
},

{
    id:"municao_fragmentacao",

    categoria:"municoes",
    subcategoria:"especial",

    nome:"Munição de Fragmentação",

    tipoMunicao:"balistica",

    calibre:"Universal",

    quantidade:20,

    peso:0.35,

    preco:550,

    patente:"veterano",

    traco:"Fragmentação",

    efeito:"Ao acertar, causa 1d6 de dano adicional contra alvos adjacentes ao alvo principal.",

    descricao:"Projéteis projetados para romper sua estrutura interna no impacto, espalhando fragmentos metálicos de alta velocidade."
},

{
    id:"municao_rastreadora",

    categoria:"municoes",
    subcategoria:"especial",

    nome:"Munição Rastreadora",

    tipoMunicao:"balistica",

    calibre:"Universal",

    quantidade:15,

    peso:0.2,

    preco:700,

    patente:"veterano",

    traco:"Rastreadora",

    efeito:"O alvo atingido fica marcado por 1 hora e pode ser localizado por sistemas compatíveis.",

    descricao:"Projéteis equipados com microtransmissores e sensores de identificação usados por equipes de perseguição e captura."
},

{
    id:"municao_anomala",

    categoria:"municoes",
    subcategoria:"especial",

    nome:"Munição Anômala",

    tipoMunicao:"balistica",

    calibre:"Universal",

    quantidade:10,

    peso:0.25,

    preco:1500,

    patente:"elite",

    traco:"Anômala",

    efeito:"Ao acertar, role 1d4 para determinar o efeito anômalo: 1-Fogo, 2-Gelo, 3-Energia, 4-Impacto. O efeito causa +2 de dano.",

    descricao:"Munição experimental criada a partir de tecnologia derivada do material energético encontrado no fragmento espacial. Extremamente rara e instável."
}

]
);
ST0_CATALOGO.municoes.push(
...[

// ==========================
//          FLECHAS
// ==========================

{
    id:"flecha_perfurante",

    categoria:"municoes",
    subcategoria:"flechas",

    nome:"Flechas Perfurantes",

    tipoMunicao:"arco",

    tipoFlecha:"perfurante",

    calibre:"Flechas",

    quantidade:10,

    peso:0.6,

    preco:120,

    patente:"experiente",

    traco:"Perfurante",

    efeito:"Ignora 2 pontos de Armadura do alvo.",

    descricao:"Flechas equipadas com pontas reforçadas de alta densidade. Desenvolvidas para atravessar armaduras leves e materiais resistentes."
},

{
    id:"flecha_explosiva",

    categoria:"municoes",
    subcategoria:"flechas",

    nome:"Flechas Explosivas",

    tipoMunicao:"arco",

    tipoFlecha:"explosiva",

    calibre:"Flechas",

    quantidade:5,

    peso:0.8,

    preco:250,

    patente:"veterano",

    traco:"Explosiva",

    efeito:"Ao atingir o alvo, causa uma explosão de 1 metro causando +1d6 de dano adicional.",

    descricao:"Flechas equipadas com pequenas cargas explosivas ativadas pelo impacto. Utilizadas para atingir múltiplos inimigos ou criar aberturas."
},

{
    id:"flecha_incendiaria",

    categoria:"municoes",
    subcategoria:"flechas",

    nome:"Flechas Incendiárias",

    tipoMunicao:"arco",

    tipoFlecha:"incendiaria",

    calibre:"Flechas",

    quantidade:10,

    peso:0.7,

    preco:180,

    patente:"experiente",

    traco:"Incendiária",

    efeito:"Ao acertar, aplica 1 Carga de Combustão. Ao atingir 3 Cargas, o alvo fica Incendiado.",

    descricao:"Flechas tratadas com compostos inflamáveis capazes de iniciar combustão após impactos consecutivos."
},

{
    id:"flecha_emp",

    categoria:"municoes",
    subcategoria:"flechas",

    nome:"Flechas EMP",

    tipoMunicao:"arco",

    tipoFlecha:"emp",

    calibre:"Flechas",

    quantidade:5,

    peso:0.7,

    preco:300,

    patente:"veterano",

    traco:"EMP",

    efeito:"Contra drones e equipamentos eletrônicos, causa uma penalidade de -2 em ações por 1 rodada.",

    descricao:"Flechas equipadas com pequenos emissores eletromagnéticos desenvolvidas para caçadores de ameaças tecnológicas."
},

{
    id:"flecha_adesiva",

    categoria:"municoes",
    subcategoria:"flechas",

    nome:"Flechas Adesivas",

    tipoMunicao:"arco",

    tipoFlecha:"adesiva",

    calibre:"Flechas",

    quantidade:10,

    peso:0.6,

    preco:150,

    patente:"experiente",

    traco:"Contenção",

    efeito:"Ao acertar, reduz o Movimento do alvo em 2 por 1 rodada.",

    descricao:"Flechas equipadas com compostos de alta aderência usadas para captura e contenção de alvos."
},

{
    id:"flecha_sonora",

    categoria:"municoes",
    subcategoria:"flechas",

    nome:"Flechas Sonoras",

    tipoMunicao:"arco",

    tipoFlecha:"sonora",

    calibre:"Flechas",

    quantidade:5,

    peso:0.6,

    preco:250,

    patente:"veterano",

    traco:"Sônica",

    efeito:"Ao atingir uma área ou alvo, causa desorientação. O alvo sofre -2 em testes de Percepção por 1 rodada.",

    descricao:"Flechas equipadas com dispositivos acústicos de alta intensidade usadas para distração e controle."
},

{
    id:"flecha_rastreadora",

    categoria:"municoes",
    subcategoria:"flechas",

    nome:"Flechas Rastreadoras",

    tipoMunicao:"arco",

    tipoFlecha:"rastreadora",

    calibre:"Flechas",

    quantidade:10,

    peso:0.5,

    preco:350,

    patente:"veterano",

    traco:"Rastreadora",

    efeito:"O alvo atingido recebe um marcador de rastreamento por até 24 horas.",

    descricao:"Flechas equipadas com microtransmissores utilizadas em operações de perseguição e reconhecimento."
},

{
    id:"flecha_criogenica",

    categoria:"municoes",
    subcategoria:"flechas",

    nome:"Flechas Criogênicas",

    tipoMunicao:"arco",

    tipoFlecha:"criogenica",

    calibre:"Flechas",

    quantidade:5,

    peso:0.7,

    preco:400,

    patente:"veterano",

    traco:"Criogênica",

    efeito:"Reduz o Movimento do alvo em 2 por 1 rodada.",

    descricao:"Flechas contendo agentes criogênicos capazes de reduzir rapidamente a temperatura do alvo."
},

{
    id:"flecha_corrosiva",

    categoria:"municoes",
    subcategoria:"flechas",

    nome:"Flechas Corrosivas",

    tipoMunicao:"arco",

    tipoFlecha:"corrosiva",

    calibre:"Flechas",

    quantidade:5,

    peso:0.6,

    preco:350,

    patente:"veterano",

    traco:"Corrosiva",

    efeito:"Reduz a Armadura do alvo em 1 ponto por 3 rodadas.",

    descricao:"Flechas equipadas com compostos corrosivos capazes de enfraquecer proteções e materiais resistentes."
},

{
    id:"flecha_anomala",

    categoria:"municoes",
    subcategoria:"flechas",

    nome:"Flechas Anômalas",

    tipoMunicao:"arco",

    tipoFlecha:"anomala",

    calibre:"Flechas",

    quantidade:3,

    peso:0.8,

    preco:1000,

    patente:"elite",

    traco:"Anômala",

    efeito:"Ao acertar, causa +1d6 de dano adicional de tipo variável determinado pelo mestre.",

    descricao:"Flechas experimentais criadas com fragmentos de energia anômala. Extremamente raras e instáveis."
}

]
);

// ==========================
//     MUNIÇÕES PESADAS
// ==========================
ST0_CATALOGO.municoes.push(
...[

{
id:"granada_explosiva",
categoria:"municoes",
subcategoria:"pesadas",
nome:"Granada Explosiva",
tipoMunicao:"granada",
calibre:"Explosiva",
quantidade:5,
peso:0.4,
preco:200,
patente:"EXPERIENTE",
traco:"Explosiva",
efeito:"Explosão em área de 3 metros. Causa 3d6 de dano em todos os alvos atingidos. Alvos na área podem realizar teste de Agilidade para reduzir o dano pela metade.",
descricao:"Granada militar padrão equipada com carga explosiva de fragmentação. Utilizada para eliminar grupos de inimigos e romper posições defensivas."
},

{
id:"granada_incendiaria",
categoria:"municoes",
subcategoria:"pesadas",
nome:"Granada Incendiária",
tipoMunicao:"granada",
calibre:"Incendiária",
quantidade:5,
peso:0.5,
preco:300,
patente:"EXPERIENTE",
traco:"Incendiária",
efeito:"Cria uma área de fogo de 2 metros por 3 rodadas. Criaturas na área sofrem 2d6 de dano e podem ficar Incendiadas.",
descricao:"Granada equipada com compostos inflamáveis de alta temperatura desenvolvida para negar áreas e impedir avanço inimigo."
},

{
id:"granada_emp",
categoria:"municoes",
subcategoria:"pesadas",
nome:"Granada EMP",
tipoMunicao:"granada",
calibre:"EMP",
quantidade:3,
peso:0.5,
preco:500,
patente:"VETERANO",
traco:"EMP",
efeito:"Sistemas eletrônicos atingidos fazem teste de Vigor. Falha causa a condição Incapacitado por 1 rodada.",
descricao:"Granada tecnológica criada para neutralizar drones, androides e equipamentos automatizados."
},

{
id:"foguete_explosivo",
categoria:"municoes",
subcategoria:"pesadas",
nome:"Foguete Explosivo",
tipoMunicao:"foguete",
calibre:"Explosivo",
quantidade:3,
peso:2,
preco:800,
patente:"VETERANO",
traco:"Explosiva",
efeito:"Explosão em área de 5 metros. Causa 4d8 de dano contra todos os alvos atingidos.",
descricao:"Foguete portátil equipado com carga explosiva de grande impacto para ataques contra grupos e posições fortificadas."
},

{
id:"foguete_perfurante",
categoria:"municoes",
subcategoria:"pesadas",
nome:"Foguete Perfurante",
tipoMunicao:"foguete",
calibre:"Antiblindagem",
quantidade:2,
peso:2.5,
preco:1200,
patente:"ELITE",
traco:"Perfurante",
efeito:"Ignora 4 pontos de Armadura e causa dano dobrado contra veículos, estruturas e alvos fortificados.",
descricao:"Foguete equipado com ponta de penetração reforçada desenvolvido para atravessar blindagens pesadas."
},

{
id:"missil_guiado",
categoria:"municoes",
subcategoria:"pesadas",
nome:"Míssil Guiado",
tipoMunicao:"missil",
tipoCarga:"missil",
calibre:"Guiado",
quantidade:1,
peso:8,
preco:3000,
patente:"ELITE",
traco:"Guiado",
efeito:"Recebe +2 no teste de ataque contra alvos rastreados e ignora penalidades por distância.",
descricao:"Míssil avançado equipado com sensores e sistema de correção de trajetória para atingir alvos móveis."
},

{
id:"missil_antiveiculo",
categoria:"municoes",
subcategoria:"pesadas",
nome:"Míssil Antiveículo",
tipoMunicao:"missil",
tipoCarga:"missil",
calibre:"Antiblindagem",
quantidade:1,
peso:10,
preco:5000,
patente:"ELITE",
traco:"Antiveículo",
efeito:"Ignora 8 pontos de Armadura e causa dano dobrado contra veículos e estruturas.",
descricao:"Munição pesada criada para destruir veículos militares e alvos fortemente protegidos."
},

{
id:"carga_demolicao",
categoria:"municoes",
subcategoria:"pesadas",
nome:"Carga de Demolição",
tipoMunicao:"explosivo",
tipoCarga:"explosivo",
calibre:"Demolição",
quantidade:2,
peso:5,
preco:1500,
patente:"VETERANO",
traco:"Demolição",
efeito:"Causa 5d10 de dano contra estruturas e ignora 10 pontos de resistência de objetos.",
descricao:"Explosivo militar usado para destruir portas reforçadas, veículos inutilizados e estruturas defensivas."
}

]
);