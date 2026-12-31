window.ST0_PROTOCOLOS = window.ST0_PROTOCOLOS || {
  assalto: [],
  defesa: [],
  mobilidade: [],
  controle: [],
  tecnologia: [],
  mentais:[],
  evolucao: [],
  mistico: [],
  anomalias: []
};

// ==================================================
// Assalto
// ==================================================
window.ST0_PROTOCOLOS.assalto.push(
// ==================================================
// Banshee
// ==================================================
/* ==================================================
================== BANSHEE ===========================
================================================== */

{
id:"banshee",
nome:"Banshee",
imagem:"assalto/banshee.png",
tipo:"PROTOCOLO MAIOR",
categoria:"ASSALTO",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"SOM • ESPÍRITO • ÁREA • INSTANTÂNEO",
descricao:"Manipula frequências sonoras anômalas capazes de romper matéria, atravessar defesas e transformar o campo de batalha em uma zona de destruição acústica.",

dossie:{
risco:"ALTO",
origem:"Anomalia sonora de alta densidade vibracional.",
registro:"As ondas emitidas por este protocolo não dependem de propagação sonora convencional, permitindo atravessar materiais e causar danos internos antes mesmo da ruptura estrutural.",
observacoes:[
"Altamente eficaz contra grandes grupos.",
"Pode destruir estruturas e equipamentos frágeis.",
"Utilização prolongada pode causar danos colaterais ao ambiente."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Ressonância",
descricao:"Aprende a gerar vibrações sonoras concentradas e pulsos de impacto.",
bonus:[
"Ataques sônicos básicos.",
"Pequenas ondas de choque.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Frequência Destrutiva",
descricao:"Amplia o alcance e a intensidade das ondas sonoras.",
bonus:[
"Explosões acústicas.",
"Danos estruturais elevados.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Sinfonia do Caos",
descricao:"Controla múltiplas frequências simultaneamente.",
bonus:[
"Grandes áreas de destruição.",
"Ondas persistentes.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Réquiem",
descricao:"Atinge o ápice da manipulação sonora anômala.",
bonus:[
"Devastação em larga escala.",
"Colapso estrutural massivo.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"ressonancia",
grau:1,
nome:"Ressonância",
tipo:"Ação",
pp:1,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Concentra uma onda sonora em um único alvo.",
efeitos:[
"Causa 2d6 de dano sônico.",
"Ignora metade da Cobertura.",
"Pode destruir objetos frágeis."
]
},

{
id:"eco_reverso",
grau:1,
nome:"Eco Reverso",
tipo:"Ação",
pp:2,
alcance:"Cone",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Libera um pulso de baixa frequência que desorienta todos à frente.",
efeitos:[
"Causa 2d6 de dano sônico.",
"Falha na resistência deixa o alvo Abalado.",
"Afeta todas as criaturas no cone."
]
},

{
id:"pulso_subsonico",
grau:1,
nome:"Pulso Subsônico",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Uma vibração invisível atravessa obstáculos antes de atingir o alvo.",
efeitos:[
"Causa 3d6 de dano.",
"Ignora Cobertura Leve.",
"Escudos energéticos não recebem bônus contra este ataque."
]
},

{
id:"grito_da_banshee",
grau:2,
nome:"Grito da Banshee",
tipo:"Ação",
pp:3,
alcance:"Cone Grande",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Um grito anômalo destrói tudo à frente.",
efeitos:[
"Causa 4d6 de dano sônico.",
"Falha na resistência deixa o alvo Abalado.",
"Objetos frágeis são destruídos automaticamente."
]
},

{
id:"frequencia_de_ruptura",
grau:2,
nome:"Frequência de Ruptura",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Encontra a frequência exata para romper qualquer estrutura.",
efeitos:[
"Causa 4d6 de dano.",
"Ignora Armadura Natural.",
"Contra estruturas causa +2d6 de dano."
]
},

{
id:"onda_de_choque",
grau:2,
nome:"Onda de Choque",
tipo:"Ação",
pp:3,
alcance:"Área Média",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Uma explosão sonora empurra tudo ao redor.",
efeitos:[
"Causa 3d6 de dano.",
"Falha na resistência derruba o alvo.",
"Empurra criaturas 2\"."
]
},
{
id:"sinfonia_da_destruicao",
grau:3,
nome:"Sinfonia da Destruição",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Diversas frequências sonoras convergem simultaneamente sobre toda a área.",
efeitos:[
"Causa 5d6 de dano sônico.",
"Falha na resistência deixa o alvo Abalado.",
"Objetos frágeis na área são destruídos."
]
},

{
id:"implosao_acustica",
grau:3,
nome:"Implosão Acústica",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Comprime violentamente as vibrações internas do alvo antes de liberá-las.",
efeitos:[
"Causa 6d6 de dano.",
"Ignora Armadura.",
"Se causar Ferimento, o alvo fica Abalado."
]
},

{
id:"tempestade_de_eco",
grau:3,
nome:"Tempestade de Eco",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Ondas sonoras permanecem reverberando continuamente pela área.",
efeitos:[
"Cria uma Área Grande.",
"Quem entrar ou iniciar o turno sofre 3d6 de dano.",
"A área permanece por 3 rodadas."
]
},

{
id:"silencio_absoluto",
grau:4,
nome:"Silêncio Absoluto",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Toda vibração sonora da região desaparece antes de um colapso acústico devastador.",
efeitos:[
"Causa 5d6 de dano ao ser ativado.",
"Falha na resistência deixa o alvo Abalado.",
"A área impede comunicação sonora enquanto durar."
]
},

{
id:"colapso_harmonico",
grau:4,
nome:"Colapso Harmônico",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"As frequências naturais do alvo entram em colapso simultaneamente.",
efeitos:[
"Causa 7d6 de dano.",
"Ignora Armadura.",
"Se eliminar o alvo, criaturas adjacentes sofrem 3d6 de dano."
]
},

{
id:"requiem_da_banshee",
grau:4,
nome:"Réquiem da Banshee",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"A técnica máxima do protocolo libera uma frequência anômala capaz de devastar completamente o campo de batalha.",
efeitos:[
"Causa 8d6 de dano sônico.",
"Ignora Armadura e Cobertura.",
"Falha na resistência deixa o alvo Abalado e Caído."
]
}

]

},
/* ==================================================
==================== C4 ==============================
================================================== */

{
id:"c4",
nome:"C4",
imagem:"assalto/c4.png",
tipo:"PROTOCOLO MAIOR",
categoria:"ASSALTO",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"EXPLOSÃO • ESPÍRITO • ÁREA • INSTANTÂNEO",
descricao:"Materializa explosivos anômalos capazes de aderir a qualquer superfície, demolir estruturas e transformar o terreno em um campo minado.",

dossie:{
risco:"ALTO",
origem:"Energia anômala convertida em compostos explosivos instáveis.",
registro:"As cargas permanecem completamente inertes até receberem um comando do usuário ou terem sua condição de ativação atendida.",
observacoes:[
"Especialista em demolição e controle de terreno.",
"As cargas não detonam umas às outras, exceto quando especificado.",
"Extremamente eficiente contra veículos e estruturas."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Demolição Tática",
descricao:"Aprende a criar pequenas cargas explosivas e armadilhas simples.",
bonus:[
"Explosivos básicos.",
"Armadilhas de curto alcance.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Campo Explosivo",
descricao:"As cargas tornam-se maiores e mais destrutivas.",
bonus:[
"Detonações em cadeia.",
"Maior controle de área.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Demolição Pesada",
descricao:"Explosivos capazes de destruir grandes estruturas.",
bonus:[
"Bombardeios localizados.",
"Campos minados.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Aniquilação",
descricao:"Atinge o ápice da manipulação explosiva anômala.",
bonus:[
"Explosões catastróficas.",
"Destruição em massa.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"carga_tatica",
grau:1,
nome:"Carga Tática",
tipo:"Ação",
pp:1,
alcance:"INT",
duracao:"Cena",
teste:"Espírito",
resistencia:"",
descricao:"Cria uma carga explosiva aderente que pode ser detonada remotamente.",
efeitos:[
"Crie uma carga explosiva em uma superfície visível.",
"A carga causa 2d6 de dano em Área Pequena.",
"Detonar uma carga é uma Ação Livre."
]
},

{
id:"mina_de_proximidade",
grau:1,
nome:"Mina de Proximidade",
tipo:"Ação",
pp:2,
alcance:"Adjacente",
duracao:"Cena",
teste:"Espírito",
resistencia:"",
descricao:"Instala uma mina invisível que explode quando alguém se aproxima.",
efeitos:[
"Causa 2d6 de dano.",
"A primeira criatura que entrar na área ativa a explosão.",
"A mina é destruída após detonar."
]
},

{
id:"impacto_controlado",
grau:1,
nome:"Impacto Controlado",
tipo:"Ação",
pp:2,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Concentra toda a explosão em um único ponto.",
efeitos:[
"Causa 3d6 de dano explosivo.",
"Ignora Cobertura Leve.",
"Empurra o alvo 1\"."
]
},

{
id:"demolicao",
grau:2,
nome:"Demolição",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Uma carga especializada em destruir obstáculos e blindagens.",
efeitos:[
"Causa 4d6 de dano.",
"Contra estruturas causa +2d6 de dano.",
"Ignora Armadura de objetos."
]
},

{
id:"detonacao_em_cadeia",
grau:2,
nome:"Detonação em Cadeia",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Todas as cargas criadas pelo usuário explodem simultaneamente.",
efeitos:[
"Detone qualquer quantidade de cargas ativas.",
"Cada carga mantém seu dano normal.",
"As explosões acontecem ao mesmo tempo."
]
},

{
id:"granada_concussiva",
grau:2,
nome:"Granada Concussiva",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Uma explosão de pressão arremessa tudo ao redor.",
efeitos:[
"Causa 3d6 de dano em Área Média.",
"Falha na resistência deixa o alvo Caído.",
"Empurra criaturas 3\"."
]
},
{
id:"campo_minado",
grau:3,
nome:"Campo Minado",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"Cena",
teste:"Espírito",
resistencia:"",
descricao:"Espalha diversas minas explosivas invisíveis por uma ampla área.",
efeitos:[
"Posicione até 5 minas na área.",
"Cada mina causa 3d6 de dano.",
"Cada mina explode apenas uma vez."
]
},

{
id:"bomba_de_pressao",
grau:3,
nome:"Bomba de Pressão",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Uma explosão extremamente comprimida concentra toda sua força em um único alvo.",
efeitos:[
"Causa 6d6 de dano explosivo.",
"Ignora Armadura.",
"Se causar Ferimento, o alvo fica Abalado."
]
},

{
id:"bombardeio_tatico",
grau:3,
nome:"Bombardeio Tático",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Diversas cargas energéticas caem simultaneamente sobre a área escolhida.",
efeitos:[
"Causa 5d6 de dano.",
"Falha na resistência deixa o alvo Caído.",
"Objetos frágeis na área são destruídos."
]
},

{
id:"aniquilacao_controlada",
grau:4,
nome:"Aniquilação Controlada",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Uma gigantesca carga anômala detona devastando completamente a região.",
efeitos:[
"Causa 7d6 de dano explosivo.",
"Ignora Cobertura.",
"Falha na resistência deixa o alvo Caído."
]
},

{
id:"zona_de_demolicao",
grau:4,
nome:"Zona de Demolição",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O terreno permanece instável produzindo explosões sucessivas.",
efeitos:[
"Cria uma Área Grande.",
"Quem entrar ou iniciar o turno sofre 4d6 de dano.",
"A área permanece por 3 rodadas."
]
},

{
id:"juizo_final",
grau:4,
nome:"Juízo Final",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"A técnica máxima do protocolo desencadeia uma reação explosiva em larga escala.",
efeitos:[
"Causa 8d6 de dano explosivo.",
"Ignora Armadura e Cobertura.",
"Falha na resistência deixa o alvo Abalado e Caído."
]
}

]

},
/* ==================================================
=================== FÊNIX ============================
================================================== */

{
id:"fenix",
nome:"Fênix",
imagem:"assalto/fenix.png",
tipo:"PROTOCOLO MAIOR",
categoria:"ASSALTO",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"FOGO • ESPÍRITO • ÁREA • INSTANTÂNEO",
descricao:"Manipula chamas anômalas capazes de consumir matéria, incendiar grandes áreas e transformar calor em poder destrutivo.",

dossie:{
risco:"ALTO",
origem:"Anomalia térmica alimentada por energia anômala de combustão contínua.",
registro:"As chamas geradas por este protocolo permanecem ativas mesmo na ausência de combustível convencional, extinguindo-se apenas quando dissipadas pelo usuário ou após o término do efeito.",
observacoes:[
"Excelente para controle de área.",
"Causa danos contínuos através de queimaduras.",
"Altamente destrutivo em ambientes inflamáveis."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Ignição",
descricao:"Aprende a criar e controlar pequenas chamas anômalas.",
bonus:[
"Ataques ígneos básicos.",
"Incêndios localizados.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Inferno Crescente",
descricao:"As chamas tornam-se mais intensas e difíceis de conter.",
bonus:[
"Grandes colunas de fogo.",
"Controle de terreno.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Incineração",
descricao:"As chamas passam a consumir áreas inteiras.",
bonus:[
"Fogos persistentes.",
"Explosões térmicas.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Renascimento",
descricao:"O protocolo atinge seu potencial máximo liberando um verdadeiro cataclismo de fogo.",
bonus:[
"Devastação em larga escala.",
"Calor extremo.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

/*========================================
=            GRAU I
========================================*/

{
id:"labareda",
grau:1,
nome:"Labareda",
tipo:"Ação",
pp:1,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Uma rajada concentrada de chamas é disparada contra o alvo.",
efeitos:[
"Causa 2d6 de dano ígneo.",
"O alvo fica em Chamas.",
"Ignora metade da Cobertura."
]
},

{
id:"ignicao",
grau:1,
nome:"Ignição",
tipo:"Ação",
pp:2,
alcance:"Área Pequena",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O terreno é incendiado por chamas persistentes.",
efeitos:[
"Cria uma Área Pequena em chamas.",
"Quem entrar ou iniciar o turno na área sofre 2d6 de dano ígneo.",
"A área conta como Terreno Difícil.",
"Permanece por 3 rodadas."
]
},

{
id:"explosao_termica",
grau:1,
nome:"Explosão Térmica",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Uma explosão concentrada de calor irrompe ao redor do alvo.",
efeitos:[
"Causa 3d6 de dano ígneo em Área Pequena.",
"Falha na resistência deixa o alvo em Chamas.",
"Objetos inflamáveis entram em combustão."
]
},

/*========================================
=            GRAU II
========================================*/

{
id:"muralha_de_fogo",
grau:2,
nome:"Muralha de Fogo",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma imensa parede de chamas bloqueia o avanço dos inimigos.",
efeitos:[
"Criaturas que atravessarem a muralha sofrem 4d6 de dano ígneo.",
"A muralha fornece Cobertura Parcial.",
"Bloqueia parcialmente a visão.",
"Permanece por 3 rodadas."
]
},

{
id:"coluna_infernal",
grau:2,
nome:"Coluna Infernal",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Uma violenta coluna de fogo emerge sob o alvo.",
efeitos:[
"Causa 5d6 de dano ígneo.",
"O alvo fica em Chamas.",
"Ignora Cobertura Leve."
]
},

{
id:"voo_igneo",
grau:2,
nome:"Voo Ígneo",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Propulsões de fogo sustentam completamente o usuário, permitindo voo livre enquanto um rastro de chamas marca sua passagem.",
bonusMovimento:4,
efeitos:[
"Receba deslocamento de voo igual ao seu Deslocamento.",
"Pode permanecer pairando.",
"Ignora terrenos e obstáculos terrestres.",
"Criaturas adjacentes sofrem 1d6 de dano ígneo caso você atravesse o espaço delas durante o movimento (uma vez por turno)."
]
},

/*========================================
=            GRAU III
========================================*/

{
id:"inferno",
grau:3,
nome:"Inferno",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Um verdadeiro mar de chamas cobre toda a região.",
efeitos:[
"Cria uma Área Grande em chamas.",
"Quem entrar ou iniciar o turno sofre 4d6 de dano ígneo.",
"As criaturas atingidas ficam em Chamas.",
"A área conta como Terreno Difícil."
]
},

{
id:"meteorito",
grau:3,
nome:"Meteorito",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Uma gigantesca esfera de fogo despenca sobre a área escolhida.",
efeitos:[
"Causa 5d6 de dano ígneo em Área Média.",
"Falha na resistência deixa o alvo em Chamas.",
"Ignora Cobertura."
]
},

{
id:"combustao_total",
grau:3,
nome:"Combustão Total",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Toda a energia térmica é concentrada em um único alvo antes de explodir violentamente.",
efeitos:[
"Causa 6d6 de dano ígneo.",
"Ignora Armadura Natural.",
"Se o alvo estiver em Chamas, causa +2d6 de dano."
]
},

/*========================================
=            GRAU IV
========================================*/

{
id:"supernova",
grau:4,
nome:"Supernova",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Uma explosão solar em miniatura incinera tudo ao redor.",
efeitos:[
"Causa 8d6 de dano ígneo.",
"Todos os alvos ficam em Chamas.",
"Ignora Cobertura."
]
},

{
id:"sol_negro",
grau:4,
nome:"Sol Negro",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Uma esfera de fogo negro permanece suspensa irradiando calor extremo continuamente.",
efeitos:[
"Criaturas que iniciarem o turno na área sofrem 5d6 de dano ígneo.",
"Falha na resistência deixa o alvo Abalado.",
"Objetos inflamáveis entram em combustão automaticamente.",
"A área permanece por 3 rodadas."
]
},

{
id:"renascimento_da_fenix",
grau:4,
nome:"Renascimento da Fênix",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"A técnica suprema do protocolo transforma o campo de batalha em um oceano de fogo.",
efeitos:[
"Causa 8d6 de dano ígneo.",
"Ignora Armadura e Cobertura.",
"Todos os sobreviventes ficam em Chamas.",
"A área permanece incendiada por 3 rodadas, causando 4d6 de dano ígneo a quem entrar ou iniciar o turno nela."
]
}

]

},

/* ==================================================
==================== FUJIN ===========================
================================================== */

{
id:"fujin",
nome:"Fujin",
imagem:"assalto/fujin.png",
tipo:"PROTOCOLO MAIOR",
categoria:"ASSALTO",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"VENTO • ESPÍRITO • MOBILIDADE • CONTROLE",
descricao:"Manipula correntes de ar para dominar completamente o espaço ao redor. O protocolo permite voar, criar rajadas devastadoras, lançar lâminas de vento, controlar projéteis e transformar a atmosfera em uma poderosa arma.",

dossie:{
risco:"ALTO",
origem:"Anomalia aerocinética.",
registro:"O protocolo manipula pressão atmosférica e correntes de ar com extrema precisão. Em níveis avançados o usuário pode controlar praticamente toda a atmosfera local, criando tornados, zonas de vácuo e tempestades devastadoras.",
observacoes:[
"Especialista em mobilidade aérea e controle de campo.",
"Possui grande versatilidade ofensiva e defensiva.",
"Quanto maior o espaço aberto, maior sua eficiência."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Brisa",
descricao:"O usuário aprende a controlar pequenas correntes de ar, aumentando sua mobilidade e utilizando rajadas para atacar ou empurrar inimigos.",
bonus:[
"Rajadas de vento.",
"Mobilidade aprimorada.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Vendaval",
descricao:"O vento torna-se uma arma precisa, permitindo voo, lâminas cortantes e controle sobre projéteis.",
bonus:[
"Voo.",
"Lâminas de vento.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Tempestade",
descricao:"Grandes massas de ar remodelam completamente o campo de batalha através de tornados e zonas de baixa pressão.",
bonus:[
"Tornados.",
"Controle atmosférico.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Furacão",
descricao:"Toda a atmosfera da região torna-se uma extensão da vontade do usuário, criando verdadeiros desastres naturais.",
bonus:[
"Domínio absoluto do vento.",
"Furacões devastadores.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

/*========================================
=            GRAU I
========================================*/

{
id:"rajada_de_vento",
grau:1,
nome:"Rajada de Vento",
tipo:"Ação",
pp:1,
alcance:"INT x3",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Uma massa de ar comprimido atinge o alvo com enorme violência.",
efeitos:[
"Causa 2d6 de dano por impacto.",
"Falha na resistência empurra o alvo até 2\".",
"Objetos leves também podem ser arremessados."
]
},

{
id:"lamina_de_ar",
grau:1,
nome:"Lâmina de Ar",
tipo:"Ação",
pp:2,
alcance:"INT x4",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Uma lâmina de vento extremamente comprimido corta o ar em alta velocidade.",
efeitos:[
"Causa 3d6 de dano cortante.",
"Ignora metade da Cobertura.",
"Conta como ataque anômalo."
]
},

{
id:"onda_de_choque",
grau:1,
nome:"Onda de Choque",
tipo:"Ação",
pp:2,
alcance:"Cone",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Uma explosão de ar comprimido é liberada à frente do usuário.",
efeitos:[
"Causa 2d6 de dano por impacto.",
"Falha na resistência empurra os alvos até 2\".",
"Afeta todas as criaturas no cone."
]
},

/*========================================
=            GRAU II
========================================*/

{
id:"voo",
grau:2,
nome:"Voo",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Correntes de ar sustentam completamente o usuário permitindo voo livre.",
bonusMovimento:4,
efeitos:[
"Receba deslocamento de voo igual ao seu Deslocamento.",
"Pode permanecer pairando.",
"Ignora terrenos e obstáculos terrestres."
]
},

{
id:"corte_supersonico",
grau:2,
nome:"Corte Supersônico",
tipo:"Ação",
pp:3,
alcance:"INT x5",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Uma lâmina supersônica atravessa o campo de batalha antes mesmo de ser percebida.",
efeitos:[
"Causa 4d6 de dano cortante.",
"Ignora Cobertura.",
"Atinge todas as criaturas em uma linha."
]
},

{
id:"escudo_de_turbulencia",
grau:2,
nome:"Escudo de Turbulência",
tipo:"Ação",
pp:3,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Correntes de ar caóticas desviam projéteis e dificultam ataques à distância.",
efeitos:[
"Ataques à distância contra criaturas da área sofrem -2.",
"Aliados na área recebem Cobertura Parcial.",
"Projéteis leves podem ser desviados automaticamente.",
"Permanece por 5 rodadas."
]
},

/*========================================
=            GRAU III
========================================*/

{
id:"tornado",
grau:3,
nome:"Tornado",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"Um enorme tornado prende tudo ao seu redor enquanto destrói tudo em seu caminho.",
efeitos:[
"Criaturas na área sofrem 4d6 de dano no início de cada turno.",
"Falha na resistência puxa o alvo para o centro e o arremessa até 4\".",
"A área conta como Terreno Difícil.",
"Permanece por 3 rodadas."
]
},

{
id:"zona_de_vacuo",
grau:3,
nome:"Zona de Vácuo",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"O ar é removido da região, tornando a respiração e o deslocamento extremamente difíceis.",
efeitos:[
"Criaturas que iniciarem o turno na área sofrem 3d6 de dano por sufocamento.",
"Falha na resistência deixa o alvo Abalado.",
"A área conta como Terreno Difícil.",
"Fogo comum é extinguido."
]
},

{
id:"tempestade_cortante",
grau:3,
nome:"Tempestade Cortante",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Centenas de lâminas de vento percorrem continuamente a área dilacerando qualquer criatura exposta.",
efeitos:[
"Criaturas na área sofrem 4d6 de dano cortante no início de cada turno.",
"Falha na resistência reduz o Deslocamento pela metade até o próximo turno.",
"Permanece por 3 rodadas."
]
},

/*========================================
=            GRAU IV
========================================*/

{
id:"dominio_aereo",
grau:4,
nome:"Domínio Aéreo",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O usuário assume controle absoluto das correntes de ar da região, alterando trajetórias e deslocamentos.",
efeitos:[
"Aliados escolhidos recebem bonusMovimento:4 enquanto permanecerem na área.",
"Criaturas voadoras hostis têm o Deslocamento reduzido pela metade.",
"Projéteis comuns sofrem -2 para atingir qualquer alvo dentro da área.",
"Permanece por 5 rodadas."
]
},

{
id:"furacao",
grau:4,
nome:"Furacão",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"Um furacão colossal envolve toda a região, esmagando e lançando tudo em seu interior.",
efeitos:[
"Criaturas na área sofrem 5d6 de dano no início de cada turno.",
"Falha na resistência arremessa o alvo até 6\".",
"A área conta como Terreno Difícil.",
"Objetos e estruturas frágeis são destruídos automaticamente."
]
},

{
id:"ira_de_fujin",
grau:4,
nome:"Ira de Fujin",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"O usuário libera toda a pressão atmosférica acumulada em uma única explosão devastadora de ar comprimido.",
efeitos:[
"Causa 8d6 de dano por impacto.",
"Ignora Armadura e Cobertura.",
"Falha na resistência deixa o alvo Abalado e o arremessa até 8\".",
"A área afetada torna-se Terreno Difícil até o final da cena."
]
}

]

},
/* ==================================================
================== HÉRCULES ==========================
================================================== */

{
id:"hercules",
nome:"Hércules",
imagem:"assalto/hercules.png",
tipo:"PROTOCOLO MAIOR",
categoria:"ASSALTO",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"FORÇA • ESPÍRITO • IMPACTO • INSTANTÂNEO",
descricao:"Canaliza energia anômala para amplificar exponencialmente a força física, permitindo esmagar blindagens, destruir estruturas e transformar o próprio corpo em uma arma de impacto.",

dossie:{
risco:"ALTO",
origem:"Anomalia de amplificação muscular e cinética.",
registro:"Toda a energia gerada é distribuída pelo corpo do usuário, elevando sua força a níveis impossíveis sem causar danos estruturais ao próprio organismo.",
observacoes:[
"Especialista em combate corpo a corpo.",
"Excelente contra inimigos blindados e estruturas.",
"Baixa eficiência em combates de longa distância."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Força Sobre-Humana",
descricao:"A energia anômala fortalece todo o corpo, elevando sua força física muito além dos limites naturais.",
bonusCarga:10,
bonus:[
"Golpes devastadores.",
"Maior capacidade de arremesso.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Colosso",
descricao:"A amplificação muscular alcança um novo patamar, permitindo erguer cargas colossais e destruir obstáculos com facilidade.",
bonusCarga:20,
bonus:[
"Saltos destrutivos.",
"Golpes capazes de romper blindagens.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Titã",
descricao:"Cada movimento libera uma força monstruosa, capaz de deformar estruturas, arremessar veículos e devastar o campo de batalha.",
bonusCarga:40,
bonus:[
"Ondas sísmicas.",
"Força colossal.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Lenda Viva",
descricao:"O protocolo atinge sua capacidade máxima, concedendo uma força lendária capaz de rivalizar com máquinas de guerra e alterar o cenário com as próprias mãos.",
bonusCarga:80,
bonus:[
"Impacto devastador.",
"Destruição massiva.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"golpe_brutal",
grau:1,
nome:"Golpe Brutal",
tipo:"Ação",
pp:1,
alcance:"Corpo a Corpo",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Canaliza força anômala em um único soco devastador.",
efeitos:[
"Causa +2d6 de dano.",
"Empurra o alvo 1\".",
"Pode destruir objetos frágeis."
]
},

{
id:"arremesso",
grau:1,
nome:"Arremesso",
tipo:"Ação",
pp:2,
alcance:"Corpo a Corpo",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Agarra uma criatura e a lança violentamente contra o cenário.",
efeitos:[
"Falha na resistência permite arremessar o alvo até 4\".",
"O impacto causa 3d6 de dano.",
"Se atingir outra criatura, ambas sofrem o dano."
]
},

{
id:"pisotear",
grau:1,
nome:"Pisotear",
tipo:"Ação",
pp:2,
alcance:"Área Pequena",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Um poderoso impacto contra o solo faz tudo ao redor estremecer.",
efeitos:[
"Causa 2d6 de dano.",
"Falha na resistência deixa o alvo Caído.",
"Afeta todas as criaturas adjacentes."
]
},

{
id:"quebra_linhas",
grau:2,
nome:"Quebra-Linhas",
tipo:"Ação",
pp:3,
alcance:"Corpo a Corpo",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Um golpe concentrado capaz de romper blindagens e barricadas.",
efeitos:[
"Causa +4d6 de dano.",
"Ignora Armadura Natural.",
"Pode destruir portas, barricadas e obstáculos."
]
},

{
id:"salto_sismico",
grau:2,
nome:"Salto Sísmico",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Salta vários metros antes de atingir o solo com força devastadora.",
efeitos:[
"Salte até 8\".",
"Ao aterrissar cause 4d6 de dano em Área Média.",
"Falha na resistência deixa os alvos Caídos."
]
},

{
id:"esmagamento",
grau:2,
nome:"Esmagamento",
tipo:"Ação",
pp:3,
alcance:"Corpo a Corpo",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Concentra toda a força do protocolo em um golpe descendente.",
efeitos:[
"Causa +5d6 de dano.",
"Ignora Cobertura.",
"Se causar Ferimento, o alvo fica Abalado."
]
},
{
id:"colosso",
grau:3,
nome:"Colosso",
tipo:"Ação",
pp:4,
alcance:"Corpo a Corpo",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Toda a força do protocolo é concentrada em um único impacto devastador.",
efeitos:[
"Causa +6d6 de dano.",
"Ignora Armadura.",
"Empurra o alvo 4\"."
]
},

{
id:"ruptura_sismica",
grau:3,
nome:"Ruptura Sísmica",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Um golpe no solo libera uma poderosa onda de choque sísmica.",
efeitos:[
"Causa 5d6 de dano.",
"Falha na resistência deixa o alvo Caído.",
"Objetos frágeis na área são destruídos."
]
},

{
id:"lancamento_titanico",
grau:3,
nome:"Lançamento Titânico",
tipo:"Ação",
pp:4,
alcance:"Corpo a Corpo",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Arremessa uma criatura ou objeto com força colossal.",
efeitos:[
"Falha na resistência permite lançar o alvo até 10\".",
"O impacto causa 6d6 de dano.",
"Criaturas atingidas também sofrem esse dano."
]
},

{
id:"impacto_tita",
grau:4,
nome:"Impacto Titã",
tipo:"Ação",
pp:5,
alcance:"Corpo a Corpo",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Um golpe capaz de atravessar blindagens e demolir estruturas inteiras.",
efeitos:[
"Causa +7d6 de dano.",
"Ignora Armadura e Cobertura.",
"Pode destruir estruturas comuns."
]
},

{
id:"queda_do_gigante",
grau:4,
nome:"Queda do Gigante",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Salta aos céus e despenca sobre o campo de batalha com força catastrófica.",
efeitos:[
"Causa 7d6 de dano.",
"Falha na resistência deixa o alvo Abalado e Caído.",
"Empurra criaturas 3\"."
]
},

{
id:"forca_de_hercules",
grau:4,
nome:"Força de Hércules",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"A técnica máxima do protocolo descarrega toda a força anômala em um impacto capaz de devastar o campo de batalha.",
efeitos:[
"Causa 8d6 de dano de impacto.",
"Ignora Armadura e Cobertura.",
"Falha na resistência deixa o alvo Abalado, Empurrado 6\" e Caído."
]
}

]

},
/* ==================================================
==================== NOVA ============================
================================================== */

{
id:"nova",
nome:"Nova",
imagem:"assalto/nova.png",
tipo:"PROTOCOLO MAIOR",
categoria:"ASSALTO",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"ENERGIA • ESPÍRITO • CONSTRUCTOS • INSTANTÂNEO",
descricao:"Manipula energia anômala em seu estado puro ou condensado. O usuário dispara feixes destrutivos, absorve diferentes formas de energia, cria explosões, materializa armas e constrói estruturas sólidas capazes de dominar completamente o campo de batalha.",

dossie:{
risco:"ALTO",
origem:"Anomalia de conversão e condensação energética.",
registro:"A energia anômala produzida pelo protocolo pode permanecer em estado bruto ou ser condensada em matéria energética temporária extremamente estável. O operador é capaz de moldá-la praticamente em qualquer forma imaginável, alternando instantaneamente entre funções ofensivas, defensivas e utilitárias.",
observacoes:[
"Especialista em combate de média e longa distância.",
"Constructos energéticos desaparecem quando a técnica termina.",
"Pode absorver apenas energia, eletricidade, plasma, lasers e fontes semelhantes.",
"Um dos protocolos mais versáteis já registrados pelo ST0."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Canalização",
descricao:"Aprende a gerar energia anômala e utilizá-la em ataques diretos e explosões controladas.",
bonus:[
"Feixes energéticos.",
"Explosões localizadas.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Condensação",
descricao:"A energia passa a assumir formas sólidas temporárias, permitindo a criação de armas e estruturas simples.",
bonus:[
"Constructos simples.",
"Armas energéticas.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Sobrecarga",
descricao:"Grandes quantidades de energia podem ser manipuladas simultaneamente, permitindo armamentos pesados e absorção energética.",
bonus:[
"Constructos avançados.",
"Absorção energética.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Singularidade",
descricao:"Toda energia produzida pelo protocolo responde instantaneamente à vontade do usuário, permitindo manifestações de escala colossal.",
bonus:[
"Constructos colossais.",
"Domínio energético absoluto.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

/*========================================
=            GRAU I
========================================*/

{
id:"disparo_energetico",
grau:1,
nome:"Disparo Energético",
tipo:"Ação",
pp:1,
alcance:"INT x3",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Um feixe concentrado de energia é lançado contra um único alvo.",
efeitos:[
"Causa 2d6 de dano energético.",
"Ignora metade da Cobertura.",
"Conta como ataque anômalo."
]
},

{
id:"rajada_energetica",
grau:1,
nome:"Rajada Energética",
tipo:"Ação",
pp:2,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Diversos disparos energéticos são efetuados em rápida sucessão.",
efeitos:[
"Realize até 3 ataques.",
"Cada ataque causa 1d6 de dano energético.",
"Os disparos podem atingir alvos diferentes."
]
},

{
id:"explosao_plasmatica",
grau:1,
nome:"Explosão Plasmática",
tipo:"Ação",
pp:2,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Uma esfera de plasma condensado explode ao atingir seu destino.",
efeitos:[
"Causa 3d6 de dano energético em Área Pequena.",
"Falha na resistência empurra o alvo 1\"."
]
},

/*========================================
=            GRAU II
========================================*/

{
id:"arsenal_energetico",
grau:2,
nome:"Arsenal Energético",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Materializa armas feitas de energia sólida extremamente estável.",
efeitos:[
"Crie qualquer arma corpo a corpo ou de longo alcance.",
"As armas causam +2d6 de dano energético.",
"Utilizam o alcance normal da arma criada.",
"Contam como armas anômalas.",
"Podem assumir qualquer aparência ou formato."
]
},

{
id:"mobilidade_energetica",
grau:2,
nome:"Mobilidade Energética",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Constructos energéticos são criados para facilitar deslocamentos e travessias.",
bonusMovimento:2,
efeitos:[
"Crie asas, discos, plataformas, rampas, pontes, escadas, ganchos ou estruturas semelhantes.",
"Ignore Terreno Difícil.",
"Os constructos suportam normalmente criaturas e objetos."
]
},

{
id:"canhao_de_particulas",
grau:2,
nome:"Canhão de Partículas",
tipo:"Ação",
pp:3,
alcance:"INT x4",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Um poderoso feixe contínuo de partículas energéticas atravessa tudo em linha reta.",
efeitos:[
"Causa 4d6 de dano energético.",
"Ignora Cobertura.",
"Atinge todas as criaturas em uma linha."
]
},
/*========================================
=            GRAU III
========================================*/

{
id:"absorcao_energetica",
grau:3,
nome:"Absorção Energética",
tipo:"Reação",
pp:4,
alcance:"Pessoal",
duracao:"Até o início do próximo turno",
teste:"Espírito",
resistencia:"",
descricao:"A energia hostil é convertida em combustível para alimentar o protocolo.",
efeitos:[
"Reduza em até 4d6 o dano causado por Energia, Eletricidade, Plasma, Lasers ou fontes semelhantes.",
"Para cada ponto de dano reduzido, armazene 1 Carga Energética (máximo 5).",
"A próxima técnica do protocolo Nova recebe +1d6 de dano para cada Carga consumida."
]
},

{
id:"arsenal_belico",
grau:3,
nome:"Arsenal Bélico",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O Arsenal Energético evolui para armamentos militares de grande porte feitos de energia sólida.",
efeitos:[
"Substitui Arsenal Energético enquanto estiver ativo.",
"Permite criar qualquer arma pesada corpo a corpo ou de longo alcance.",
"As armas causam +4d6 de dano energético.",
"Ignoram Armadura Natural.",
"Podem assumir qualquer formato militar."
]
},

{
id:"fortaleza_de_luz",
grau:3,
nome:"Fortaleza de Luz",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Grandes estruturas sólidas de energia remodelam completamente o campo de batalha, protegendo aliados e controlando o terreno.",
bonusResistencia:2,
efeitos:[
"Crie muralhas, domos, pilares, pontes, plataformas, barricadas ou estruturas equivalentes.",
"As estruturas fornecem Cobertura Total.",
"Bloqueiam movimentação normalmente.",
"Suportam criaturas e objetos durante toda a duração."
]
},

/*========================================
=            GRAU IV
========================================*/

{
id:"arsenal_absoluto",
grau:4,
nome:"Arsenal Absoluto",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Toda arma imaginável pode ser criada instantaneamente a partir de energia condensada.",
efeitos:[
"Substitui Arsenal Bélico enquanto estiver ativo.",
"Permite criar qualquer arma corpo a corpo ou de longo alcance.",
"As armas causam +6d6 de dano energético.",
"Ignoram Armadura e Cobertura.",
"Uma vez por turno você pode trocar gratuitamente a arma criada."
]
},

{
id:"construcao_colossal",
grau:4,
nome:"Construção Colossal",
tipo:"Ação",
pp:5,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Constructos gigantescos de energia sólida transformam completamente o ambiente.",
efeitos:[
"Crie muralhas, torres, mãos gigantes, pontes, plataformas, pilares, domos, canhões fixos ou qualquer estrutura colossal.",
"As estruturas fornecem Cobertura Total.",
"Suportam grandes impactos e criaturas normalmente."
]
},

{
id:"nova_infinita",
grau:4,
nome:"Nova Infinita",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Toda a energia acumulada é liberada em uma explosão devastadora antes de alimentar automaticamente o Arsenal Absoluto.",
efeitos:[
"Causa 8d6 de dano energético.",
"Ignora Cobertura.",
"Para cada Carga Energética armazenada, cause +1d6 de dano adicional.",
"Após a explosão, Arsenal Absoluto é ativado gratuitamente durante 3 rodadas."
]
}

]

},

/* ==================================================
=================== PRISMA ===========================
================================================== */

{
id:"prisma",
nome:"Prisma",
imagem:"assalto/prisma.png",
tipo:"PROTOCOLO MAIOR",
categoria:"ASSALTO",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"LUZ • ESPÍRITO • ILUSÃO • INSTANTÂNEO",
descricao:"Manipula fótons para transformar a luz em uma arma precisa ou em uma poderosa ferramenta de ilusão. Feixes concentrados, hologramas, reflexos e distorções ópticas permitem atacar, confundir e controlar completamente a percepção do campo de batalha.",

dossie:{
risco:"ALTO",
origem:"Anomalia de manipulação fotônica.",
registro:"Ao controlar o comportamento dos fótons, o usuário pode concentrar luz em ataques devastadores ou alterar completamente aquilo que outras pessoas enxergam. Em níveis avançados, distinguir realidade de ilusão torna-se praticamente impossível.",
observacoes:[
"Especialista em precisão, ilusões e controle visual.",
"Hologramas desaparecem quando a técnica termina.",
"Quanto maior a iluminação do ambiente, maior a eficiência do protocolo."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Refração",
descricao:"A luz é concentrada e desviada com precisão, permitindo criar feixes luminosos e pequenas distorções ópticas.",
bonus:[
"Feixes de luz concentrados.",
"Distorções ópticas.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Reflexão",
descricao:"A luz passa a assumir formas controladas, criando hologramas, miragens e ilusões capazes de enganar os sentidos.",
bonus:[
"Hologramas realistas.",
"Miragens controladas.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Difração",
descricao:"A manipulação fotônica fragmenta completamente a percepção do ambiente, multiplicando imagens, reflexos e ilusões em larga escala.",
bonus:[
"Clones holográficos.",
"Ilusões complexas.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Horizonte de Luz",
descricao:"A realidade visível passa a obedecer completamente ao usuário, tornando a luz uma arma, uma defesa e uma ilusão praticamente perfeita.",
bonus:[
"Domínio absoluto da luz.",
"Constructos fotônicos avançados.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"raio_fotonico",
grau:1,
nome:"Raio Fotônico",
tipo:"Ação",
pp:1,
alcance:"INT x3",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Dispara um feixe concentrado de luz contra um alvo.",
efeitos:[
"Causa 2d6 de dano luminoso.",
"Ignora metade da Cobertura.",
"Conta como ataque anômalo."
]
},

{
id:"flash",
grau:1,
nome:"Flash",
tipo:"Ação",
pp:2,
alcance:"Área Pequena",
duracao:"1 rodada",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Uma explosão de luz intensa cega temporariamente todos ao redor.",
efeitos:[
"Não causa dano.",
"Falha na resistência deixa o alvo Cego até o próximo turno.",
"Afeta todas as criaturas na área."
]
},

{
id:"fragmentos_de_luz",
grau:1,
nome:"Fragmentos de Luz",
tipo:"Ação",
pp:2,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Centenas de fragmentos luminosos atingem os inimigos simultaneamente.",
efeitos:[
"Causa 3d6 de dano luminoso.",
"Pode dividir o dano entre até três alvos.",
"Ignora metade da Cobertura."
]
},

{
id:"holograma",
grau:2,
nome:"Holograma",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Materializa uma ilusão fotônica extremamente convincente.",
efeitos:[
"Crie qualquer holograma visível.",
"Pode distrair, esconder ou enganar inimigos.",
"Move-se livremente dentro do alcance.",
"Desaparece quando a técnica termina."
]
},

{
id:"espelhos_de_luz",
grau:2,
nome:"Espelhos de Luz",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Diversos espelhos fotônicos orbitam o usuário refletindo ataques e confundindo os adversários.",
efeitos:[
"Receba Cobertura Parcial.",
"Feixes luminosos podem ricochetear uma vez.",
"Os espelhos acompanham o usuário durante toda a duração.",
"Enquanto ativos, testes para acertá-lo sofrem -1."
]
},

{
id:"laser_continuo",
grau:2,
nome:"Laser Contínuo",
tipo:"Ação",
pp:3,
alcance:"INT x4",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Um poderoso laser atravessa tudo em seu caminho.",
efeitos:[
"Causa 5d6 de dano luminoso.",
"Ignora Cobertura.",
"Atinge todas as criaturas em uma linha."
]
},
{
id:"clones_fotonicos",
grau:3,
nome:"Clones Fotônicos",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Cria cópias holográficas extremamente realistas que reproduzem seus movimentos para confundir os inimigos.",
efeitos:[
"Crie até 3 clones fotônicos.",
"Os clones acompanham seus movimentos.",
"Inimigos sofrem -2 para acertar você enquanto existir ao menos um clone.",
"Cada clone desaparece ao sofrer um ataque."
]
},

{
id:"gaiola_de_luz",
grau:3,
nome:"Gaiola de Luz",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Feixes sólidos de luz se cruzam formando uma prisão luminosa ao redor do alvo.",
efeitos:[
"Crie uma prisão de luz ao redor de uma criatura.",
"Falha na resistência impede o alvo de sair da área.",
"O alvo pode tentar um novo teste ao final de cada turno.",
"A estrutura desaparece ao término da duração."
]
},

{
id:"chuva_de_fotons",
grau:3,
nome:"Chuva de Fótons",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Milhares de projéteis luminosos caem simultaneamente sobre a área escolhida.",
efeitos:[
"Causa 6d6 de dano luminoso.",
"Falha na resistência deixa o alvo Abalado.",
"Ignora metade da Cobertura."
]
},

{
id:"domo_prismatico",
grau:4,
nome:"Domo Prismático",
tipo:"Ação",
pp:5,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Um enorme domo de luz sólida protege tudo em seu interior enquanto distorce completamente a visão externa.",
efeitos:[
"Crie um grande domo fotônico.",
"Fornece Cobertura Total às criaturas em seu interior.",
"Quem estiver fora não possui visão clara do interior do domo.",
"O domo desaparece ao término da duração."
]
},

{
id:"espectro_perfeito",
grau:4,
nome:"Espectro Perfeito",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"A luz do ambiente é completamente manipulada, tornando impossível distinguir realidade de ilusão.",
efeitos:[
"Criaturas que falharem na resistência sofrem -2 em Ataques e Percepção.",
"Aliados podem ser ocultados por ilusões fotônicas.",
"As ilusões afetam toda a Área Grande.",
"Permanece por 3 rodadas."
]
},

{
id:"prisma_absoluto",
grau:4,
nome:"Prisma Absoluto",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"A técnica máxima do protocolo concentra e refrata uma quantidade colossal de luz antes de liberá-la em um clarão devastador que consome toda a área.",
efeitos:[
"Causa 8d6 de dano luminoso.",
"Ignora Armadura e Cobertura.",
"Falha na resistência deixa o alvo Cego e Abalado até o início do próximo turno.",
"Objetos frágeis atingidos pela explosão são destruídos."
]
}

]

},
/* ==================================================
=================== RUPTURA ==========================
================================================== */

{
id:"ruptura",
nome:"Ruptura",
imagem:"assalto/ruptura.png",
tipo:"PROTOCOLO MAIOR",
categoria:"ASSALTO",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"TERRA • ESPÍRITO • IMPACTO • INSTANTÂNEO",
descricao:"Manipula rochas, minerais e o próprio solo para provocar terremotos, erguer barreiras, esmagar inimigos e remodelar completamente o campo de batalha.",

dossie:{
risco:"ALTO",
origem:"Anomalia geocinética.",
registro:"O protocolo transmite energia anômala diretamente para o solo, alterando sua estrutura em segundos. Em níveis elevados é capaz de provocar tremores, erguer formações rochosas e abrir enormes fissuras.",
observacoes:[
"Especialista em controle de terreno e destruição estrutural.",
"Seu desempenho é reduzido sobre superfícies sem contato direto com o solo.",
"Extremamente eficiente contra fortificações e grupos de inimigos."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Abalo",
descricao:"Pequenas deformações no terreno tornam-se armas capazes de derrubar e esmagar inimigos.",
bonus:[
"Controle básico do solo.",
"Impactos localizados.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Elevação",
descricao:"O terreno passa a responder livremente à vontade do usuário, criando barreiras, pilares e projéteis rochosos.",
bonus:[
"Formações rochosas.",
"Controle do terreno.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Falha Geológica",
descricao:"Grandes massas de terra entram em colapso enquanto terremotos remodelam completamente a área de combate.",
bonus:[
"Terremotos localizados.",
"Grandes formações rochosas.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Cataclismo",
descricao:"O solo torna-se uma extensão da vontade do usuário, rompendo-se em escala devastadora para destruir tudo ao redor.",
bonus:[
"Controle absoluto do terreno.",
"Catástrofes geológicas.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"espinho_de_pedra",
grau:1,
nome:"Espinho de Pedra",
tipo:"Ação",
pp:1,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Espinhos de pedra irrompem violentamente sob o alvo.",
efeitos:[
"Causa 2d6 de dano.",
"Ignora metade da Cobertura.",
"Conta como ataque anômalo."
]
},

{
id:"abalo_sismico",
grau:1,
nome:"Abalo Sísmico",
tipo:"Ação",
pp:2,
alcance:"Área Pequena",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Uma onda sísmica percorre o solo derrubando quem estiver próximo.",
efeitos:[
"Causa 2d6 de dano.",
"Falha na resistência deixa o alvo Caído.",
"Afeta todas as criaturas na área."
]
},

{
id:"arremesso_rochoso",
grau:1,
nome:"Arremesso Rochoso",
tipo:"Ação",
pp:2,
alcance:"INT x3",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Uma enorme rocha é arrancada do solo e lançada contra o inimigo.",
efeitos:[
"Causa 3d6 de dano.",
"Falha na resistência empurra o alvo 1\".",
"Pode destruir obstáculos frágeis."
]
},

{
id:"muralha_de_pedra",
grau:2,
nome:"Muralha de Pedra",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma espessa muralha de rocha emerge do solo bloqueando completamente a passagem.",
efeitos:[
"Crie uma muralha de pedra.",
"Fornece Cobertura Total.",
"Bloqueia movimentação normalmente."
]
},

{
id:"prisao_rochosa",
grau:2,
nome:"Prisão Rochosa",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"Até escapar ou 3 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"Rochas envolvem rapidamente o alvo, aprisionando seus movimentos.",
efeitos:[
"Falha na resistência impede movimentação.",
"O alvo pode repetir o teste ao final de cada turno.",
"A estrutura pode ser destruída."
]
},

{
id:"coluna_ascendente",
grau:2,
nome:"Coluna Ascendente",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Uma gigantesca coluna de pedra emerge sob o alvo.",
efeitos:[
"Causa 5d6 de dano.",
"Arremessa o alvo 2\" para cima.",
"Falha na resistência deixa o alvo Caído."
]
},

{
id:"terremoto",
grau:3,
nome:"Terremoto",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Ondas sísmicas percorrem toda a região fazendo o terreno ruir continuamente.",
efeitos:[
"Criaturas que iniciarem o turno na área sofrem 4d6 de dano.",
"A área conta como Terreno Difícil.",
"Falha na resistência deixa o alvo Caído."
]
},

{
id:"campo_de_espinhos",
grau:3,
nome:"Campo de Espinhos",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Centenas de espinhos de pedra emergem do solo transformando a área em uma armadilha mortal.",
efeitos:[
"Criaturas que entrarem ou iniciarem o turno na área sofrem 4d6 de dano.",
"Falha na resistência reduz o dano pela metade.",
"A área conta como Terreno Difícil."
]
},

{
id:"punho_de_gaia",
grau:3,
nome:"Punho de Gaia",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Um gigantesco punho de pedra emerge do solo para esmagar violentamente o alvo.",
efeitos:[
"Causa 6d6 de dano.",
"Ignora Armadura Natural.",
"Falha na resistência empurra o alvo 3\"."
]
},

{
id:"fortaleza_geologica",
grau:4,
nome:"Fortaleza Geológica",
tipo:"Ação",
pp:5,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Enormes formações rochosas remodelam completamente o terreno, criando uma verdadeira fortaleza de pedra.",
efeitos:[
"Crie muralhas, pilares, pontes, plataformas ou estruturas rochosas gigantes.",
"As estruturas fornecem Cobertura Total.",
"Bloqueiam completamente áreas e suportam grandes impactos."
]
},

{
id:"ruptura_continental",
grau:4,
nome:"Ruptura Continental",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Uma gigantesca falha geológica rasga o solo destruindo tudo em seu caminho.",
efeitos:[
"Causa 7d6 de dano.",
"Ignora Armadura e Cobertura.",
"Falha na resistência deixa o alvo Caído e Abalado."
]
},

{
id:"ira_de_gaia",
grau:4,
nome:"Ira de Gaia",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"Até o final da cena",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"A técnica máxima do protocolo desencadeia um cataclismo geológico que faz o próprio solo colapsar sob os inimigos.",
efeitos:[
"Causa 8d6 de dano de impacto.",
"Ignora Armadura e Cobertura.",
"Falha na resistência deixa o alvo Abalado e Caído.",
"A área afetada torna-se Terreno Difícil até o final da cena."
]
}

]

},
/* ==================================================
==================== YMIR ============================
================================================== */

{
id:"ymir",
nome:"Ymir",
imagem:"assalto/ymir.png",
tipo:"PROTOCOLO MAIOR",
categoria:"ASSALTO",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"GELO • ESPÍRITO • CONSTRUCTOS • CONTROLE",
descricao:"Manipula o frio extremo para congelar inimigos, criar constructos de gelo e transformar completamente o campo de batalha. O protocolo combina ataque, defesa e controle através da criocinese.",

dossie:{
risco:"ALTO",
origem:"Anomalia criocinética.",
registro:"O protocolo reduz drasticamente a energia térmica do ambiente, condensando gelo anômalo extremamente resistente. Em níveis elevados o usuário passa a moldar o gelo livremente, criando armas, armaduras, estruturas e tempestades congelantes.",
observacoes:[
"Especialista em controle de terreno e defesa.",
"Constructos de gelo desaparecem quando a técnica termina.",
"Quanto menor a temperatura do ambiente, maior a eficiência do protocolo."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Geada",
descricao:"O frio intenso passa a desacelerar inimigos e condensar pequenas estruturas de gelo.",
bonus:[
"Criocinese básica.",
"Congelamento localizado.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Congelamento",
descricao:"O gelo deixa de ser apenas uma arma e passa a moldar o ambiente em barreiras, plataformas e equipamentos.",
bonus:[
"Constructos de gelo.",
"Controle do terreno.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Era Glacial",
descricao:"O frio domina grandes áreas, transformando o campo de batalha em um ambiente hostil e congelado.",
bonus:[
"Tempestades congelantes.",
"Grandes estruturas de gelo.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Inverno Eterno",
descricao:"Toda a região sucumbe ao frio absoluto, onde gelo, neve e tempestades obedecem completamente ao usuário.",
bonus:[
"Domínio absoluto do gelo.",
"Controle climático local.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"lanca_glacial",
grau:1,
nome:"Lança Glacial",
tipo:"Ação",
pp:1,
alcance:"INT x3",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Uma lança de gelo extremamente afiada atravessa o ar em alta velocidade.",
efeitos:[
"Causa 2d6 de dano perfurante.",
"Reduz o Deslocamento do alvo em 2\" até o início do próximo turno.",
"Conta como ataque anômalo."
]
},

{
id:"sopro_glacial",
grau:1,
nome:"Sopro Glacial",
tipo:"Ação",
pp:2,
alcance:"Cone",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Uma onda de ar congelante cobre tudo à frente do usuário.",
efeitos:[
"Causa 2d6 de dano por frio.",
"Falha na resistência reduz o Deslocamento pela metade até o início do próximo turno.",
"Afeta todas as criaturas no cone."
]
},

{
id:"neblina_congelante",
grau:1,
nome:"Neblina Congelante",
tipo:"Ação",
pp:2,
alcance:"Área Média",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Uma névoa extremamente fria cobre a área, dificultando a visão e os movimentos.",
efeitos:[
"A área torna-se Levemente Obscurecida.",
"Criaturas que permanecerem na área e falharem na resistência têm o Deslocamento reduzido pela metade enquanto permanecerem dentro dela."
]
},

{
id:"arsenal_glacial",
grau:2,
nome:"Arsenal Glacial",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Materializa qualquer arma feita de gelo anômalo extremamente resistente.",
efeitos:[
"Crie qualquer arma corpo a corpo.",
"As armas causam +2d6 de dano por frio.",
"Contam como armas anômalas.",
"Podem assumir qualquer formato desejado."
]
},

{
id:"armadura_glacial",
grau:2,
nome:"Armadura Glacial",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma espessa armadura de gelo cobre completamente o corpo do usuário.",
bonusAparar:2,
efeitos:[
"Receba +2 em Aparar.",
"Resistência contra dano por frio.",
"Pode receber qualquer aparência."
]
},

{
id:"muralha_glacial",
grau:2,
nome:"Muralha Glacial",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Grandes blocos de gelo emergem formando muralhas, plataformas, pontes ou barricadas.",
efeitos:[
"Crie qualquer estrutura simples de gelo.",
"Fornece Cobertura Total.",
"Pode servir como ponte, plataforma ou barreira."
]
},

{
id:"prisao_glacial",
grau:3,
nome:"Prisão Glacial",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"Até escapar ou 3 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"Uma espessa camada de gelo envolve completamente o alvo, aprisionando seus movimentos.",
efeitos:[
"Falha na resistência impede movimentação.",
"O alvo pode repetir o teste ao final de cada turno.",
"A prisão pode ser destruída normalmente.",
"Após escapar, o alvo tem o Deslocamento reduzido em 2\" até o início do próximo turno."
]
},

{
id:"tempestade_de_neve",
grau:3,
nome:"Tempestade de Neve",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Uma violenta tempestade de neve cobre toda a área, reduzindo drasticamente a visibilidade e congelando quem permanecer em seu interior.",
efeitos:[
"A área torna-se Fortemente Obscurecida.",
"Criaturas que iniciarem o turno na área sofrem 3d6 de dano por frio.",
"Falha na resistência reduz o Deslocamento pela metade até o início do próximo turno."
]
},

{
id:"campo_congelado",
grau:3,
nome:"Campo Congelado",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"O solo é coberto por uma espessa camada de gelo extremamente escorregadia.",
efeitos:[
"A área torna-se Terreno Difícil.",
"Criaturas que entrarem ou iniciarem o turno na área devem realizar um teste de Agilidade. Em caso de falha, ficam Caídas."
]
},

{
id:"fortaleza_glacial",
grau:4,
nome:"Fortaleza Glacial",
tipo:"Ação",
pp:5,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Enormes constructos de gelo remodelam completamente o campo de batalha.",
efeitos:[
"Crie muralhas, torres, pontes, plataformas, pilares ou qualquer grande estrutura de gelo.",
"As estruturas fornecem Cobertura Total.",
"Suportam grandes impactos."
]
},

{
id:"blizzard_absoluto",
grau:4,
nome:"Blizzard Absoluto",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Uma tempestade glacial de intensidade anômala cobre toda a região, congelando lentamente tudo o que encontra.",
efeitos:[
"Criaturas que iniciarem o turno na área sofrem 5d6 de dano por frio.",
"A área torna-se Fortemente Obscurecida e Terreno Difícil.",
"Falha na resistência deixa o alvo Abalado e reduz seu Deslocamento pela metade até o início do próximo turno."
]
},

{
id:"inverno_eterno",
grau:4,
nome:"Inverno Eterno",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"Até o final da cena",
teste:"Espírito",
resistencia:"Vigor",
descricao:"A técnica máxima do protocolo libera uma onda de frio absoluto que congela instantaneamente toda a área antes de transformá-la em um domínio glacial.",
efeitos:[
"Causa 8d6 de dano por frio.",
"Ignora Armadura e Cobertura.",
"Falha na resistência deixa o alvo Abalado e com o Deslocamento reduzido pela metade até o final da cena.",
"A área afetada torna-se Terreno Difícil até o final da cena."
]
}

]

},
/* ==================================================
==================== ZEUS ============================
================================================== */

{
id:"zeus",
nome:"Zeus",
imagem:"assalto/zeus.png",
tipo:"PROTOCOLO MAIOR",
categoria:"ASSALTO",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"ELETRICIDADE • ESPÍRITO • VELOCIDADE • ELETROMAGNETISMO",
descricao:"Manipula eletricidade para gerar descargas devastadoras, impulsionar o próprio corpo e controlar fenômenos eletromagnéticos. Raios, campos elétricos, pulsos eletromagnéticos e tempestades fazem do Zeus um dos protocolos mais rápidos e destrutivos do ST0.",

dossie:{
risco:"ALTO",
origem:"Anomalia eletrocinética.",
registro:"A eletricidade anômala percorre constantemente o corpo do usuário, podendo ser descarregada, armazenada ou utilizada para acelerar impulsos nervosos, interferir em equipamentos eletrônicos e produzir intensos fenômenos eletromagnéticos.",
observacoes:[
"Especialista em velocidade, ataques múltiplos e controle tecnológico.",
"Extremamente eficiente contra androides e equipamentos eletrônicos.",
"Descargas podem se propagar entre diversos alvos próximos."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Faísca",
descricao:"A eletricidade percorre o corpo do usuário, acelerando seus reflexos e permitindo gerar descargas concentradas.",
bonus:[
"Descargas elétricas.",
"Reflexos aprimorados.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Tempestade",
descricao:"A eletricidade deixa de percorrer apenas o corpo e passa a dominar equipamentos e toda a área ao redor.",
bonus:[
"EMP.",
"Campos elétricos.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Trovoada",
descricao:"Campos eletromagnéticos e relâmpagos passam a controlar completamente o campo de batalha.",
bonus:[
"Magnetismo.",
"Sensoriamento eletromagnético.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Deus da Tempestade",
descricao:"Toda descarga elétrica ao redor torna-se uma extensão da vontade do usuário, liberando tempestades capazes de devastar o campo de batalha.",
bonus:[
"Controle absoluto da eletricidade.",
"Tempestades elétricas.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"raio_eletrico",
grau:1,
nome:"Raio Elétrico",
tipo:"Ação",
pp:1,
alcance:"INT x3",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Dispara uma poderosa descarga elétrica contra um alvo.",
efeitos:[
"Causa 2d6 de dano elétrico.",
"Conta como ataque anômalo.",
"Pode energizar pequenos equipamentos."
]
},

{
id:"corrente_eletrica",
grau:1,
nome:"Corrente Elétrica",
tipo:"Ação",
pp:2,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"A descarga salta automaticamente entre diversos inimigos próximos.",
efeitos:[
"Causa 3d6 de dano elétrico.",
"Pode atingir até 3 alvos.",
"Cada alvo só pode ser atingido uma vez."
]
},

{
id:"impulso_eletrico",
grau:1,
nome:"Impulso Elétrico",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A eletricidade acelera impulsos nervosos aumentando drasticamente sua velocidade.",
efeitos:[
"+2 de Deslocamento.",
"+2 em Atletismo.",
"Ignora Terreno Difícil durante a duração."
]
},

{
id:"relampago",
grau:2,
nome:"Relâmpago",
tipo:"Ação",
pp:3,
alcance:"INT x4",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Um relâmpago atravessa tudo em linha reta.",
efeitos:[
"Causa 5d6 de dano elétrico.",
"Ignora Cobertura.",
"Atinge todas as criaturas na linha."
]
},

{
id:"pulso_eletromagnetico",
grau:2,
nome:"Pulso Eletromagnético",
tipo:"Ação",
pp:3,
alcance:"Área Grande",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Libera um poderoso EMP capaz de inutilizar equipamentos eletrônicos.",
efeitos:[
"Androides e máquinas sofrem 5d6 de dano elétrico.",
"Equipamentos eletrônicos deixam de funcionar temporariamente.",
"Falha na resistência deixa o alvo Abalado."
]
},

{
id:"campo_eletrico",
grau:2,
nome:"Campo Elétrico",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Seu corpo passa a emitir descargas automáticas em qualquer criatura próxima.",
efeitos:[
"Criaturas adjacentes sofrem 2d6 de dano elétrico ao aproximar-se.",
"Quem sofrer dano deve passar em resistência de Vigor ou fica Atordoado.",
"Permanece ativo durante toda a duração."
]
},
{
id:"magnetismo",
grau:3,
nome:"Magnetismo",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"Manipula campos magnéticos para atrair, repelir ou controlar objetos metálicos.",
efeitos:[
"Mova objetos metálicos Grandes ou menores dentro do alcance.",
"Pode desarmar criaturas que empunhem armas metálicas.",
"Pode empurrar ou puxar criaturas usando armaduras metálicas.",
"Objetos manipulados podem servir como Cobertura Parcial."
]
},

{
id:"sentido_eletromagnetico",
grau:3,
nome:"Sentido Eletromagnético",
tipo:"Ação",
pp:4,
alcance:"INT x10",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Percebe todas as fontes de energia elétrica e campos eletromagnéticos ao redor.",
efeitos:[
"Detecta aparelhos eletrônicos ativos.",
"Detecta androides e máquinas.",
"Localiza fontes de energia e baterias.",
"Ignora obstáculos comuns para essa detecção."
]
},

{
id:"sobrecarga",
grau:3,
nome:"Sobrecarga",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Injeta uma quantidade absurda de energia elétrica em um alvo ou equipamento.",
efeitos:[
"Causa 6d6 de dano elétrico.",
"Equipamentos eletrônicos podem ser destruídos ou desligados.",
"Aliados podem ser energizados, recuperando dispositivos ou equipamentos descarregados.",
"Falha na resistência deixa o alvo Atordoado."
]
},

{
id:"tempestade_de_raios",
grau:4,
nome:"Tempestade de Raios",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Nuvens carregadas cobrem o céu enquanto diversos relâmpagos atingem continuamente a área.",
efeitos:[
"No início de cada rodada, todas as criaturas na área sofrem 5d6 de dano elétrico.",
"Falha na resistência deixa o alvo Abalado.",
"Equipamentos eletrônicos sofrem interferência durante toda a duração.",
"Permanece por 3 rodadas."
]
},

{
id:"avatar_da_tempestade",
grau:4,
nome:"Avatar da Tempestade",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Seu corpo torna-se um verdadeiro condutor vivo de eletricidade. Raios percorrem continuamente sua pele enquanto sua velocidade e poder elétrico atingem níveis extraordinários.",
efeitos:[
"+4 em Movimento.",
"+2 em Atletismo e Luta.",
"Seus ataques corpo a corpo causam +2d6 de dano elétrico.",
"Recebe gratuitamente os efeitos da técnica Campo Elétrico durante toda a duração."
]
},

{
id:"julgamento_de_zeus",
grau:4,
nome:"Julgamento de Zeus",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Um gigantesco raio desce dos céus liberando uma descarga elétrica devastadora sobre toda a área.",
efeitos:[
"Causa 8d6 de dano elétrico.",
"Ignora Armadura e Cobertura.",
"Equipamentos eletrônicos são sobrecarregados automaticamente.",
"Falha na resistência deixa o alvo Abalado e Atordoado."
]
}

]

},
);

// ==================================================
//                     DEFESA
// ==================================================
window.ST0_PROTOCOLOS.defesa.push(

 /* ==================================================
=============== ABSORÇÃO CINÉTICA ===================
================================================== */

{
id:"absorcao_cinetica",
nome:"Absorção Cinética",
imagem:"defesa/absorcao_cinetica.png",
tipo:"PROTOCOLO MAIOR",
categoria:"DEFESA",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"CINÉTICA • ESPÍRITO • IMPACTO • DEFESA",
descricao:"Converte impactos físicos em energia armazenada dentro do próprio corpo. Em vez de apenas suportar golpes, o usuário reaproveita cada impacto recebido para fortalecer sua mobilidade ou seus ataques.",

dossie:{
risco:"MODERADO",
origem:"Anomalia de conversão cinética.",
registro:"O protocolo absorve energia proveniente de impactos, explosões e colisões, armazenando-a temporariamente para utilização posterior. Quanto maior a intensidade do impacto suportado, maior o potencial ofensivo ou de mobilidade disponível.",
observacoes:[
"Especialista em absorver impactos.",
"Transforma defesa em poder ofensivo.",
"Excelente para combate prolongado."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Acúmulo",
descricao:"O corpo passa a absorver pequenas quantidades de energia cinética, reduzindo os efeitos dos impactos recebidos.",
bonusResistencia:2,
bonus:[
"Armazenamento cinético inicial.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Conversão",
descricao:"A eficiência da absorção aumenta, permitindo converter impactos cada vez maiores em energia armazenada.",
bonusResistencia:3,
bonus:[
"Maior capacidade de armazenamento.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Sobrecarga",
descricao:"O usuário suporta impactos extremos enquanto acumula grandes quantidades de energia cinética sem comprometer sua estabilidade.",
bonusResistencia:4,
bonus:[
"Conversão altamente eficiente.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Reator Cinético",
descricao:"Praticamente todo impacto recebido é convertido em energia, permitindo ao usuário suportar danos extraordinários enquanto alimenta suas técnicas.",
bonusResistencia:5,
bonus:[
"Capacidade máxima de absorção.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"acumular_impacto",
grau:1,
nome:"Acumular Impacto",
tipo:"Ação",
pp:1,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O corpo passa a armazenar parte da energia dos impactos recebidos.",
efeitos:[
"Acumula energia cinética.",
"Cada impacto aumenta a carga armazenada.",
"Permanece por 5 rodadas."
]
},

{
id:"contra_impacto",
grau:1,
nome:"Contra Impacto",
tipo:"Ação",
pp:2,
alcance:"Corpo a Corpo",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Libera imediatamente a energia armazenada em um poderoso contra-ataque.",
efeitos:[
"Consome toda a carga acumulada.",
"Causa dano adicional conforme a energia armazenada.",
"Empurra o alvo."
]
},

{
id:"salto_cinetico",
grau:1,
nome:"Salto Cinético",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Converte energia armazenada em um gigantesco impulso vertical ou horizontal.",
efeitos:[
"Realiza saltos de grande distância.",
"Ignora obstáculos baixos.",
"Consome parte da energia acumulada."
]
},

{
id:"soco_cinetico",
grau:2,
nome:"Soco Cinético",
tipo:"Ação",
pp:3,
alcance:"Corpo a Corpo",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Toda a energia armazenada é concentrada em um único golpe devastador.",
efeitos:[
"Causa dano massivo.",
"Empurra o alvo vários metros.",
"Consome a energia acumulada."
]
},

{
id:"corrida_cinetica",
grau:2,
nome:"Corrida Cinética",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A energia absorvida impulsiona continuamente os movimentos do usuário.",
efeitos:[
"Aumenta drasticamente a velocidade.",
"Permite mudanças bruscas de direção.",
"Permanece por 5 rodadas."
]
},

{
id:"descarga_cinetica",
grau:2,
nome:"Descarga Cinética",
tipo:"Ação",
pp:3,
alcance:"Área Pequena",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Libera uma poderosa onda de choque ao redor do usuário.",
efeitos:[
"Empurra todas as criaturas próximas.",
"Causa dano em área.",
"Consome energia armazenada."
]
},

{
id:"blindagem_cinetica",
grau:3,
nome:"Blindagem Cinética",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A energia armazenada forma uma camada que absorve continuamente impactos físicos.",
efeitos:[
"Consome energia acumulada para reduzir danos.",
"Protege contra ataques corpo a corpo e projéteis.",
"Permanece por 5 rodadas."
]
},

{
id:"amortecimento",
grau:3,
nome:"Amortecimento",
tipo:"Reação",
pp:4,
alcance:"Pessoal",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Converte instantaneamente a energia de um impacto em carga cinética.",
efeitos:[
"Anula praticamente todo o dano de quedas.",
"Reduz drasticamente impactos e colisões.",
"Gera carga cinética para uso posterior."
]
},

{
id:"recuo_nulo",
grau:3,
nome:"Recuo Nulo",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo absorve toda a força gerada pelo recuo de armas e explosões próximas.",
efeitos:[
"Elimina o recuo de armas de fogo.",
"Permite disparos contínuos com maior precisão.",
"Permanece por 5 rodadas."
]
},

{
id:"impacto_concentrado",
grau:4,
nome:"Impacto Concentrado",
tipo:"Ação",
pp:5,
alcance:"Corpo a Corpo",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Toda a energia cinética armazenada é condensada em um único golpe devastador.",
efeitos:[
"Consome toda a energia acumulada.",
"Causa dano massivo.",
"Arremessa o alvo para longe."
]
},

{
id:"liberacao_total",
grau:4,
nome:"Liberação Total",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Toda a energia armazenada é liberada de uma só vez em uma gigantesca onda de choque.",
efeitos:[
"Consome toda a energia acumulada.",
"Causa dano em área.",
"Empurra todas as criaturas próximas."
]
},

{
id:"reserva_cinetica",
grau:4,
nome:"Reserva Cinética",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"10 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O usuário estabiliza a energia absorvida, impedindo que ela se dissipe com o tempo.",
efeitos:[
"A energia cinética permanece armazenada por muito mais tempo.",
"Permite acumular cargas antes do combate.",
"Permanece por 10 rodadas."
]
}

]

},
 /* ==================================================
=================== ADAMANTO =========================
================================================== */

{
id:"adamanto",
nome:"Adamanto",
imagem:"defesa/adamanto.png",
tipo:"PROTOCOLO MAIOR",
categoria:"DEFESA",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"ENDURECIMENTO • ESPÍRITO • RESISTÊNCIA • CORPORAL",
descricao:"Fortalece progressivamente a estrutura do próprio corpo, tornando pele, músculos e ossos extremamente resistentes. Diferente de protocolos que criam barreiras, o Adamanto transforma o usuário na própria defesa.",

dossie:{
risco:"ALTO",
origem:"Anomalia de endurecimento biometálico.",
registro:"A energia anômala aumenta a densidade estrutural das células do usuário, reforçando continuamente seu corpo sem comprometer significativamente sua mobilidade. Em seus níveis mais elevados, sua resistência rivaliza com materiais de altíssima dureza.",
observacoes:[
"Especialista em combate direto.",
"Maior resistência física entre os Protocolos Maiores.",
"Dispensa barreiras externas para sobreviver."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Endurecimento",
descricao:"A pele, os músculos e a estrutura óssea tornam-se significativamente mais resistentes, reduzindo os efeitos de impactos e perfurações.",
bonusResistencia:2,
bonus:[
"Corpo reforçado.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Fortificação",
descricao:"O endurecimento se espalha por toda a estrutura corporal, formando uma defesa natural extremamente resistente.",
bonusResistencia:3,
bonus:[
"Estrutura corporal reforçada.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Monólito",
descricao:"O corpo suporta impactos extremos sem comprometer sua integridade estrutural, permanecendo firme mesmo sob intenso combate.",
bonusResistencia:4,
bonus:[
"Estabilidade física absoluta.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Indestrutível",
descricao:"A estrutura corporal atinge seu limite máximo de endurecimento, transformando o próprio corpo em uma verdadeira fortaleza.",
bonusResistencia:5,
bonus:[
"Corpo praticamente inabalável.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"pele_de_adamanto",
grau:1,
nome:"Pele de Adamanto",
tipo:"Ação",
pp:1,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A pele endurece instantaneamente formando uma camada protetora.",
efeitos:[
"Reduz o dano recebido de ataques físicos.",
"Protege todo o corpo.",
"Permanece por 5 rodadas."
]
},

{
id:"ossos_reforcados",
grau:1,
nome:"Ossos Reforçados",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Os ossos tornam-se extremamente densos e resistentes.",
efeitos:[
"Reduz dano causado por impactos.",
"Minimiza danos de quedas.",
"Dificulta fraturas."
]
},

{
id:"punhos_de_adamanto",
grau:1,
nome:"Punhos de Adamanto",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Os braços endurecem completamente para ataque e defesa.",
efeitos:[
"Ataques corpo a corpo causam +2d6 de dano.",
"Pode aparar ataques desarmado.",
"Golpes contam como ataques anômalos."
]
},

{
id:"lamina_corporal",
grau:2,
nome:"Lâmina Corporal",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Partes endurecidas do corpo assumem formato de lâminas afiadas.",
efeitos:[
"Ataques corpo a corpo causam +4d6 de dano.",
"Pode criar diferentes formatos de lâmina.",
"Armas corporais contam como anômalas."
]
},

{
id:"coluna_inquebravel",
grau:2,
nome:"Coluna Inquebrável",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Toda a estrutura corporal torna-se praticamente impossível de deslocar.",
efeitos:[
"Resiste a empurrões e arremessos.",
"Não pode ser derrubado por meios comuns.",
"Permanece por 5 rodadas."
]
},

{
id:"massa_aumentada",
grau:2,
nome:"Massa Aumentada",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A densidade corporal aumenta drasticamente.",
efeitos:[
"O usuário torna-se extremamente pesado.",
"Recebe estabilidade contra deslocamentos forçados.",
"Ataques de impacto causam dano adicional."
]
},
{
id:"modo_colosso",
grau:3,
nome:"Modo Colosso",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Toda a musculatura endurece e aumenta de volume, elevando a capacidade física do usuário.",
efeitos:[
"Recebe Vantagem em testes de Força.",
"Ataques corpo a corpo causam +4d6 de dano.",
"Pode destruir obstáculos resistentes com facilidade."
]
},

{
id:"corpo_monolitico",
grau:3,
nome:"Corpo Monolítico",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Grande parte do corpo transforma-se em uma estrutura extremamente rígida e praticamente inabalável.",
efeitos:[
"Imune a empurrões e arremessos comuns.",
"Reduz drasticamente danos de impacto.",
"Pode servir como cobertura para aliados adjacentes."
]
},

{
id:"fortificacao_muscular",
grau:3,
nome:"Fortificação Muscular",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Os músculos e tendões atingem seu limite estrutural durante o combate.",
efeitos:[
"Recebe Vantagem em testes de Força.",
"Pode erguer ou mover objetos extremamente pesados.",
"Ignora penalidades causadas por esforço físico."
]
},

{
id:"armadura_total",
grau:4,
nome:"Armadura Total",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Todo o corpo é revestido por uma armadura biometálica extremamente resistente.",
efeitos:[
"Todo o corpo fica completamente protegido.",
"Resiste a impactos, cortes e perfurações com muito mais eficiência.",
"Permanece por 5 rodadas."
]
},

{
id:"revestimento_completo",
grau:4,
nome:"Revestimento Completo",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma camada adicional de endurecimento cobre completamente a superfície corporal.",
efeitos:[
"Reduz significativamente o dano recebido.",
"Protege regiões críticas do corpo.",
"Permanece por 5 rodadas."
]
},

{
id:"indestrutivel",
grau:4,
nome:"Indestrutível",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O usuário leva seu corpo ao limite absoluto de endurecimento, tornando-se uma verdadeira fortaleza viva.",
efeitos:[
"Todos os danos físicos recebidos são reduzidos drasticamente.",
"Não pode ser derrubado, empurrado ou arremessado por meios convencionais.",
"Pode atravessar obstáculos físicos destruindo-os com o próprio corpo."
]
}

]

},
/* ==================================================
=============== BARREIRA DIRECIONAL ==================
================================================== */

{
id:"barreira_direcional",
nome:"Barreira Direcional",
imagem:"defesa/barreira_direcional.png",
tipo:"PROTOCOLO MAIOR",
categoria:"DEFESA",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"BARREIRA • ESPÍRITO • COBERTURA • CONTROLE",
descricao:"Projeta barreiras energéticas em qualquer direção para bloquear ataques, proteger aliados e remodelar rapidamente o campo de batalha. Diferente do Campo de Integridade, sua força está na criação de escudos externos extremamente resistentes.",

dossie:{
risco:"MODERADO",
origem:"Anomalia de projeção energética.",
registro:"O protocolo converte energia anômala em barreiras sólidas capazes de absorver impactos extremos. Usuários experientes podem criar diversas barreiras simultaneamente e reposicioná-las durante o combate.",
observacoes:[
"Especialista em cobertura e proteção direcional.",
"Excelente para proteger equipes.",
"Pode alterar rapidamente o terreno de combate."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Escudo",
descricao:"O agente aprende a projetar pequenas barreiras de energia capazes de interceptar ataques com rapidez e precisão.",
bonusAparar:2,
bonusResistencia:1,
bonus:[
"Barreiras energéticas básicas.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Muralha",
descricao:"As barreiras tornam-se maiores e mais estáveis, protegendo múltiplos aliados e suportando impactos mais intensos.",
bonusAparar:3,
bonusResistencia:2,
bonus:[
"Maior estabilidade estrutural.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Fortificação",
descricao:"O agente mantém diversas barreiras simultaneamente, formando linhas defensivas capazes de controlar o campo de batalha.",
bonusAparar:4,
bonusResistencia:3,
bonus:[
"Controle avançado das barreiras.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Bastião",
descricao:"As barreiras alcançam seu potencial máximo, tornando-se verdadeiras fortalezas de energia capazes de resistir aos ataques mais devastadores.",
bonusAparar:4,
bonusResistencia:4,
bonus:[
"Fortificações completas.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"escudo_balistico",
grau:1,
nome:"Escudo Balístico",
tipo:"Ação",
pp:1,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Projeta um escudo energético voltado para uma única direção.",
efeitos:[
"Bloqueia ataques vindos da frente.",
"Acompanha o usuário.",
"Permanece por 5 rodadas."
]
},

{
id:"parede_defensiva",
grau:1,
nome:"Parede Defensiva",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Cria uma barreira larga para bloquear corredores e passagens.",
efeitos:[
"Fornece Cobertura Total.",
"Bloqueia movimentação.",
"Permanece por 5 rodadas."
]
},

{
id:"muralha",
grau:1,
nome:"Muralha",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Ergue uma grande barreira energética capaz de proteger vários aliados.",
efeitos:[
"Protege múltiplas criaturas.",
"Funciona como cobertura pesada.",
"Permanece por 5 rodadas."
]
},

{
id:"escudo_retratil",
grau:2,
nome:"Escudo Retrátil",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A barreira aparece e desaparece instantaneamente conforme necessário.",
efeitos:[
"Pode ser ativada e recolhida livremente.",
"Protege apenas quando necessário.",
"Permanece por 5 rodadas."
]
},

{
id:"escudo_torre",
grau:2,
nome:"Escudo Torre",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Concentra toda a energia em um único escudo extremamente resistente.",
efeitos:[
"Grande resistência contra impactos.",
"Excelente contra ataques concentrados.",
"Permanece por 5 rodadas."
]
},

{
id:"cupula_parcial",
grau:2,
nome:"Cúpula Parcial",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Forma uma barreira semicircular voltada para a direção escolhida.",
efeitos:[
"Protege uma pequena área.",
"Bloqueia ataques frontais.",
"Permanece por 5 rodadas."
]
},
{
id:"corredor_blindado",
grau:3,
nome:"Corredor Blindado",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma sequência de barreiras é criada formando um corredor protegido para avanço ou retirada.",
efeitos:[
"Fornece Cobertura Total durante todo o percurso.",
"Protege aliados em movimento.",
"Permanece por 5 rodadas."
]
},

{
id:"linha_defensiva",
grau:3,
nome:"Linha Defensiva",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Diversos escudos energéticos são posicionados lado a lado formando uma linha fortificada.",
efeitos:[
"Cobre uma grande extensão do terreno.",
"Bloqueia projéteis e movimentação.",
"Permanece por 5 rodadas."
]
},

{
id:"barreira_angular",
grau:3,
nome:"Barreira Angular",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Projeta várias barreiras simultaneamente em diferentes ângulos para proteger diversos flancos.",
efeitos:[
"Protege múltiplas direções ao mesmo tempo.",
"Pode defender aliados espalhados.",
"Permanece por 5 rodadas."
]
},

{
id:"fortificacao_instantanea",
grau:4,
nome:"Fortificação Instantânea",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma posição defensiva completa é construída instantaneamente através de diversas barreiras energéticas.",
efeitos:[
"Gera múltiplas barreiras simultaneamente.",
"Cria cobertura para toda a equipe.",
"Permanece por 5 rodadas."
]
},

{
id:"escudo_avancado",
grau:4,
nome:"Escudo Avançado",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma grande barreira acompanha continuamente um alvo protegido.",
efeitos:[
"Acompanha todos os movimentos do alvo.",
"Protege contra ataques direcionados.",
"Permanece por 5 rodadas."
]
},

{
id:"bastiao",
grau:4,
nome:"Bastião",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A técnica máxima do protocolo ergue uma gigantesca fortificação energética capaz de transformar completamente o campo de batalha.",
efeitos:[
"Cobre uma grande área com barreiras extremamente resistentes.",
"Protege simultaneamente diversos aliados.",
"Bloqueia ataques e movimentação através das muralhas.",
"Permanece por 5 rodadas."
]
}

]

},

/* ==================================================
=============== CAMPO DE DISSIPAÇÃO ==================
================================================== */

{
id:"campo_dissipacao",
nome:"Campo de Dissipação",
imagem:"defesa/campo_dissipacao.png",
tipo:"PROTOCOLO MAIOR",
categoria:"DEFESA",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"DISSIPAÇÃO • ESPÍRITO • ENERGIA • DEFESA",
descricao:"Gera um campo capaz de neutralizar diferentes formas de energia antes que atinjam seu alvo. Em vez de bloquear ataques, o protocolo reduz ou elimina sua intensidade, tornando-se uma das melhores defesas contra ameaças anômalas.",

dossie:{
risco:"MODERADO",
origem:"Anomalia de neutralização energética.",
registro:"O Campo de Dissipação converte energia hostil em energia residual inofensiva. Usuários experientes conseguem enfraquecer ataques elementais, impactos, vibrações e até interferir em outros protocolos energéticos.",
observacoes:[
"Especialista contra ataques energéticos.",
"Excelente suporte defensivo.",
"Pode neutralizar diversos tipos de ameaça."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Neutralização",
descricao:"O usuário aprende a dissipar pequenas quantidades de energia hostil antes que elas causem dano significativo.",
bonusResistencia:2,
bonus:[
"Maior eficiência defensiva.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Estabilização",
descricao:"O campo torna-se mais estável, reduzindo continuamente os efeitos de ataques energéticos e anômalos.",
bonusResistencia:3,
bonus:[
"Neutralização ampliada.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Supressão",
descricao:"A dissipação passa a interferir até mesmo em fenômenos anômalos complexos, reduzindo drasticamente sua eficácia.",
bonusResistencia:4,
bonus:[
"Grande capacidade de dissipação.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Anulação",
descricao:"O campo alcança seu potencial máximo, convertendo ou dissipando enormes quantidades de energia antes que causem dano ao usuário.",
bonusResistencia:5,
bonus:[
"Dissipação máxima.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"dissipar_calor",
grau:1,
nome:"Dissipar Calor",
tipo:"Ação",
pp:1,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Remove rapidamente calor extremo de uma área ou alvo.",
efeitos:[
"Neutraliza fogo comum.",
"Reduz danos causados por calor.",
"Pode resfriar objetos superaquecidos."
]
},

{
id:"dissipar_frio",
grau:1,
nome:"Dissipar Frio",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Neutraliza baixas temperaturas e efeitos de congelamento.",
efeitos:[
"Remove gelo superficial.",
"Reduz efeitos de congelamento.",
"Normaliza rapidamente a temperatura."
]
},

{
id:"dissipar_energia",
grau:1,
nome:"Dissipar Energia",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Enfraquece rajadas e ataques energéticos antes que atinjam seu alvo.",
efeitos:[
"Reduz o dano de ataques energéticos.",
"Enfraquece feixes e projéteis de energia.",
"Pode proteger aliados próximos."
]
},

{
id:"dissipar_som",
grau:2,
nome:"Dissipar Som",
tipo:"Ação",
pp:3,
alcance:"Área Média",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Absorve vibrações sonoras dentro de uma área.",
efeitos:[
"Neutraliza ataques sonoros.",
"Abafa completamente a área.",
"Permanece por 3 rodadas."
]
},

{
id:"dissipar_impacto",
grau:2,
nome:"Dissipar Impacto",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O campo converte parte da força de impactos em energia inofensiva.",
efeitos:[
"Reduz dano causado por impactos físicos.",
"Protege contra explosões.",
"Permanece por 5 rodadas."
]
},

{
id:"dissipacao_continua",
grau:2,
nome:"Dissipação Contínua",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma zona permanente de dissipação acompanha o usuário durante o combate.",
efeitos:[
"Neutraliza pequenas fontes de energia automaticamente.",
"Protege continuamente o usuário.",
"Permanece por 5 rodadas."
]
},
{
id:"anulacao",
grau:3,
nome:"Anulação",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Desestabiliza um efeito energético ativo até fazê-lo colapsar.",
efeitos:[
"Pode cancelar um efeito energético ativo.",
"Enfraquece barreiras e campos de energia.",
"Não afeta efeitos permanentes."
]
},

{
id:"equalizacao",
grau:3,
nome:"Equalização",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Distribui uniformemente a energia recebida para reduzir sua intensidade.",
efeitos:[
"Reduz danos sucessivos de uma mesma fonte.",
"Evita picos de energia concentrada.",
"Permanece por 5 rodadas."
]
},

{
id:"purga_energetica",
grau:3,
nome:"Purga Energética",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Remove energia acumulada de equipamentos, criaturas ou estruturas.",
efeitos:[
"Descarrega dispositivos energizados.",
"Enfraquece equipamentos alimentados por energia.",
"Pode remover acúmulos energéticos perigosos."
]
},

{
id:"colapso_de_campo",
grau:4,
nome:"Colapso de Campo",
tipo:"Ação",
pp:5,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Provoca uma instabilidade violenta em um campo energético inimigo até fazê-lo colapsar.",
efeitos:[
"Destrói ou enfraquece barreiras energéticas.",
"Interrompe técnicas sustentadas por energia.",
"Pode afetar múltiplos campos próximos."
]
},

{
id:"ruido_energetico",
grau:4,
nome:"Ruído Energético",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O ambiente é preenchido por interferências energéticas que dificultam o funcionamento de poderes anômalos.",
efeitos:[
"Reduz a eficiência de técnicas energéticas.",
"Interfere em dispositivos eletrônicos avançados.",
"Permanece por 5 rodadas."
]
},

{
id:"cancelamento",
grau:4,
nome:"Cancelamento",
tipo:"Ação",
pp:5,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"A manifestação máxima do protocolo neutraliza completamente uma fonte de energia antes que ela produza qualquer efeito.",
efeitos:[
"Pode dissipar completamente um ataque energético.",
"Neutraliza explosões, feixes e fenômenos energéticos.",
"Também pode encerrar uma técnica sustentada ativa."
]
}

]

},
/* ==================================================
=============== CAMPO DE INTEGRIDADE =================
================================================== */

{
id:"campo_integridade",
nome:"Campo de Integridade",
imagem:"defesa/campo_integridade.png",
tipo:"PROTOCOLO MAIOR",
categoria:"DEFESA",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"BARREIRA • ESPÍRITO • DEFESA • PROTEÇÃO",
descricao:"Projeta um campo energético que envolve completamente o corpo do usuário, absorvendo impactos antes que atinjam sua estrutura física. Diferente de escudos direcionais, a proteção permanece ativa em todas as direções.",

dossie:{
risco:"MODERADO",
origem:"Anomalia de estabilização energética.",
registro:"O protocolo gera um campo de integridade altamente estável que acompanha todos os movimentos do usuário. Conforme evolui, torna-se capaz de proteger aliados e adaptar sua resistência aos impactos recebidos.",
observacoes:[
"Especialista em proteção individual.",
"Proteção constante em 360°.",
"Excelente contra ataques vindos de múltiplas direções."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Integridade Inicial",
descricao:"Uma fina camada de energia envolve continuamente o corpo do usuário, absorvendo parte dos impactos antes que atinjam sua armadura ou pele.",
bonusAparar:1,
bonusResistencia:2,
bonus:[
"Campo energético permanente.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Campo Estável",
descricao:"O campo torna-se mais denso e acompanha perfeitamente todos os movimentos do usuário, reforçando sua proteção em combate.",
bonusAparar:2,
bonusResistencia:3,
bonus:[
"Maior estabilidade defensiva.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Campo Adaptativo",
descricao:"A barreira redistribui automaticamente a energia dos impactos, reduzindo danos e mantendo sua integridade por mais tempo.",
bonusAparar:3,
bonusResistencia:4,
bonus:[
"Absorção otimizada de impactos.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Integridade Absoluta",
descricao:"O campo energético atinge seu potencial máximo, envolvendo continuamente todo o corpo com uma defesa extremamente resistente e responsiva.",
bonusAparar:4,
bonusResistencia:5,
bonus:[
"Proteção máxima.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"escudo_integral",
grau:1,
nome:"Escudo Integral",
tipo:"Ação",
pp:1,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O campo de integridade torna-se visível e muito mais denso ao redor do corpo.",
efeitos:[
"Reduz significativamente o dano recebido.",
"Protege o corpo inteiro.",
"Permanece por 5 rodadas."
]
},

{
id:"reforco_de_integridade",
grau:1,
nome:"Reforço de Integridade",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A densidade da barreira aumenta rapidamente para suportar grandes impactos.",
efeitos:[
"Amplia temporariamente a resistência do campo.",
"Excelente contra ataques concentrados.",
"Permanece por 3 rodadas."
]
},

{
id:"segunda_pele",
grau:1,
nome:"Segunda Pele",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A barreira adapta-se perfeitamente aos movimentos do usuário.",
efeitos:[
"Não limita movimentação.",
"Permite realizar ações normalmente.",
"Permanece por 5 rodadas."
]
},

{
id:"sobrecarga_defensiva",
grau:2,
nome:"Sobrecarga Defensiva",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"2 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Toda a energia disponível é direcionada para fortalecer a barreira.",
efeitos:[
"Suporta ataques extremamente poderosos.",
"Reduz drasticamente o dano recebido.",
"Permanece por 2 rodadas."
]
},

{
id:"integridade_compartilhada",
grau:2,
nome:"Integridade Compartilhada",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Parte do campo de integridade é estendida para proteger um aliado próximo.",
efeitos:[
"O aliado recebe uma barreira protetora.",
"A proteção acompanha seus movimentos.",
"Permanece por 5 rodadas."
]
},

{
id:"casulo",
grau:2,
nome:"Casulo",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma esfera energética envolve completamente um alvo para protegê-lo.",
efeitos:[
"Bloqueia ataques externos.",
"O alvo permanece protegido enquanto durar a técnica.",
"Pode ser utilizada em aliados ou no próprio usuário."
]
},
{
id:"estabilizacao",
grau:3,
nome:"Estabilização",
tipo:"Ação",
pp:4,
alcance:"Toque",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"O campo de integridade estabiliza imediatamente o corpo de um alvo ferido.",
efeitos:[
"Interrompe agravamentos de ferimentos.",
"Reduz hemorragias e danos internos.",
"Permite movimentar o alvo com segurança."
]
},

{
id:"integridade_adaptativa",
grau:3,
nome:"Integridade Adaptativa",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O campo aprende com cada impacto recebido, tornando-se mais eficiente durante o combate.",
efeitos:[
"Cada ataque bloqueado fortalece temporariamente a barreira.",
"Reduz progressivamente o dano recebido.",
"Os benefícios são perdidos ao término da técnica."
]
},

{
id:"reforco_vital",
grau:3,
nome:"Reforço Vital",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O campo concentra sua proteção sobre órgãos e regiões críticas do corpo.",
efeitos:[
"Prioriza a proteção de pontos vitais.",
"Reduz significativamente danos críticos.",
"Permanece por 5 rodadas."
]
},

{
id:"integridade_total",
grau:4,
nome:"Integridade Total",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Toda a energia disponível é convertida em um campo de proteção máximo envolvendo completamente o usuário.",
efeitos:[
"A barreira opera em sua capacidade máxima.",
"Reduz drasticamente todo dano recebido.",
"Permanece por 5 rodadas."
]
},

{
id:"fortaleza_de_integridade",
grau:4,
nome:"Fortaleza de Integridade",
tipo:"Ação",
pp:5,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O campo de integridade expande-se protegendo todos os aliados próximos simultaneamente.",
efeitos:[
"Todos os aliados na área recebem uma barreira individual.",
"As barreiras acompanham seus respectivos usuários.",
"Permanece por 5 rodadas."
]
},

{
id:"integridade_perfeita",
grau:4,
nome:"Integridade Perfeita",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A técnica suprema do protocolo cria um campo energético praticamente impenetrável ao redor do usuário.",
efeitos:[
"Reduz ao mínimo possível o dano recebido.",
"Protege completamente o corpo em 360°.",
"Enquanto ativa, a barreira não sofre degradação por ataques consecutivos."
]
}

]

},
/* ==================================================
====================== ÉGIDE =========================
================================================== */

{
id:"egide",
nome:"Égide",
imagem:"defesa/egide.png",
tipo:"PROTOCOLO MAIOR",
categoria:"DEFESA",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"FORTIFICAÇÃO • ESPÍRITO • BARREIRAS • SUPORTE",
descricao:"Especializado em proteger grupos inteiros através de enormes barreiras energéticas. Enquanto outros protocolos defendem o usuário, a Égide transforma qualquer posição em uma verdadeira fortaleza.",

dossie:{
risco:"MODERADO",
origem:"Anomalia de fortificação energética.",
registro:"A Égide materializa grandes estruturas defensivas capazes de proteger equipes, veículos e posições estratégicas. Seu foco está na defesa coletiva e na criação de zonas seguras durante operações militares.",
observacoes:[
"Especialista em proteção coletiva.",
"Excelente para missões defensivas.",
"Ideal para manter posições estratégicas."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Proteção",
descricao:"O usuário projeta barreiras amplas capazes de proteger aliados próximos contra ataques inimigos.",
bonusResistencia:2,
bonus:[
"Barreiras de proteção coletiva.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Fortificação",
descricao:"As barreiras tornam-se maiores e mais resistentes, cobrindo áreas mais amplas do campo de batalha.",
bonusResistencia:3,
bonus:[
"Maior cobertura defensiva.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Baluarte",
descricao:"Diversas estruturas defensivas podem permanecer ativas simultaneamente, protegendo equipes inteiras durante o combate.",
bonusResistencia:4,
bonus:[
"Proteção em larga escala.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Fortaleza",
descricao:"A Égide transforma qualquer posição defensiva em uma verdadeira fortaleza energética, capaz de suportar ataques devastadores.",
bonusResistencia:5,
bonus:[
"Defesa máxima.",
"Desbloqueia Técnicas Grau IV."
]
}

],
tecnicas:[

{
id:"domo_protetor",
grau:1,
nome:"Domo Protetor",
tipo:"Ação",
pp:1,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Cria uma grande cúpula energética protegendo todos em seu interior.",
efeitos:[
"Bloqueia ataques externos.",
"Protege múltiplos aliados.",
"Permanece por 5 rodadas."
]
},

{
id:"bastiao",
grau:1,
nome:"Bastião",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma fortificação energética extremamente resistente é criada.",
efeitos:[
"Fornece Cobertura Total.",
"Absorve grandes impactos.",
"Permanece por 5 rodadas."
]
},

{
id:"fortaleza",
grau:1,
nome:"Fortaleza",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Expande significativamente a área protegida pelas barreiras.",
efeitos:[
"Aumenta a área protegida.",
"Protege diversos aliados.",
"Permanece por 5 rodadas."
]
},

{
id:"escudo_compartilhado",
grau:2,
nome:"Escudo Compartilhado",
tipo:"Ação",
pp:3,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Distribui uma barreira energética entre todos os aliados próximos.",
efeitos:[
"Todos os aliados recebem proteção.",
"As barreiras acompanham seus movimentos.",
"Permanece por 5 rodadas."
]
},

{
id:"parede_de_egide",
grau:2,
nome:"Parede de Égide",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Materializa uma enorme muralha energética para bloquear completamente uma direção.",
efeitos:[
"Bloqueia passagem e projéteis.",
"Fornece Cobertura Total.",
"Permanece por 5 rodadas."
]
},

{
id:"muralha_circular",
grau:2,
nome:"Muralha Circular",
tipo:"Ação",
pp:3,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Ergue uma barreira circular protegendo completamente uma posição.",
efeitos:[
"Proteção em 360°.",
"Isola completamente a área.",
"Permanece por 5 rodadas."
]
},
{
id:"zona_segura",
grau:3,
nome:"Zona Segura",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma área protegida é criada para permitir reorganização e recuperação da equipe.",
efeitos:[
"Aliados dentro da área permanecem protegidos.",
"Bloqueia ataques vindos do exterior.",
"Permanece por 5 rodadas."
]
},

{
id:"cobertura_total",
grau:3,
nome:"Cobertura Total",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Barreiras energéticas cobrem todos os ângulos da posição defensiva.",
efeitos:[
"Proteção contra ataques de qualquer direção.",
"Barreiras interligadas.",
"Permanece por 5 rodadas."
]
},

{
id:"protecao_de_comboio",
grau:3,
nome:"Proteção de Comboio",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"As barreiras acompanham continuamente um grupo ou veículo durante seu deslocamento.",
efeitos:[
"Protege aliados em movimento.",
"As barreiras acompanham o deslocamento.",
"Permanece por 5 rodadas."
]
},

{
id:"escudo_orbital",
grau:4,
nome:"Escudo Orbital",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Diversos escudos flutuam continuamente ao redor dos aliados interceptando ataques automaticamente.",
efeitos:[
"Cada aliado recebe um escudo independente.",
"Os escudos reposicionam-se automaticamente.",
"Permanece por 5 rodadas."
]
},

{
id:"linha_de_defesa",
grau:4,
nome:"Linha de Defesa",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Diversas fortificações energéticas conectam-se formando uma linha defensiva contínua.",
efeitos:[
"Cria uma extensa fortificação.",
"Bloqueia avanço inimigo.",
"Permanece por 5 rodadas."
]
},

{
id:"bastiao_supremo",
grau:4,
nome:"Bastião Supremo",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A manifestação máxima da Égide transforma completamente a área em uma fortaleza energética praticamente impenetrável.",
efeitos:[
"Protege todos os aliados na área.",
"Cria múltiplas barreiras interligadas.",
"Bloqueia ataques e movimentação através das muralhas.",
"Permanece por 5 rodadas."
]
}

]

},

/* ==================================================
======================= PERSEU ======================
================================================== */

{
    id:"perseu",
    nome:"Perseu",
    imagem:"defesa/perseu.png",
    tipo:"PROTOCOLO MAIOR",
    categoria:"MOBILIDADE",
    matriz:"Estável",
    modoBonus:"acumulativo",
    classificacao:"CINÉTICA • ESPÍRITO • MOBILIDADE • PREDITIVO",

    descricao:"Permite ao agente interpretar movimentos, antecipar trajetórias e explorar aberturas no campo de batalha, realizando deslocamentos precisos e reposicionamentos antes que seus adversários consigam reagir.",

    dossie:{
        risco:"MODERADO",
        origem:"Anomalia de processamento preditivo e percepção cinética avançada.",
        registro:"O agente demonstra capacidade extraordinária de interpretar padrões de movimento e calcular trajetórias prováveis, utilizando essas informações para otimizar seu posicionamento e deslocamento.",
        observacoes:[
            "A antecipação depende de movimentos ou padrões que possam ser observados.",
            "O protocolo não concede conhecimento automático sobre intenções ou ações futuras.",
            "Movimentos imprevisíveis e alterações repentinas podem comprometer as previsões.",
            "A precisão das respostas depende da capacidade física do agente."
        ]
    },

  graus:[
{
grau:1,
titulo:"GRAU I",
nome:"Leitura de Trajetória",
descricao:"O agente interpreta rapidamente o ambiente e identifica trajetórias seguras para atravessar o campo de batalha.",
bonusMovimento:1,
bonusAparar:1,
bonus:[
"Desbloqueia Técnicas Grau I."
]
},
{
grau:2,
titulo:"GRAU II",
nome:"Deslocamento Preditivo",
descricao:"A análise contínua dos movimentos inimigos permite reposicionamentos precisos e antecipação de ameaças.",
bonusMovimento:2,
bonusAparar:2,
bonus:[
"Desbloqueia Técnicas Grau II."
]
},
{
grau:3,
titulo:"GRAU III",
nome:"Posicionamento Perfeito",
descricao:"O agente calcula trajetórias complexas em frações de segundo, explorando qualquer abertura disponível durante o combate.",
bonusMovimento:3,
bonusAparar:3,
bonus:[
"Desbloqueia Técnicas Grau III."
]
},
{
grau:4,
titulo:"GRAU IV",
nome:"Caminho Inevitável",
descricao:"Cada movimento é calculado com precisão extraordinária, permitindo atravessar zonas de combate aproveitando as menores brechas defensivas.",
bonusMovimento:4,
bonusAparar:4,
bonus:[
"Desbloqueia Técnicas Grau IV."
]
}
],

    tecnicas:[
        {
            id:"leitura_de_trajetoria",
            grau:1,
            nome:"Leitura de Trajetória",
            tipo:"Ação",
            pp:1,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente interpreta movimentos corporais, deslocamentos e padrões de trajetória, identificando antecipadamente a direção provável de alvos em movimento.",
            efeitos:[
                "Recebe +2 em testes de Perceber para acompanhar criaturas em movimento.",
                "Identifica a direção e a velocidade aproximada de alvos visíveis.",
                "Reduz penalidades causadas por alvos em movimento durante ataques à distância."
            ]
        },
        {
            id:"passo_antecipado",
            grau:1,
            nome:"Passo Antecipado",
            tipo:"Reação",
            pp:2,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente identifica o início de um movimento e se desloca imediatamente para uma posição mais vantajosa antes que a ação adversária seja concluída.",
            efeitos:[
                "Pode se deslocar até 2 metros quando uma criatura visível iniciar um movimento em sua direção.",
                "O deslocamento precisa terminar em um espaço desocupado.",
                "Não pode atravessar obstáculos ou ignorar restrições físicas."
            ]
        },
        {
            id:"ponto_cego",
            grau:1,
            nome:"Ponto Cego",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"1 rodada",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente utiliza o posicionamento e os ângulos de visão dos adversários para atravessar seus campos de percepção, dificultando que acompanhem seus movimentos.",
            efeitos:[
                "Pode se deslocar até metade do deslocamento normal sem provocar ataques de oportunidade de criaturas que não estejam adjacentes ao destino.",
                "Recebe +2 em testes de Furtividade realizados durante esse deslocamento.",
                "Não concede invisibilidade e não funciona contra criaturas que acompanhem sua posição por outros sentidos."
            ]
        },
        {
            id:"interceptacao_precisa",
            grau:2,
            nome:"Interceptação Precisa",
            tipo:"Reação",
            pp:3,
            alcance:"10 metros",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente calcula a trajetória de uma criatura em movimento e ocupa antecipadamente uma posição capaz de interromper seu avanço.",
            efeitos:[
                "Pode se deslocar até metade do deslocamento normal para alcançar uma posição no caminho de uma criatura visível.",
                "O movimento da criatura é interrompido quando ela alcança a posição ocupada pelo agente.",
                "A criatura pode realizar um teste resistido de Força para atravessar a interceptação.",
                "Não funciona contra criaturas muito maiores ou deslocamentos que não possam ser fisicamente bloqueados."
            ]
        },
        {
            id:"deslocamento_preditivo",
            grau:2,
            nome:"Deslocamento Preditivo",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente calcula continuamente os movimentos ao seu redor, escolhendo antecipadamente rotas que reduzem o tempo e o risco de deslocamento.",
            efeitos:[
                "Recebe +2 em testes de Agilidade para atravessar obstáculos e mudar de direção durante o movimento.",
                "Ignora penalidades de deslocamento causadas por obstáculos pequenos e movimentação de multidões.",
                "Pode dividir seu deslocamento entre diferentes direções sem perder distância percorrida."
            ]
        },
        {
            id:"evasao_calculada",
            grau:2,
            nome:"Evasão Calculada",
            tipo:"Reação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente calcula o ponto de impacto de um ataque e executa um deslocamento mínimo para escapar da trajetória prevista.",
            efeitos:[
                "Recebe +2 em um teste de Agilidade para evitar um ataque direcionado contra ele.",
                "Se evitar completamente o ataque, pode se deslocar até 2 metros para uma posição desocupada.",
                "Não funciona contra ataques em área ou efeitos que ocupem completamente sua posição."
            ]
        },
                {
            id:"ruptura_de_cerco",
            grau:3,
            nome:"Ruptura de Cerco",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente identifica a menor abertura em uma formação inimiga e atravessa o cerco antes que os adversários consigam fechar a passagem.",
            efeitos:[
                "Pode atravessar espaços ocupados por inimigos durante seu deslocamento.",
                "Cada inimigo atravessado pode realizar um teste de Agilidade para impedir a passagem.",
                "O agente não pode terminar o movimento em um espaço ocupado.",
                "Não permite atravessar paredes ou obstáculos sólidos."
            ]
        },
        {
            id:"travessia_de_ameacas",
            grau:3,
            nome:"Travessia de Ameaças",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"1 rodada",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente calcula simultaneamente as trajetórias de múltiplos ataques e atravessa uma zona de perigo utilizando intervalos mínimos entre os impactos.",
            efeitos:[
                "Pode atravessar uma área ameaçada sem provocar ataques de oportunidade.",
                "Recebe +2 em testes de Agilidade para evitar ataques durante o deslocamento.",
                "Não concede proteção contra ataques em área ou perigos que ocupem completamente o trajeto."
            ]
        },
        {
            id:"posicionamento_perfeito",
            grau:3,
            nome:"Posicionamento Perfeito",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente identifica a posição mais vantajosa dentro do campo de batalha e se desloca até ela aproveitando brechas na movimentação adversária.",
            efeitos:[
                "Pode se deslocar até seu deslocamento normal para alcançar uma posição visível e desocupada.",
                "Recebe +2 no próximo teste de ataque realizado contra um inimigo que não tenha acompanhado seu reposicionamento.",
                "O bônus termina ao final da próxima ação do agente."
            ]
        },
        {
            id:"movimento_impossivel",
            grau:4,
            nome:"Movimento Impossível",
            tipo:"Reação",
            pp:4,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente calcula uma sequência de movimentos extremamente precisa, escapando de uma situação que normalmente não permitiria uma saída convencional.",
            efeitos:[
                "Pode se deslocar até metade do deslocamento normal mesmo quando estiver cercado por adversários.",
                "Ignora ataques de oportunidade provocados por esse deslocamento.",
                "Pode atravessar espaços estreitos e brechas físicas pelas quais seu corpo consiga passar.",
                "Não permite escapar de imobilização, agarrões ou restrições que impeçam fisicamente o movimento."
            ]
        },
        {
            id:"dominio_de_trajetorias",
            grau:4,
            nome:"Domínio de Trajetórias",
            tipo:"Ação",
            pp:4,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente interpreta continuamente os movimentos do campo de batalha, antecipando trajetórias e identificando oportunidades de deslocamento em tempo real.",
            efeitos:[
                "Recebe +2 em testes de Agilidade para movimentação, reposicionamento e travessia de obstáculos.",
                "Pode identificar a trajetória provável de até 3 criaturas visíveis.",
                "Ignora penalidades de deslocamento causadas por terreno difícil comum.",
                "Não prevê movimentos imprevisíveis ou ameaças que não consiga perceber."
            ]
        },
        {
            id:"caminho_inevitavel",
            grau:4,
            nome:"Caminho Inevitável",
            tipo:"Ação",
            pp:5,
            alcance:"Pessoal",
            duracao:"1 rodada",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente calcula uma sequência perfeita de deslocamentos e executa uma rota aparentemente impossível, atravessando o campo de batalha até alcançar seu destino.",
            efeitos:[
                "Pode percorrer até o triplo do deslocamento normal durante a rodada.",
                "Ignora ataques de oportunidade e penalidades de terreno difícil comum durante o percurso.",
                "Pode atravessar espaços ocupados por inimigos, desde que consiga fisicamente passar por eles.",
                "Recebe +2 em um teste de Agilidade realizado durante o deslocamento.",
                "Não atravessa barreiras sólidas, espaços intransponíveis ou efeitos que impeçam movimentação."
            ]
        }
    ]
},
/* ==================================================
====================== VETOR =========================
================================================== */

{
id:"vetor",
nome:"Vetor",
imagem:"defesa/vetor.png",
tipo:"PROTOCOLO MAIOR",
categoria:"DEFESA",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"VETORES • ESPÍRITO • MOVIMENTO • CONTROLE",
descricao:"Manipula vetores de movimento e forças físicas, permitindo alterar trajetórias, impulsionar aliados, desviar projéteis e controlar completamente o deslocamento de objetos e inimigos.",

dossie:{
risco:"ALTO",
origem:"Anomalia de manipulação vetorial.",
registro:"O protocolo altera a direção e intensidade das forças aplicadas sobre qualquer objeto ou criatura. Em níveis avançados torna-se possível controlar completamente o fluxo de movimento dentro de uma área.",
observacoes:[
"Especialista em controle de movimento.",
"Excelente contra projéteis.",
"Combina defesa, mobilidade e controle."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Manipulação Vetorial",
descricao:"O usuário aprende a alterar pequenas forças e trajetórias, desviando ataques e objetos em movimento.",
bonusAparar:2,
bonus:[
"Controle básico de vetores.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Redirecionamento",
descricao:"Vetores maiores passam a ser manipulados com precisão, permitindo alterar a trajetória de ataques mais poderosos.",
bonusAparar:3,
bonus:[
"Maior estabilidade vetorial.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Domínio Vetorial",
descricao:"O usuário controla simultaneamente diversos vetores de movimento, desviando ameaças de diferentes direções.",
bonusAparar:4,
bonus:[
"Controle avançado de forças.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Campo Vetorial",
descricao:"A manipulação vetorial envolve continuamente o usuário, alterando automaticamente a trajetória de ataques e projéteis próximos.",
bonusAparar:5,
bonus:[
"Manipulação vetorial máxima.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"redirecionar_projeteis",
grau:1,
nome:"Redirecionar Projéteis",
tipo:"Reação",
pp:1,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Altera a trajetória de disparos antes que atinjam o alvo.",
efeitos:[
"Desvia projéteis para outra direção.",
"Pode proteger aliados próximos.",
"Funciona contra múltiplos disparos leves."
]
},

{
id:"inversao_vetorial",
grau:1,
nome:"Inversão Vetorial",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Inverte completamente a direção de uma força aplicada.",
efeitos:[
"Arremessa o alvo na direção oposta.",
"Pode inverter objetos em movimento.",
"Afeta também ataques físicos."
]
},

{
id:"vetor_zero",
grau:1,
nome:"Vetor Zero",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"1 rodada",
teste:"Espírito",
resistencia:"Força",
descricao:"Cancela completamente o movimento de um alvo.",
efeitos:[
"Interrompe deslocamentos.",
"Pode parar objetos em movimento.",
"O efeito dura até o início do próximo turno."
]
},

{
id:"vetor_ascendente",
grau:2,
nome:"Vetor Ascendente",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Lança violentamente um alvo para cima alterando seu vetor de movimento.",
efeitos:[
"Arremessa o alvo verticalmente.",
"Pode causar dano por queda.",
"Interrompe investidas."
]
},

{
id:"vetor_descendente",
grau:2,
nome:"Vetor Descendente",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Inverte o vetor de um alvo forçando-o contra o solo.",
efeitos:[
"Derruba o alvo.",
"Causa dano por impacto.",
"Pode afetar criaturas voadoras."
]
},

{
id:"propulsao",
grau:2,
nome:"Propulsão",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Aplica uma poderosa força de impulso sobre um alvo.",
efeitos:[
"Impulsiona aliados rapidamente.",
"Permite saltos extremos.",
"Pode lançar objetos pesados."
]
},
{
id:"impulso_lateral",
grau:3,
nome:"Impulso Lateral",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Altera instantaneamente o vetor de deslocamento de um alvo para os lados.",
efeitos:[
"Desvia inimigos de ataques.",
"Move aliados para cobertura.",
"Interrompe investidas e cargas."
]
},

{
id:"repulsao",
grau:3,
nome:"Repulsão",
tipo:"Ação",
pp:4,
alcance:"Área Média",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Uma poderosa onda vetorial afasta tudo ao redor do usuário.",
efeitos:[
"Empurra criaturas e objetos.",
"Abre espaço imediatamente.",
"Pode derrubar alvos."
]
},

{
id:"atracao",
grau:3,
nome:"Atração",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Manipula vetores para puxar um alvo diretamente até o ponto desejado.",
efeitos:[
"Puxa criaturas ou objetos.",
"Interrompe fugas.",
"Pode aproximar aliados rapidamente."
]
},

{
id:"ricochete",
grau:4,
nome:"Ricochete",
tipo:"Ação",
pp:5,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Projéteis têm seus vetores alterados continuamente, mudando de direção diversas vezes antes de atingir o alvo.",
efeitos:[
"Redireciona disparos sucessivamente.",
"Permite atingir alvos atrás de cobertura.",
"Permanece por 5 rodadas."
]
},

{
id:"mudanca_de_trajetoria",
grau:4,
nome:"Mudança de Trajetória",
tipo:"Reação",
pp:5,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Qualquer objeto em movimento pode ter sua trajetória completamente alterada antes de atingir o destino.",
efeitos:[
"Desvia projéteis, veículos ou criaturas em movimento.",
"Pode proteger aliados de ataques letais.",
"Altera completamente a direção do deslocamento."
]
},

{
id:"campo_vetorial",
grau:4,
nome:"Campo Vetorial",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"A manifestação máxima do protocolo cria uma zona onde todos os vetores de movimento são controlados pelo usuário.",
efeitos:[
"Manipula continuamente o movimento de criaturas e objetos na área.",
"Pode acelerar, desacelerar, empurrar ou puxar alvos livremente.",
"Projéteis podem ser desviados automaticamente.",
"Permanece por 5 rodadas."
]
}

]

},
);

// ==================================================
// MOBILIDADE
// ==================================================
window.ST0_PROTOCOLOS.mobilidade.push(

/* ==================================================
==================== ELASTICIDADE ====================
================================================== */
{
id:"elasticidade",
nome:"Elasticidade",
imagem:"mobilidade/elasticidade.png",
tipo:"PROTOCOLO MAIOR",
categoria:"MOBILIDADE",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"DEFORMAÇÃO • ESPÍRITO • MOBILIDADE • CORPORAL",
descricao:"Permite alterar livremente a elasticidade, compressão e extensão do próprio corpo. O usuário pode esticar membros, absorver impactos, deformar sua estrutura física e executar movimentos impossíveis para organismos convencionais.",

dossie:{
risco:"MODERADO",
origem:"Anomalia de deformação molecular.",
registro:"A energia anômala altera temporariamente as propriedades físicas dos tecidos corporais, permitindo que o organismo se estenda, comprima e deforme sem sofrer danos estruturais. Em níveis avançados, o usuário consegue converter deformações em impulsos cinéticos e executar movimentos extraordinários.",
observacoes:[
"Especialista em mobilidade corporal.",
"Excelente capacidade de adaptação física.",
"Permite atravessar obstáculos e executar manobras incomuns."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Flexibilidade",
descricao:"O corpo adquire elasticidade anômala, permitindo deformações e extensões muito além dos limites humanos.",
bonusMovimento:2,
bonus:[
"Elasticidade corporal básica.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Deformação",
descricao:"O controle corporal permite compressões extremas, grandes alongamentos e movimentos impossíveis para um corpo comum.",
bonusMovimento:4,
bonusAparar:1,
bonus:[
"Controle avançado de deformação.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Elasticidade Adaptativa",
descricao:"O organismo adapta automaticamente sua elasticidade à força, direção e intensidade dos impactos e movimentos.",
bonusMovimento:6,
bonusAparar:2,
bonus:[
"Adaptação corporal avançada.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Elasticidade Absoluta",
descricao:"O corpo alcança seu potencial máximo de deformação, realizando extensões extraordinárias, absorvendo impactos e movimentando-se com liberdade incomum.",
bonusMovimento:8,
bonusAparar:3,
bonus:[
"Controle corporal máximo.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"alongamento_extremo",
grau:1,
nome:"Alongamento Extremo",
tipo:"Ação",
pp:1,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Estende partes do corpo por grandes distâncias sem comprometer sua mobilidade.",
efeitos:[
"Permite alcançar objetos e alvos distantes.",
"Amplia o alcance de ataques corpo a corpo.",
"Permite alcançar locais elevados ou inacessíveis."
]
},

{
id:"compressao_corporal",
grau:1,
nome:"Compressão Corporal",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Comprime temporariamente toda a estrutura corporal para atravessar espaços extremamente estreitos.",
efeitos:[
"Permite atravessar aberturas muito pequenas.",
"Facilita escapar de contenções físicas.",
"Não causa danos ao organismo."
]
},

{
id:"salto_elastico",
grau:1,
nome:"Salto Elástico",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Armazena tensão na estrutura corporal e libera toda a energia acumulada em um salto gigantesco.",
efeitos:[
"Amplia drasticamente a distância do salto.",
"Permite alcançar grandes alturas.",
"Pode ser utilizado para atravessar obstáculos."
]
},

{
id:"impacto_reverso",
grau:2,
nome:"Impacto Reverso",
tipo:"Reação",
pp:3,
alcance:"Pessoal",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Deforma o corpo ao receber um impacto, absorvendo parte da força e devolvendo-a contra sua origem.",
efeitos:[
"Absorve parte da energia de um impacto físico.",
"Devolve a força acumulada em um contra-ataque.",
"Pode empurrar ou desequilibrar o agressor."
]
},

{
id:"arremesso_elastico",
grau:2,
nome:"Arremesso Elástico",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Estende os membros e utiliza a tensão acumulada para arremessar objetos ou inimigos.",
efeitos:[
"Permite lançar objetos a grandes distâncias.",
"Pode arremessar criaturas dentro do alcance.",
"Utiliza a força elástica para ampliar o impulso."
]
},

{
id:"ancoragem",
grau:2,
nome:"Ancoragem",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Estende e fixa partes do corpo em superfícies, criando pontos de ancoragem para estabilização e manobras.",
efeitos:[
"Impede deslocamentos forçados enquanto ancorado.",
"Permite realizar movimentos suspensos.",
"Possibilita mudar rapidamente de direção utilizando pontos de apoio."
]
},
{
    id:"locomocao_serpentina",
    grau:3,
    nome:"Locomoção Serpentina",
    tipo:"Ação",
    pp:3,
    alcance:"Pessoal",
    duracao:"5 rodadas",
    teste:"Agilidade",
    resistencia:"",
    descricao:"O agente desloca seu corpo por movimentos ondulatórios e deformações contínuas, atravessando espaços estreitos e contornando obstáculos sem perder velocidade.",
    efeitos:[
        "Pode atravessar aberturas estreitas que normalmente não permitiriam a passagem de seu corpo.",
        "Ignora penalidades de terreno causadas por obstáculos físicos baixos ou irregulares.",
        "Pode se deslocar por espaços ocupados por criaturas, desde que exista espaço físico suficiente para contorná-las."
    ]
},
{
    id:"membros_extensiveis",
    grau:3,
    nome:"Membros Extensíveis",
    tipo:"Ação",
    pp:3,
    alcance:"INT",
    duracao:"5 rodadas",
    teste:"Agilidade",
    resistencia:"",
    descricao:"O agente estende braços, pernas ou outras partes do corpo, ampliando drasticamente seu alcance físico.",
    efeitos:[
        "Aumenta o alcance de ataques corpo a corpo e interações físicas em INT metros.",
        "Pode alcançar, agarrar ou manipular objetos sem precisar se aproximar.",
        "Pode realizar ações físicas através de aberturas ou por cima de obstáculos dentro do alcance."
    ]
},
{
    id:"mola_humana",
    grau:3,
    nome:"Mola Humana",
    tipo:"Ação",
    pp:3,
    alcance:"Pessoal",
    duracao:"Instantânea",
    teste:"Agilidade",
    resistencia:"",
    descricao:"O agente comprime o próprio corpo e libera a energia acumulada em um salto explosivo.",
    efeitos:[
        "Realiza um salto horizontal ou vertical de até 3 vezes seu deslocamento normal.",
        "Pode alcançar plataformas elevadas ou atravessar grandes obstáculos com um único salto.",
        "Se aterrissar sobre uma superfície ou criatura, pode converter o impacto em uma ação de ataque, recebendo +2 no dano."
    ]
},
{
    id:"corpo_maleavel",
    grau:4,
    nome:"Corpo Maleável",
    tipo:"Ação",
    pp:4,
    alcance:"Pessoal",
    duracao:"5 rodadas",
    teste:"Espírito",
    resistencia:"",
    descricao:"O agente reorganiza temporariamente a estrutura física, tornando o corpo extremamente maleável e capaz de assumir formas incomuns.",
    efeitos:[
        "Pode deformar o corpo para evitar agarrões, contenções e restrições físicas comuns.",
        "Pode passar por frestas e aberturas com dimensões muito menores que seu corpo original.",
        "Recebe +2 em testes para escapar de agarrões, imobilizações e contenções físicas."
    ]
},
{
    id:"elasticidade_adaptativa",
    grau:4,
    nome:"Elasticidade Adaptativa",
    tipo:"Reação",
    pp:4,
    alcance:"Pessoal",
    duracao:"Instantânea",
    teste:"Agilidade",
    resistencia:"",
    descricao:"O corpo reage automaticamente a impactos e forças externas, deformando-se para absorver ou redirecionar a energia recebida.",
    efeitos:[
        "Ao sofrer um ataque físico, pode reduzir o dano recebido em 2.",
        "Pode deformar uma parte do corpo para evitar ser desarmado, agarrado ou atingido por uma contenção física.",
        "Uma vez por rodada, pode se reposicionar em até 2 metros após sofrer um ataque corpo a corpo."
    ]
},
{
    id:"elasticidade_absoluta",
    grau:4,
    nome:"Elasticidade Absoluta",
    tipo:"Ação",
    pp:5,
    alcance:"Pessoal",
    duracao:"5 rodadas",
    teste:"Espírito",
    resistencia:"",
    descricao:"O agente alcança o domínio completo sobre a elasticidade corporal, expandindo, comprimindo e deformando sua estrutura sem limitações físicas convencionais.",
    efeitos:[
        "Pode expandir ou comprimir o corpo livremente, alterando sua forma e dimensões sem sofrer penalidades.",
        "Pode estender qualquer parte do corpo a até 3 vezes seu deslocamento normal.",
        "Recebe +4 em testes para escapar de agarrões, imobilizações e contenções físicas.",
        "Pode atravessar aberturas extremamente estreitas e recuperar imediatamente sua forma original."
    ]
}
]
},
//==============================================//
//===============Escalada================//
//==============================================//
{
    id:"escalada",
    nome:"Escalada",
    imagem:"mobilidade/escalada.png",
    tipo:"PROTOCOLO MAIOR",
    categoria:"MOBILIDADE",
    matriz:"Estável",
    modoBonus:"acumulativo",
    classificacao:"ADERÊNCIA • ESPÍRITO • MOBILIDADE • CORPORAL",

    descricao:"Permite ao agente aderir a superfícies e controlar a própria tração, tornando possível escalar estruturas, atravessar paredes e se deslocar por terrenos extremos.",

    dossie:{
        risco:"MODERADO",
        origem:"Anomalia de interação molecular entre o corpo do agente e as superfícies de contato.",
        registro:"O agente desenvolve controle sobre as forças de adesão e tração, permitindo movimentação em superfícies normalmente inacessíveis.",
        observacoes:[
            "A aderência pode ser controlada por partes específicas do corpo.",
            "Superfícies frágeis ainda podem ceder sob o peso ou a força aplicada.",
            "O protocolo não concede proteção contra quedas ou danos ambientais."
        ]
    },

   graus:[
    {
        grau:1,
        titulo:"GRAU I",
        nome:"Aderência",
        descricao:"O agente consegue aderir a superfícies e realizar escaladas sem depender de equipamentos.",
        bonusMovimento:1,
        bonus:[
            "Desbloqueia Técnicas Grau I."
        ]
    },
    {
        grau:2,
        titulo:"GRAU II",
        nome:"Tração",
        descricao:"O controle da aderência permite deslocamento por superfícies inclinadas, invertidas e irregulares com naturalidade.",
        bonusMovimento:2,
        bonus:[
            "Desbloqueia Técnicas Grau II."
        ]
    },
    {
        grau:3,
        titulo:"GRAU III",
        nome:"Domínio Vertical",
        descricao:"O agente movimenta-se rapidamente por qualquer estrutura, mantendo estabilidade mesmo durante combates.",
        bonusMovimento:3,
        bonus:[
            "Desbloqueia Técnicas Grau III."
        ]
    },
    {
        grau:4,
        titulo:"GRAU IV",
        nome:"Aderência Absoluta",
        descricao:"O domínio total da aderência permite deslocar-se por praticamente qualquer superfície sólida sem perder velocidade ou equilíbrio.",
        bonusMovimento:4,
        bonus:[
            "Desbloqueia Técnicas Grau IV."
        ]
    }
],

    tecnicas:[
        {
            id:"aderencia_total",
            grau:1,
            nome:"Aderência Total",
            tipo:"Ação",
            pp:1,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente ativa a aderência corporal, fixando mãos, pés e outras partes do corpo a superfícies sólidas.",
            efeitos:[
                "Pode permanecer fixado em paredes, tetos e superfícies inclinadas.",
                "Não precisa realizar testes para permanecer aderido enquanto não sofrer interferência externa.",
                "Pode utilizar as mãos normalmente enquanto mantém os pés ou outras partes do corpo fixados."
            ]
        },
        {
            id:"escalada_vertical",
            grau:1,
            nome:"Escalada Vertical",
            tipo:"Ação",
            pp:1,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente escala superfícies verticais com movimentos rápidos e precisos, utilizando a aderência para sustentar o próprio peso.",
            efeitos:[
                "Pode escalar paredes e estruturas verticais sem equipamentos.",
                "Mantém seu deslocamento normal durante a escalada.",
                "Não sofre penalidades comuns por escalar superfícies sólidas."
            ]
        },
        {
            id:"adesao_invertida",
            grau:1,
            nome:"Adesão Invertida",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente altera a distribuição da aderência corporal para caminhar e permanecer suspenso em tetos e superfícies invertidas.",
            efeitos:[
                "Pode caminhar pelo teto e por estruturas suspensas.",
                "Pode permanecer parado em superfícies invertidas sem realizar testes.",
                "Pode realizar ações normalmente enquanto estiver aderido."
            ]
        },
        {
            id:"ancoragem_magnetica",
            grau:2,
            nome:"Ancoragem Magnética",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente concentra a aderência em pontos específicos do corpo, criando ancoragens extremamente resistentes.",
            efeitos:[
                "Recebe +2 em testes para resistir a empurrões, puxões e deslocamentos forçados.",
                "Pode se fixar a superfícies durante movimentos bruscos ou impactos.",
                "Pode sustentar o próprio peso mesmo quando pendurado por apenas uma mão ou pé."
            ]
        },
        {
            id:"deslocamento_silencioso",
            grau:2,
            nome:"Deslocamento Silencioso",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente controla a pressão e o atrito dos pontos de contato, movimentando-se sem produzir ruídos significativos.",
            efeitos:[
                "Recebe +2 em testes de Furtividade realizados durante deslocamentos.",
                "Pode caminhar por paredes e tetos sem produzir ruídos de passos.",
                "Não deixa marcas comuns de pegadas nas superfícies atravessadas."
            ]
        },
        {
            id:"aderencia_seletiva",
            grau:2,
            nome:"Aderência Seletiva",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente escolhe precisamente quais partes do corpo aderem às superfícies, alternando entre fixação e movimento.",
            efeitos:[
                "Pode aderir apenas com mãos, pés ou outras partes específicas do corpo.",
                "Pode liberar instantaneamente qualquer ponto de contato sem comprometer os demais.",
                "Pode manter um objeto preso ao corpo por contato direto, desde que consiga segurá-lo fisicamente."
            ]
        },
        
                {
            id:"tracao_absoluta",
            grau:3,
            nome:"Tração Absoluta",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente amplia drasticamente sua capacidade de aderência, mantendo contato firme mesmo sob forças extremas.",
            efeitos:[
                "Recebe +4 em testes para resistir a empurrões, puxões e deslocamentos forçados.",
                "Pode sustentar até 10 vezes o próprio peso enquanto estiver aderido.",
                "Pode escalar superfícies com inclinações extremas sem redução de deslocamento."
            ]
        },
        {
            id:"salto_de_parede",
            grau:3,
            nome:"Salto de Parede",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente utiliza a aderência para impulsionar o corpo contra superfícies verticais, realizando saltos sucessivos entre elas.",
            efeitos:[
                "Pode impulsionar-se de uma parede para outra, percorrendo até o dobro do deslocamento normal.",
                "Pode alcançar plataformas elevadas sem precisar escalar toda a estrutura.",
                "Se houver uma superfície adequada, pode mudar de direção durante o salto."
            ]
        },
        {
            id:"travessia_impossivel",
            grau:3,
            nome:"Travessia Impossível",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente atravessa estruturas complexas utilizando qualquer ponto de contato disponível, mantendo a aderência mesmo em posições instáveis.",
            efeitos:[
                "Pode atravessar fachadas, estruturas inclinadas e superfícies irregulares sem interromper o deslocamento.",
                "Ignora penalidades de terreno causadas por superfícies verticais ou invertidas.",
                "Pode se deslocar por estruturas estreitas sem precisar realizar testes de equilíbrio."
            ]
        },
        {
            id:"fixacao_instantanea",
            grau:4,
            nome:"Fixação Instantânea",
            tipo:"Reação",
            pp:4,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente ativa sua aderência no instante em que perde o equilíbrio ou sofre um deslocamento involuntário.",
            efeitos:[
                "Pode interromper imediatamente uma queda ao alcançar uma superfície sólida.",
                "Anula um deslocamento forçado causado por empurrão ou puxão, desde que exista uma superfície adequada ao alcance.",
                "Pode fixar-se a uma estrutura antes de ser arrastado ou lançado para longe."
            ]
        },
        {
            id:"escalada_dinamica",
            grau:4,
            nome:"Escalada Dinâmica",
            tipo:"Ação",
            pp:4,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente combina aderência, tração e impulsos corporais para atravessar estruturas em alta velocidade.",
            efeitos:[
                "Pode escalar, correr por paredes e atravessar tetos mantendo seu deslocamento normal.",
                "Pode mudar de superfície e direção sem perder velocidade.",
                "Recebe +2 em testes de Agilidade realizados durante escaladas ou deslocamentos por superfícies verticais."
            ]
        },
        {
            id:"dominio_vertical",
            grau:4,
            nome:"Domínio Vertical",
            tipo:"Ação",
            pp:5,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente alcança o domínio absoluto da aderência, transformando qualquer superfície sólida em uma rota de deslocamento.",
            efeitos:[
                "Pode se deslocar livremente por paredes, tetos e superfícies invertidas, sem restrições de orientação.",
                "Pode sustentar até 20 vezes o próprio peso enquanto estiver aderido.",
                "Não pode ser derrubado ou deslocado involuntariamente enquanto estiver fixado a uma superfície sólida, exceto se ela ceder ou for destruída.",
                "Pode realizar escaladas e travessias verticais sem testes, desde que exista uma superfície física contínua."
            ]
        }
    ]
},
//==========================================
//===============Faseamento ================
//=======================================
{
    id:"faseamento",
    nome:"Faseamento",
    imagem:"mobilidade/faseamento.png",
    tipo:"PROTOCOLO MAIOR",
    categoria:"MOBILIDADE",
    matriz:"Estável",
    modoBonus:"acumulativo",
    classificacao:"INTANGIBILIDADE • ESPÍRITO • MOBILIDADE • CORPORAL",

    descricao:"Permite ao agente alterar a interação física do próprio corpo com a matéria, atravessando obstáculos e evitando ataques por meio de estados temporários de intangibilidade.",

    dossie:{
        risco:"ALTO",
        origem:"Anomalia de oscilação molecular e alteração da interação entre matéria e energia.",
        registro:"O agente consegue modificar a frequência vibracional de sua estrutura física, permitindo que seu corpo atravesse matéria sólida sem interagir diretamente com ela.",
        observacoes:[
            "A intangibilidade não concede capacidade de atravessar qualquer forma de energia.",
            "O agente precisa recuperar sua consistência física para interagir normalmente com objetos.",
            "A permanência em estado imaterial exige concentração e controle."
        ]
    },

   graus:[
    {
        grau:1,
        titulo:"GRAU I",
        nome:"Oscilação",
        descricao:"O agente consegue alterar parcialmente sua frequência molecular, reduzindo a interação com obstáculos físicos e tornando-se mais difícil de atingir.",
        bonusMovimento:2,
        bonusAparar:1,
        bonus:[
            "Desbloqueia Técnicas Grau I."
        ]
    },
    {
        grau:2,
        titulo:"GRAU II",
        nome:"Intangibilidade",
        descricao:"O agente controla a própria densidade molecular e atravessa matéria sólida por curtos períodos, dificultando ataques diretos.",
        bonusMovimento:4,
        bonusAparar:2,
        bonus:[
            "Desbloqueia Técnicas Grau II."
        ]
    },
    {
        grau:3,
        titulo:"GRAU III",
        nome:"Transição Fásica",
        descricao:"O agente alterna entre estados físicos e imateriais instantaneamente, escapando de ameaças com extrema precisão.",
        bonusMovimento:6,
        bonusAparar:3,
        bonus:[
            "Desbloqueia Técnicas Grau III."
        ]
    },
    {
        grau:4,
        titulo:"GRAU IV",
        nome:"Estado Imaterial",
        descricao:"O domínio completo da transição molecular permite atravessar matéria e evitar ataques com eficiência extraordinária.",
        bonusMovimento:8,
        bonusAparar:4,
        bonus:[
            "Desbloqueia Técnicas Grau IV."
        ]
    }
],

    tecnicas:[
        {
            id:"intangibilidade",
            grau:1,
            nome:"Intangibilidade",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"1 rodada",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente altera sua frequência molecular e torna o próprio corpo intangível por um breve período.",
            efeitos:[
                "Pode atravessar uma superfície sólida ou obstáculo físico durante a duração.",
                "Ataques físicos convencionais atravessam seu corpo enquanto estiver intangível.",
                "Não pode realizar ataques físicos nem manipular objetos enquanto mantiver o estado imaterial."
            ]
        },
        {
            id:"fase_parcial",
            grau:1,
            nome:"Fase Parcial",
            tipo:"Reação",
            pp:2,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente torna apenas uma parte do corpo intangível no instante de um impacto, permitindo que ataques atravessem sua estrutura.",
            efeitos:[
                "Pode reduzir em 2 o dano de um ataque físico recebido.",
                "Pode permitir que um ataque atravesse uma parte específica do corpo.",
                "Não protege contra explosões, efeitos em área ou ataques energéticos."
            ]
        },
        {
            id:"passagem_fantasma",
            grau:1,
            nome:"Passagem Fantasma",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente atravessa uma barreira física ao alterar sua frequência molecular durante o deslocamento.",
            efeitos:[
                "Pode atravessar uma parede, porta ou obstáculo sólido de até 30 centímetros de espessura.",
                "Não precisa destruir ou abrir a estrutura para atravessá-la.",
                "Não pode terminar o movimento dentro de matéria sólida."
            ]
        },
        {
            id:"evasao_fasica",
            grau:2,
            nome:"Evasão Fásica",
            tipo:"Reação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente altera brevemente sua frequência molecular para permitir que um ataque físico atravesse seu corpo.",
            efeitos:[
                "Recebe +2 em um teste de Agilidade para evitar um ataque físico.",
                "Se evitar completamente o ataque, pode se deslocar até 2 metros sem provocar ataques de oportunidade.",
                "Não pode ser utilizada contra efeitos que ocupem uma área inteira."
            ]
        },
        {
            id:"queda_fasica",
            grau:2,
            nome:"Queda Fásica",
            tipo:"Reação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente atravessa parcialmente superfícies durante uma queda, utilizando a intangibilidade para evitar impactos contra o terreno.",
            efeitos:[
                "Pode atravessar uma superfície sólida durante uma queda, desde que exista espaço livre abaixo dela.",
                "Anula o dano de uma queda convencional ao atravessar o ponto de impacto.",
                "Precisa recuperar a consistência antes de atingir uma superfície onde possa permanecer."
            ]
        },
        {
            id:"frequencia_instavel",
            grau:2,
            nome:"Frequência Instável",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente mantém sua frequência molecular em oscilação constante, alternando rapidamente entre matéria e imaterialidade.",
            efeitos:[
                "Recebe +2 em testes para escapar de agarrões, contenções e imobilizações físicas.",
                "Pode atravessar objetos pequenos e obstáculos estreitos sem interromper seu deslocamento.",
                "Uma vez por rodada, pode tornar uma parte do corpo intangível como reação contra um ataque físico."
            ]
        },
                {
            id:"infiltracao_fasica",
            grau:3,
            nome:"Infiltração Fásica",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente mantém o corpo em estado imaterial enquanto atravessa estruturas e obstáculos físicos durante uma infiltração.",
            efeitos:[
                "Pode atravessar paredes, portas, grades e outras estruturas sólidas durante o deslocamento.",
                "Ignora obstáculos físicos que não possuam proteção energética ou anômala.",
                "Não pode manipular objetos, atacar ou interagir fisicamente enquanto estiver atravessando matéria."
            ]
        },
        {
            id:"intangibilidade_compartilhada",
            grau:3,
            nome:"Intangibilidade Compartilhada",
            tipo:"Ação",
            pp:4,
            alcance:"Toque",
            duracao:"1 rodada",
            teste:"Espírito",
            resistencia:"Espírito",
            descricao:"O agente estende sua frequência molecular a uma criatura voluntária, tornando ambos temporariamente intangíveis.",
            efeitos:[
                "Pode tornar uma criatura voluntária intangível através de contato físico.",
                "O alvo acompanha o agente durante o deslocamento.",
                "Ambos atravessam obstáculos físicos, mas não podem realizar ataques ou manipular objetos enquanto estiverem imateriais."
            ]
        },
        {
            id:"colapso_fasico",
            grau:3,
            nome:"Colapso Fásico",
            tipo:"Reação",
            pp:4,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente provoca uma transição molecular abrupta no instante em que seria atingido, fazendo o ataque atravessar completamente seu corpo.",
            efeitos:[
                "Pode anular completamente o dano de um ataque físico convencional.",
                "Após evitar o ataque, pode se deslocar até metade do seu deslocamento normal.",
                "Não funciona contra ataques em área, efeitos energéticos ou ataques que afetem diretamente a estrutura molecular."
            ]
        },
        {
            id:"travessia_subterranea",
            grau:4,
            nome:"Travessia Subterrânea",
            tipo:"Ação",
            pp:4,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente atravessa o solo e estruturas subterrâneas mantendo o corpo em estado imaterial, deslocando-se sem precisar abrir caminho.",
            efeitos:[
                "Pode atravessar terra, concreto, rocha e outros materiais sólidos.",
                "Pode se deslocar abaixo da superfície sem sofrer pressão ou esmagamento causado pelo material atravessado.",
                "Precisa conhecer ou conseguir identificar o ponto onde pretende emergir.",
                "Não pode permanecer indefinidamente dentro de matéria sólida."
            ]
        },
        {
            id:"faseamento_seletivo",
            grau:4,
            nome:"Faseamento Seletivo",
            tipo:"Ação",
            pp:4,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente controla individualmente a interação molecular de partes específicas do corpo, alternando entre matéria e imaterialidade com precisão extrema.",
            efeitos:[
                "Pode tornar partes específicas do corpo intangíveis enquanto mantém o restante material.",
                "Pode atravessar obstáculos com uma parte do corpo sem perder a capacidade de manipular objetos com as demais.",
                "Pode permitir que ataques físicos atravessem partes específicas do corpo sem comprometer sua posição.",
                "Recebe +2 em testes para escapar de agarrões e contenções físicas."
            ]
        },
        {
            id:"estado_imaterial",
            grau:4,
            nome:"Estado Imaterial",
            tipo:"Ação",
            pp:5,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente alcança o domínio completo do faseamento, abandonando temporariamente a interação física com o mundo material.",
            efeitos:[
                "Torna-se completamente intangível, atravessando matéria sólida sem restrições convencionais.",
                "Ataques físicos convencionais não conseguem atingi-lo enquanto permanecer nesse estado.",
                "Pode atravessar estruturas de qualquer espessura, desde que exista um caminho físico contínuo.",
                "Pode encerrar o estado imaterial imediatamente, recuperando sua consistência em qualquer espaço livre.",
                "Não pode atacar, manipular objetos ou interagir fisicamente enquanto estiver completamente imaterial."
            ]
        }
    ]
},
// ============================================================================
// ANCORAGEM
// ============================================================================

{
    id: "ancoragem",
    nome: "Ancoragem",
     imagem:"mobilidade/ancoragem.png",
    categoria: "mobilidade",
    atributo: "agilidade",
    descricao: "Cria pontos de ancoragem e linhas de tração capazes de impulsionar o usuário em qualquer direção, permitindo movimentação tridimensional, mudanças bruscas de trajetória e manobras táticas durante o combate.",

    identidade: "Mobilidade tridimensional baseada em ancoragens instantâneas.",

  graus:[
{
grau:1,
titulo:"GRAU I",
nome:"Operador de Cabos",
descricao:"O agente domina os fundamentos da Ancoragem, utilizando cabos para deslocamentos rápidos e precisos.",
bonus:[
"Desbloqueia Técnicas Grau I."
]
},
{
grau:2,
titulo:"GRAU II",
nome:"Movimento Tridimensional",
descricao:"As ancoragens passam a permitir mudanças bruscas de direção e deslocamentos complexos durante o combate.",
bonus:[
"Desbloqueia Técnicas Grau II."
]
},
{
grau:3,
titulo:"GRAU III",
nome:"Domínio Vetorial",
descricao:"O agente controla múltiplas linhas de ancoragem simultaneamente, transformando qualquer ambiente em uma rede de mobilidade.",
bonus:[
"Desbloqueia Técnicas Grau III."
]
},
{
grau:4,
titulo:"GRAU IV",
nome:"Predador Tridimensional",
descricao:"Cada superfície torna-se um ponto de apoio, permitindo movimentação contínua por qualquer direção do campo de batalha.",
bonus:[
"Desbloqueia Técnicas Grau IV."
]
}
],

    tecnicas: [
        "Gancho de Tração",
        "Dupla Ancoragem",
        "Ascensão Vertical",
        "Balanço Tático",
        "Rebote Aéreo",
        "Troca de Vetor",
        "Linha de Resgate",
        "Arremesso por Tração",
        "Captura por Cabos",
        "Catapulta",
        "Rede de Ancoragem",
        "Movimento Tridimensional"
    ]
},

/* ==================================================
==================== PORTAL ESPACIAL ================
================================================== */

{
    id:"portal_espacial",
    nome:"Portal Espacial",
    imagem:"mobilidade/portal_espacial.png",
    tipo:"PROTOCOLO MAIOR",
    categoria:"MOBILIDADE",
    matriz:"Estável",
    modoBonus:"acumulativo",
    classificacao:"DISTORÇÃO ESPACIAL • ESPÍRITO • MOBILIDADE • ESPACIAL",

    descricao:"Permite ao agente criar passagens entre pontos distintos do espaço, conectando locais distantes e alterando trajetórias por meio de portais dimensionais.",

    dossie:{
        risco:"ALTO",
        origem:"Anomalia de distorção e conexão espacial localizada.",
        registro:"O agente desenvolve a capacidade de dobrar o espaço entre dois pontos, estabelecendo passagens temporárias que permitem o transporte de matéria.",
        observacoes:[
            "A criação de portais exige percepção ou conhecimento do destino.",
            "Passagens instáveis podem apresentar riscos durante a travessia.",
            "O protocolo não permite atravessar barreiras dimensionais ou realidades alternativas."
        ]
    },

    graus:[
        {
            grau:1,
            titulo:"GRAU I",
            nome:"Conexão",
            descricao:"O agente consegue abrir pequenas passagens espaciais para deslocamentos individuais.",
            bonusDeslocamento:2,
            bonus:[]
        },
        {
            grau:2,
            titulo:"GRAU II",
            nome:"Dobra Espacial",
            descricao:"O agente amplia o alcance e a estabilidade dos portais, permitindo transportar outras criaturas.",
            bonusDeslocamento:4,
            bonus:[]
        },
        {
            grau:3,
            titulo:"GRAU III",
            nome:"Rede Espacial",
            descricao:"O agente consegue estabelecer conexões simultâneas e controlar a posição das passagens.",
            bonusDeslocamento:6,
            bonus:[]
        },
        {
            grau:4,
            titulo:"GRAU IV",
            nome:"Domínio Espacial",
            descricao:"O agente controla a conexão entre pontos distantes com precisão e estabilidade excepcionais.",
            bonusDeslocamento:8,
            bonus:[]
        }
    ],

    tecnicas:[
        {
            id:"portal_pessoal",
            grau:1,
            nome:"Portal Pessoal",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente abre uma passagem espacial curta e atravessa imediatamente para outro ponto dentro de seu campo de visão.",
            efeitos:[
                "Teletransporta o agente para um ponto visível a até INT metros.",
                "A passagem não transporta outras criaturas ou objetos carregados por terceiros.",
                "O destino precisa possuir espaço suficiente para receber o agente."
            ]
        },
        {
            id:"portal_direcionado",
            grau:1,
            nome:"Portal Direcionado",
            tipo:"Ação",
            pp:2,
            alcance:"INT",
            duracao:"1 rodada",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente abre um portal entre sua posição e um ponto visível, criando uma passagem temporária entre os dois locais.",
            efeitos:[
                "Cria uma passagem espacial entre dois pontos visíveis dentro do alcance.",
                "Uma criatura pode atravessar o portal para chegar imediatamente ao outro lado.",
                "O portal permite a passagem de uma criatura por vez e desaparece ao final da duração."
            ]
        },
        {
            id:"portal_de_retorno",
            grau:1,
            nome:"Portal de Retorno",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente estabelece uma conexão temporária com o local de onde iniciou seu deslocamento, permitindo retornar instantaneamente à posição anterior.",
            efeitos:[
                "Retorna o agente à posição ocupada no início de seu último turno.",
                "A técnica não funciona se o espaço de origem estiver ocupado ou inacessível.",
                "Não remove condições ou efeitos que estejam afetando o agente."
            ]
        },
        {
            id:"portal_compartilhado",
            grau:2,
            nome:"Portal Compartilhado",
            tipo:"Ação",
            pp:3,
            alcance:"INT",
            duracao:"1 rodada",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente amplia a abertura espacial para permitir que aliados atravessem junto com ele.",
            efeitos:[
                "Cria um portal entre dois pontos visíveis dentro do alcance.",
                "Permite que até INT criaturas atravessem a passagem.",
                "As criaturas precisam atravessar durante a duração da técnica.",
                "O portal não permite transportar criaturas involuntárias."
            ]
        },
        {
            id:"desvio_espacial",
            grau:2,
            nome:"Desvio Espacial",
            tipo:"Reação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente abre uma pequena distorção espacial diante de um ataque, desviando sua trajetória para outra direção.",
            efeitos:[
                "Recebe +2 em um teste de Aparar contra um ataque à distância.",
                "Se o ataque errar, pode redirecionar sua trajetória para um ponto adjacente ao agente.",
                "Não pode redirecionar ataques em área ou efeitos que ocupem uma região inteira."
            ]
        },
                {
            id:"portal_suspenso",
            grau:2,
            nome:"Portal Suspenso",
            tipo:"Ação",
            pp:3,
            alcance:"INT",
            duracao:"3 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente mantém um portal aberto no espaço, permitindo criar uma passagem suspensa entre diferentes alturas ou posições.",
            efeitos:[
                "Cria uma passagem entre dois pontos visíveis dentro do alcance.",
                "Permite atravessar desníveis, abismos e obstáculos sem percorrer o espaço intermediário.",
                "O portal permanece aberto durante a duração ou até ser encerrado pelo agente."
            ]
        },
        {
            id:"portal_de_emergencia",
            grau:3,
            nome:"Portal de Emergência",
            tipo:"Reação",
            pp:3,
            alcance:"INT",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente abre uma passagem espacial repentina para retirar a si mesmo ou um aliado de uma situação perigosa.",
            efeitos:[
                "Pode transportar a si mesmo ou um aliado voluntário dentro do alcance para um ponto visível.",
                "Pode ser ativado quando o alvo sofrer um ataque ou estiver prestes a ser atingido por um perigo imediato.",
                "O deslocamento acontece antes da resolução do dano, desde que o agente consiga ativar a técnica.",
                "O destino precisa possuir espaço livre."
            ]
        },
        {
            id:"conexao_dupla",
            grau:3,
            nome:"Conexão Dupla",
            tipo:"Ação",
            pp:3,
            alcance:"INT x 2",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente estabelece dois portais interligados, criando uma passagem permanente entre pontos distintos durante a duração.",
            efeitos:[
                "Cria duas aberturas espaciais interligadas dentro do alcance.",
                "Qualquer criatura ou objeto pode atravessar livremente de um lado para o outro.",
                "O agente pode alterar a posição de uma das aberturas dentro do alcance, encerrando a conexão se perder a concentração."
            ]
        },
        {
            id:"portal_de_contencao",
            grau:3,
            nome:"Portal de Contenção",
            tipo:"Ação",
            pp:4,
            alcance:"INT",
            duracao:"3 rodadas",
            teste:"Espírito",
            resistencia:"Agilidade",
            descricao:"O agente abre uma passagem espacial sob ou ao redor de um alvo, deslocando-o para uma posição isolada e dificultando seu retorno.",
            efeitos:[
                "O alvo que falhar na resistência é transportado para um ponto visível escolhido pelo agente dentro do alcance.",
                "O alvo perde sua próxima ação ao tentar recuperar o equilíbrio após a travessia.",
                "Não pode transportar o alvo para dentro de matéria sólida ou espaços sem condições de sobrevivência."
            ]
        },
        {
            id:"travessia_remota",
            grau:4,
            nome:"Travessia Remota",
            tipo:"Ação",
            pp:4,
            alcance:"INT x 10",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente conecta sua posição a um local distante que conhece ou consegue visualizar, atravessando grandes distâncias em um único passo.",
            efeitos:[
                "Pode abrir um portal para um local conhecido dentro do alcance.",
                "Pode transportar a si mesmo e até INT criaturas voluntárias.",
                "O destino precisa ser um espaço livre que o agente conheça suficientemente bem.",
                "Não atravessa barreiras dimensionais ou bloqueios espaciais."
            ]
        },
        {
            id:"distorcao_espacial",
            grau:4,
            nome:"Distorção Espacial",
            tipo:"Reação",
            pp:4,
            alcance:"INT",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente distorce o espaço ao redor de um ataque ou deslocamento, alterando a distância entre dois pontos no momento da ação.",
            efeitos:[
                "Pode deslocar a si mesmo até INT metros para evitar um ataque ou obstáculo.",
                "Pode alterar a trajetória de um ataque à distância, fazendo-o errar seu alvo original.",
                "Pode atravessar uma pequena distância sem percorrer o espaço intermediário.",
                "Não pode anular ataques em área ou efeitos que não dependam de trajetória."
            ]
        },
        {
            id:"rede_de_portais",
            grau:4,
            nome:"Rede de Portais",
            tipo:"Ação",
            pp:5,
            alcance:"INT x 10",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente estabelece uma rede de conexões espaciais, criando múltiplos portais interligados para movimentar criaturas e objetos entre diferentes pontos.",
            efeitos:[
                "Pode manter até três portais interligados simultaneamente.",
                "Cada portal pode ser posicionado em um local conhecido dentro do alcance.",
                "Criaturas e objetos podem atravessar livremente entre as aberturas.",
                "O agente pode reorganizar as conexões entre os portais durante a duração.",
                "A rede termina imediatamente se o agente perder a concentração."
            ]
        }
    ]
},
/* ==================================================
=================== PROPULSÃO CINÉTICA ==============
================================================== */

{
    id:"propulsao_cinetica",
    nome:"Propulsão Cinética",
    imagem:"mobilidade/propulsao_cinetica.png",
    tipo:"PROTOCOLO MAIOR",
    categoria:"MOBILIDADE",
    matriz:"Estável",
    modoBonus:"acumulativo",
    classificacao:"ENERGIA CINÉTICA • ESPÍRITO • MOBILIDADE • CORPORAL",

    descricao:"Permite ao agente gerar, absorver e direcionar impulsos cinéticos através do próprio corpo, realizando deslocamentos explosivos, saltos extremos e mudanças bruscas de velocidade.",

    dossie:{
        risco:"MODERADO",
        origem:"Anomalia de conversão e direcionamento de energia cinética.",
        registro:"O agente desenvolve a capacidade de produzir impulsos mecânicos concentrados, convertendo energia em movimento direcionado.",
        observacoes:[
            "A propulsão depende de controle direcional e estabilidade corporal.",
            "Impulsos intensos podem causar danos ao ambiente e estruturas próximas.",
            "O protocolo não concede voo permanente ou controle gravitacional."
        ]
    },

    graus:[
        {
            grau:1,
            titulo:"GRAU I",
            nome:"Impulso",
            descricao:"O agente consegue gerar impulsos cinéticos simples para ampliar sua movimentação.",
            bonusDeslocamento:2,
            bonus:[]
        },
        {
            grau:2,
            titulo:"GRAU II",
            nome:"Aceleração",
            descricao:"O agente controla melhor a intensidade e a direção dos impulsos, realizando deslocamentos mais rápidos.",
            bonusDeslocamento:4,
            bonus:[]
        },
        {
            grau:3,
            titulo:"GRAU III",
            nome:"Propulsão",
            descricao:"O agente consegue produzir impulsos contínuos e alterar sua trajetória durante o movimento.",
            bonusDeslocamento:6,
            bonus:[]
        },
        {
            grau:4,
            titulo:"GRAU IV",
            nome:"Sobrecarga Cinética",
            descricao:"O agente alcança o domínio completo da propulsão, liberando grandes quantidades de energia cinética em movimentos explosivos.",
            bonusDeslocamento:8,
            bonus:[]
        }
    ],

    tecnicas:[
        {
            id:"impulso_inicial",
            grau:1,
            nome:"Impulso Inicial",
            tipo:"Ação",
            pp:1,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente libera um impulso cinético concentrado para iniciar um deslocamento repentino.",
            efeitos:[
                "Pode se deslocar imediatamente até seu deslocamento normal.",
                "O movimento não provoca ataques de oportunidade.",
                "Pode utilizar o impulso para atravessar obstáculos baixos ou alcançar uma posição próxima."
            ]
        },
        {
            id:"salto_propulsor",
            grau:1,
            nome:"Salto Propulsor",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente concentra energia cinética nas pernas e libera um impulso explosivo para saltar grandes distâncias.",
            efeitos:[
                "Triplica a distância horizontal ou vertical de um salto.",
                "Pode alcançar plataformas elevadas ou atravessar grandes obstáculos.",
                "Ignora dano de queda caso utilize outro impulso para controlar a aterrissagem."
            ]
        },
        {
            id:"arrancada_cinetica",
            grau:1,
            nome:"Arrancada Cinética",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente libera uma descarga cinética na direção escolhida, realizando uma arrancada extremamente rápida.",
            efeitos:[
                "Pode percorrer até o dobro do deslocamento normal em linha reta.",
                "Ignora penalidades de terreno durante o deslocamento.",
                "Pode terminar o movimento adjacente a um inimigo e realizar um ataque corpo a corpo com +1 no dano."
            ]
        },
        {
            id:"impulso_aereo",
            grau:2,
            nome:"Impulso Aéreo",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente libera energia cinética em pleno ar, criando um impulso que permite mudar sua trajetória ou prolongar um salto.",
            efeitos:[
                "Pode realizar um impulso adicional enquanto estiver no ar.",
                "Pode alterar a direção do deslocamento durante um salto.",
                "Pode alcançar uma distância adicional igual ao seu deslocamento normal."
            ]
        },
        {
            id:"frenagem_instantanea",
            grau:2,
            nome:"Frenagem Instantânea",
            tipo:"Reação",
            pp:2,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente libera um impulso contrário ao próprio movimento, interrompendo instantaneamente sua velocidade.",
            efeitos:[
                "Pode interromper imediatamente um deslocamento voluntário.",
                "Evita sofrer consequências de colisões causadas pelo próprio movimento.",
                "Recebe +2 em testes para evitar quedas ou perder o equilíbrio após movimentos em alta velocidade."
            ]
        },
        {
            id:"propulsao_reversa",
            grau:2,
            nome:"Propulsão Reversa",
            tipo:"Reação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente libera um impulso na direção oposta a uma força recebida, contrariando empurrões, impactos e deslocamentos involuntários.",
            efeitos:[
                "Pode reduzir em 2 metros um deslocamento forçado recebido.",
                "Recebe +2 em testes para resistir a empurrões e arremessos.",
                "Pode reposicionar-se até 2 metros após resistir ao efeito."
            ]
        },
                {
            id:"queda_propulsora",
            grau:3,
            nome:"Queda Propulsora",
            tipo:"Reação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente libera um impulso cinético no momento da aterrissagem, dissipando o impacto e convertendo a queda em movimento.",
            efeitos:[
                "Anula o dano de uma queda convencional.",
                "Pode se deslocar até metade do deslocamento normal após aterrissar.",
                "Pode direcionar o impulso para qualquer direção com espaço livre."
            ]
        },
        {
            id:"passo_explosivo",
            grau:3,
            nome:"Passo Explosivo",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente libera pequenos impulsos sucessivos sob os pés, realizando mudanças bruscas de posição durante o combate.",
            efeitos:[
                "Pode se deslocar até seu deslocamento normal sem provocar ataques de oportunidade.",
                "Pode atravessar espaços ocupados por criaturas durante o movimento, desde que termine em um espaço livre.",
                "Recebe +2 no próximo teste de Agilidade realizado para evitar um ataque durante esse deslocamento."
            ]
        },
        {
            id:"investida_cinetica",
            grau:3,
            nome:"Investida Cinética",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"Força",
            descricao:"O agente concentra energia cinética em todo o corpo e avança contra um alvo com uma investida de grande impacto.",
            efeitos:[
                "Percorre até o dobro do deslocamento normal em linha reta.",
                "Ao atingir um alvo, realiza um ataque corpo a corpo com +2 no dano.",
                "O alvo atingido deve realizar resistência ou será derrubado.",
                "A investida termina imediatamente após atingir o primeiro alvo."
            ]
        },
        {
            id:"impulso_compartilhado",
            grau:3,
            nome:"Impulso Compartilhado",
            tipo:"Ação",
            pp:4,
            alcance:"Toque",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente transfere um impulso cinético para uma criatura voluntária, projetando-a rapidamente em uma direção escolhida.",
            efeitos:[
                "Pode impulsionar uma criatura voluntária até duas vezes seu deslocamento normal.",
                "O alvo pode escolher a direção do movimento dentro das possibilidades físicas do ambiente.",
                "O impulso pode ser utilizado para alcançar plataformas, atravessar obstáculos ou escapar de perigos.",
                "O alvo não sofre dano pela aceleração produzida pela técnica."
            ]
        },
        {
            id:"propulsao_continua",
            grau:4,
            nome:"Propulsão Contínua",
            tipo:"Ação",
            pp:4,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente mantém uma sequência constante de impulsos cinéticos, permitindo deslocamento acelerado e mudanças de trajetória sem interrupção.",
            efeitos:[
                "Seu deslocamento é duplicado durante a duração.",
                "Pode realizar impulsos em qualquer direção, inclusive enquanto estiver no ar.",
                "Ignora penalidades de terreno causadas por obstáculos físicos comuns.",
                "Não sofre dano de quedas convencionais enquanto a técnica estiver ativa."
            ]
        },
        {
            id:"sobrecarga_cinetica",
            grau:4,
            nome:"Sobrecarga Cinética",
            tipo:"Ação",
            pp:5,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente concentra toda a energia cinética disponível em um único impulso extremo, liberando uma aceleração devastadora.",
            efeitos:[
                "Pode percorrer até cinco vezes seu deslocamento normal em uma única direção.",
                "Ignora obstáculos físicos frágeis durante o percurso, desde que consiga atravessá-los.",
                "Pode realizar um ataque ao final do movimento com +4 no dano.",
                "O alvo atingido deve realizar resistência de Força ou será arremessado até 5 metros e derrubado.",
                "Após utilizar a técnica, o agente sofre -2 em testes de Agilidade até o final de seu próximo turno."
            ]
        }
    ]
},
/* ==================================================
================= REFLEXOS SOBRE-HUMANOS ============
================================================== */

{
    id:"reflexos_sobre_humanos",
    nome:"Reflexos Sobre-Humanos",
    imagem:"mobilidade/reflexos.png",
    tipo:"PROTOCOLO MAIOR",
    categoria:"MOBILIDADE",
    matriz:"Estável",
    modoBonus:"acumulativo",
    classificacao:"REFLEXOS • ESPÍRITO • MOBILIDADE • NEUROLÓGICO",

    descricao:"Amplia drasticamente a velocidade de processamento sensorial e resposta motora do agente, permitindo perceber ameaças, reagir a movimentos e executar ações físicas em intervalos extraordinariamente curtos.",

    dossie:{
        risco:"MODERADO",
        origem:"Anomalia de aceleração dos processos neurológicos e motores.",
        registro:"O agente apresenta atividade neural e coordenação motora muito acima dos limites humanos, processando estímulos e respondendo a ameaças em frações de segundo.",
        observacoes:[
            "O protocolo melhora a capacidade de reação, não a velocidade contínua de deslocamento.",
            "A percepção acelerada não garante conhecimento automático sobre ameaças ocultas.",
            "Respostas físicas ainda dependem da capacidade corporal de executar o movimento."
        ]
    },

    graus:[
    {
        grau:1,
        titulo:"GRAU I",
        nome:"Percepção Acelerada",
        descricao:"O agente processa estímulos sensoriais em alta velocidade, reagindo antes que a maioria das pessoas perceba o perigo.",
        bonusMovimento:1,
        bonusAparar:1,
        bonus:[
            "Desbloqueia Técnicas Grau I."
        ]
    },
    {
        grau:2,
        titulo:"GRAU II",
        nome:"Resposta Instintiva",
        descricao:"O sistema nervoso responde automaticamente às ameaças, permitindo esquivas e bloqueios quase instantâneos.",
        bonusMovimento:2,
        bonusAparar:2,
        bonus:[
            "Desbloqueia Técnicas Grau II."
        ]
    },
    {
        grau:3,
        titulo:"GRAU III",
        nome:"Coordenação Extrema",
        descricao:"Percepção e movimento tornam-se praticamente uma única ação, permitindo respostas precisas mesmo sob intenso combate.",
        bonusMovimento:3,
        bonusAparar:3,
        bonus:[
            "Desbloqueia Técnicas Grau III."
        ]
    },
    {
        grau:4,
        titulo:"GRAU IV",
        nome:"Instinto Perfeito",
        descricao:"Os reflexos atingem seu limite máximo, permitindo reagir a ameaças quase no instante em que surgem.",
        bonusMovimento:4,
        bonusAparar:4,
        bonus:[
            "Desbloqueia Técnicas Grau IV."
        ]
    }
],

    tecnicas:[
        {
            id:"percepcao_acelerada",
            grau:1,
            nome:"Percepção Acelerada",
            tipo:"Ação",
            pp:1,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente acelera o processamento dos estímulos sensoriais, percebendo movimentos e alterações no ambiente com maior clareza.",
            efeitos:[
                "Recebe +2 em testes de Perceber.",
                "Pode identificar movimentos rápidos e pequenas alterações no ambiente.",
                "Não sofre penalidades por distrações visuais ou auditivas comuns durante a duração."
            ]
        },
        {
            id:"resposta_instantanea",
            grau:1,
            nome:"Resposta Instantânea",
            tipo:"Reação",
            pp:2,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente reage imediatamente a um estímulo inesperado, executando uma resposta física antes que a ameaça se concretize.",
            efeitos:[
                "Recebe +2 em um teste de Agilidade para evitar um perigo imediato.",
                "Pode sacar um objeto ou realizar uma interação simples como parte da reação.",
                "Não concede uma ação adicional de ataque."
            ]
        },
        {
            id:"esquiva_instintiva",
            grau:1,
            nome:"Esquiva Instintiva",
            tipo:"Reação",
            pp:2,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O corpo do agente responde automaticamente a ataques iminentes, realizando movimentos evasivos antes mesmo de uma decisão consciente.",
            efeitos:[
                "Recebe +2 em Aparar contra um ataque corpo a corpo.",
                "Se o ataque errar, pode se deslocar até 1 metro sem provocar ataques de oportunidade.",
                "Não pode ser utilizada se o agente estiver completamente imobilizado."
            ]
        },
        {
            id:"intercepcao",
            grau:2,
            nome:"Intercepção",
            tipo:"Reação",
            pp:3,
            alcance:"INT",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente identifica a trajetória de uma ameaça e se posiciona rapidamente para interceptá-la antes que alcance seu destino.",
            efeitos:[
                "Pode se deslocar até metade do seu deslocamento normal para alcançar um aliado próximo.",
                "Pode se tornar o alvo de um ataque direcionado contra esse aliado, desde que consiga alcançar sua posição.",
                "O movimento acontece antes da resolução do ataque."
            ]
        },
        {
            id:"desvio_balistico",
            grau:2,
            nome:"Desvio Balístico",
            tipo:"Reação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente acompanha a trajetória de projéteis e realiza movimentos precisos para evitar disparos e ataques à distância.",
            efeitos:[
                "Recebe +2 em testes de Agilidade para evitar ataques à distância.",
                "Se evitar completamente o ataque, pode se deslocar até 2 metros.",
                "Não funciona contra explosões ou ataques que ocupem uma área inteira."
            ]
        },
        {
            id:"coordenacao_extrema",
            grau:2,
            nome:"Coordenação Extrema",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente sincroniza percepção, equilíbrio e movimentos musculares, executando ações físicas com precisão excepcional.",
            efeitos:[
                "Recebe +2 em testes de Agilidade relacionados a equilíbrio, coordenação e movimentos precisos.",
                "Pode realizar movimentos complexos sem perder a capacidade de observar o ambiente.",
                "Ignora penalidades comuns causadas por superfícies instáveis durante deslocamentos."
            ]
        },
                {
            id:"reflexo_condicionado",
            grau:3,
            nome:"Reflexo Condicionado",
            tipo:"Reação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente desenvolve respostas motoras automáticas para situações de perigo, reagindo sem precisar processar conscientemente cada movimento.",
            efeitos:[
                "Pode realizar uma ação defensiva como reação mesmo quando for surpreendido.",
                "Recebe +2 em testes para evitar ser agarrado, desarmado ou derrubado.",
                "Não concede imunidade a ataques surpresa ou efeitos que impeçam qualquer reação."
            ]
        },
        {
            id:"visao_acelerada",
            grau:3,
            nome:"Visão Acelerada",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente acelera o processamento visual, acompanhando movimentos rápidos e identificando detalhes durante situações de alta velocidade.",
            efeitos:[
                "Recebe +2 em testes de Perceber baseados em visão.",
                "Consegue acompanhar visualmente criaturas em movimento extremamente rápido.",
                "Reduz penalidades causadas por alvos em movimento ou mudanças rápidas de posição."
            ]
        },
        {
            id:"contramovimento",
            grau:3,
            nome:"Contramovimento",
            tipo:"Reação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente identifica o início de um movimento inimigo e responde imediatamente com uma ação contrária.",
            efeitos:[
                "Recebe +2 em Aparar contra um ataque corpo a corpo.",
                "Se o ataque errar, pode realizar imediatamente um ataque corpo a corpo contra o agressor com -2.",
                "O contragolpe não pode ser utilizado se o agente estiver desarmado e sem condições de atacar."
            ]
        },
        {
            id:"equilibrio_absoluto",
            grau:4,
            nome:"Equilíbrio Absoluto",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente controla cada ajuste muscular e reflexo postural, mantendo estabilidade mesmo em situações extremas.",
            efeitos:[
                "Não pode ser derrubado por desequilíbrios, tropeços ou movimentos comuns.",
                "Recebe +4 em testes para resistir a empurrões e deslocamentos que tentem tirá-lo de posição.",
                "Pode se deslocar por superfícies estreitas ou instáveis sem realizar testes de equilíbrio."
            ]
        },
        {
            id:"reacao_em_cadeia",
            grau:4,
            nome:"Reação em Cadeia",
            tipo:"Reação",
            pp:4,
            alcance:"Pessoal",
            duracao:"1 rodada",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente encadeia respostas motoras sucessivas, reagindo a múltiplas ameaças em uma sequência contínua de movimentos.",
            efeitos:[
                "Pode realizar até duas reações defensivas durante a rodada.",
                "Recebe +2 em testes de Agilidade para evitar ataques durante a duração.",
                "Cada reação adicional precisa responder a uma ameaça diferente."
            ]
        },
        {
            id:"instinto_perfeito",
            grau:4,
            nome:"Instinto Perfeito",
            tipo:"Reação",
            pp:5,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente alcança uma resposta sensorial e motora extraordinária, identificando uma ameaça e reagindo antes que ela consiga completar seu movimento.",
            efeitos:[
                "Pode reagir imediatamente a um ataque ou perigo que consiga perceber, mesmo quando estiver surpreendido.",
                "Recebe +4 em um teste de Agilidade para evitar completamente uma ameaça.",
                "Se evitar o ataque, pode se deslocar até seu deslocamento normal sem provocar ataques de oportunidade.",
                "Não funciona contra efeitos inevitáveis, ataques em área ou ameaças que o agente não tenha qualquer possibilidade de perceber."
            ]
        }
    ]
},
/* ==================================================
===================== SUPERVELOCIDADE ===============
================================================== */

{
    id:"supervelocidade",
    nome:"Supervelocidade",
    imagem:"mobilidade/supervelocidade.png",
    tipo:"PROTOCOLO MAIOR",
    categoria:"MOBILIDADE",
    matriz:"Estável",
    modoBonus:"acumulativo",
    classificacao:"VELOCIDADE • ESPÍRITO • MOBILIDADE • CORPORAL",

    descricao:"Permite ao agente ultrapassar os limites convencionais de velocidade, acelerando o próprio corpo para realizar deslocamentos extremos, movimentos rápidos e travessias em alta velocidade.",

    dossie:{
        risco:"ALTO",
        origem:"Anomalia de aceleração metabólica e conversão de energia cinética.",
        registro:"O agente apresenta capacidade extraordinária de aceleração corporal, processamento motor e manutenção de velocidade, ultrapassando amplamente os limites físicos humanos.",
        observacoes:[
            "A velocidade extrema exige controle corporal para evitar colisões.",
            "O protocolo não concede intangibilidade ou capacidade automática de atravessar obstáculos.",
            "A aceleração não elimina os efeitos físicos de impactos e colisões."
        ]
    },

graus:[
{
    grau:1,
    titulo:"GRAU I",
    nome:"Aceleração",
    descricao:"O protocolo amplia a resposta muscular e neural, permitindo deslocamentos muito acima dos limites humanos.",
    bonusMovimento:2,
    bonusCorrida:1,
    bonus:[
        "Desbloqueia Técnicas Grau I."
    ]
},
{
    grau:2,
    titulo:"GRAU II",
    nome:"Velocidade Extrema",
    descricao:"O agente alcança velocidades elevadas com total controle do próprio corpo, atravessando o campo de batalha em instantes.",
    bonusMovimento:4,
    bonusCorrida:1,
    bonusAparar:1,
    bonus:[
        "Desbloqueia Técnicas Grau II."
    ]
},
{
    grau:3,
    titulo:"GRAU III",
    nome:"Velocidade Supersônica",
    descricao:"A aceleração anômala atinge níveis extraordinários, tornando os movimentos quase impossíveis de acompanhar a olho nu.",
    bonusMovimento:6,
    bonusCorrida:2,
    bonusAparar:2,
    bonus:[
        "Desbloqueia Técnicas Grau III."
    ]
},
{
    grau:4,
    titulo:"GRAU IV",
    nome:"Velocidade Máxima",
    descricao:"O protocolo opera em seu limite absoluto, permitindo percorrer grandes distâncias em segundos e reagir antes que a maioria dos inimigos perceba o movimento.",
    bonusMovimento:8,
    bonusCorrida:2,
    bonusAparar:3,
    bonus:[
        "Desbloqueia Técnicas Grau IV."
    ]
}
],

    tecnicas:[
        {
            id:"arrancada",
            grau:1,
            nome:"Arrancada",
            tipo:"Ação",
            pp:1,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente acelera abruptamente, percorrendo uma distância curta em uma fração de segundo.",
            efeitos:[
                "Pode se deslocar até o dobro do deslocamento normal em linha reta.",
                "Ignora penalidades de terreno causadas por obstáculos baixos.",
                "O movimento não provoca ataques de oportunidade."
            ]
        },
        {
            id:"corrida_supersonica",
            grau:1,
            nome:"Corrida Supersônica",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"1 rodada",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente ultrapassa a velocidade convencional de corrida, atravessando o campo de batalha em uma movimentação extremamente rápida.",
            efeitos:[
                "Pode percorrer até três vezes seu deslocamento normal durante a rodada.",
                "Não sofre penalidades por terreno difícil comum durante o percurso.",
                "Não pode realizar ataques durante esse deslocamento."
            ]
        },
        {
            id:"passos_relampago",
            grau:1,
            nome:"Passos Relâmpago",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente executa uma sequência de passos extremamente rápidos, mudando de posição antes que adversários consigam acompanhar seus movimentos.",
            efeitos:[
                "Pode se deslocar até seu deslocamento normal sem provocar ataques de oportunidade.",
                "Pode dividir o movimento entre diferentes direções.",
                "Recebe +2 em testes de Agilidade para evitar ataques durante esse deslocamento."
            ]
        },
        {
            id:"atrito_reduzido",
            grau:2,
            nome:"Atrito Reduzido",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente reduz a resistência física entre seu corpo e as superfícies, permitindo alcançar velocidades elevadas sem perder eficiência.",
            efeitos:[
                "Dobra o deslocamento terrestre durante a duração.",
                "Ignora penalidades de terreno causadas por superfícies lisas, molhadas ou escorregadias.",
                "Recebe +2 em testes para evitar perder o equilíbrio durante corridas."
            ]
        },
        {
            id:"metabolismo_acelerado",
            grau:2,
            nome:"Metabolismo Acelerado",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Vigor",
            resistencia:"",
            descricao:"O agente acelera os processos metabólicos e a recuperação muscular, sustentando esforços físicos intensos por períodos prolongados.",
            efeitos:[
                "Recebe +2 em testes de Vigor para resistir à fadiga causada por esforço físico.",
                "Ignora penalidades de deslocamento causadas por exaustão física leve.",
                "Pode manter corridas em alta velocidade sem sofrer fadiga durante a duração."
            ]
        },
        {
            id:"corrida_vertical",
            grau:2,
            nome:"Corrida Vertical",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"1 rodada",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente utiliza sua velocidade e frequência de passos para correr por superfícies verticais durante breves intervalos.",
            efeitos:[
                "Pode correr por paredes e superfícies inclinadas durante seu deslocamento.",
                "Pode percorrer até seu deslocamento normal na vertical.",
                "Precisa terminar o movimento em uma superfície capaz de sustentar seu peso ou continuará caindo."
            ]
        },
                {
            id:"vortice_velocidade",
            grau:3,
            nome:"Vórtice de Velocidade",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"1 rodada",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente movimenta-se em alta velocidade ao redor de uma área, criando uma corrente de ar capaz de desestabilizar adversários próximos.",
            efeitos:[
                "Cria um vórtice em uma área de 3 metros ao redor do agente.",
                "Inimigos na área realizam teste de Força ou são derrubados.",
                "O agente pode se deslocar até seu deslocamento normal durante a execução."
            ]
        },
        {
            id:"afterimage",
            grau:3,
            nome:"Afterimage",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"1 rodada",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente se movimenta tão rapidamente que deixa imagens residuais de sua posição, dificultando que adversários acompanhem sua localização real.",
            efeitos:[
                "Recebe -2 na Defesa dos inimigos contra ataques direcionados ao agente.",
                "Recebe +2 em testes de Agilidade para evitar ataques durante a duração.",
                "O efeito termina se o agente ficar imobilizado."
            ]
        },
        {
            id:"frequencia_acelerada",
            grau:3,
            nome:"Frequência Acelerada",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Vigor",
            resistencia:"",
            descricao:"O agente acelera drasticamente seus movimentos repetitivos, executando tarefas físicas simples em uma fração do tempo habitual.",
            efeitos:[
                "Pode realizar tarefas físicas simples em metade do tempo normal.",
                "Recebe +2 em testes de Agilidade para ações que envolvam movimentos rápidos e repetitivos.",
                "Não concede ações adicionais de ataque nem permite ignorar limites de ações por rodada."
            ]
        },
        {
            id:"deslocamento_aquatico",
            grau:4,
            nome:"Deslocamento Aquático",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente adapta sua movimentação para atravessar ambientes aquáticos em velocidades extraordinárias, reduzindo a resistência da água contra seu corpo.",
            efeitos:[
                "Dobra o deslocamento de natação.",
                "Pode nadar em velocidade máxima sem sofrer penalidades comuns de resistência da água.",
                "Recebe +2 em testes de Agilidade para manobras e mudanças bruscas de direção debaixo d'água."
            ]
        },
        {
            id:"velocidade_compartilhada",
            grau:4,
            nome:"Velocidade Compartilhada",
            tipo:"Ação",
            pp:4,
            alcance:"Toque",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente transfere parte de sua aceleração anômala para outro indivíduo, permitindo que ele acompanhe deslocamentos em alta velocidade.",
            efeitos:[
                "Um aliado recebe metade do bônus de deslocamento do protocolo, arredondado para baixo.",
                "O aliado pode acompanhar o agente durante deslocamentos em alta velocidade.",
                "O efeito termina se o alvo se afastar mais de 20 metros do agente."
            ]
        },
        {
            id:"velocidade_maxima",
            grau:4,
            nome:"Velocidade Máxima",
            tipo:"Ação",
            pp:5,
            alcance:"Pessoal",
            duracao:"1 rodada",
            teste:"Vigor",
            resistencia:"",
            descricao:"O agente libera toda a capacidade de aceleração do protocolo, alcançando sua velocidade máxima por um breve intervalo.",
            efeitos:[
                "Multiplica por quatro o deslocamento normal durante a rodada.",
                "Pode atravessar grandes distâncias em linha reta, ignorando terreno difícil comum.",
                "Recebe +2 em testes de Agilidade realizados durante o deslocamento.",
                "Ao final do efeito, sofre 1 nível de Fadiga."
            ]
        }
    ]
},

/* ==================================================
===================== TELETRANSPORTE ================
================================================== */
{
    id:"teletransporte",
    nome:"Teletransporte",
    imagem:"mobilidade/teletransporte.png",
    tipo:"PROTOCOLO MAIOR",
    categoria:"MOBILIDADE",
    matriz:"Estável",
    modoBonus:"acumulativo",
    classificacao:"ESPAÇO • ESPÍRITO • MOBILIDADE • ESPACIAL",

    descricao:"Permite ao agente deslocar a si mesmo e outros alvos instantaneamente através do espaço, ignorando a distância física entre origem e destino.",

    dossie:{
        risco:"ALTO",
        origem:"Anomalia de distorção espacial e deslocamento instantâneo de matéria.",
        registro:"O agente apresenta capacidade de desmaterializar e reconstruir estruturas físicas em posições distintas, sem percorrer o espaço intermediário.",
        observacoes:[
            "O agente precisa conhecer ou conseguir identificar o destino.",
            "Teletransportar-se não concede intangibilidade durante o processo.",
            "Barreiras dimensionais e interferências espaciais podem impedir o deslocamento.",
            "O agente não pode ocupar um espaço já ocupado por matéria sólida."
        ]
    },

    graus:[
        {
            grau:1,
            titulo:"GRAU I",
            nome:"Salto Espacial",
            descricao:"O agente realiza deslocamentos instantâneos de curta distância, desaparecendo de uma posição e reaparecendo em outra.",
            bonusDeslocamento:2,
            bonus:[]
        },
        {
            grau:2,
            titulo:"GRAU II",
            nome:"Deslocamento Expandido",
            descricao:"O agente amplia o alcance dos saltos e consegue transportar outros indivíduos ou objetos.",
            bonusDeslocamento:4,
            bonus:[]
        },
        {
            grau:3,
            titulo:"GRAU III",
            nome:"Distorção Espacial",
            descricao:"O agente manipula pontos de chegada e partida com precisão, realizando deslocamentos complexos e consecutivos.",
            bonusDeslocamento:6,
            bonus:[]
        },
        {
            grau:4,
            titulo:"GRAU IV",
            nome:"Domínio Espacial",
            descricao:"O agente alcança controle extraordinário sobre sua posição no espaço, realizando saltos de alcance extremo e transportes complexos.",
            bonusDeslocamento:8,
            bonus:[]
        }
    ],

    tecnicas:[
        {
            id:"salto_espacial",
            grau:1,
            nome:"Salto Espacial",
            tipo:"Ação",
            pp:1,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente desaparece de sua posição atual e reaparece instantaneamente em outro ponto próximo.",
            efeitos:[
                "Teletransporta-se para um espaço desocupado a até 5 metros.",
                "Ignora obstáculos físicos entre a origem e o destino.",
                "Não pode surgir dentro de objetos ou criaturas."
            ]
        },
        {
            id:"retorno",
            grau:1,
            nome:"Retorno",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente retorna instantaneamente a uma posição que ocupou recentemente, reconstruindo sua presença no ponto anterior.",
            efeitos:[
                "Retorna a uma posição ocupada nos últimos 5 minutos, desde que esteja a até 10 metros.",
                "O ponto de chegada precisa estar desocupado.",
                "Não remove condições, ferimentos ou efeitos adquiridos após o deslocamento original."
            ]
        },
        {
            id:"deslocamento_cego",
            grau:1,
            nome:"Deslocamento Cego",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente realiza um salto espacial sem visualizar diretamente o destino, guiando-se por sua memória ou percepção espacial.",
            efeitos:[
                "Teletransporta-se para um local conhecido a até 10 metros, mesmo sem linha de visão.",
                "O agente precisa conhecer suficientemente o espaço de destino.",
                "Se o local estiver ocupado ou bloqueado por uma barreira espacial, o deslocamento falha."
            ]
        },
        {
            id:"troca_de_posicao",
            grau:2,
            nome:"Troca de Posição",
            tipo:"Ação",
            pp:3,
            alcance:"10 metros",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"Agilidade",
            descricao:"O agente troca instantaneamente sua posição com a de outro indivíduo, fazendo ambos ocuparem os espaços anteriormente ocupados pelo outro.",
            efeitos:[
                "Escolhe uma criatura visível a até 10 metros.",
                "O alvo pode realizar um teste de Agilidade para resistir à troca.",
                "Ambos precisam caber nos espaços de destino.",
                "Não funciona contra criaturas de tamanho incompatível ou protegidas por bloqueios espaciais."
            ]
        },
        {
            id:"salto_sequencial",
            grau:2,
            nome:"Salto Sequencial",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"1 rodada",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente executa uma sequência de saltos espaciais, desaparecendo e reaparecendo em diferentes pontos durante o mesmo movimento.",
            efeitos:[
                "Pode realizar até três saltos de até 5 metros cada.",
                "Cada salto precisa terminar em um espaço desocupado.",
                "O deslocamento total não pode ultrapassar 15 metros.",
                "Os saltos fazem parte da mesma ação e não concedem ataques adicionais."
            ]
        },
        {
            id:"extracao",
            grau:2,
            nome:"Extração",
            tipo:"Ação",
            pp:3,
            alcance:"Toque",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente retira instantaneamente um indivíduo de uma posição perigosa, transportando-o para um ponto seguro próximo.",
            efeitos:[
                "Teletransporta um aliado voluntário para um espaço desocupado a até 10 metros.",
                "O alvo precisa estar ao alcance do toque no momento da ativação.",
                "Pode retirar o alvo de agarrões e áreas de perigo, desde que não exista bloqueio espacial.",
                "Não remove condições ou efeitos que já estejam afetando o alvo."
            ]
        },
                {
            id:"transporte_compartilhado",
            grau:3,
            nome:"Transporte Compartilhado",
            tipo:"Ação",
            pp:3,
            alcance:"Toque",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente amplia seu campo de deslocamento espacial para transportar um pequeno grupo de indivíduos simultaneamente.",
            efeitos:[
                "Teletransporta até 4 criaturas voluntárias que estejam em contato físico com o agente.",
                "O destino pode estar a até 20 metros.",
                "Todos os alvos precisam caber nos espaços de chegada.",
                "Criaturas involuntárias podem resistir com teste de Espírito."
            ]
        },
        {
            id:"desvio_instantaneo",
            grau:3,
            nome:"Desvio Instantâneo",
            tipo:"Reação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente desaparece no instante anterior ao impacto, reaparecendo em uma posição próxima para escapar de um ataque.",
            efeitos:[
                "Pode ativar quando for alvo de um ataque.",
                "Teletransporta-se para um espaço desocupado a até 5 metros, evitando o ataque que desencadeou a reação.",
                "Não funciona contra ataques em área que também atinjam o destino escolhido.",
                "Não pode ser utilizado enquanto estiver impedido de se deslocar."
            ]
        },
        {
            id:"marcador_espacial",
            grau:3,
            nome:"Marcador Espacial",
            tipo:"Ação",
            pp:3,
            alcance:"30 metros",
            duracao:"1 hora",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente registra uma coordenada espacial específica, criando uma referência para futuros deslocamentos instantâneos.",
            efeitos:[
                "Marca um local desocupado e visível a até 30 metros.",
                "Pode se teletransportar diretamente para o marcador enquanto estiver a até 100 metros dele.",
                "Mantém apenas um marcador ativo por vez.",
                "O marcador desaparece quando a duração termina ou quando um novo é criado."
            ]
        },
        {
            id:"teleporte_ofensivo",
            grau:4,
            nome:"Teleporte Ofensivo",
            tipo:"Ação",
            pp:4,
            alcance:"10 metros",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"Agilidade",
            descricao:"O agente utiliza um salto espacial para surgir junto ao adversário, aproveitando a surpresa do deslocamento para executar um ataque imediato.",
            efeitos:[
                "Teletransporta-se para um espaço adjacente a um inimigo visível.",
                "Pode realizar imediatamente um ataque corpo a corpo com +2 no teste.",
                "O alvo pode realizar um teste de Agilidade para perceber o deslocamento e evitar o bônus.",
                "O ataque consome a ação normal do agente."
            ]
        },
        {
            id:"deslocamento_de_objetos",
            grau:4,
            nome:"Deslocamento de Objetos",
            tipo:"Ação",
            pp:4,
            alcance:"20 metros",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente desloca objetos sem precisar tocá-los, removendo-os de uma posição e reconstruindo-os instantaneamente em outro ponto.",
            efeitos:[
                "Teletransporta um objeto de até 100 kg para um espaço desocupado a até 20 metros.",
                "Pode deslocar equipamentos soltos, armas e objetos inanimados.",
                "Objetos empunhados ou carregados por criaturas não podem ser removidos diretamente.",
                "O destino precisa comportar completamente o objeto."
            ]
        },
        {
            id:"salto_absoluto",
            grau:4,
            nome:"Salto Absoluto",
            tipo:"Ação",
            pp:5,
            alcance:"Especial",
            duracao:"Instantânea",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente realiza um deslocamento espacial de alcance extremo, atravessando grandes distâncias até um local que conheça com precisão.",
            efeitos:[
                "Teletransporta-se para qualquer local conhecido dentro de um raio de 1 quilômetro.",
                "Não exige linha de visão, mas o agente precisa conhecer o destino.",
                "Pode transportar até uma criatura voluntária em contato físico.",
                "Não atravessa bloqueios dimensionais ou barreiras que impeçam deslocamentos espaciais."
            ]
        }
    ]
},
/* ==================================================
========================= VOO =======================
================================================== */
{
    id:"voo",
    nome:"Voo",
    imagem:"mobilidade/voo.png",
    tipo:"PROTOCOLO MAIOR",
    categoria:"MOBILIDADE",
    matriz:"Estável",
    modoBonus:"acumulativo",
    classificacao:"AEROCINESE • ESPÍRITO • MOBILIDADE • CORPORAL",

    descricao:"Permite ao agente desafiar a gravidade e controlar seu deslocamento pelo ar, desenvolvendo capacidades de levitação, voo, aceleração e manobras aéreas.",

    dossie:{
        risco:"MODERADO",
        origem:"Anomalia de manipulação gravitacional localizada e sustentação aerodinâmica.",
        registro:"O agente apresenta capacidade de suspender o próprio corpo no ar e controlar sua movimentação tridimensional, sem depender de asas ou equipamentos externos.",
        observacoes:[
            "O voo não concede proteção automática contra ataques ou quedas.",
            "O transporte de outras criaturas depende de força física e capacidade de sustentação.",
            "Espaços confinados podem limitar a velocidade e as manobras aéreas.",
            "Interferências que anulam a sustentação podem provocar quedas."
        ]
    },

graus:[
    {
        grau:1,
        titulo:"GRAU I",
        nome:"Levitação",
        descricao:"O agente consegue suspender o próprio corpo e realizar deslocamentos aéreos limitados, superando obstáculos e pequenas alturas.",
        bonusMovimento:2,
        bonus:[
            "Desbloqueia Técnicas Grau I."
        ]
    },
    {
        grau:2,
        titulo:"GRAU II",
        nome:"Voo Controlado",
        descricao:"O agente conquista controle pleno sobre sua movimentação aérea, mantendo altitude, realizando manobras precisas e acelerando durante o voo.",
        bonusMovimento:4,
        bonusCorrida:1,
        bonus:[
            "Desbloqueia Técnicas Grau II."
        ]
    },
    {
        grau:3,
        titulo:"GRAU III",
        nome:"Mobilidade Aérea",
        descricao:"O agente executa manobras complexas em alta velocidade, cruzando grandes distâncias pelo ar com extrema eficiência.",
        bonusMovimento:6,
        bonusCorrida:1,
        bonus:[
            "Desbloqueia Técnicas Grau III."
        ]
    },
    {
        grau:4,
        titulo:"GRAU IV",
        nome:"Domínio Aéreo",
        descricao:"O agente domina completamente o voo, alcançando velocidades extraordinárias e liberdade total de movimentação em qualquer direção.",
        bonusMovimento:8,
        bonusCorrida:2,
        bonus:[
            "Desbloqueia Técnicas Grau IV."
        ]
    }
],

    tecnicas:[
        {
            id:"levitacao",
            grau:1,
            nome:"Levitação",
            tipo:"Ação",
            pp:1,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente reduz os efeitos da gravidade sobre o próprio corpo, permanecendo suspenso no ar.",
            efeitos:[
                "Pode flutuar até 2 metros acima do solo.",
                "Pode se deslocar horizontalmente com metade do deslocamento normal.",
                "Não consegue alcançar grandes velocidades ou realizar manobras bruscas."
            ]
        },
        {
            id:"decolagem",
            grau:1,
            nome:"Decolagem",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente impulsiona o próprio corpo para cima, alcançando rapidamente uma posição elevada.",
            efeitos:[
                "Pode subir até 10 metros verticalmente.",
                "Pode combinar a subida com um deslocamento horizontal de até 5 metros.",
                "Não provoca ataques de oportunidade durante a decolagem."
            ]
        },
        {
            id:"voo_direcionado",
            grau:1,
            nome:"Voo Direcionado",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente mantém sustentação aérea e controla a direção do próprio movimento, permitindo voar sem depender de impulsos externos.",
            efeitos:[
                "Pode voar com deslocamento igual à metade do deslocamento terrestre normal.",
                "Pode subir, descer e mudar de direção durante o movimento.",
                "Precisa manter concentração para continuar voando."
            ]
        },
        {
            id:"voo_estacionario",
            grau:2,
            nome:"Voo Estacionário",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente estabiliza sua posição no ar, mantendo altitude sem precisar realizar deslocamentos constantes.",
            efeitos:[
                "Pode permanecer suspenso em uma posição fixa.",
                "Pode executar ações que não exijam deslocamento sem perder altitude.",
                "Recebe +2 em testes para manter a estabilidade durante ações realizadas no ar."
            ]
        },
        {
            id:"aceleracao_aerea",
            grau:2,
            nome:"Aceleração Aérea",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"1 rodada",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente concentra sua capacidade de voo em um impulso direcional, aumentando drasticamente a velocidade durante um breve intervalo.",
            efeitos:[
                "Dobra o deslocamento de voo durante a rodada.",
                "Precisa percorrer pelo menos 5 metros na direção escolhida.",
                "Não pode realizar mudanças bruscas de direção durante a aceleração."
            ]
        },
        {
            id:"manobra_aerea",
            grau:2,
            nome:"Manobra Aérea",
            tipo:"Reação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente realiza uma manobra aérea repentina, alterando sua trajetória para escapar de obstáculos ou ataques.",
            efeitos:[
                "Pode mudar de direção durante um deslocamento aéreo sem perder velocidade.",
                "Recebe +2 em testes de Agilidade para evitar ataques enquanto estiver voando.",
                "Pode realizar uma mudança brusca de altitude de até 5 metros."
            ]
        },
                {
            id:"voo_invertido",
            grau:3,
            nome:"Voo Invertido",
            tipo:"Ação",
            pp:2,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente inverte sua orientação corporal durante o voo, movimentando-se de cabeça para baixo ou em posições incomuns sem perder o controle.",
            efeitos:[
                "Pode voar em qualquer orientação corporal, inclusive de cabeça para baixo.",
                "Não sofre penalidades por lutar ou executar ações em posições aéreas invertidas.",
                "Recebe +2 em testes para resistir a tentativas de desestabilização durante o voo."
            ]
        },
        {
            id:"transporte_aereo",
            grau:3,
            nome:"Transporte Aéreo",
            tipo:"Ação",
            pp:3,
            alcance:"Toque",
            duracao:"5 rodadas",
            teste:"Força",
            resistencia:"",
            descricao:"O agente sustenta outra criatura durante o voo, transportando-a consigo sem comprometer completamente sua mobilidade aérea.",
            efeitos:[
                "Pode transportar uma criatura voluntária de tamanho igual ou inferior ao seu.",
                "Seu deslocamento aéreo é reduzido pela metade enquanto carrega o alvo.",
                "O alvo precisa manter contato físico com o agente durante o transporte."
            ]
        },
        {
            id:"mergulho_acelerado",
            grau:3,
            nome:"Mergulho Acelerado",
            tipo:"Ação",
            pp:3,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente concentra sua velocidade em uma descida abrupta, transformando a queda em um movimento ofensivo de grande impacto.",
            efeitos:[
                "Pode mergulhar contra um alvo a até 15 metros de distância.",
                "Se atingir o alvo com um ataque corpo a corpo ao final do movimento, recebe +2 no teste de ataque.",
                "O impacto causa +1 dado de dano adicional.",
                "Precisa ter espaço aéreo suficiente para executar a descida."
            ]
        },
        {
            id:"frenagem_aerea",
            grau:3,
            nome:"Frenagem Aérea",
            tipo:"Reação",
            pp:2,
            alcance:"Pessoal",
            duracao:"Instantânea",
            teste:"Agilidade",
            resistencia:"",
            descricao:"O agente interrompe abruptamente seu deslocamento aéreo, anulando o próprio impulso antes de atingir um obstáculo ou superfície.",
            efeitos:[
                "Interrompe imediatamente seu deslocamento aéreo.",
                "Evita sofrer dano causado exclusivamente pela própria velocidade ou por uma colisão durante o movimento.",
                "Pode permanecer suspenso no ponto em que interrompeu o deslocamento."
            ]
        },
        {
            id:"voo_supersonico",
            grau:4,
            nome:"Voo Supersônico",
            tipo:"Ação",
            pp:4,
            alcance:"Pessoal",
            duracao:"1 rodada",
            teste:"Vigor",
            resistencia:"",
            descricao:"O agente ultrapassa os limites convencionais de velocidade aérea, deslocando-se em velocidades extremas durante um breve intervalo.",
            efeitos:[
                "Multiplica por três o deslocamento aéreo normal durante a rodada.",
                "Pode percorrer grandes distâncias em linha reta.",
                "Não pode realizar ataques ou manobras complexas durante a aceleração.",
                "Precisa de espaço livre para evitar colisões em alta velocidade."
            ]
        },
        {
            id:"dominio_aereo",
            grau:4,
            nome:"Domínio Aéreo",
            tipo:"Ação",
            pp:5,
            alcance:"Pessoal",
            duracao:"5 rodadas",
            teste:"Espírito",
            resistencia:"",
            descricao:"O agente alcança controle absoluto sobre sua movimentação tridimensional, dominando altitude, direção, velocidade e estabilidade durante o voo.",
            efeitos:[
                "Pode voar com seu deslocamento normal completo.",
                "Pode pairar, acelerar, frear e mudar de direção livremente durante o movimento.",
                "Recebe +2 em testes de Agilidade realizados enquanto estiver voando.",
                "Ignora penalidades comuns causadas por vento, turbulência e instabilidade atmosférica."
            ]
        }
    ]
},
);
// ==================================================
// CONTROLE
// ==================================================
window.ST0_PROTOCOLOS.controle.push(

/*==================================================
==================== ECLIPSE ========================
==================================================*/

{
id:"eclipse",
nome:"Eclipse",
imagem:"controle/eclipse.png",
tipo:"PROTOCOLO MAIOR",
categoria:"CONTROLE",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"SOMBRAS • ESPÍRITO • OCULTAÇÃO • CONTROLE",

descricao:"Especializado na manipulação das sombras para controlar o campo de batalha. O Eclipse reduz visibilidade, cria obstáculos, restringe movimentação, desorienta inimigos e transforma qualquer ambiente escuro em vantagem tática.",

dossie:{
risco:"ALTO",
origem:"Anomalia de manipulação fotônica e sombras.",
registro:"O Eclipse altera a propagação da luz, permitindo ao operador expandir, condensar e moldar sombras em larga escala. Embora possua aplicações ofensivas limitadas, seu verdadeiro potencial está em negar informação, controlar espaços e dificultar completamente a atuação inimiga.",

observacoes:[
"Especialista em combate furtivo.",
"Excelente para infiltração e controle territorial.",
"Quanto mais escuro o ambiente, maior sua eficiência."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Penumbra",
descricao:"O operador aprende a manipular pequenas massas de sombra para limitar a visão e controlar espaços reduzidos.",

bonus:[
"As sombras podem ocultar áreas e dificultar observação.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Crepúsculo",
descricao:"As sombras tornam-se densas o suficiente para prender alvos, bloquear passagens e modificar o terreno.",

bonus:[
"As sombras tornam-se fisicamente mais consistentes.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Noite",
descricao:"O Eclipse domina grandes regiões, permitindo controlar simultaneamente diferentes pontos do campo de batalha.",

bonus:[
"É possível manter múltiplas manifestações de sombra.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Eclipse Total",
descricao:"O ambiente inteiro passa a obedecer ao operador, tornando-se um domínio absoluto das sombras.",

bonus:[
"O campo de batalha torna-se extremamente favorável ao operador.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"manto_da_penumbra",
grau:1,
nome:"Manto da Penumbra",
tipo:"Ação",
pp:1,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"O operador espalha sombras espessas sobre uma pequena região.",

efeitos:[
"Criaturas em uma área de até 5 metros possuem dificuldade para enxergar através das sombras.",
"A Linha de Visão através da área fica severamente prejudicada.",
"Permanece por 5 rodadas."
]
},

{
id:"ponto_cego",
grau:1,
nome:"Ponto Cego",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"1 rodada",
teste:"Espírito",
resistencia:"Espírito",

descricao:"Sombras envolvem temporariamente os olhos do alvo.",

efeitos:[
"O alvo realiza um teste de Espírito.",
"Se falhar, fica Cego até o início do próximo turno.",
"Não afeta sensores que não dependam de visão."
]
},

{
id:"lanca_sombria",
grau:1,
nome:"Lança Sombria",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"Uma sombra condensada atravessa o solo tentando prender o alvo.",

efeitos:[
"O alvo realiza um teste de Agilidade.",
"Se falhar, fica Impedido até o início do próximo turno.",
"A técnica causa dano apenas se houver contato direto durante a manifestação."
]
},

{
id:"cortina_noturna",
grau:2,
nome:"Cortina Noturna",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma enorme parede de sombras divide completamente o campo de batalha.",

efeitos:[
"Cria uma muralha de até 20 metros de comprimento e até 5 metros de altura.",
"A muralha bloqueia completamente a Linha de Visão através dela.",
"Permanece por 5 rodadas."
]
},

{
id:"prisao_das_sombras",
grau:2,
nome:"Prisão das Sombras",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"As sombras ao redor do alvo endurecem e prendem seus movimentos.",

efeitos:[
"O alvo realiza um teste de Agilidade.",
"Se falhar, permanece Impedido por até 3 rodadas.",
"O alvo pode repetir o teste ao final de cada turno para escapar."
]
},

{
id:"corredor_escuro",
grau:2,
nome:"Corredor Escuro",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"As sombras transformam uma faixa do terreno em um corredor extremamente difícil de atravessar.",

efeitos:[
"Escolha uma faixa de até 15 metros de comprimento por 3 metros de largura.",
"A área passa a ser considerada Terreno Difícil.",
"Permanece por 5 rodadas."
]
},
{
id:"dominio_noturno",
grau:3,
nome:"Domínio Noturno",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma vasta região é coberta por sombras profundas completamente controladas pelo operador.",

efeitos:[
"Criaturas em uma área de até 20 metros ficam sem Linha de Visão através das sombras.",
"O operador enxerga normalmente dentro da área criada por esta técnica.",
"Permanece por 5 rodadas."
]
},

{
id:"passagem_sombria",
grau:3,
nome:"Passagem Sombria",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",

descricao:"O operador funde seu corpo às sombras e reaparece instantaneamente em outra sombra dentro do alcance.",

efeitos:[
"O deslocamento ignora obstáculos físicos entre a origem e o destino.",
"O ponto de chegada deve possuir sombra suficiente para ocultar completamente o operador.",
"Não provoca ataques de oportunidade."
]
},

{
id:"mares_de_trevas",
grau:3,
nome:"Marés de Trevas",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"Ondas de sombras espalham-se pelo solo, dificultando qualquer avanço.",

efeitos:[
"Criaturas em uma área de até 25 metros realizam um teste de Agilidade.",
"Quem falhar fica Caído.",
"A área torna-se Terreno Difícil por 5 rodadas."
]
},

{
id:"noite_eterna",
grau:4,
nome:"Noite Eterna",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma enorme região é mergulhada em completa escuridão, tornando praticamente impossível operar visualmente.",

efeitos:[
"Criaturas em uma área de até 50 metros ficam sem Linha de Visão através da escuridão.",
"O operador enxerga normalmente dentro da área.",
"Permanece por 5 rodadas."
]
},

{
id:"mundo_das_sombras",
grau:4,
nome:"Mundo das Sombras",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",

descricao:"As sombras tornam-se quase sólidas, envolvendo completamente todos os inimigos presentes na região.",

efeitos:[
"Criaturas em uma área de até 30 metros realizam um teste de Espírito.",
"Quem falhar fica Impedido enquanto permanecer dentro da área.",
"Criaturas que deixarem a área encerram imediatamente o efeito.",
"Permanece por 5 rodadas."
]
},

{
id:"eclipse_total",
grau:4,
nome:"Eclipse Total",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"A manifestação máxima do protocolo transforma completamente o campo de batalha em um domínio absoluto de sombras.",

efeitos:[
"Criaturas em uma área de até 50 metros ficam sem Linha de Visão através das sombras.",
"O terreno da área torna-se Terreno Difícil.",
"O operador enxerga normalmente em qualquer ponto da área.",
"Permanece por 5 rodadas."
]
}

]

},

/*==================================================
===================== FUMAÇA ========================
==================================================*/

{
id:"fumaca",
nome:"Fumaça",
imagem:"controle/fumaça.png",
tipo:"PROTOCOLO MAIOR",
categoria:"CONTROLE",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"PARTÍCULAS • ESPÍRITO • CONTROLE AMBIENTAL • CONTROLE",

descricao:"Especializado na manipulação de fumaça anômala. O operador controla densidade, temperatura e movimentação das partículas para limitar a visão, sufocar inimigos, contaminar ambientes, bloquear sensores e remodelar completamente o campo de batalha.",

dossie:{
risco:"MODERADO",
origem:"Anomalia de manipulação de partículas atmosféricas.",
registro:"Ao contrário da fumaça convencional, a fumaça produzida por este protocolo permanece estável mesmo sob ventos intensos e pode ser manipulada continuamente pelo operador. Sua versatilidade permite aplicações militares, defensivas e ofensivas durante praticamente qualquer operação.",

observacoes:[
"Especialista em controle ambiental.",
"Excelente para operações urbanas e CQB.",
"A fumaça pode assumir diferentes propriedades dependendo da técnica utilizada."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Combustão",
descricao:"O operador aprende a gerar pequenas massas de fumaça e controlar seu deslocamento.",

bonus:[
"A fumaça permanece estável durante sua duração.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Propagação",
descricao:"O volume e a densidade da fumaça aumentam significativamente, permitindo controlar ambientes inteiros.",

bonus:[
"O operador pode alterar a densidade da fumaça durante sua duração.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Contaminação",
descricao:"A fumaça passa a incorporar propriedades químicas e físicas muito mais perigosas.",

bonus:[
"A fumaça pode transportar diferentes agentes anômalos.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Atmosfera Hostil",
descricao:"O protocolo domina completamente a atmosfera da região, tornando praticamente impossível operar normalmente.",

bonus:[
"A fumaça passa a dominar completamente grandes áreas.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"cortina_de_fumaca",
grau:1,
nome:"Cortina de Fumaça",
tipo:"Ação",
pp:1,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma espessa cortina de fumaça cobre rapidamente uma pequena região.",

efeitos:[
"Cobre uma área de até 6 metros.",
"A Linha de Visão através da fumaça fica severamente prejudicada.",
"Permanece por 5 rodadas."
]
},

{
id:"fumaca_irritante",
grau:1,
nome:"Fumaça Irritante",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Vigor",

descricao:"Partículas irritantes atingem olhos e vias respiratórias dos inimigos.",

efeitos:[
"Criaturas em uma área de até 5 metros realizam um teste de Vigor.",
"Quem falhar fica Abalado.",
"Permanece por 3 rodadas."
]
},

{
id:"rastro_visivel",
grau:1,
nome:"Rastro Visível",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"A fumaça reage ao deslocamento de qualquer criatura, revelando sua movimentação.",

efeitos:[
"Cobre uma área de até 8 metros.",
"Criaturas dentro da fumaça não podem ocultar seu deslocamento por meios convencionais.",
"Permanece por 5 rodadas."
]
},

{
id:"camara_de_fumaca",
grau:2,
nome:"Câmara de Fumaça",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma enorme massa de fumaça cobre completamente um setor do campo de batalha.",

efeitos:[
"Cobre uma área de até 15 metros.",
"A Linha de Visão através da fumaça é completamente bloqueada.",
"Permanece por 5 rodadas."
]
},

{
id:"fumaca_densa",
grau:2,
nome:"Fumaça Densa",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"A fumaça torna-se tão espessa que dificulta qualquer deslocamento.",

efeitos:[
"Criaturas em uma área de até 10 metros realizam um teste de Agilidade.",
"Quem falhar trata a área como Terreno Difícil enquanto permanecer dentro dela.",
"Permanece por 5 rodadas."
]
},

{
id:"bloqueio_de_sensores",
grau:2,
nome:"Bloqueio de Sensores",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Partículas especiais interferem em equipamentos ópticos e sensores baseados em luz.",

efeitos:[
"Cobre uma área de até 15 metros.",
"Sensores ópticos, lasers e dispositivos similares deixam de funcionar corretamente dentro da área.",
"Permanece por 5 rodadas."
]
},
{
id:"fumaca_toxica",
grau:3,
nome:"Fumaça Tóxica",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Vigor",

descricao:"A fumaça passa a transportar agentes tóxicos que enfraquecem continuamente qualquer criatura exposta.",

efeitos:[
"Criaturas em uma área de até 20 metros realizam um teste de Vigor ao entrar na área e no início de cada turno.",
"Quem falhar sofre 2d6 de dano.",
"Permanece por 5 rodadas."
]
},

{
id:"nuvem_cacadora",
grau:3,
nome:"Nuvem Caçadora",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma massa de fumaça permanece perseguindo um alvo escolhido pelo operador.",

efeitos:[
"Escolha uma criatura dentro do alcance.",
"A fumaça acompanha o alvo durante toda a duração da técnica.",
"O alvo permanece envolvido pela fumaça, dificultando sua visão e ocultação.",
"Permanece por 5 rodadas."
]
},

{
id:"infiltracao_gasosa",
grau:3,
nome:"Infiltração Gasosa",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",

descricao:"A fumaça infiltra-se por frestas, dutos, janelas e pequenas aberturas antes de preencher completamente o ambiente.",

efeitos:[
"A fumaça atravessa qualquer abertura que permita passagem de ar.",
"O operador pode preencher um ambiente fechado dentro do alcance.",
"A fumaça criada segue as propriedades definidas pela técnica utilizada."
]
},

{
id:"mar_de_fumaca",
grau:4,
nome:"Mar de Fumaça",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma quantidade colossal de fumaça cobre toda a região, reduzindo drasticamente a capacidade operacional inimiga.",

efeitos:[
"Cobre uma área de até 50 metros.",
"A Linha de Visão através da fumaça é completamente bloqueada.",
"O operador enxerga normalmente dentro da área.",
"Permanece por 5 rodadas."
]
},

{
id:"tempestade_de_cinzas",
grau:4,
nome:"Tempestade de Cinzas",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Vigor",

descricao:"Cinzas abrasivas giram continuamente dentro da fumaça, atingindo todos que permanecem na região.",

efeitos:[
"Criaturas em uma área de até 30 metros realizam um teste de Vigor no início de cada turno.",
"Quem falhar sofre 2d6 de dano.",
"A fumaça reduz drasticamente a visibilidade durante toda a duração.",
"Permanece por 5 rodadas."
]
},

{
id:"atmosfera_hostil",
grau:4,
nome:"Atmosfera Hostil",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Vigor",

descricao:"A manifestação máxima do protocolo transforma completamente o ar da região em uma atmosfera densa, tóxica e sufocante.",

efeitos:[
"Cobre uma área de até 50 metros.",
"Criaturas dentro da área realizam um teste de Vigor ao entrar e no início de cada turno.",
"Quem falhar sofre 2d6 de dano e fica Fatigado.",
"A Linha de Visão através da área é completamente bloqueada.",
"Permanece por 5 rodadas."
]
}

]

},

/*==================================================
====================== GAIA =========================
==================================================*/

{
id:"gaia",
nome:"Gaia",
imagem:"controle/gaia.png",
tipo:"PROTOCOLO MAIOR",
categoria:"CONTROLE",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"NATUREZA • ESPÍRITO • VEGETAÇÃO • CONTROLE",

descricao:"Especializado na manipulação acelerada da vegetação. Gaia controla raízes, cipós, árvores, galhos, espinhos e outras formas de vida vegetal para restringir movimentação, criar obstáculos, proteger áreas e remodelar completamente o terreno.",

dossie:{
risco:"MODERADO",
origem:"Anomalia de crescimento vegetal acelerado.",
registro:"O protocolo Gaia acelera instantaneamente o crescimento e controla qualquer vegetação existente na região. Mesmo pequenas plantas podem tornar-se obstáculos de grande porte em poucos segundos, transformando completamente o ambiente ao redor do operador.",

observacoes:[
"Especialista em controle territorial.",
"Excelente para contenção e captura.",
"Quanto maior a vegetação disponível, maior sua versatilidade."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Germinação",
descricao:"O operador aprende a acelerar o crescimento e controlar pequenas massas vegetais.",

bonus:[
"A vegetação responde imediatamente aos comandos do operador.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Expansão",
descricao:"O crescimento vegetal torna-se suficiente para remodelar setores inteiros do terreno.",

bonus:[
"A vegetação pode formar obstáculos permanentes durante a duração das técnicas.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Domínio Selvagem",
descricao:"Grandes massas vegetais passam a agir como extensões da vontade do operador.",

bonus:[
"O operador controla simultaneamente diferentes manifestações vegetais.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Reino Verde",
descricao:"A natureza domina completamente o ambiente, transformando a região em um território vivo sob controle absoluto do operador.",

bonus:[
"A vegetação remodela completamente o campo de batalha.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"raizes_prendentes",
grau:1,
nome:"Raízes Prendentes",
tipo:"Ação",
pp:1,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"Raízes emergem rapidamente do solo tentando prender o alvo.",

efeitos:[
"O alvo realiza um teste de Agilidade.",
"Se falhar, fica Impedido.",
"O alvo pode repetir o teste ao final de cada turno."
]
},

{
id:"espinhos_selvagens",
grau:1,
nome:"Espinhos Selvagens",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Espinhos crescem rapidamente cobrindo uma pequena região.",

efeitos:[
"Cobre uma área de até 5 metros.",
"Criaturas que atravessarem a área sofrem 2d4 de dano.",
"Permanece por 5 rodadas."
]
},

{
id:"cipos_agarradores",
grau:1,
nome:"Cipós Agarradores",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Força",

descricao:"Cipós disparam em direção ao alvo tentando arrastá-lo.",

efeitos:[
"O alvo realiza um teste de Força.",
"Se falhar, é puxado até 5 metros em direção ao ponto escolhido pelo operador.",
"Não afeta criaturas muito maiores que o usuário."
]
},

{
id:"muralha_de_troncos",
grau:2,
nome:"Muralha de Troncos",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Grandes troncos e raízes emergem formando uma sólida barreira natural.",

efeitos:[
"Cria uma muralha de até 20 metros de comprimento e até 4 metros de altura.",
"A barreira bloqueia passagem e fornece Cobertura Total.",
"Permanece por 5 rodadas."
]
},

{
id:"campo_espinhoso",
grau:2,
nome:"Campo Espinhoso",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Toda a vegetação da região transforma-se em um campo repleto de espinhos.",

efeitos:[
"Cobre uma área de até 15 metros.",
"A área torna-se Terreno Difícil.",
"Criaturas que atravessarem a área sofrem 2d6 de dano.",
"Permanece por 5 rodadas."
]
},

{
id:"prisao_vegetal",
grau:2,
nome:"Prisão Vegetal",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"Raízes e cipós envolvem completamente o corpo do alvo.",

efeitos:[
"O alvo realiza um teste de Força.",
"Se falhar, permanece Impedido.",
"O alvo pode repetir o teste ao final de cada turno para escapar."
]
},
{
id:"ponte_viva",
grau:3,
nome:"Ponte Viva",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Árvores, raízes e cipós crescem rapidamente formando uma sólida passagem natural.",

efeitos:[
"Cria uma ponte de até 20 metros de comprimento e 4 metros de largura.",
"A estrutura suporta veículos leves e diversas criaturas simultaneamente.",
"Permanece por 5 rodadas."
]
},

{
id:"dossel_protetor",
grau:3,
nome:"Dossel Protetor",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Galhos e copas entrelaçam-se acima da área formando um teto natural.",

efeitos:[
"Cobre uma área de até 20 metros.",
"Bloqueia completamente observação aérea e reduz drasticamente a entrada de luz.",
"Permanece por 5 rodadas."
]
},

{
id:"arvore_colossal",
grau:3,
nome:"Árvore Colossal",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma gigantesca árvore emerge instantaneamente do solo alterando completamente o terreno.",

efeitos:[
"Uma árvore de até 15 metros de altura surge em um ponto dentro do alcance.",
"Pode servir como cobertura, obstáculo, ponto elevado ou bloquear completamente uma passagem.",
"Permanece por 5 rodadas."
]
},

{
id:"floresta_viva",
grau:4,
nome:"Floresta Viva",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma floresta inteira cresce em segundos, dominando completamente o ambiente ao redor.",

efeitos:[
"Cobre uma área de até 50 metros.",
"Toda a área torna-se Terreno Difícil.",
"Árvores, cipós e arbustos bloqueiam linhas de avanço e criam inúmeras coberturas.",
"Permanece por 5 rodadas."
]
},

{
id:"colera_da_natureza",
grau:4,
nome:"Cólera da Natureza",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"Toda a vegetação da região ataca continuamente qualquer inimigo presente na área.",

efeitos:[
"Criaturas em uma área de até 30 metros realizam um teste de Agilidade no início de cada turno.",
"Quem falhar sofre 2d8 de dano.",
"A área permanece como Terreno Difícil durante toda a duração.",
"Permanece por 5 rodadas."
]
},

{
id:"reino_de_gaia",
grau:4,
nome:"Reino de Gaia",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"A manifestação máxima do protocolo transforma completamente a região em um ecossistema vivo sob controle absoluto do operador.",

efeitos:[
"Cobre uma área de até 50 metros.",
"Criaturas hostis realizam um teste de Força ao entrar na área e no início de cada turno.",
"Quem falhar fica Impedido até o início do próximo turno.",
"Toda a área é considerada Terreno Difícil.",
"Permanece por 5 rodadas."
]
}

]

},


/*==================================================
=================== GRAVIDADE =======================
==================================================*/

{
id:"gravidade",
nome:"Gravidade",
imagem:"controle/gravidade.png",
tipo:"PROTOCOLO MAIOR",
categoria:"CONTROLE",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"GRAVIDADE • ESPÍRITO • CAMPO GRAVITACIONAL • CONTROLE",

descricao:"Especializado na manipulação da gravidade. O operador aumenta, reduz ou redireciona forças gravitacionais para controlar movimentação, alterar peso, prender inimigos, lançar objetos e remodelar completamente o campo de batalha.",

dossie:{
risco:"ALTO",
origem:"Anomalia de distorção gravitacional.",
registro:"O protocolo Gravidade gera campos gravitacionais artificiais capazes de alterar a força exercida sobre pessoas e objetos. Seu emprego permite restringir deslocamentos, criar zonas de atração ou repulsão e modificar completamente a dinâmica do combate.",

observacoes:[
"Especialista em controle de movimentação.",
"Excelente para combate urbano e contenção.",
"Afeta criaturas, veículos e objetos dentro dos limites das técnicas."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Influência",
descricao:"O operador aprende a alterar pequenas variações gravitacionais sobre alvos e objetos.",

bonus:[
"Os campos gravitacionais tornam-se precisos e estáveis.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Compressão",
descricao:"Os campos gravitacionais tornam-se fortes o suficiente para alterar regiões inteiras.",

bonus:[
"A gravidade pode ser aplicada continuamente sobre uma área.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Distorção",
descricao:"A manipulação gravitacional passa a controlar simultaneamente diferentes pontos do campo de batalha.",

bonus:[
"Múltiplos campos gravitacionais podem permanecer ativos.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Colapso",
descricao:"O operador domina completamente a gravidade da região, transformando o ambiente em um enorme campo gravitacional.",

bonus:[
"Os campos gravitacionais atingem sua máxima intensidade.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"peso_esmagador",
grau:1,
nome:"Peso Esmagador",
tipo:"Ação",
pp:1,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Vigor",

descricao:"A gravidade aumenta bruscamente sobre um alvo específico.",

efeitos:[
"O alvo realiza um teste de Vigor.",
"Se falhar, trata todo deslocamento como Terreno Difícil.",
"Permanece por 3 rodadas."
]
},

{
id:"impulso_gravitacional",
grau:1,
nome:"Impulso Gravitacional",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Força",

descricao:"Um pulso gravitacional empurra violentamente o alvo.",

efeitos:[
"O alvo realiza um teste de Força.",
"Se falhar, é empurrado até 6 metros.",
"Se colidir contra um obstáculo sólido, sofre 2d6 de dano."
]
},

{
id:"atracao_local",
grau:1,
nome:"Atração Local",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Força",

descricao:"A gravidade puxa violentamente o alvo para um ponto escolhido.",

efeitos:[
"O alvo realiza um teste de Força.",
"Se falhar, é puxado até 6 metros em direção ao ponto escolhido.",
"O deslocamento ignora a vontade do alvo."
]
},

{
id:"zona_pesada",
grau:2,
nome:"Zona Pesada",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Vigor",

descricao:"A gravidade aumenta em uma região inteira dificultando qualquer movimentação.",

efeitos:[
"Cobre uma área de até 15 metros.",
"Criaturas na área realizam um teste de Vigor.",
"Quem falhar trata toda a área como Terreno Difícil durante a duração.",
"Permanece por 5 rodadas."
]
},

{
id:"pressao_gravitacional",
grau:2,
nome:"Pressão Gravitacional",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Vigor",

descricao:"A gravidade comprime continuamente o alvo contra o solo.",

efeitos:[
"O alvo realiza um teste de Vigor.",
"Se falhar, fica Caído enquanto a técnica permanecer ativa.",
"O alvo pode repetir o teste ao final de cada turno."
]
},

{
id:"repulsao",
grau:2,
nome:"Repulsão",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Força",

descricao:"Uma explosão gravitacional repele tudo ao redor de um ponto.",

efeitos:[
"Criaturas em uma área de até 8 metros realizam um teste de Força.",
"Quem falhar é lançado até 8 metros para longe do centro.",
"Criaturas que colidirem com obstáculos sofrem 2d6 de dano."
]
},


{
id:"orbita_gravitacional",
grau:3,
nome:"Órbita Gravitacional",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"Um intenso campo gravitacional força criaturas e objetos a orbitarem continuamente um ponto escolhido.",

efeitos:[
"Escolha um ponto dentro do alcance.",
"Criaturas em uma área de até 15 metros realizam um teste de Força.",
"Quem falhar é arrastado continuamente em torno do centro da área.",
"Permanece por 5 rodadas."
]
},

{
id:"gravidade_zero",
grau:3,
nome:"Gravidade Zero",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"A gravidade desaparece completamente dentro da região afetada.",

efeitos:[
"Cobre uma área de até 20 metros.",
"Criaturas na área realizam um teste de Agilidade.",
"Quem falhar começa a flutuar sem controle até o término da técnica.",
"Permanece por 5 rodadas."
]
},

{
id:"nucleo_gravitacional",
grau:3,
nome:"Núcleo Gravitacional",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Força",

descricao:"Um núcleo gravitacional colapsa por um instante antes de desaparecer.",

efeitos:[
"Criaturas em uma área de até 15 metros realizam um teste de Força.",
"Quem falhar é puxado para o centro da área.",
"Criaturas que colidirem entre si ou com obstáculos sofrem 2d8 de dano."
]
},

{
id:"singularidade",
grau:4,
nome:"Singularidade",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"Uma singularidade gravitacional extremamente poderosa surge em um ponto do campo de batalha.",

efeitos:[
"Cobre uma área de até 25 metros.",
"Criaturas na área realizam um teste de Força no início de cada turno.",
"Quem falhar é puxado até 6 metros em direção ao centro e sofre 2d8 de dano caso colida com obstáculos.",
"Permanece por 3 rodadas."
]
},

{
id:"colapso_gravitacional",
grau:4,
nome:"Colapso Gravitacional",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Vigor",

descricao:"A gravidade aumenta brutalmente em uma vasta região por um breve instante.",

efeitos:[
"Criaturas em uma área de até 30 metros realizam um teste de Vigor.",
"Quem falhar sofre 3d8 de dano e fica Caído.",
"Objetos soltos e destroços também são violentamente arremessados ao solo."
]
},

{
id:"dominio_gravitacional",
grau:4,
nome:"Domínio Gravitacional",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"A manifestação máxima do protocolo permite ao operador alterar continuamente a direção e a intensidade da gravidade em toda a região.",

efeitos:[
"Cobre uma área de até 50 metros.",
"No início de cada turno, o operador escolhe um dos seguintes efeitos para todas as criaturas da área: atração, repulsão, gravidade elevada ou gravidade reduzida.",
"As criaturas afetadas realizam um teste de Força contra o efeito escolhido.",
"Permanece por 5 rodadas."
]
}

]

},

/*==================================================
==================== LEVIATÃ ========================
==================================================*/

{
id:"leviata",
nome:"Leviatã",
imagem:"controle/leviatã.png",
tipo:"PROTOCOLO MAIOR",
categoria:"CONTROLE",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"ÁGUA • ESPÍRITO • HIDROCINESE • CONTROLE",

descricao:"Especializado na manipulação da água em todas as suas formas líquidas. Leviatã controla rios, mares, chuva, umidade e grandes volumes d'água para restringir movimentação, criar barreiras, arrastar inimigos e remodelar completamente o terreno.",

dossie:{
risco:"MODERADO",
origem:"Anomalia de manipulação hidrodinâmica.",
registro:"O protocolo Leviatã controla qualquer massa de água existente nas proximidades e também é capaz de condensar rapidamente a umidade do ambiente. Seu foco está em controlar espaço, deslocamentos e posicionamento, tornando-se extremamente eficiente em operações prolongadas.",

observacoes:[
"Especialista em controle de terreno.",
"Excelente em ambientes costeiros e urbanos.",
"A água permanece sob controle do operador durante toda a duração das técnicas."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Maré",
descricao:"O operador aprende a controlar pequenas quantidades de água para limitar deslocamentos e manipular alvos.",

bonus:[
"A água responde imediatamente aos comandos do operador.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Correnteza",
descricao:"Grandes massas de água passam a remodelar setores inteiros do campo de batalha.",

bonus:[
"A água pode permanecer em movimento contínuo.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Tsunami",
descricao:"O operador domina enormes volumes de água simultaneamente.",

bonus:[
"Múltiplas manifestações aquáticas podem permanecer ativas.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Leviatã",
descricao:"A água domina completamente o ambiente, transformando a região em um território hostil para qualquer inimigo.",

bonus:[
"A hidrocinese atinge sua capacidade máxima.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"onda_de_arrasto",
grau:1,
nome:"Onda de Arrasto",
tipo:"Ação",
pp:1,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Força",

descricao:"Uma pequena onda puxa violentamente o alvo.",

efeitos:[
"O alvo realiza um teste de Força.",
"Se falhar, é puxado até 5 metros em direção ao operador.",
"O deslocamento ignora a vontade da criatura."
]
},

{
id:"solo_alagado",
grau:1,
nome:"Solo Alagado",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma camada de água cobre rapidamente o terreno.",

efeitos:[
"Cobre uma área de até 6 metros.",
"A área torna-se Terreno Difícil.",
"Permanece por 5 rodadas."
]
},

{
id:"algemas_liquidas",
grau:1,
nome:"Algemas Líquidas",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"A água envolve braços e pernas do alvo restringindo seus movimentos.",

efeitos:[
"O alvo realiza um teste de Força.",
"Se falhar, fica Impedido.",
"O alvo pode repetir o teste ao final de cada turno."
]
},

{
id:"correnteza",
grau:2,
nome:"Correnteza",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"Uma poderosa corrente de água atravessa toda a região.",

efeitos:[
"Cobre uma faixa de até 20 metros de comprimento por 4 metros de largura.",
"Criaturas que iniciarem o turno na corrente realizam um teste de Força.",
"Quem falhar é arrastado até 6 metros na direção da corrente."
]
},

{
id:"prisao_aquatica",
grau:2,
nome:"Prisão Aquática",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Vigor",

descricao:"Uma esfera de água envolve completamente a cabeça do alvo.",

efeitos:[
"O alvo realiza um teste de Vigor.",
"Se falhar, fica Abalado enquanto permanecer preso.",
"O alvo pode repetir o teste ao final de cada turno."
]
},

{
id:"mare_subita",
grau:2,
nome:"Maré Súbita",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"Uma onda cresce rapidamente empurrando tudo à sua frente.",

efeitos:[
"Criaturas em uma área de até 12 metros realizam um teste de Agilidade.",
"Quem falhar é empurrado até 8 metros.",
"Se colidir com obstáculos, sofre 2d6 de dano."
]
},

{
id:"redemoinho",
grau:3,
nome:"Redemoinho",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"Um poderoso redemoinho forma-se sobre a água ou sobre uma grande massa líquida criada pelo operador.",

efeitos:[
"Cobre uma área de até 15 metros.",
"Criaturas na área realizam um teste de Força no início de cada turno.",
"Quem falhar é puxado até o centro do redemoinho.",
"Permanece por 5 rodadas."
]
},

{
id:"correntes_profundas",
grau:3,
nome:"Correntes Profundas",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"Correntes aquáticas invisíveis movimentam continuamente tudo que estiver na região.",

efeitos:[
"Cobre uma área de até 20 metros.",
"No início de cada turno, o operador escolhe uma direção.",
"Criaturas na área realizam um teste de Força.",
"Quem falhar é deslocado até 8 metros na direção escolhida."
]
},

{
id:"muralha_das_aguas",
grau:3,
nome:"Muralha das Águas",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma gigantesca parede de água ergue-se protegendo uma extensa região.",

efeitos:[
"Cria uma muralha de até 25 metros de comprimento e 6 metros de altura.",
"A muralha bloqueia completamente a Linha de Visão e fornece Cobertura Total.",
"Permanece por 5 rodadas."
]
},

{
id:"tsunami",
grau:4,
nome:"Tsunami",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"Uma onda colossal atravessa toda a região arrastando tudo em seu caminho.",

efeitos:[
"Criaturas em uma faixa de até 50 metros de comprimento por 10 metros de largura realizam um teste de Agilidade.",
"Quem falhar sofre 3d8 de dano e é empurrado até 12 metros.",
"Criaturas que colidirem com obstáculos sofrem os efeitos normalmente."
]
},

{
id:"mar_infinito",
grau:4,
nome:"Mar Infinito",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma imensa massa de água cobre completamente a região, alterando toda a dinâmica do combate.",

efeitos:[
"Cobre uma área de até 50 metros.",
"Toda a área torna-se Terreno Difícil.",
"O operador controla livremente a movimentação da água durante a duração da técnica.",
"Permanece por 5 rodadas."
]
},

{
id:"dominio_do_leviata",
grau:4,
nome:"Domínio do Leviatã",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"A manifestação máxima do protocolo transforma toda a região em um domínio absoluto das águas.",

efeitos:[
"Cobre uma área de até 50 metros.",
"No início de cada turno, o operador escolhe um dos seguintes efeitos: arrastar, empurrar, aprisionar ou criar Terreno Difícil em qualquer ponto da área.",
"As criaturas afetadas realizam um teste de Força contra o efeito escolhido.",
"Permanece por 5 rodadas."
]
}

]

},
/*==================================================
=================== MARIONETE =======================
==================================================*/

{
id:"marionete",
nome:"Marionete",
imagem:"controle/marionete.png",
tipo:"PROTOCOLO MAIOR",
categoria:"CONTROLE",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"FIOS • ESPÍRITO • CONTROLE • CONTENÇÃO",

descricao:"Especializado na criação e manipulação de fios anômalos extremamente resistentes e praticamente invisíveis. Marionete utiliza esses fios para controlar criaturas, restringir movimentação, manipular objetos, montar armadilhas e dominar completamente pequenas áreas do campo de batalha.",

dossie:{
risco:"ALTO",
origem:"Anomalia de manipulação cinética filamentar.",
registro:"Os fios produzidos por este protocolo podem ser controlados individualmente ou em conjunto, permitindo ao operador prender, puxar, amarrar, suspender e manipular praticamente qualquer objeto ou criatura dentro do alcance. Apesar do nome, o protocolo não interfere na mente dos alvos, apenas em seus movimentos físicos.",

observacoes:[
"Especialista em contenção.",
"Excelente para capturas e controle de território.",
"Os fios permanecem praticamente invisíveis para observadores desatentos."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Fiação",
descricao:"O operador aprende a criar e controlar fios anômalos com extrema precisão.",

bonus:[
"Os fios tornam-se resistentes o suficiente para conter criaturas humanas.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Tecelagem",
descricao:"Os fios passam a formar estruturas e armadilhas complexas.",

bonus:[
"O operador pode manter diversos fios ativos simultaneamente.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Domínio Filamentar",
descricao:"Grandes redes de fios passam a controlar regiões inteiras do campo de batalha.",

bonus:[
"Os fios podem cobrir grandes áreas continuamente.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Grande Marionetista",
descricao:"O operador transforma toda a região em um labirinto de fios sob seu controle absoluto.",

bonus:[
"Os fios atingem sua máxima resistência e precisão.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"laco_filamentar",
grau:1,
nome:"Laço Filamentar",
tipo:"Ação",
pp:1,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"Os fios envolvem rapidamente um membro do alvo restringindo seus movimentos.",

efeitos:[
"O alvo realiza um teste de Força.",
"Se falhar, fica Impedido.",
"O alvo pode repetir o teste ao final de cada turno."
]
},

{
id:"desarme_cinetico",
grau:1,
nome:"Desarme Cinético",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"Os fios prendem a arma ou objeto empunhado e o arrancam das mãos do alvo.",

efeitos:[
"O alvo realiza um teste de Agilidade.",
"Se falhar, deixa cair um objeto que esteja segurando.",
"O operador escolhe onde o objeto cai em até 5 metros do alvo."
]
},

{
id:"manipulacao_remota",
grau:1,
nome:"Manipulação Remota",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",

descricao:"Os fios envolvem um objeto permitindo manipulá-lo à distância.",

efeitos:[
"Manipula um objeto desacompanhado de tamanho compatível dentro do alcance.",
"O objeto pode ser movido até 10 metros.",
"Não pode ser utilizado para atacar criaturas."
]
},

{
id:"rede_de_contencao",
grau:2,
nome:"Rede de Contenção",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"Uma grande rede de fios cobre uma região tentando prender qualquer criatura que a atravesse.",

efeitos:[
"Cobre uma área de até 10 metros.",
"Criaturas que entrarem na área realizam um teste de Agilidade.",
"Quem falhar fica Impedido.",
"Permanece por 5 rodadas."
]
},

{
id:"fio_sensorial",
grau:2,
nome:"Fio Sensorial",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"10 minutos",
teste:"Espírito",
resistencia:"",

descricao:"O operador espalha fios quase invisíveis capazes de transmitir qualquer vibração recebida.",

efeitos:[
"Cobre uma área de até 20 metros.",
"O operador percebe imediatamente qualquer criatura que toque os fios.",
"Os fios permanecem ativos por até 10 minutos."
]
},

{
id:"teia_de_bloqueio",
grau:2,
nome:"Teia de Bloqueio",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Diversos fios entrelaçam-se formando uma barreira extremamente difícil de atravessar.",

efeitos:[
"Cria uma barreira de até 15 metros de comprimento e 3 metros de altura.",
"A barreira conta como Terreno Difícil para qualquer criatura que tente atravessá-la.",
"Permanece por 5 rodadas."
]
},
{
id:"marionete_humana",
grau:3,
nome:"Marionete Humana",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"Diversos fios prendem completamente o corpo do alvo, obrigando-o a executar movimentos simples determinados pelo operador.",

efeitos:[
"O alvo realiza um teste de Força.",
"Se falhar, o operador pode mover a criatura até 5 metros no início de cada turno.",
"O alvo permanece Impedido durante a duração.",
"Permanece por 3 rodadas."
]
},

{
id:"rede_cacadora",
grau:3,
nome:"Rede Caçadora",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"Uma enorme rede de fios expande-se continuamente pelo terreno capturando qualquer criatura que atravesse a região.",

efeitos:[
"Cobre uma área de até 20 metros.",
"Criaturas que entrarem ou iniciarem o turno na área realizam um teste de Agilidade.",
"Quem falhar fica Impedido.",
"Permanece por 5 rodadas."
]
},

{
id:"amarras_colossais",
grau:3,
nome:"Amarras Colossais",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"Espessos cabos de fios envolvem criaturas ou grandes objetos, impedindo seu deslocamento.",

efeitos:[
"Escolha uma criatura ou objeto Grande ou menor dentro do alcance.",
"O alvo realiza um teste de Força.",
"Se falhar, permanece completamente imobilizado durante a duração ou até romper as amarras."
]
},

{
id:"labirinto_de_fios",
grau:4,
nome:"Labirinto de Fios",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"Milhares de fios invisíveis espalham-se pela região formando um enorme labirinto de contenção.",

efeitos:[
"Cobre uma área de até 50 metros.",
"Toda a área torna-se Terreno Difícil.",
"Criaturas que entrarem ou iniciarem o turno na área realizam um teste de Agilidade.",
"Quem falhar fica Impedido até o início do próximo turno.",
"Permanece por 5 rodadas."
]
},

{
id:"palco_do_marionetista",
grau:4,
nome:"Palco do Marionetista",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"Toda a área é preenchida por fios controlados pelo operador, tornando qualquer movimentação extremamente difícil.",

efeitos:[
"Cobre uma área de até 40 metros.",
"No início de cada turno, escolha uma criatura na área.",
"A criatura realiza um teste de Força.",
"Se falhar, é movida até 6 metros para um ponto escolhido pelo operador.",
"Permanece por 5 rodadas."
]
},

{
id:"dominio_filamentar",
grau:4,
nome:"Domínio Filamentar",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"A manifestação máxima do protocolo cobre completamente a região com fios anômalos sob controle absoluto do operador.",

efeitos:[
"Cobre uma área de até 50 metros.",
"O operador pode, no início de cada turno, escolher qualquer criatura da área.",
"A criatura realiza um teste de Força.",
"Se falhar, o operador escolhe um dos seguintes efeitos: mover até 6 metros, desarmar ou deixá-la Impedida até o início do próximo turno.",
"Permanece por 5 rodadas."
]
}

]

},
/*==================================================
=================== MINOTAURO =======================
==================================================*/

{
id:"minotauro",
nome:"Minotauro",
imagem:"controle/minotauro.png",
tipo:"PROTOCOLO MAIOR",
categoria:"CONTROLE",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"LABIRINTO • ESPÍRITO • ESPAÇO • CONTROLE",

descricao:"Especializado na manipulação espacial de ambientes. Minotauro reorganiza corredores, cria paredes, fecha passagens, abre novos caminhos e transforma qualquer local em um labirinto dinâmico sob completo controle do operador.",

dossie:{
risco:"ALTO",
origem:"Anomalia de distorção espacial arquitetônica.",
registro:"O protocolo não cria ilusões nem altera a mente dos alvos. Em vez disso, dobra e reorganiza temporariamente o espaço físico, modificando a disposição de paredes, corredores, portas e obstáculos dentro da área afetada.",

observacoes:[
"Especialista em controle territorial.",
"Extremamente eficiente em ambientes fechados.",
"Não depende de estruturas específicas para funcionar."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Desvio",
descricao:"O operador aprende a realizar pequenas alterações espaciais no ambiente.",

bonus:[
"As distorções espaciais tornam-se estáveis.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Reorganização",
descricao:"Pequenos setores do ambiente passam a ser remodelados temporariamente.",

bonus:[
"As alterações espaciais afetam áreas maiores.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Labirinto",
descricao:"Grandes regiões podem ser completamente reorganizadas durante o combate.",

bonus:[
"Múltiplas distorções podem coexistir.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Palácio do Minotauro",
descricao:"Toda a região transforma-se em um enorme labirinto mutável sob controle absoluto do operador.",

bonus:[
"O ambiente responde continuamente aos comandos do operador.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"parede_subita",
grau:1,
nome:"Parede Súbita",
tipo:"Ação",
pp:1,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma parede surge instantaneamente bloqueando uma passagem.",

efeitos:[
"Cria uma parede de até 5 metros de comprimento e 3 metros de altura.",
"A parede fornece Cobertura Total.",
"Permanece por 3 rodadas."
]
},

{
id:"corredor_falso",
grau:1,
nome:"Corredor Falso",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"O espaço é reorganizado criando um caminho temporário que termina em uma barreira.",

efeitos:[
"Escolha um corredor ou passagem de até 10 metros.",
"Criaturas tratam o caminho como uma continuação normal até encontrar o bloqueio espacial.",
"Permanece por 5 rodadas."
]
},

{
id:"porta_deslocada",
grau:1,
nome:"Porta Deslocada",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma abertura do ambiente muda temporariamente de posição.",

efeitos:[
"Escolha uma porta, janela ou abertura dentro do alcance.",
"O operador a reposiciona para outro ponto visível em até 10 metros.",
"Permanece por 5 rodadas."
]
},

{
id:"beco_sem_saida",
grau:2,
nome:"Beco sem Saída",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"O ambiente reorganiza-se fechando completamente uma rota de fuga.",

efeitos:[
"Bloqueia uma passagem de até 15 metros de largura.",
"A passagem torna-se intransponível durante a duração.",
"Permanece por 5 rodadas."
]
},

{
id:"cruzamento_mutavel",
grau:2,
nome:"Cruzamento Mutável",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Um cruzamento altera continuamente a direção de suas saídas.",

efeitos:[
"Cobre uma área de até 12 metros.",
"No início de cada turno, o operador pode reorganizar as rotas disponíveis dentro da área.",
"Permanece por 5 rodadas."
]
},

{
id:"corredor_prisional",
grau:2,
nome:"Corredor Prisional",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"As paredes aproximam-se lentamente tentando aprisionar quem estiver entre elas.",

efeitos:[
"Criaturas em uma área de até 10 metros realizam um teste de Agilidade.",
"Quem falhar fica Impedido.",
"Permanece por 5 rodadas."
]
},
{
id:"caminhos_invertidos",
grau:3,
nome:"Caminhos Invertidos",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"O operador reorganiza completamente as ligações entre diversos corredores e passagens.",

efeitos:[
"Cobre uma área de até 20 metros.",
"O operador redefine livremente as conexões entre corredores, portas e passagens da área.",
"As alterações permanecem por 5 rodadas."
]
},

{
id:"cela_espacial",
grau:3,
nome:"Cela Espacial",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"O espaço dobra-se ao redor de uma criatura formando uma cela temporária.",

efeitos:[
"O alvo realiza um teste de Força.",
"Se falhar, permanece preso dentro da cela espacial.",
"O alvo pode repetir o teste ao final de cada turno."
]
},

{
id:"labirinto_vivo",
grau:3,
nome:"Labirinto Vivo",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Paredes, corredores e obstáculos reorganizam-se continuamente durante o combate.",

efeitos:[
"Cobre uma área de até 25 metros.",
"No início de cada turno, o operador pode criar, remover ou mover uma parede de até 10 metros dentro da área.",
"Permanece por 5 rodadas."
]
},

{
id:"prisao_do_minotauro",
grau:4,
nome:"Prisão do Minotauro",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"Uma enorme estrutura espacial aprisiona completamente uma região do campo de batalha.",

efeitos:[
"Cobre uma área de até 30 metros.",
"Criaturas na área realizam um teste de Força.",
"Quem falhar não pode deixar a área enquanto a técnica permanecer ativa.",
"Permanece por 5 rodadas."
]
},

{
id:"palacio_mutavel",
grau:4,
nome:"Palácio Mutável",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Todo o ambiente passa a reorganizar-se constantemente conforme a vontade do operador.",

efeitos:[
"Cobre uma área de até 50 metros.",
"No início de cada turno, o operador pode criar, remover ou mover paredes, corredores e passagens dentro da área.",
"Todas as alterações permanecem enquanto a técnica estiver ativa."
]
},

{
id:"dominio_do_labirinto",
grau:4,
nome:"Domínio do Labirinto",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"A manifestação máxima do protocolo transforma toda a região em um enorme labirinto vivo sob controle absoluto do operador.",

efeitos:[
"Cobre uma área de até 50 metros.",
"O operador pode remodelar livremente o ambiente da área no início de cada turno.",
"Criaturas hostis tratam toda a área como Terreno Difícil.",
"Permanece por 5 rodadas."
]
}

]

},
/*==================================================
==================== POLARIS ========================
==================================================*/

{
id:"polaris",
nome:"Polaris",
imagem:"controle/polaris.png",
tipo:"PROTOCOLO MAIOR",
categoria:"CONTROLE",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"MAGNETISMO • ESPÍRITO • CAMPO MAGNÉTICO • CONTROLE",

descricao:"Especializado na manipulação de campos magnéticos. Polaris controla metais, interfere em equipamentos eletrônicos, altera trajetórias de objetos metálicos e transforma estruturas metálicas em ferramentas de contenção e controle do campo de batalha.",

dossie:{
risco:"ALTO",
origem:"Anomalia de manipulação eletromagnética.",
registro:"O protocolo Polaris cria e controla campos magnéticos extremamente precisos, capazes de atrair, repelir, prender e reorganizar materiais metálicos. Seu verdadeiro potencial está em dominar o ambiente através da infraestrutura existente, tornando qualquer local rico em metal um enorme arsenal de contenção.",

observacoes:[
"Especialista em controle de estruturas metálicas.",
"Extremamente eficiente contra equipamentos eletrônicos.",
"Seu desempenho aumenta significativamente em ambientes urbanos e industriais."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Polarização",
descricao:"O operador aprende a criar pequenos campos magnéticos capazes de manipular objetos metálicos.",

bonus:[
"Os campos magnéticos tornam-se precisos e estáveis.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Magnetização",
descricao:"Grandes massas metálicas passam a responder aos comandos do operador.",

bonus:[
"O alcance e a intensidade dos campos aumentam.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Campo Magnético",
descricao:"O operador domina grandes áreas através de intensas distorções magnéticas.",

bonus:[
"Múltiplos campos magnéticos podem coexistir.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Estrela Polar",
descricao:"Todo o ambiente metálico torna-se uma extensão do campo magnético criado pelo operador.",

bonus:[
"O controle magnético atinge sua capacidade máxima.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"atracao_magnetica",
grau:1,
nome:"Atração Magnética",
tipo:"Ação",
pp:1,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Força",

descricao:"Um poderoso campo magnético puxa um objeto metálico ou criatura equipada com metal.",

efeitos:[
"O alvo realiza um teste de Força.",
"Se falhar, é puxado até 6 metros em direção ao ponto escolhido.",
"Objetos metálicos desacompanhados são atraídos automaticamente."
]
},

{
id:"repulsao_magnetica",
grau:1,
nome:"Repulsão Magnética",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Força",

descricao:"Uma onda magnética repele violentamente materiais metálicos.",

efeitos:[
"O alvo realiza um teste de Força.",
"Se falhar, é empurrado até 6 metros.",
"Se colidir contra um obstáculo sólido, sofre 2d6 de dano."
]
},

{
id:"desarme_magnetico",
grau:1,
nome:"Desarme Magnético",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"O campo magnético arranca armas ou equipamentos metálicos das mãos do alvo.",

efeitos:[
"O alvo realiza um teste de Agilidade.",
"Se falhar, deixa cair um objeto metálico empunhado.",
"O operador escolhe onde o objeto cai em até 8 metros."
]
},

{
id:"prisao_magnetica",
grau:2,
nome:"Prisão Magnética",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"Campos magnéticos prendem uma criatura contra uma superfície metálica próxima ou comprimem seu próprio equipamento contra seu corpo.",

efeitos:[
"O alvo realiza um teste de Força.",
"Se falhar, fica Impedido.",
"O alvo pode repetir o teste ao final de cada turno."
]
},

{
id:"interferencia_eletromagnetica",
grau:2,
nome:"Interferência Eletromagnética",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Um intenso pulso magnético interfere no funcionamento de dispositivos eletrônicos.",

efeitos:[
"Cobre uma área de até 15 metros.",
"Equipamentos eletrônicos comuns deixam de funcionar corretamente enquanto permanecerem na área.",
"Permanece por 5 rodadas."
]
},

{
id:"campo_de_ancoragem",
grau:2,
nome:"Campo de Ancoragem",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"Um poderoso campo magnético dificulta qualquer deslocamento de criaturas utilizando equipamentos metálicos.",

efeitos:[
"Cobre uma área de até 15 metros.",
"Criaturas portando quantidade significativa de metal realizam um teste de Força.",
"Quem falhar trata toda a área como Terreno Difícil.",
"Permanece por 5 rodadas."
]
},

{
id:"rede_magnetica",
grau:3,
nome:"Rede Magnética",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"Diversos campos magnéticos são distribuídos pela área, prendendo continuamente materiais metálicos e dificultando deslocamentos.",

efeitos:[
"Cobre uma área de até 20 metros.",
"Criaturas portando metal realizam um teste de Força ao entrar na área e no início de cada turno.",
"Quem falhar fica Impedido até o início do próximo turno.",
"Permanece por 5 rodadas."
]
},

{
id:"enxame_metalico",
grau:3,
nome:"Enxame Metálico",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"Fragmentos metálicos próximos levantam voo e passam a perseguir qualquer criatura que atravesse a região.",

efeitos:[
"Cobre uma área de até 20 metros.",
"Criaturas que entrarem ou iniciarem o turno na área realizam um teste de Agilidade.",
"Quem falhar sofre 2d6 de dano.",
"Permanece por 5 rodadas."
]
},

{
id:"dominio_ferreo",
grau:3,
nome:"Domínio Férreo",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"O operador assume controle de todas as estruturas metálicas presentes na região.",

efeitos:[
"Cobre uma área de até 25 metros.",
"Portas, grades, trilhos, correntes e demais estruturas metálicas podem ser abertas, fechadas ou movimentadas livremente pelo operador.",
"Permanece por 5 rodadas."
]
},

{
id:"pulso_eletromagnetico",
grau:4,
nome:"Pulso Eletromagnético",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",

descricao:"Uma descarga eletromagnética colossal atravessa toda a região inutilizando temporariamente equipamentos eletrônicos.",

efeitos:[
"Cobre uma área de até 50 metros.",
"Equipamentos eletrônicos comuns deixam de funcionar temporariamente.",
"Dispositivos desprotegidos podem sofrer danos permanentes, conforme decisão do Mestre."
]
},

{
id:"tempestade_metalica",
grau:4,
nome:"Tempestade Metálica",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"Todo fragmento metálico da região passa a girar violentamente sob controle magnético.",

efeitos:[
"Cobre uma área de até 30 metros.",
"Criaturas na área realizam um teste de Agilidade no início de cada turno.",
"Quem falhar sofre 2d8 de dano.",
"Permanece por 5 rodadas."
]
},

{
id:"polaris",
grau:4,
nome:"Polaris",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"A manifestação máxima do protocolo transforma toda a região em um gigantesco domínio magnético completamente controlado pelo operador.",

efeitos:[
"Cobre uma área de até 50 metros.",
"No início de cada turno, o operador escolhe uma criatura portando metal dentro da área.",
"A criatura realiza um teste de Força.",
"Se falhar, o operador escolhe um dos seguintes efeitos: puxar até 8 metros, empurrar até 8 metros, desarmar ou deixá-la Impedida até o início do próximo turno.",
"Permanece por 5 rodadas."
]
}

]

},
/*==================================================
==================== SILÊNCIO =======================
==================================================*/

{
id:"silencio",
nome:"Silêncio",
imagem:"controle/silencio.png",
tipo:"PROTOCOLO MAIOR",
categoria:"CONTROLE",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"ANULAÇÃO • ESPÍRITO • SUPRESSÃO • CONTROLE",

descricao:"Especializado na criação de zonas de supressão anômala. Silêncio enfraquece protocolos, interfere em fenômenos energéticos e transforma regiões inteiras em áreas onde habilidades especiais deixam de funcionar normalmente.",

dossie:{
risco:"CRÍTICO",
origem:"Anomalia de cancelamento energético.",
registro:"O protocolo Silêncio não destrói energia nem remove permanentemente protocolos. Em vez disso, cria regiões onde manifestações anômalas tornam-se instáveis, difíceis de manter ou completamente impossibilitadas de existir enquanto permanecerem dentro do campo de supressão.",

observacoes:[
"Especialista em neutralização de protocolos.",
"Excelente contra Aprimorados.",
"Pouco eficiente contra equipamentos puramente mecânicos."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Interferência",
descricao:"O operador aprende a enfraquecer manifestações anômalas de pequena intensidade.",

bonus:[
"A supressão torna-se estável.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Supressão",
descricao:"Campos de anulação passam a afetar áreas inteiras.",

bonus:[
"O alcance das zonas de supressão aumenta.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Anulação",
descricao:"O operador mantém múltiplos campos de supressão simultaneamente.",

bonus:[
"Os campos tornam-se significativamente mais intensos.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Silêncio Absoluto",
descricao:"Toda manifestação anômala dentro da região passa a existir apenas se o operador permitir.",

bonus:[
"A capacidade de supressão atinge seu limite máximo.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"interferencia",
grau:1,
nome:"Interferência",
tipo:"Ação",
pp:1,
alcance:"INT",
duracao:"1 rodada",
teste:"Espírito",
resistencia:"Espírito",

descricao:"Uma breve interferência dificulta a manifestação de um protocolo.",

efeitos:[
"O alvo realiza um teste de Espírito.",
"Se falhar, recebe -2 na próxima ativação de um Protocolo.",
"O efeito termina após essa tentativa."
]
},

{
id:"ruptura_de_concentracao",
grau:1,
nome:"Ruptura de Concentração",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Espírito",

descricao:"Uma onda de interferência rompe temporariamente a estabilidade de uma manifestação ativa.",

efeitos:[
"O alvo realiza um teste de Espírito.",
"Se falhar, um Protocolo Sustentado ativo é encerrado imediatamente."
]
},

{
id:"campo_instavel",
grau:1,
nome:"Campo Instável",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma pequena região torna-se instável para manifestações anômalas.",

efeitos:[
"Cobre uma área de até 5 metros.",
"Qualquer ativação de Protocolo dentro da área sofre -2 no teste correspondente.",
"Permanece por 3 rodadas."
]
},

{
id:"zona_de_supressao",
grau:2,
nome:"Zona de Supressão",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma área inteira passa a enfraquecer qualquer manifestação anômala.",

efeitos:[
"Cobre uma área de até 15 metros.",
"Todos os testes para utilizar Protocolos na área sofrem -2.",
"Permanece por 5 rodadas."
]
},

{
id:"eco_nulo",
grau:2,
nome:"Eco Nulo",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Espírito",

descricao:"Uma onda de supressão percorre uma manifestação anômala tentando encerrá-la.",

efeitos:[
"O alvo realiza um teste de Espírito.",
"Se falhar, um Protocolo Sustentado é imediatamente dissipado."
]
},

{
id:"bloqueio_energetico",
grau:2,
nome:"Bloqueio Energético",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",

descricao:"A conexão do alvo com sua energia anômala torna-se extremamente instável.",

efeitos:[
"O alvo realiza um teste de Espírito.",
"Se falhar, não pode utilizar Protocolos até o final do próximo turno.",
"Após esse período, o efeito termina normalmente."
]
},
{
id:"dominio_nulo",
grau:3,
nome:"Domínio Nulo",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma vasta região torna-se extremamente hostil para qualquer manifestação anômala.",

efeitos:[
"Cobre uma área de até 20 metros.",
"Todos os testes para ativar ou sustentar Protocolos na área sofrem -4.",
"Permanece por 5 rodadas."
]
},

{
id:"cancelamento_em_cadeia",
grau:3,
nome:"Cancelamento em Cadeia",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Espírito",

descricao:"Uma poderosa onda de interferência percorre a região tentando dissipar múltiplas manifestações anômalas.",

efeitos:[
"Todas as criaturas escolhidas pelo operador realizam um teste de Espírito.",
"Quem falhar perde um Protocolo Sustentado ativo.",
"Cada criatura é afetada apenas uma vez por utilização."
]
},

{
id:"vazio_energetico",
grau:3,
nome:"Vazio Energético",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"A energia anômala torna-se extremamente difícil de estabilizar dentro da região.",

efeitos:[
"Cobre uma área de até 25 metros.",
"Protocolos que exigem sustentação consomem +1 PP por rodada enquanto permanecerem ativos dentro da área.",
"Permanece por 5 rodadas."
]
},

{
id:"silencio_total",
grau:4,
nome:"Silêncio Total",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma enorme zona de supressão cobre completamente o campo de batalha.",

efeitos:[
"Cobre uma área de até 50 metros.",
"Todos os testes relacionados a Protocolos sofrem -4.",
"Protocolos Sustentados continuam sujeitos às penalidades normalmente.",
"Permanece por 5 rodadas."
]
},

{
id:"colapso_anomalo",
grau:4,
nome:"Colapso Anômalo",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Espírito",

descricao:"Uma poderosa onda de anulação percorre toda a região tentando encerrar manifestações anômalas simultaneamente.",

efeitos:[
"Cada criatura escolhida pelo operador realiza um teste de Espírito.",
"Quem falhar dissipa imediatamente todos os Protocolos Sustentados que estiver mantendo."
]
},

{
id:"silencio_absoluto",
grau:4,
nome:"Silêncio Absoluto",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",

descricao:"A manifestação máxima do protocolo cria uma zona onde a energia anômala praticamente deixa de responder aos seus usuários.",

efeitos:[
"Cobre uma área de até 50 metros.",
"No início de cada turno, criaturas escolhidas pelo operador realizam um teste de Espírito.",
"Quem falhar não pode ativar Protocolos até o início do próximo turno.",
"Protocolos Sustentados continuam sofrendo normalmente as penalidades da área.",
"Permanece por 5 rodadas."
]
}

]

},
/*==================================================
=================== TEMPESTADE ======================
==================================================*/

{
id:"tempestade",
nome:"Tempestade",
imagem:"controle/tempestade.png",
tipo:"PROTOCOLO MAIOR",
categoria:"CONTROLE",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"CLIMA • ESPÍRITO • ATMOSFERA • CONTROLE",

descricao:"Especializado na manipulação das condições climáticas. Tempestade controla vento, chuva, neblina, pressão atmosférica, raios e turbulências para limitar movimentação, reduzir visibilidade e transformar completamente o campo de batalha.",

dossie:{
risco:"ALTO",
origem:"Anomalia de manipulação atmosférica.",
registro:"O protocolo Tempestade altera rapidamente o clima de uma região, criando fenômenos meteorológicos controlados. Embora possa gerar relâmpagos e ventanias, sua principal função é dominar o terreno através da redução de visibilidade, deslocamento forçado, condições adversas e mudanças ambientais.",

observacoes:[
"Especialista em controle de grandes áreas.",
"Excelente para separar grupos inimigos.",
"Seu potencial aumenta significativamente em ambientes abertos."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Brisa",
descricao:"O operador aprende a controlar pequenas alterações atmosféricas.",

bonus:[
"A atmosfera responde imediatamente aos comandos do operador.",
"Desbloqueia Técnicas Grau I."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Frente Fria",
descricao:"Fenômenos climáticos passam a cobrir setores inteiros do combate.",

bonus:[
"As condições climáticas permanecem estáveis durante as técnicas.",
"Desbloqueia Técnicas Grau II."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Tempestade",
descricao:"O operador controla simultaneamente diversos fenômenos meteorológicos.",

bonus:[
"Múltiplos efeitos climáticos podem coexistir.",
"Desbloqueia Técnicas Grau III."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Olho da Tempestade",
descricao:"Toda a atmosfera da região passa a responder continuamente à vontade do operador.",

bonus:[
"O domínio climático atinge seu potencial máximo.",
"Desbloqueia Técnicas Grau IV."
]
}

],

tecnicas:[

{
id:"rajada_de_vento",
grau:1,
nome:"Rajada de Vento",
tipo:"Ação",
pp:1,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Força",

descricao:"Uma poderosa rajada empurra uma criatura ou objeto.",

efeitos:[
"O alvo realiza um teste de Força.",
"Se falhar, é empurrado até 6 metros.",
"Se colidir com um obstáculo, sofre 2d6 de dano."
]
},

{
id:"chuva_intensa",
grau:1,
nome:"Chuva Intensa",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma forte chuva reduz a visibilidade e torna o terreno escorregadio.",

efeitos:[
"Cobre uma área de até 10 metros.",
"A área torna-se Terreno Difícil.",
"Testes de Percepção baseados em visão sofrem -2.",
"Permanece por 5 rodadas."
]
},

{
id:"nevoeiro_baixo",
grau:1,
nome:"Nevoeiro Baixo",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma espessa camada de névoa cobre rapidamente o terreno.",

efeitos:[
"Cobre uma área de até 10 metros.",
"A Linha de Visão é limitada dentro da área.",
"Permanece por 5 rodadas."
]
},

{
id:"vendaval",
grau:2,
nome:"Vendaval",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"Fortes ventos atravessam continuamente uma região dificultando qualquer avanço.",

efeitos:[
"Cobre uma área de até 15 metros.",
"Criaturas que iniciarem o turno na área realizam um teste de Força.",
"Quem falhar é empurrado até 4 metros.",
"Permanece por 5 rodadas."
]
},

{
id:"zona_de_turbulencia",
grau:2,
nome:"Zona de Turbulência",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"Correntes de ar imprevisíveis tornam qualquer deslocamento extremamente instável.",

efeitos:[
"Cobre uma área de até 15 metros.",
"Criaturas na área realizam um teste de Agilidade ao iniciar seu turno.",
"Quem falhar trata toda a área como Terreno Difícil.",
"Permanece por 5 rodadas."
]
},

{
id:"frente_de_raios",
grau:2,
nome:"Frente de Raios",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"Relâmpagos atingem aleatoriamente toda a região durante a tempestade.",

efeitos:[
"Cobre uma área de até 15 metros.",
"No início de cada turno, criaturas na área realizam um teste de Agilidade.",
"Quem falhar sofre 2d6 de dano elétrico.",
"Permanece por 5 rodadas."
]
},
{
id:"olho_da_tempestade",
grau:3,
nome:"Olho da Tempestade",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma gigantesca tempestade forma um núcleo relativamente calmo cercado por ventos violentos.",

efeitos:[
"Cobre uma área de até 20 metros.",
"A borda da área conta como Terreno Difícil.",
"Criaturas que atravessarem a borda realizam um teste de Força.",
"Quem falhar é empurrado 6 metros para longe do centro.",
"Permanece por 5 rodadas."
]
},

{
id:"tempestade_eletrica",
grau:3,
nome:"Tempestade Elétrica",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",

descricao:"Nuvens carregadas cobrem a região enquanto relâmpagos atingem continuamente o campo de batalha.",

efeitos:[
"Cobre uma área de até 25 metros.",
"No início de cada turno, criaturas na área realizam um teste de Agilidade.",
"Quem falhar sofre 2d8 de dano elétrico.",
"Permanece por 5 rodadas."
]
},

{
id:"caos_climatico",
grau:3,
nome:"Caos Climático",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Vento, chuva intensa, granizo e névoa transformam simultaneamente a região em um ambiente extremamente hostil.",

efeitos:[
"Cobre uma área de até 25 metros.",
"Toda a área torna-se Terreno Difícil.",
"A Linha de Visão é limitada dentro da área.",
"Permanece por 5 rodadas."
]
},

{
id:"furacao",
grau:4,
nome:"Furacão",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"Uma gigantesca coluna de ventos percorre lentamente o campo de batalha arrastando tudo em seu caminho.",

efeitos:[
"Cria um furacão com até 10 metros de diâmetro.",
"Criaturas atingidas realizam um teste de Força.",
"Quem falhar é arrastado até o centro do furacão e sofre 2d8 de dano.",
"Permanece por 5 rodadas."
]
},

{
id:"supercelula",
grau:4,
nome:"Supercélula",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",

descricao:"Uma gigantesca supercélula cobre toda a região com chuva torrencial, ventos extremos, relâmpagos e baixa visibilidade.",

efeitos:[
"Cobre uma área de até 50 metros.",
"Toda a área torna-se Terreno Difícil.",
"A Linha de Visão é limitada.",
"No início de cada turno, criaturas na área realizam um teste de Agilidade.",
"Quem falhar sofre 2d8 de dano elétrico.",
"Permanece por 5 rodadas."
]
},

{
id:"dominio_da_tempestade",
grau:4,
nome:"Domínio da Tempestade",
tipo:"Ação",
pp:5,
alcance:"INT x3",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",

descricao:"A manifestação máxima do protocolo concede controle absoluto sobre o clima dentro da região afetada.",

efeitos:[
"Cobre uma área de até 50 metros.",
"No início de cada turno, o operador escolhe um dos seguintes efeitos para toda a área: chuva intensa, neblina, vendaval ou relâmpagos.",
"Criaturas afetadas realizam o teste de resistência apropriado para o fenômeno escolhido.",
"Permanece por 5 rodadas."
]
}

]

}
);
// =================================================
// TECNOLOGIA
// ==================================================

window.ST0_PROTOCOLOS.tecnologia.push(
    /* ==================================================
================= ANÁLISE ABSOLUTA ==================
================================================== */
{
id:"analise_absoluta",
nome:"Análise Absoluta",
imagem:"tecnolgia/analise.png",
tipo:"PROTOCOLO MAIOR",
categoria:"TECNOLOGIA",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"TECNOLOGIA • PROCESSAMENTO • SENSORIAL • TÁTICO",

descricao:"O cérebro do agente torna-se um processador neurotecnológico capaz de interpretar milhões de informações simultaneamente. Dados visuais, sonoros, térmicos, eletrônicos e comportamentais são analisados em tempo real, permitindo antecipar ameaças, identificar padrões e transformar o campo de batalha em um ambiente completamente mapeado.",

dossie:{
risco:"MODERADO",
origem:"Anomalia de processamento neurotecnológico.",
registro:"A atividade cerebral sincroniza-se com uma rede de processamento anômala que funciona como um supercomputador orgânico. O agente desenvolve consciência situacional extrema, identificando ameaças, trajetórias e oportunidades quase instantaneamente.",
observacoes:[
"Não permite prever o futuro.",
"Todas as análises dependem das informações disponíveis.",
"Interferências eletrônicas podem reduzir parcialmente a eficiência.",
"O protocolo torna-se ainda mais eficiente quando combinado com outros protocolos tecnológicos."
]
},

graus:[
{
grau:1,
titulo:"GRAU I",
nome:"Aquisição de Dados",
descricao:"O agente aprende a coletar, organizar e interpretar rapidamente informações do ambiente.",
bonus:[]
},
{
grau:2,
titulo:"GRAU II",
nome:"Processamento Tático",
descricao:"A mente passa a prever padrões de movimentação, ameaças e oportunidades durante o combate.",
bonus:[]
},
{
grau:3,
titulo:"GRAU III",
nome:"Consciência Operacional",
descricao:"Todo o campo de batalha passa a ser processado continuamente como uma única rede de informações.",
bonus:[]
},
{
grau:4,
titulo:"GRAU IV",
nome:"Supercomputador Vivo",
descricao:"A capacidade de processamento do agente ultrapassa qualquer inteligência artificial convencional.",
bonus:[]
}
],

tecnicas:[

{
id:"scanner_tatico",
grau:1,
nome:"Scanner Tático",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo realiza uma varredura completa da área, catalogando ameaças, rotas, coberturas e fontes de energia.",

efeitos:[
"Revela criaturas visíveis dentro do alcance.",
"Identifica coberturas e obstáculos relevantes.",
"Detecta dispositivos eletrônicos ativos.",
"Marca automaticamente pontos estratégicos da região.",
"Os dados permanecem disponíveis ao agente até o fim da cena."
]
},

{
id:"perfil_de_ameaca",
grau:1,
nome:"Perfil de Ameaça",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Milhares de microcomportamentos são analisados para construir um perfil tático completo do alvo.",

efeitos:[
"Escolha uma criatura visível.",
"Identifica seu estilo predominante de combate.",
"Detecta equipamentos e armamentos utilizados.",
"O mestre revela uma característica relevante do alvo.",
"Aliados recebem automaticamente essas informações."
]
},

{
id:"vetor_balistica",
grau:1,
nome:"Vetor Balístico",
tipo:"Reação",
pp:2,
alcance:"Pessoal",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo calcula instantaneamente a trajetória de disparos e impactos antes que eles aconteçam.",

efeitos:[
"Pode ser utilizado quando sofrer um ataque à distância.",
"Recebe +2 no teste defensivo relacionado.",
"Identifica imediatamente a direção do disparo.",
"Localiza automaticamente a posição aproximada do atacante.",
"Não funciona contra ataques impossíveis de detectar."
]
},

{
id:"visao_multiespectral",
grau:2,
nome:"Visão Multiespectral",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo alterna continuamente entre diferentes espectros de observação.",

efeitos:[
"Detecta calor, energia e emissões eletrônicas.",
"Enxerga através de fumaça leve e chuva intensa.",
"Reduz significativamente a eficiência de camuflagens ópticas.",
"Permite distinguir hologramas de objetos reais.",
"Detecta pequenas alterações ambientais."
]
},

{
id:"predicao_de_movimento",
grau:2,
nome:"Predição de Movimento",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Milhões de possibilidades são processadas para antecipar os próximos movimentos de um alvo.",

efeitos:[
"Escolha uma criatura.",
"O alvo sofre -2 em tentativas de surpreender o agente.",
"Fintas e mudanças repentinas tornam-se previsíveis.",
"Aliados conhecem a direção provável do deslocamento do alvo.",
"O efeito termina caso o alvo saia do alcance."
]
},

{
id:"mapeamento_operacional",
grau:2,
nome:"Mapeamento Operacional",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo constrói um mapa tridimensional extremamente detalhado do campo de batalha.",

efeitos:[
"Mapeia toda a área dentro do alcance.",
"Marca coberturas, rotas e elevações.",
"Atualiza automaticamente mudanças relevantes no ambiente.",
"Compartilha todas as informações com aliados escolhidos.",
"Permanece ativo durante toda a duração."
]
},
{
id:"rastreamento_integrado",
grau:3,
nome:"Rastreamento Integrado",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo sincroniza todas as informações coletadas para manter múltiplos alvos sob observação contínua.",

efeitos:[
"Escolha até INT criaturas dentro do alcance.",
"Os alvos permanecem rastreados enquanto estiverem no alcance.",
"Atualiza automaticamente suas posições.",
"Reduz drasticamente a eficiência de camuflagens tecnológicas.",
"Aliados escolhidos recebem as informações em tempo real."
]
},

{
id:"processamento_paralelo",
grau:3,
nome:"Processamento Paralelo",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O cérebro divide sua capacidade de processamento em diversos núcleos independentes, permitindo analisar múltiplas situações simultaneamente.",

efeitos:[
"Pode manter duas técnicas de Análise Absoluta simultaneamente.",
"Pode realizar testes de Percepção sem consumir ações quando apropriado.",
"Compartilha automaticamente dados relevantes com aliados conectados.",
"Interferências eletrônicas sofrem redução de eficácia contra o agente.",
"Permanece ativo durante toda a duração."
]
},

{
id:"simulacao_tatica",
grau:3,
nome:"Simulação Tática",
tipo:"Reação",
pp:4,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Milhares de cenários são simulados em frações de segundo para prever o resultado mais provável de uma ação inimiga.",

efeitos:[
"Utilize quando uma criatura declarar uma ação.",
"Caso ela falhe na resistência, o agente prevê sua intenção.",
"O agente pode alterar sua própria ação antes da resolução do evento.",
"Aliados escolhidos também recebem o aviso tático.",
"Cada criatura pode ser afetada apenas uma vez por rodada."
]
},

{
id:"campo_de_consciencia",
grau:4,
nome:"Campo de Consciência",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo transforma toda a região em uma extensão da percepção do agente, processando continuamente qualquer alteração.",

efeitos:[
"Cria uma área de raio igual a INT metros.",
"O agente identifica automaticamente movimentações dentro da área.",
"Entradas e saídas da região são imediatamente detectadas.",
"Emboscadas tornam-se extremamente difíceis de realizar.",
"Aliados conectados recebem todas as atualizações em tempo real."
]
},

{
id:"olho_da_rede",
grau:4,
nome:"Olho da Rede",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O agente sincroniza sensores, câmeras, drones e dispositivos eletrônicos próximos, formando uma consciência distribuída.",

efeitos:[
"Assume acesso a dispositivos eletrônicos compatíveis dentro do alcance.",
"Pode observar qualquer ponto monitorado por esses dispositivos.",
"Compartilha imagens e dados com aliados escolhidos.",
"Enquanto houver sensores ativos na área, o agente não pode ser surpreendido.",
"Os dispositivos permanecem sincronizados durante toda a duração."
]
},

{
id:"analise_absoluta",
grau:4,
nome:"Análise Absoluta",
tipo:"Ação",
pp:6,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O agente atinge o máximo desempenho do protocolo, transformando todo o campo de batalha em um modelo tático vivo atualizado milhares de vezes por segundo.",

efeitos:[
"Cria uma área de raio igual a INT metros.",
"Todas as criaturas, objetos e dispositivos relevantes são monitorados continuamente.",
"No início de cada rodada escolha um efeito: Scanner Tático, Predição de Movimento ou Rastreamento Integrado.",
"O efeito escolhido é aplicado sem custo adicional enquanto esta técnica permanecer ativa.",
"Aliados conectados compartilham automaticamente todas as informações geradas pelo protocolo.",
"O efeito ativo pode ser alterado uma vez por rodada sem custo adicional."
]
}

]
},

/* ==================================================
================ ARSENAL INTEGRADO ==================
================================================== */
{
id:"arsenal_integrado",
nome:"Arsenal Integrado",
imagem:"tecnolgia/arsenal_integrado.png",
tipo:"PROTOCOLO MAIOR",
categoria:"TECNOLOGIA",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"TECNOLOGIA • ARMAMENTO • BIOMECÂNICA • ASSALTO",

descricao:"O agente converte seu corpo em uma plataforma de armamentos vivos. Estruturas biomecânicas reorganizam-se instantaneamente para gerar armas, escudos, lançadores e sistemas ofensivos adaptados a cada situação de combate.",

dossie:{
risco:"ALTO",
origem:"Anomalia de integração biomecânica ofensiva.",
registro:"O protocolo permite que o organismo produza armamentos tecnológicos diretamente do próprio corpo. Todas as estruturas são vivas, regeneram-se continuamente e respondem aos comandos neurais do operador em tempo real.",
observacoes:[
"As armas fazem parte do corpo do agente.",
"Não necessitam munição convencional, salvo indicação da técnica.",
"Cada técnica representa uma configuração diferente do arsenal.",
"O protocolo prioriza adaptação e versatilidade ofensiva."
]
},

graus:[
{
grau:1,
titulo:"GRAU I",
nome:"Plataforma Bélica",
descricao:"O agente aprende a converter partes do corpo em armamentos básicos.",
bonus:[]
},
{
grau:2,
titulo:"GRAU II",
nome:"Configuração Modular",
descricao:"O arsenal adapta-se instantaneamente ao tipo de combate enfrentado.",
bonus:[]
},
{
grau:3,
titulo:"GRAU III",
nome:"Sistema de Combate Integrado",
descricao:"Diversos armamentos passam a operar simultaneamente sem comprometer a estabilidade do protocolo.",
bonus:[]
},
{
grau:4,
titulo:"GRAU IV",
nome:"Fortaleza Viva",
descricao:"Todo o corpo transforma-se em uma plataforma militar completamente adaptável.",
bonus:[]
}
],

tecnicas:[

{
id:"lamina_retratil",
grau:1,
nome:"Lâmina Retrátil",
tipo:"Ação",
pp:2,
alcance:"Corpo a Corpo",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma lâmina biomecânica emerge instantaneamente do antebraço, adaptando seu formato conforme a necessidade.",

efeitos:[
"Cria uma arma corpo a corpo integrada.",
"A arma não pode ser desarmada.",
"Pode surgir ou desaparecer livremente durante a duração.",
"Conta como armamento tecnológico.",
"Seu formato pode variar entre espada, faca ou garra."
]
},

{
id:"canhao_integrado",
grau:1,
nome:"Canhão Integrado",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Compartimentos biomecânicos reorganizam o braço do agente em um poderoso sistema de disparo.",

efeitos:[
"Cria uma arma de ataque à distância integrada.",
"Não necessita munição convencional.",
"Pode ser retraída a qualquer momento.",
"Conta como armamento tecnológico.",
"Seu visual adapta-se automaticamente ao usuário."
]
},

{
id:"escudo_balistico",
grau:1,
nome:"Escudo Balístico",
tipo:"Reação",
pp:2,
alcance:"Pessoal",
duracao:"1 rodada",
teste:"Espírito",
resistencia:"",
descricao:"Placas metálicas emergem rapidamente protegendo regiões vitais do corpo.",

efeitos:[
"Pode ser utilizado ao sofrer um ataque.",
"Concede cobertura parcial.",
"Protege contra ataques corpo a corpo e à distância.",
"Desaparece automaticamente ao término da duração.",
"Conta como equipamento integrado."
]
},

{
id:"armamento_modular",
grau:2,
nome:"Armamento Modular",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo reorganiza continuamente seus sistemas ofensivos durante o combate.",

efeitos:[
"Pode alternar entre armas integradas sem consumir ações.",
"Cada configuração adapta-se ao combate atual.",
"Não perde eficiência durante a transformação.",
"Pode alternar quantas vezes desejar enquanto durar a técnica.",
"Todas as armas permanecem integradas ao corpo."
]
},

{
id:"bateria_de_misseis",
grau:2,
nome:"Bateria de Mísseis",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Microcompartimentos lançam uma sequência de projéteis inteligentes contra múltiplos alvos.",

efeitos:[
"Escolha até três criaturas.",
"Cada alvo realiza sua própria resistência.",
"Os projéteis podem atingir alvos diferentes.",
"Ignoram cobertura parcial.",
"Após o disparo o sistema recarrega automaticamente."
]
},

{
id:"propulsor_de_assalto",
grau:2,
nome:"Propulsor de Assalto",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"Propulsores integrados impulsionam violentamente o agente durante uma ofensiva.",

efeitos:[
"Move-se até metade do deslocamento antes do ataque.",
"Esse movimento não provoca ataques de oportunidade.",
"Pode atravessar pequenos obstáculos.",
"Deve terminar adjacente ao alvo.",
"Após o deslocamento realiza normalmente o ataque."
]
},
{
id:"torreta_integrada",
grau:3,
nome:"Torreta Integrada",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Parte do arsenal separa-se do corpo formando uma torre automática conectada ao agente.",

efeitos:[
"Posicione uma torreta em um ponto dentro do alcance.",
"A torreta realiza um ataque por rodada contra um alvo escolhido pelo agente.",
"Possui linha de visão própria.",
"É considerada um dispositivo tecnológico.",
"Desaparece ao término da duração ou quando destruída."
]
},

{
id:"sobrecarga_armamentista",
grau:3,
nome:"Sobrecarga Armamentista",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Todo o arsenal integrado opera acima dos limites normais de desempenho.",

efeitos:[
"Todas as armas integradas tornam-se mais potentes.",
"Pode alternar entre qualquer armamento sem custo.",
"Cada ataque gera intenso recuo energético.",
"O protocolo permanece ativo durante toda a duração.",
"Ao terminar, todas as armas retornam automaticamente ao estado normal."
]
},

{
id:"arsenal_adaptativo",
grau:3,
nome:"Arsenal Adaptativo",
tipo:"Reação",
pp:4,
alcance:"Pessoal",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"Sensores analisam imediatamente uma ameaça e reorganizam o armamento mais adequado para enfrentá-la.",

efeitos:[
"Utilize quando sofrer um ataque ou for escolhido como alvo.",
"O protocolo adapta automaticamente o armamento à situação.",
"Pode sacar ou transformar uma arma integrada instantaneamente.",
"Não consome ações adicionais.",
"Cada utilização representa uma nova configuração biomecânica."
]
},

{
id:"plataforma_de_guerra",
grau:4,
nome:"Plataforma de Guerra",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O corpo inteiro transforma-se em uma verdadeira plataforma militar multifunção.",

efeitos:[
"Pode manter simultaneamente uma arma corpo a corpo, uma arma à distância e um escudo integrado.",
"Alterna livremente entre qualquer configuração.",
"Todos os armamentos permanecem ativos enquanto durar a técnica.",
"Compartimentos adicionais podem surgir conforme necessário.",
"O agente torna-se uma plataforma bélica completa."
]
},

{
id:"sistema_de_saturacao",
grau:4,
nome:"Sistema de Saturação",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"O arsenal dispara uma chuva coordenada de projéteis inteligentes cobrindo completamente uma região.",

efeitos:[
"Escolha uma área dentro do alcance.",
"Todas as criaturas na área realizam resistência individualmente.",
"O ataque representa centenas de disparos coordenados.",
"Ignora cobertura parcial.",
"Objetos frágeis presentes na área também podem ser atingidos."
]
},

{
id:"arsenal_integrado",
grau:4,
nome:"Arsenal Integrado",
tipo:"Ação",
pp:6,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo atinge sua forma máxima. Todo o organismo converte-se em um arsenal vivo capaz de adaptar instantaneamente qualquer sistema ofensivo necessário.",

efeitos:[
"Pode utilizar qualquer técnica deste protocolo durante a duração.",
"Uma vez por rodada pode alternar gratuitamente entre configurações de armamento.",
"Pode manter duas técnicas de Arsenal Integrado simultaneamente.",
"Armas integradas nunca podem ser desarmadas enquanto esta técnica permanecer ativa.",
"Todas as transformações ocorrem instantaneamente.",
"O protocolo encerra retornando todo o corpo ao estado original."
]
}

]
},
/* ==================================================
=============== CAMUFLAGEM DIGITAL ==================
================================================== */
{
id:"camuflagem_digital",
nome:"Camuflagem Digital",
imagem:"tecnolgia/camuflagem_digital.png",
tipo:"PROTOCOLO MAIOR",
categoria:"TECNOLOGIA",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"TECNOLOGIA • INFILTRAÇÃO • SENSORIAL • SUPORTE",

descricao:"O agente manipula fótons, calor, assinaturas eletromagnéticas e ruído digital para tornar sua presença praticamente impossível de detectar. A camuflagem adapta-se continuamente ao ambiente, enganando tanto sentidos naturais quanto sensores tecnológicos.",

dossie:{
risco:"MODERADO",
origem:"Anomalia de manipulação espectral.",
registro:"O protocolo reorganiza continuamente as emissões visuais, térmicas e eletromagnéticas do operador. Em níveis elevados, sua presença desaparece completamente das redes de vigilância.",
observacoes:[
"A camuflagem adapta-se automaticamente ao ambiente.",
"Movimentos extremamente bruscos reduzem temporariamente sua eficiência.",
"Algumas técnicas ocultam apenas o agente, enquanto outras afetam áreas inteiras.",
"O protocolo é amplamente utilizado por agentes especializados em infiltração."
]
},

graus:[
{
grau:1,
titulo:"GRAU I",
nome:"Ocultação Óptica",
descricao:"O agente aprende a reduzir sua presença visual e eletrônica.",
bonus:[]
},
{
grau:2,
titulo:"GRAU II",
nome:"Supressão Espectral",
descricao:"A camuflagem passa a ocultar calor, energia e assinaturas digitais.",
bonus:[]
},
{
grau:3,
titulo:"GRAU III",
nome:"Fantasma Digital",
descricao:"A presença do agente praticamente desaparece dos sistemas de rastreamento.",
bonus:[]
},
{
grau:4,
titulo:"GRAU IV",
nome:"Inexistência Tática",
descricao:"O operador controla completamente sua presença em praticamente qualquer espectro conhecido.",
bonus:[]
}
],

tecnicas:[

{
id:"camuflagem_optica",
grau:1,
nome:"Camuflagem Óptica",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo curva a luz ao redor do agente tornando sua silhueta extremamente difícil de perceber.",

efeitos:[
"Recebe grande dificuldade para ser localizado visualmente.",
"Enquanto permanecer imóvel a eficiência aumenta.",
"Movimentos lentos mantêm a camuflagem estável.",
"Movimentos bruscos reduzem parcialmente sua eficácia.",
"A aparência adapta-se automaticamente ao ambiente."
]
},

{
id:"supressao_termica",
grau:1,
nome:"Supressão Térmica",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Toda emissão de calor corporal é mascarada por uma camada de isolamento espectral.",

efeitos:[
"Dificulta rastreamento infravermelho.",
"Oculta equipamentos transportados.",
"Reduz emissão de calor corporal.",
"Funciona enquanto permanecer ativa.",
"Pode ser utilizada juntamente com Camuflagem Óptica."
]
},

{
id:"assinatura_fantasma",
grau:1,
nome:"Assinatura Fantasma",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"O protocolo cria uma falsa assinatura eletrônica distante da posição real do agente.",

efeitos:[
"Escolha um ponto dentro do alcance.",
"Sensores passam a identificar aquele ponto como o agente.",
"Rastreadores priorizam a assinatura falsa.",
"Pode atrair sistemas automáticos.",
"A assinatura desaparece ao término da duração."
]
},

{
id:"ocultacao_espectral",
grau:2,
nome:"Ocultação Espectral",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A camuflagem passa a esconder simultaneamente diversas assinaturas do operador.",

efeitos:[
"Oculta assinaturas visuais.",
"Oculta assinaturas térmicas.",
"Reduz emissões eletromagnéticas.",
"Dificulta aquisição automática de alvo.",
"Confunde sensores convencionais."
]
},

{
id:"silencio_eletronico",
grau:2,
nome:"Silêncio Eletrônico",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O agente elimina praticamente toda emissão eletrônica produzida por seu equipamento.",

efeitos:[
"Dispositivos deixam de emitir sinais detectáveis.",
"Reduz rastreamento digital.",
"Prejudica radares e sensores automáticos.",
"Comunicações podem ser ocultadas.",
"Enquanto ativa, reduz a assinatura tecnológica do agente."
]
},

{
id:"distorcao_fotonica",
grau:2,
nome:"Distorção Fotônica",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Ondas luminosas são distorcidas formando regiões visualmente instáveis.",

efeitos:[
"Cria uma área de raio igual a INT metros.",
"Criaturas sofrem penalidades para localizar alvos na região.",
"A área funciona como cobertura visual.",
"Hologramas tornam-se mais difíceis de distinguir.",
"A distorção acompanha pequenas alterações do ambiente."
]
},
{
id:"eco_digital",
grau:3,
nome:"Eco Digital",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo reproduz continuamente falsas assinaturas eletrônicas ao redor do agente, confundindo sensores e sistemas automáticos.",

efeitos:[
"Escolha até INT pontos dentro do alcance.",
"Cada ponto gera uma assinatura eletrônica falsa.",
"Sensores não distinguem imediatamente qual é a verdadeira.",
"Rastreadores precisam superar um teste para localizar o agente.",
"As assinaturas desaparecem ao término da duração."
]
},

{
id:"fantasma_da_rede",
grau:3,
nome:"Fantasma da Rede",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O agente desaparece completamente dos sistemas digitais próximos, tornando-se invisível para praticamente qualquer monitoramento eletrônico.",

efeitos:[
"O agente não pode ser identificado por câmeras comuns.",
"Radares e sensores eletrônicos deixam de reconhecê-lo.",
"Sistemas automáticos deixam de considerá-lo um alvo válido.",
"Dispositivos conectados perdem seu rastreamento.",
"O efeito termina caso utilize uma técnica ofensiva."
]
},

{
id:"camuflagem_adaptativa",
grau:3,
nome:"Camuflagem Adaptativa",
tipo:"Reação",
pp:4,
alcance:"Pessoal",
duracao:"1 rodada",
teste:"Espírito",
resistencia:"",
descricao:"Ao detectar uma ameaça, a camuflagem recalibra instantaneamente todos os espectros de ocultação.",

efeitos:[
"Utilize quando for alvo de um ataque.",
"A camuflagem adapta-se imediatamente ao ambiente.",
"Reduz drasticamente a chance de localização após o ataque.",
"Anula a assinatura térmica gerada pelo movimento.",
"Pode ser utilizada mesmo enquanto outra técnica do protocolo estiver ativa."
]
},

{
id:"zona_fantasma",
grau:4,
nome:"Zona Fantasma",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"O protocolo expande sua camuflagem criando uma região onde informações visuais e eletrônicas tornam-se instáveis.",

efeitos:[
"Cria uma área de raio igual a INT metros.",
"Criaturas na área sofrem penalidades para localizar alvos.",
"Sensores eletrônicos operam com eficiência reduzida.",
"Rastreamentos dentro da área tornam-se extremamente difíceis.",
"A região acompanha continuamente pequenas alterações ambientais."
]
},

{
id:"ponto_cego",
grau:4,
nome:"Ponto Cego",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"O agente induz sensores e sistemas de vigilância a simplesmente ignorarem sua presença.",

efeitos:[
"Escolha uma criatura ou sistema eletrônico.",
"Caso falhe na resistência, deixa de perceber o agente.",
"Câmeras e sensores ignoram completamente sua presença.",
"O efeito termina caso o agente realize uma ação ofensiva direta.",
"Não altera a percepção de criaturas que já estejam em combate corpo a corpo com o agente."
]
},

{
id:"camuflagem_digital",
grau:4,
nome:"Camuflagem Digital",
tipo:"Ação",
pp:6,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo atinge sua forma máxima, ocultando simultaneamente todas as assinaturas físicas e eletrônicas do agente enquanto manipula as informações percebidas ao seu redor.",

efeitos:[
"Pode manter simultaneamente quaisquer duas técnicas deste protocolo.",
"Recebe automaticamente os benefícios de Camuflagem Óptica e Ocultação Espectral.",
"Pode alternar livremente entre as demais técnicas sem custo adicional uma vez por rodada.",
"Sensores eletrônicos comuns não conseguem detectar sua presença.",
"Aliados escolhidos podem ignorar os efeitos visuais produzidos pelo protocolo.",
"O efeito termina imediatamente caso o protocolo seja encerrado."
]
}

]
},
/* ==================================================
=================== CIBERNÉTICA =====================
================================================== */
{
id:"cibernetica",
nome:"Cibernética",
imagem:"tecnolgia/cibernetica.png",
tipo:"PROTOCOLO MAIOR",
categoria:"TECNOLOGIA",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"TECNOLOGIA • BIOMECÂNICA • ADAPTAÇÃO • APRIMORAMENTO",

descricao:"O agente converte seu organismo em uma plataforma biomecânica viva. Tecidos sintéticos, fibras artificiais, ligas inteligentes e sistemas neurais adaptativos remodelam continuamente seu corpo para enfrentar qualquer situação, elevando as capacidades físicas muito além dos limites humanos.",

dossie:{
risco:"ALTO",
origem:"Anomalia biomecânica adaptativa.",
registro:"A Cibernética reorganiza constantemente músculos, ossos, nervos e tecidos utilizando estruturas biomecânicas autorregenerativas. O resultado é um organismo híbrido capaz de adaptar-se instantaneamente às exigências do combate.",
observacoes:[
"O corpo permanece biologicamente vivo.",
"As adaptações desaparecem quando o protocolo é encerrado.",
"O protocolo prioriza sobrevivência, eficiência e adaptação.",
"Cada técnica representa uma nova configuração biomecânica."
]
},

graus:[
{
grau:1,
titulo:"GRAU I",
nome:"Integração Biomecânica",
descricao:"O organismo aprende a reorganizar pequenas estruturas do corpo.",
bonus:[]
},
{
grau:2,
titulo:"GRAU II",
nome:"Corpo Adaptativo",
descricao:"Grandes grupos musculares e sistemas internos passam a evoluir durante o combate.",
bonus:[]
},
{
grau:3,
titulo:"GRAU III",
nome:"Organismo Sintético",
descricao:"O corpo opera como uma máquina viva extremamente eficiente.",
bonus:[]
},
{
grau:4,
titulo:"GRAU IV",
nome:"Evolução Mecânica",
descricao:"Todo o organismo torna-se uma plataforma biomecânica perfeitamente adaptável.",
bonus:[]
}
],

tecnicas:[

{
id:"musculatura_sintetica",
grau:1,
nome:"Musculatura Sintética",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Fibras biomecânicas reforçam instantaneamente toda a musculatura do agente.",

efeitos:[
"Os músculos tornam-se mais resistentes.",
"Movimentos exigem menor esforço.",
"O corpo suporta cargas muito superiores ao normal.",
"Golpes físicos tornam-se mais estáveis.",
"As fibras retornam ao estado normal ao término da duração."
]
},

{
id:"ossos_reforcados",
grau:1,
nome:"Ossos Reforçados",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O esqueleto recebe reforços biomecânicos capazes de absorver impactos extremos.",

efeitos:[
"O corpo suporta impactos violentos.",
"Fraturas tornam-se muito mais difíceis.",
"Quedas provocam menor dano estrutural.",
"A estabilidade corporal aumenta significativamente.",
"O reforço permanece ativo durante toda a duração."
]
},

{
id:"sentidos_ampliados",
grau:1,
nome:"Sentidos Ampliados",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Sensores biomecânicos ampliam drasticamente a percepção do ambiente.",

efeitos:[
"Amplia visão, audição e percepção.",
"Detecta pequenas movimentações próximas.",
"Percebe alterações sutis no ambiente.",
"Facilita localizar criaturas escondidas.",
"Os sensores adaptam-se continuamente ao ambiente."
]
},

{
id:"adaptacao_metabolica",
grau:2,
nome:"Adaptação Metabólica",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Todo o metabolismo reorganiza-se para resistir melhor às condições do ambiente.",

efeitos:[
"Reduz efeitos de calor intenso.",
"Reduz efeitos de frio extremo.",
"Suporta ambientes hostis por mais tempo.",
"Recupera-se rapidamente do esforço físico.",
"O metabolismo adapta-se continuamente."
]
},

{
id:"articulacoes_dinamicas",
grau:2,
nome:"Articulações Dinâmicas",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"As articulações tornam-se extremamente flexíveis e resistentes.",

efeitos:[
"Movimentos tornam-se mais precisos.",
"Facilita escaladas e deslocamentos difíceis.",
"Permite contorções incomuns.",
"Reduz limitações causadas por terrenos difíceis.",
"As articulações retornam ao normal ao término."
]
},

{
id:"redistribuicao_biomecanica",
grau:2,
nome:"Redistribuição Biomecânica",
tipo:"Reação",
pp:3,
alcance:"Pessoal",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"O organismo reorganiza instantaneamente sua estrutura para suportar um impacto iminente.",

efeitos:[
"Utilize quando sofrer um ataque.",
"O corpo reforça automaticamente a região atingida.",
"Absorve parte do impacto recebido.",
"A reorganização ocorre instantaneamente.",
"Após o ataque o organismo retorna ao estado normal."
]
},
{
id:"autorreparacao_biomecanica",
grau:3,
nome:"Autorreparação Biomecânica",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Microssistemas biomecânicos iniciam imediatamente a reconstrução de tecidos danificados.",

efeitos:[
"Ferimentos começam a se reconstruir automaticamente.",
"Fraturas simples estabilizam-se durante a duração.",
"Próteses e estruturas biomecânicas são restauradas.",
"O processo continua enquanto a técnica permanecer ativa.",
"Não restaura membros perdidos."
]
},

{
id:"organismo_adaptativo",
grau:3,
nome:"Organismo Adaptativo",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O corpo modifica continuamente sua estrutura para responder à situação enfrentada.",

efeitos:[
"No início de cada turno escolha um benefício físico apropriado à situação.",
"O benefício permanece até o início do próximo turno.",
"O organismo adapta músculos, ossos e articulações automaticamente.",
"Pode alternar o benefício a cada rodada.",
"As adaptações desaparecem ao término da técnica."
]
},

{
id:"sobrecarga_biomecanica",
grau:3,
nome:"Sobrecarga Biomecânica",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Todo o organismo ultrapassa temporariamente seus limites estruturais, operando em potência máxima.",

efeitos:[
"O corpo ignora parcialmente fadiga física.",
"Movimentos tornam-se extremamente explosivos.",
"A capacidade muscular aumenta drasticamente.",
"O esforço adicional termina ao final da duração.",
"Após o término o organismo retorna gradualmente ao estado normal."
]
},

{
id:"evolucao_constante",
grau:4,
nome:"Evolução Constante",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O organismo adapta-se continuamente durante o combate, evoluindo para enfrentar cada nova ameaça.",

efeitos:[
"No início de cada rodada escolha uma técnica deste protocolo de Grau I, II ou III.",
"A técnica escolhida passa a afetar o agente sem custo adicional.",
"Pode escolher uma técnica diferente a cada rodada.",
"As adaptações ocorrem instantaneamente.",
"Os efeitos terminam quando esta técnica for encerrada."
]
},

{
id:"corpo_perfeito",
grau:4,
nome:"Corpo Perfeito",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo sincroniza todos os sistemas biomecânicos em um único organismo perfeitamente otimizado.",

efeitos:[
"Musculatura, ossos, metabolismo e sentidos operam em máxima eficiência.",
"Os efeitos das técnicas Musculatura Sintética, Ossos Reforçados e Sentidos Ampliados permanecem ativos simultaneamente.",
"Pode utilizar técnicas deste protocolo normalmente durante a duração.",
"O organismo adapta-se continuamente ao ambiente.",
"O corpo mantém estabilidade mesmo sob esforço extremo."
]
},

{
id:"cibernetica",
grau:4,
nome:"Cibernética",
tipo:"Ação",
pp:6,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo alcança sua forma máxima. Todo o organismo funciona como uma plataforma biomecânica viva capaz de se reconstruir, adaptar e evoluir continuamente durante o combate.",

efeitos:[
"Pode manter simultaneamente duas técnicas deste protocolo.",
"Uma vez por rodada pode alternar gratuitamente qualquer adaptação biomecânica.",
"Recebe automaticamente os benefícios de Musculatura Sintética e Ossos Reforçados.",
"Todas as adaptações ocorrem instantaneamente.",
"Enquanto permanecer ativo, o corpo continua evoluindo para enfrentar as ameaças presentes.",
"O organismo retorna ao estado biológico normal quando o protocolo é encerrado."
]
}

]
},
/* ==================================================
================= ENXAME MECÂNICO ===================
================================================== */
{
id:"enxame_mecanico",
nome:"Enxame Mecânico",
imagem:"tecnolgia/enxame.png",
tipo:"PROTOCOLO MAIOR",
categoria:"TECNOLOGIA",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"TECNOLOGIA • NANODRONES • CONTROLE • SUPORTE",

descricao:"O agente controla um enxame de microdrones biomecânicos que operam como uma extensão de sua consciência. Capazes de se dividir, reconstruir, rastrear e executar tarefas complexas, essas unidades atuam como um organismo coletivo sincronizado.",

dossie:{
risco:"ALTO",
origem:"Anomalia de sincronização com nanodrones.",
registro:"Cada unidade do enxame possui processamento próprio, mas todas compartilham uma consciência coletiva vinculada ao operador. O número de drones permanece constante, reorganizando-se continuamente conforme a necessidade.",
observacoes:[
"O enxame é considerado parte do agente.",
"Os drones reorganizam sua formação instantaneamente.",
"Destruir parte do enxame reduz sua eficiência, mas não encerra o protocolo.",
"O operador mantém controle mental sobre todas as unidades."
]
},

graus:[
{
grau:1,
titulo:"GRAU I",
nome:"Microunidades",
descricao:"O agente aprende a organizar pequenas formações de drones para reconhecimento e suporte.",
bonus:[]
},
{
grau:2,
titulo:"GRAU II",
nome:"Consciência Coletiva",
descricao:"O enxame passa a atuar como um organismo único altamente coordenado.",
bonus:[]
},
{
grau:3,
titulo:"GRAU III",
nome:"Enxame Adaptativo",
descricao:"Os drones reorganizam continuamente suas funções durante a missão.",
bonus:[]
},
{
grau:4,
titulo:"GRAU IV",
nome:"Nuvem Mecânica",
descricao:"O enxame torna-se uma entidade tecnológica viva capaz de alterar completamente o campo de batalha.",
bonus:[]
}
],

tecnicas:[
{
id:"reconhecimento_autonomo",
grau:1,
nome:"Reconhecimento Autônomo",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Parte do enxame espalha-se pela área coletando informações continuamente.",

efeitos:[
"Explora uma área dentro do alcance.",
"Compartilha tudo o que observar com o agente.",
"Detecta movimentações.",
"Identifica dispositivos tecnológicos.",
"Retorna automaticamente ao operador."
]
},

{
id:"microdrones_escolta",
grau:1,
nome:"Microdrones de Escolta",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Pequenas unidades acompanham um aliado protegendo e monitorando seus movimentos.",

efeitos:[
"Escolha uma criatura aliada.",
"O enxame acompanha seus deslocamentos.",
"Compartilha informações em tempo real.",
"Monitora ameaças próximas.",
"Permanece ativo durante toda a duração."
]
},

{
id:"enxame_interceptor",
grau:1,
nome:"Enxame Interceptor",
tipo:"Reação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"Os drones interceptam rapidamente uma ameaça antes que ela alcance seu objetivo.",

efeitos:[
"Utilize quando uma criatura sofrer um ataque.",
"O enxame desloca-se instantaneamente.",
"Reduz parcialmente o impacto recebido.",
"Os drones retornam ao operador após a interceptação.",
"Pode ser usado em si mesmo."
]
},

{
id:"nuvem_de_drones",
grau:2,
nome:"Nuvem de Drones",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O enxame espalha milhares de microdrones formando uma nuvem tecnológica sobre a área.",

efeitos:[
"Cria uma área de raio igual a INT metros.",
"Os drones monitoram continuamente toda a região.",
"Compartilham informações automaticamente.",
"Detectam movimentações suspeitas.",
"A nuvem adapta continuamente sua formação."
]
},

{
id:"enxame_reconfiguravel",
grau:2,
nome:"Enxame Reconfigurável",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"As unidades alteram instantaneamente sua função conforme a necessidade do operador.",

efeitos:[
"O enxame pode alternar entre funções ofensivas, defensivas e utilitárias.",
"A mudança ocorre instantaneamente.",
"Não exige nova ativação.",
"As formações reorganizam-se automaticamente.",
"Permanece ativo durante toda a duração."
]
},

{
id:"reparo_em_campo",
grau:2,
nome:"Reparo em Campo",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"Parte do enxame reconstrói rapidamente equipamentos tecnológicos danificados.",

efeitos:[
"Escolha um equipamento tecnológico.",
"Remove danos superficiais.",
"Restaura componentes eletrônicos.",
"Estabiliza sistemas comprometidos.",
"Não reconstrói objetos completamente destruídos."
]
},
{
id:"enxame_predatorio",
grau:3,
nome:"Enxame Predatório",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Os microdrones cercam um alvo, perseguindo-o continuamente enquanto analisam seus movimentos e exploram qualquer abertura.",

efeitos:[
"Escolha uma criatura dentro do alcance.",
"O enxame acompanha automaticamente seus deslocamentos.",
"O alvo permanece constantemente monitorado.",
"Aliados recebem a posição do alvo em tempo real.",
"O efeito termina caso o alvo saia do alcance."
]
},

{
id:"divisao_coordenada",
grau:3,
nome:"Divisão Coordenada",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O enxame divide-se em diversos grupos independentes sem perder a sincronização coletiva.",

efeitos:[
"Pode manter até três formações simultaneamente.",
"Cada formação pode executar uma função diferente.",
"Todas compartilham informações instantaneamente.",
"Os grupos podem se reunir novamente a qualquer momento.",
"O enxame mantém um único comando central."
]
},

{
id:"malha_defensiva",
grau:3,
nome:"Malha Defensiva",
tipo:"Reação",
pp:4,
alcance:"INT",
duracao:"1 rodada",
teste:"Espírito",
resistencia:"",
descricao:"Os drones formam uma barreira dinâmica capaz de interceptar ataques e proteger aliados.",

efeitos:[
"Utilize quando uma criatura sofrer um ataque.",
"O enxame desloca-se imediatamente até ela.",
"Forma uma barreira temporária de microdrones.",
"Reduz parcialmente o impacto do ataque.",
"A formação desfaz-se no início do próximo turno."
]
},

{
id:"dominio_do_enxame",
grau:4,
nome:"Domínio do Enxame",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O enxame espalha-se por toda a área, transformando-a em uma rede tecnológica completamente monitorada.",

efeitos:[
"Cria uma área de raio igual a INT metros.",
"O agente acompanha qualquer movimentação na região.",
"Os drones compartilham continuamente todas as informações coletadas.",
"O enxame pode alternar livremente entre formações dentro da área.",
"Aliados escolhidos recebem todos os dados em tempo real."
]
},

{
id:"colmeia_autonoma",
grau:4,
nome:"Colmeia Autônoma",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Parte do enxame torna-se temporariamente autônoma, executando ordens complexas sem necessidade de novos comandos.",

efeitos:[
"Escolha uma missão simples para a colmeia.",
"A colmeia executa essa missão automaticamente.",
"Pode patrulhar, escoltar, rastrear ou vigiar uma região.",
"Continua operando durante toda a duração.",
"Retorna ao agente ao final da técnica."
]
},

{
id:"enxame_mecanico",
grau:4,
nome:"Enxame Mecânico",
tipo:"Ação",
pp:6,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo atinge seu potencial máximo. Milhares de microdrones passam a operar como uma única inteligência coletiva, respondendo instantaneamente à vontade do agente.",

efeitos:[
"Pode manter simultaneamente duas técnicas deste protocolo.",
"Uma vez por rodada pode alterar gratuitamente a formação do enxame.",
"Recebe automaticamente os benefícios de Nuvem de Drones e Enxame Reconfigurável.",
"Os drones compartilham visão e informações continuamente.",
"O enxame adapta sua organização conforme a situação de combate.",
"A consciência coletiva permanece sincronizada até o encerramento da técnica."
]
}

]
},
/* ==================================================
================ GUERRA ELETRÔNICA ==================
================================================== */
{
id:"guerra_eletronica",
nome:"Guerra Eletrônica",
imagem:"tecnolgia/guerra.png",
tipo:"PROTOCOLO MAIOR",
categoria:"TECNOLOGIA",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"TECNOLOGIA • INTERFERÊNCIA • EMP • CONTROLE",

descricao:"O agente manipula impulsos eletromagnéticos, sinais digitais e frequências eletrônicas para interromper sistemas tecnológicos. Redes de comunicação entram em colapso, sensores tornam-se inúteis e equipamentos deixam de responder temporariamente aos seus operadores.",

dossie:{
risco:"ALTO",
origem:"Anomalia de manipulação eletromagnética.",
registro:"O protocolo converte o sistema nervoso do agente em um poderoso transmissor eletromagnético capaz de interferir diretamente em dispositivos eletrônicos e redes digitais sem necessidade de equipamentos externos.",
observacoes:[
"Afeta apenas tecnologia.",
"Equipamentos puramente mecânicos não sofrem interferência.",
"Protocolos tecnológicos podem resistir parcialmente aos efeitos.",
"Cada técnica manipula frequências eletromagnéticas diferentes."
]
},

graus:[
{
grau:1,
titulo:"GRAU I",
nome:"Interferência",
descricao:"O agente aprende a desestabilizar sistemas eletrônicos próximos.",
bonus:[]
},
{
grau:2,
titulo:"GRAU II",
nome:"Supressão Digital",
descricao:"A interferência espalha-se por áreas inteiras interrompendo comunicações e sensores.",
bonus:[]
},
{
grau:3,
titulo:"GRAU III",
nome:"Domínio Eletromagnético",
descricao:"O agente passa a controlar completamente o fluxo de sinais tecnológicos.",
bonus:[]
},
{
grau:4,
titulo:"GRAU IV",
nome:"Colapso Sistêmico",
descricao:"Toda tecnologia ao redor passa a operar sob constante interferência eletromagnética.",
bonus:[]
}
],

tecnicas:[

{
id:"ruido_eletronico",
grau:1,
nome:"Ruído Eletrônico",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"O agente injeta ruído eletromagnético em equipamentos próximos.",

efeitos:[
"Escolha um dispositivo eletrônico.",
"O equipamento apresenta falhas temporárias.",
"Comunicações tornam-se instáveis.",
"Sensores sofrem interferência.",
"O efeito termina ao final da duração."
]
},

{
id:"bloqueio_de_sinal",
grau:1,
nome:"Bloqueio de Sinal",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma área é envolvida por interferência impedindo transmissões digitais.",

efeitos:[
"Cria uma área de raio igual a INT metros.",
"Comunicações eletrônicas são interrompidas.",
"Dificulta transmissão de dados.",
"Redes sem fio deixam de funcionar.",
"A interferência permanece durante toda a duração."
]
},

{
id:"sobrecarga_local",
grau:1,
nome:"Sobrecarga Local",
tipo:"Reação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"Uma descarga eletromagnética interrompe momentaneamente um equipamento prestes a ser utilizado.",

efeitos:[
"Utilize quando um dispositivo for ativado.",
"O equipamento sofre uma falha temporária.",
"A ativação pode ser interrompida.",
"O sistema reinicia normalmente após o efeito.",
"Afeta apenas tecnologia."
]
},

{
id:"pulso_emp",
grau:2,
nome:"Pulso EMP",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Uma poderosa descarga eletromagnética atinge toda a região.",

efeitos:[
"Cria uma área de raio igual a INT metros.",
"Equipamentos eletrônicos sofrem interferência.",
"Drones e sensores precisam realizar resistência.",
"Escudos tecnológicos podem ser afetados.",
"Não afeta equipamentos puramente mecânicos."
]
},

{
id:"cegueira_digital",
grau:2,
nome:"Cegueira Digital",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Sensores eletrônicos deixam de reconhecer corretamente o ambiente.",

efeitos:[
"Escolha uma criatura ou dispositivo tecnológico.",
"Sensores eletrônicos tornam-se imprecisos.",
"Câmeras apresentam imagens distorcidas.",
"Sistemas automáticos perdem eficiência.",
"O efeito termina ao final da duração."
]
},

{
id:"interferencia_em_rede",
grau:2,
nome:"Interferência em Rede",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Toda comunicação eletrônica próxima passa a sofrer constantes interrupções.",

efeitos:[
"Afeta todos os dispositivos conectados na área.",
"Mensagens tornam-se instáveis.",
"Ordens remotas podem falhar.",
"Drones perdem sincronização.",
"A interferência permanece durante toda a duração."
]
},
{
id:"dominio_de_frequencia",
grau:3,
nome:"Domínio de Frequência",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O agente assume controle do espectro eletromagnético local, manipulando transmissões e interferências com extrema precisão.",

efeitos:[
"Escolha uma área dentro do alcance.",
"O agente determina quais transmissões funcionam normalmente.",
"Pode bloquear ou permitir sinais específicos.",
"Aliados permanecem comunicando-se normalmente.",
"O controle permanece durante toda a duração."
]
},

{
id:"colapso_de_sensores",
grau:3,
nome:"Colapso de Sensores",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Uma sequência de pulsos sincronizados inutiliza temporariamente sensores eletrônicos.",

efeitos:[
"Escolha uma criatura ou dispositivo tecnológico.",
"Sensores eletrônicos deixam de funcionar corretamente.",
"Rastreamentos automáticos falham.",
"Sistemas de mira sofrem interferência.",
"O efeito termina ao final da duração."
]
},

{
id:"escudo_eletronico",
grau:3,
nome:"Escudo Eletrônico",
tipo:"Reação",
pp:4,
alcance:"INT",
duracao:"1 rodada",
teste:"Espírito",
resistencia:"",
descricao:"Uma onda eletromagnética envolve um aliado protegendo seus sistemas tecnológicos.",

efeitos:[
"Utilize quando um aliado for alvo de um protocolo tecnológico.",
"Reduz significativamente interferências eletrônicas.",
"Protege equipamentos conectados.",
"Comunicações permanecem funcionando normalmente.",
"O efeito termina no início do próximo turno."
]
},

{
id:"zona_de_supressao",
grau:4,
nome:"Zona de Supressão",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Toda a área torna-se um ambiente hostil para qualquer tecnologia baseada em sinais eletrônicos.",

efeitos:[
"Cria uma área de raio igual a INT metros.",
"Comunicações eletrônicas são severamente prejudicadas.",
"Sensores sofrem interferência contínua.",
"Drones e dispositivos remotos operam com dificuldade.",
"A área permanece ativa durante toda a duração."
]
},

{
id:"apagao_digital",
grau:4,
nome:"Apagão Digital",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Uma descarga eletromagnética massiva provoca um colapso temporário em toda tecnologia presente na região.",

efeitos:[
"Escolha uma área dentro do alcance.",
"Equipamentos eletrônicos realizam resistência individualmente.",
"Sistemas que falharem deixam de funcionar temporariamente.",
"Escudos energéticos podem ser desativados.",
"O efeito afeta apenas dispositivos tecnológicos."
]
},

{
id:"guerra_eletronica",
grau:4,
nome:"Guerra Eletrônica",
tipo:"Ação",
pp:6,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo atinge seu potencial máximo, transformando o campo de batalha em uma zona completamente dominada por interferências eletromagnéticas controladas pelo agente.",

efeitos:[
"Pode manter simultaneamente duas técnicas deste protocolo.",
"Recebe automaticamente os benefícios de Bloqueio de Sinal e Interferência em Rede.",
"Uma vez por rodada pode alterar gratuitamente a área de uma técnica ativa.",
"Tecnologias aliadas são reconhecidas automaticamente e não sofrem interferência do protocolo.",
"Todos os efeitos permanecem ativos enquanto esta técnica durar.",
"O campo eletromagnético desaparece imediatamente quando o protocolo é encerrado."
]
}

]
},
/* ==================================================
=================== HOLOGRAFIA ======================
================================================== */
{
id:"holografia",
nome:"Holografia",
imagem:"tecnolgia/holografia.png",
tipo:"PROTOCOLO MAIOR",
categoria:"TECNOLOGIA",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"TECNOLOGIA • LUZ • PROJEÇÃO • SUPORTE",

descricao:"O agente manipula projeções fotônicas de alta densidade capazes de reproduzir pessoas, objetos e cenários inteiros. Muito além de simples ilusões, as projeções confundem sensores, desviam atenção e remodelam visualmente o campo de batalha.",

dossie:{
risco:"MODERADO",
origem:"Anomalia de manipulação fotônica.",
registro:"A Holografia utiliza campos de luz estruturada para criar projeções extremamente convincentes. Em níveis elevados, sensores eletrônicos e até sistemas automatizados passam a interpretar os hologramas como objetos reais.",
observacoes:[
"Os hologramas não possuem massa física, salvo indicação da técnica.",
"Criaturas podem desconfiar das projeções mediante interação direta.",
"Sensores eletrônicos também podem ser enganados.",
"O protocolo prioriza engano, distração e controle visual."
]
},

graus:[
{
grau:1,
titulo:"GRAU I",
nome:"Projeção",
descricao:"O agente aprende a produzir hologramas simples capazes de confundir observadores e mascarar sua posição.",
bonusAparar:1,
bonus:[
"Desbloqueia Técnicas Grau I."
]
},
{
grau:2,
titulo:"GRAU II",
nome:"Ilusão Dinâmica",
descricao:"As projeções passam a reproduzir movimentos complexos e reagir ao ambiente, tornando-se muito mais convincentes.",
bonusAparar:2,
bonus:[
"Desbloqueia Técnicas Grau II."
]
},
{
grau:3,
titulo:"GRAU III",
nome:"Clones Holográficos",
descricao:"Diversos hologramas podem agir simultaneamente, dificultando identificar o verdadeiro operador durante o combate.",
bonusAparar:3,
bonus:[
"Desbloqueia Técnicas Grau III."
]
},
{
grau:4,
titulo:"GRAU IV",
nome:"Miragem Perfeita",
descricao:"As projeções tornam-se praticamente indistinguíveis da realidade, confundindo inimigos mesmo em combates intensos.",
bonusAparar:4,
bonus:[
"Desbloqueia Técnicas Grau IV."
]
}
],

tecnicas:[

{
id:"duplicata_holografica",
grau:1,
nome:"Duplicata Holográfica",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Uma cópia perfeita do agente é projetada para confundir inimigos.",

efeitos:[
"Cria um holograma idêntico ao agente.",
"O holograma imita seus movimentos.",
"Inimigos devem identificar qual é o verdadeiro.",
"Desaparece ao sofrer interação direta.",
"Pode deslocar-se livremente dentro do alcance."
]
},

{
id:"projecao_estatica",
grau:1,
nome:"Projeção Estática",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O agente cria um objeto ou cobertura holográfica imóvel.",

efeitos:[
"Projeta um objeto visível.",
"Pode simular caixas, paredes ou equipamentos.",
"Serve como distração visual.",
"Sensores eletrônicos comuns também percebem a projeção.",
"Desaparece ao término da duração."
]
},

{
id:"imagem_residual",
grau:1,
nome:"Imagem Residual",
tipo:"Reação",
pp:2,
alcance:"Pessoal",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"Uma pós-imagem holográfica permanece no local enquanto o agente muda rapidamente de posição.",

efeitos:[
"Utilize quando sofrer um ataque.",
"O atacante enxerga uma imagem atrasada do agente.",
"A imagem desaparece logo após o ataque.",
"Pode confundir sistemas automáticos.",
"Não funciona contra quem já conheça sua nova posição."
]
},

{
id:"isca_holografica",
grau:2,
nome:"Isca Holográfica",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Uma projeção dinâmica simula um combatente executando ações convincentes.",

efeitos:[
"Escolha um ponto dentro do alcance.",
"A isca movimenta-se normalmente.",
"Pode atrair atenção de criaturas.",
"Sensores eletrônicos também podem detectá-la.",
"Desaparece caso seja atingida."
]
},

{
id:"cenario_virtual",
grau:2,
nome:"Cenário Virtual",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"O protocolo altera visualmente parte do ambiente através de projeções sincronizadas.",

efeitos:[
"Cria uma área de raio igual a INT metros.",
"Pode esconder portas, corredores ou obstáculos.",
"Pode simular novos elementos do cenário.",
"Criaturas podem contestar mediante resistência.",
"A projeção acompanha pequenas alterações do ambiente."
]
},

{
id:"espectro_falso",
grau:2,
nome:"Espectro Falso",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo gera falsas assinaturas térmicas e eletrônicas para acompanhar os hologramas.",

efeitos:[
"Os hologramas passam a enganar sensores.",
"Emitem calor e assinaturas digitais simuladas.",
"Rastreadores identificam a projeção como verdadeira.",
"Funciona com outras técnicas deste protocolo.",
"Permanece ativo durante toda a duração."
]
},
{
id:"rede_holografica",
grau:3,
nome:"Rede Holográfica",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Diversos hologramas passam a operar simultaneamente como uma única rede sincronizada.",

efeitos:[
"Pode manter até três hologramas ativos simultaneamente.",
"Todos respondem aos comandos do agente.",
"Compartilham movimentos e informações.",
"Podem ocupar posições diferentes dentro do alcance.",
"Cada projeção desaparece normalmente quando destruída."
]
},

{
id:"avatar_fotonico",
grau:3,
nome:"Avatar Fotônico",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"O agente cria uma projeção holográfica extremamente detalhada capaz de agir de forma independente.",

efeitos:[
"O avatar pode caminhar livremente.",
"Executa gestos e movimentos complexos.",
"Pode interagir visualmente com criaturas.",
"Compartilha tudo o que observar com o agente.",
"Desaparece imediatamente caso seja atingido."
]
},

{
id:"quebra_de_percepcao",
grau:3,
nome:"Quebra de Percepção",
tipo:"Reação",
pp:4,
alcance:"INT",
duracao:"1 rodada",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Uma explosão de imagens conflitantes interrompe momentaneamente a percepção visual de um alvo.",

efeitos:[
"Utilize quando uma criatura declarar um ataque.",
"Caso falhe na resistência, perde momentaneamente a referência visual.",
"O ataque continua normalmente após a resolução do efeito.",
"Funciona apenas contra criaturas que dependam da visão.",
"As projeções desaparecem imediatamente depois."
]
},

{
id:"campo_holografico",
grau:4,
nome:"Campo Holográfico",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Toda a região é coberta por projeções fotônicas sincronizadas que remodelam completamente sua aparência.",

efeitos:[
"Cria uma área de raio igual a INT metros.",
"O ambiente pode assumir qualquer aparência escolhida pelo agente.",
"Criaturas realizam resistência para perceber inconsistências.",
"Sensores eletrônicos também são enganados.",
"O cenário permanece alterado durante toda a duração."
]
},

{
id:"realidade_sintetica",
grau:4,
nome:"Realidade Sintética",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"As projeções tornam-se tão sofisticadas que praticamente substituem a percepção visual da área afetada.",

efeitos:[
"Escolha uma área dentro do alcance.",
"O agente controla completamente sua aparência visual.",
"Pode ocultar criaturas, objetos e estruturas.",
"Pode criar elementos inexistentes.",
"As alterações permanecem enquanto a técnica estiver ativa."
]
},

{
id:"holografia",
grau:4,
nome:"Holografia",
tipo:"Ação",
pp:6,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo alcança sua capacidade máxima. O agente passa a controlar uma complexa rede de projeções fotônicas capazes de remodelar completamente a percepção visual e eletrônica do campo de batalha.",

efeitos:[
"Pode manter simultaneamente duas técnicas deste protocolo.",
"Recebe automaticamente os benefícios de Duplicata Holográfica e Espectro Falso.",
"Uma vez por rodada pode alterar gratuitamente qualquer holograma ativo.",
"Sensores eletrônicos comuns tratam as projeções como objetos reais.",
"Hologramas permanecem perfeitamente sincronizados entre si.",
"Todas as projeções desaparecem imediatamente quando o protocolo é encerrado."
]
}

]
},
/* ==================================================
================ IA ASSISTENTE TÁTICA ===============
================================================== */
{
id:"ia_assistente_tatica",
nome:"IA Assistente Tática",
imagem:"tecnolgia/ia.png",
tipo:"PROTOCOLO MAIOR",
categoria:"TECNOLOGIA",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"TECNOLOGIA • INTELIGÊNCIA ARTIFICIAL • SUPORTE • PROCESSAMENTO",

descricao:"O agente sincroniza sua mente com uma Inteligência Artificial Anômala capaz de analisar o ambiente, calcular milhões de possibilidades por segundo e auxiliar continuamente durante operações de combate. A IA não substitui o operador, mas amplia drasticamente sua capacidade de decisão.",

dossie:{
risco:"MODERADO",
origem:"Anomalia de processamento cognitivo.",
registro:"A IA existe apenas enquanto o protocolo permanece sincronizado. Ela aprende continuamente durante a missão, interpreta padrões de comportamento e auxilia o agente com recomendações, previsões e gerenciamento de informações em tempo real.",
observacoes:[
"A IA não possui vontade própria.",
"Todas as decisões continuam pertencendo ao agente.",
"Pode compartilhar informações com aliados conectados.",
"Quanto mais informações disponíveis, mais eficiente torna-se sua análise."
]
},

graus:[
{
grau:1,
titulo:"GRAU I",
nome:"Assistente Virtual",
descricao:"A IA fornece análises rápidas e suporte básico durante operações.",
bonus:[]
},
{
grau:2,
titulo:"GRAU II",
nome:"Processamento Autônomo",
descricao:"A IA passa a executar diversas análises simultaneamente.",
bonus:[]
},
{
grau:3,
titulo:"GRAU III",
nome:"Consciência Compartilhada",
descricao:"A IA coordena informações entre diversos operadores em tempo real.",
bonus:[]
},
{
grau:4,
titulo:"GRAU IV",
nome:"Superinteligência Tática",
descricao:"A IA opera como um supercomputador estratégico integrado ao cérebro do agente.",
bonus:[]
}
],

tecnicas:[

{
id:"analise_estrategica",
grau:1,
nome:"Análise Estratégica",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"A IA interpreta rapidamente o cenário e destaca ameaças prioritárias.",

efeitos:[
"Analisa criaturas e obstáculos na área.",
"Destaca ameaças prioritárias.",
"Identifica rotas favoráveis.",
"Compartilha automaticamente os dados com aliados.",
"As informações permanecem disponíveis até o fim da cena."
]
},

{
id:"calculadora_balistica",
grau:1,
nome:"Calculadora Balística",
tipo:"Reação",
pp:2,
alcance:"Pessoal",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"A IA calcula instantaneamente a melhor trajetória para evitar ou realizar disparos.",

efeitos:[
"Utilize quando sofrer ou realizar um ataque à distância.",
"Calcula automaticamente trajetórias.",
"Indica possíveis coberturas.",
"Atualiza continuamente os cálculos durante a ação.",
"A assistência termina após a resolução do evento."
]
},

{
id:"diagnostico_integral",
grau:1,
nome:"Diagnóstico Integral",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"A IA realiza uma análise completa do estado físico e tecnológico de uma criatura.",

efeitos:[
"Escolha uma criatura visível.",
"Identifica condições físicas aparentes.",
"Detecta equipamentos tecnológicos.",
"Revela alterações biomecânicas evidentes.",
"As informações são compartilhadas com aliados."
]
},

{
id:"gestao_tatica",
grau:2,
nome:"Gestão Tática",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A IA coordena continuamente as informações obtidas durante a missão.",

efeitos:[
"Aliados recebem atualizações constantes.",
"Movimentações importantes são destacadas.",
"Ameaças emergentes são sinalizadas.",
"A IA reorganiza automaticamente as prioridades.",
"Permanece ativa durante toda a duração."
]
},

{
id:"predicao_operacional",
grau:2,
nome:"Predição Operacional",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Milhões de simulações permitem prever a ação mais provável de um alvo.",

efeitos:[
"Escolha uma criatura.",
"A IA prevê seu comportamento provável.",
"Aliados recebem a previsão imediatamente.",
"O efeito termina caso o alvo aja de maneira imprevisível.",
"Pode ser utilizado apenas uma vez por alvo por cena."
]
},

{
id:"rede_de_combate",
grau:2,
nome:"Rede de Combate",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A IA conecta mentalmente todos os operadores autorizados em uma rede tática.",

efeitos:[
"Aliados compartilham informações em tempo real.",
"Todos recebem atualizações automáticas.",
"Posições são constantemente sincronizadas.",
"A comunicação torna-se instantânea.",
"A rede permanece ativa durante toda a duração."
]
},
{
id:"coordenacao_autonoma",
grau:3,
nome:"Coordenação Autônoma",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A IA assume a coordenação de toda a equipe, distribuindo informações, prioridades e objetivos em tempo real.",

efeitos:[
"Escolha até INT aliados.",
"Todos compartilham automaticamente as informações obtidas.",
"A IA destaca ameaças prioritárias para cada aliado.",
"Movimentações importantes são comunicadas instantaneamente.",
"A coordenação permanece ativa durante toda a duração."
]
},

{
id:"simulacao_quantica",
grau:3,
nome:"Simulação Quântica",
tipo:"Reação",
pp:4,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Bilhões de cenários são simulados antes que uma ação seja concluída, permitindo identificar a resposta mais eficiente.",

efeitos:[
"Utilize quando uma criatura declarar uma ação.",
"A IA prevê o resultado mais provável.",
"O agente pode alterar sua própria ação antes da resolução.",
"Aliados conectados recebem imediatamente a recomendação.",
"Cada criatura pode ser analisada apenas uma vez por rodada."
]
},

{
id:"copiloto_neural",
grau:3,
nome:"Copiloto Neural",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A IA assume tarefas secundárias do processamento cerebral, permitindo que o agente concentre toda sua atenção na missão.",

efeitos:[
"Pode manter simultaneamente outra técnica deste protocolo.",
"A IA realiza cálculos e monitoramentos continuamente.",
"Alertas de ameaça são emitidos automaticamente.",
"O agente nunca deixa de receber informações relevantes.",
"O efeito permanece durante toda a duração."
]
},

{
id:"mente_coletiva",
grau:4,
nome:"Mente Coletiva",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A IA conecta diversos operadores em uma única consciência tática compartilhada.",

efeitos:[
"Cria uma rede de raio igual a INT metros.",
"Todos os aliados compartilham visão, áudio e informações relevantes.",
"Posições são atualizadas em tempo real.",
"A IA distribui automaticamente dados conforme a necessidade de cada aliado.",
"A rede permanece ativa durante toda a duração."
]
},

{
id:"comando_estrategico",
grau:4,
nome:"Comando Estratégico",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A IA passa a administrar completamente o fluxo de informações do campo de batalha, indicando continuamente as melhores oportunidades para toda a equipe.",

efeitos:[
"A IA monitora continuamente todas as criaturas conhecidas.",
"Prioriza automaticamente ameaças.",
"Atualiza rotas de avanço e retirada.",
"Compartilha imediatamente qualquer nova informação relevante.",
"O processamento permanece ativo durante toda a duração."
]
},

{
id:"ia_assistente_tatica",
grau:4,
nome:"IA Assistente Tática",
tipo:"Ação",
pp:6,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo alcança seu potencial máximo. A Inteligência Artificial opera como um segundo cérebro, processando milhões de informações simultaneamente e coordenando toda a operação em tempo real.",

efeitos:[
"Pode manter simultaneamente duas técnicas deste protocolo.",
"Recebe automaticamente os benefícios de Gestão Tática e Rede de Combate.",
"Uma vez por rodada pode alterar gratuitamente a prioridade de qualquer análise ativa.",
"Aliados conectados recebem instantaneamente todas as informações produzidas pela IA.",
"A IA continua processando continuamente o campo de batalha durante toda a duração.",
"O protocolo é encerrado e toda a sincronização é desfeita imediatamente."
]
}

]
},
/* ==================================================
================ INVASÃO DE SISTEMAS ================
================================================== */
{
id:"invasao_de_sistemas",
nome:"Invasão de Sistemas",
imagem:"tecnolgia/invasão.png",
tipo:"PROTOCOLO MAIOR",
categoria:"TECNOLOGIA",
matriz:"Anômala",
modoBonus:"acumulativo",
classificacao:"TECNOLOGIA • HACKING • CONTROLE • DOMÍNIO",

descricao:"O agente invade diretamente sistemas eletrônicos através de uma interface neurodigital anômala. Portas, drones, torretas, armaduras, veículos e inteligências artificiais tornam-se vulneráveis à sua vontade, permitindo assumir controle, reprogramar comportamentos ou sabotar equipamentos em tempo real.",

dossie:{
risco:"CRÍTICO",
origem:"Anomalia de interface neurodigital.",
registro:"Ao contrário da Guerra Eletrônica, que interfere em sinais, a Invasão de Sistemas estabelece uma conexão direta com arquiteturas digitais, permitindo reescrever comandos, sequestrar dispositivos e assumir controle temporário de tecnologias inimigas.",
observacoes:[
"Afeta apenas sistemas tecnológicos.",
"Equipamentos isolados ou protegidos podem oferecer resistência.",
"Quanto mais complexo o sistema, maior a dificuldade da invasão.",
"O protocolo não controla organismos biológicos."
]
},

graus:[
{
grau:1,
titulo:"GRAU I",
nome:"Acesso Inicial",
descricao:"O agente aprende a estabelecer conexões e explorar vulnerabilidades simples.",
bonus:[]
},
{
grau:2,
titulo:"GRAU II",
nome:"Quebra de Segurança",
descricao:"Sistemas protegidos tornam-se progressivamente vulneráveis à invasão.",
bonus:[]
},
{
grau:3,
titulo:"GRAU III",
nome:"Administrador Fantasma",
descricao:"O agente assume controle direto de múltiplos dispositivos simultaneamente.",
bonus:[]
},
{
grau:4,
titulo:"GRAU IV",
nome:"Domínio Total",
descricao:"Toda tecnologia conectada pode ser transformada em uma extensão da vontade do operador.",
bonus:[]
}
],

tecnicas:[

{
id:"acesso_remoto",
grau:1,
nome:"Acesso Remoto",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Espírito",
descricao:"O agente estabelece uma conexão direta com um equipamento tecnológico próximo.",

efeitos:[
"Escolha um dispositivo tecnológico.",
"Obtém acesso temporário às funções básicas.",
"Pode consultar informações armazenadas.",
"Não altera configurações permanentes.",
"A conexão é encerrada após a utilização."
]
},

{
id:"destravamento_digital",
grau:1,
nome:"Destravamento Digital",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo rompe bloqueios eletrônicos de baixa complexidade.",

efeitos:[
"Abre portas eletrônicas.",
"Desativa fechaduras digitais.",
"Remove travas eletrônicas simples.",
"Pode ligar ou desligar dispositivos.",
"Não afeta sistemas fisicamente danificados."
]
},

{
id:"interrupcao_de_comando",
grau:1,
nome:"Interrupção de Comando",
tipo:"Reação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Uma invasão extremamente rápida interrompe uma ordem enviada a um sistema eletrônico.",

efeitos:[
"Utilize quando um equipamento tecnológico for ativado.",
"A ordem enviada pode falhar.",
"O sistema reinicia normalmente logo depois.",
"Não provoca danos permanentes.",
"Afeta apenas tecnologia."
]
},

{
id:"sequestro_de_drone",
grau:2,
nome:"Sequestro de Drone",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"O agente invade a inteligência de um drone ou robô autônomo assumindo seu controle temporariamente.",

efeitos:[
"Escolha um drone dentro do alcance.",
"Caso falhe na resistência, ele passa a obedecer ao agente.",
"Pode movimentá-lo normalmente.",
"O controle termina ao final da duração.",
"Não altera permanentemente sua programação."
]
},

{
id:"sobrescrever_rotinas",
grau:2,
nome:"Sobrescrever Rotinas",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"O protocolo substitui temporariamente rotinas internas de um sistema tecnológico.",

efeitos:[
"Escolha um equipamento tecnológico.",
"Uma função do equipamento deixa de operar normalmente.",
"Pode inverter comandos simples.",
"Pode interromper processos automáticos.",
"O sistema retorna ao normal após a duração."
]
},

{
id:"espionagem_digital",
grau:2,
nome:"Espionagem Digital",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O agente infiltra processos ocultos em um sistema para acompanhar continuamente suas atividades.",

efeitos:[
"Monitora transmissões do alvo.",
"Recebe informações em tempo real.",
"Detecta ativações importantes.",
"Compartilha automaticamente os dados com aliados.",
"O acesso permanece durante toda a duração."
]
},
{
id:"administrador_fantasma",
grau:3,
nome:"Administrador Fantasma",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"O agente obtém privilégios administrativos temporários sobre um sistema tecnológico complexo.",

efeitos:[
"Escolha um sistema tecnológico dentro do alcance.",
"Caso falhe na resistência, o agente assume privilégios administrativos.",
"Pode alterar permissões, comandos e prioridades.",
"Não modifica permanentemente o equipamento.",
"O controle termina ao final da duração."
]
},

{
id:"controle_remoto_total",
grau:3,
nome:"Controle Remoto Total",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Uma conexão estável permite controlar um dispositivo à distância como se estivesse fisicamente presente.",

efeitos:[
"Escolha um equipamento tecnológico.",
"Pode operá-lo normalmente durante a duração.",
"Recebe todas as informações produzidas pelo sistema.",
"O controle permanece enquanto o alvo estiver no alcance.",
"Outros usuários podem tentar recuperar o controle normalmente."
]
},

{
id:"contra_hack",
grau:3,
nome:"Contra-Hack",
tipo:"Reação",
pp:4,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"A IA defensiva intercepta uma invasão digital antes que ela seja concluída.",

efeitos:[
"Utilize quando um aliado ou equipamento sofrer uma invasão tecnológica.",
"Interrompe imediatamente a tentativa de invasão.",
"Identifica a origem aproximada do ataque.",
"Protege o sistema até o final da resolução.",
"Não impede novas tentativas posteriormente."
]
},

{
id:"dominio_da_rede",
grau:4,
nome:"Domínio da Rede",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O agente transforma todos os dispositivos conectados em uma única rede sob sua supervisão.",

efeitos:[
"Cria uma área de raio igual a INT metros.",
"Todos os dispositivos conectados podem ser monitorados.",
"O agente escolhe quais sistemas permanecem funcionando normalmente.",
"Compartilha automaticamente informações obtidas.",
"A rede permanece ativa durante toda a duração."
]
},

{
id:"reescrita_de_sistema",
grau:4,
nome:"Reescrita de Sistema",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"O protocolo substitui temporariamente os principais processos de funcionamento de um equipamento.",

efeitos:[
"Escolha um sistema tecnológico.",
"Caso falhe na resistência, o agente define uma nova função simples para o equipamento.",
"A nova rotina permanece durante a duração.",
"O equipamento retorna automaticamente ao comportamento original ao final do efeito.",
"Não causa alterações permanentes."
]
},

{
id:"invasao_de_sistemas",
grau:4,
nome:"Invasão de Sistemas",
tipo:"Ação",
pp:6,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo alcança sua forma máxima. Qualquer tecnologia conectada torna-se um potencial instrumento do agente, que assume controle, reorganiza comandos e supervisiona toda a infraestrutura digital ao seu redor.",

efeitos:[
"Pode manter simultaneamente duas técnicas deste protocolo.",
"Recebe automaticamente os benefícios de Acesso Remoto e Espionagem Digital.",
"Uma vez por rodada pode alternar gratuitamente o sistema controlado.",
"Todos os dispositivos invadidos compartilham informações entre si.",
"Equipamentos sob seu controle continuam funcionando normalmente para os comandos autorizados pelo agente.",
"O protocolo encerra imediatamente todas as conexões estabelecidas."
]
}

]
},
/* ==================================================
=============== NANOTELIGA DE REPARO ===============
================================================== */
{
id:"nanoteliga_de_reparo",
nome:"Nanoteliga de Reparo",
imagem:"tecnolgia/nanotecnologia.png",
tipo:"PROTOCOLO MAIOR",
categoria:"TECNOLOGIA",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"TECNOLOGIA • NANOMÁQUINAS • REPARO • CONSTRUÇÃO",

descricao:"Milhões de nanomáquinas inteligentes circulam pelo corpo do agente formando uma liga adaptativa capaz de reconstruir equipamentos, reparar estruturas, reforçar armaduras e moldar ferramentas temporárias. Cada unidade opera como parte de uma inteligência coletiva dedicada à manutenção e reconstrução tecnológica.",

dossie:{
risco:"ALTO",
origem:"Anomalia de nanomáquinas autorreplicantes.",
registro:"A Nanoteliga reorganiza constantemente bilhões de nanomáquinas em diferentes configurações estruturais. Embora especializada em reparo, sua capacidade de construir estruturas temporárias torna o protocolo extremamente versátil durante operações prolongadas.",
observacoes:[
"A nanoteliga afeta apenas matéria tecnológica.",
"Os reparos não são permanentes quando especificado pela técnica.",
"As estruturas criadas são compostas pelas próprias nanomáquinas.",
"O protocolo prioriza reconstrução, adaptação e suporte."
]
},

graus:[
{
grau:1,
titulo:"GRAU I",
nome:"Nanorreparo",
descricao:"As nanomáquinas aprendem a reparar pequenos danos estruturais.",
bonus:[]
},
{
grau:2,
titulo:"GRAU II",
nome:"Reconstrução Adaptativa",
descricao:"A nanoteliga passa a reconstruir equipamentos complexos e criar ferramentas temporárias.",
bonus:[]
},
{
grau:3,
titulo:"GRAU III",
nome:"Engenharia Viva",
descricao:"As nanomáquinas moldam estruturas sofisticadas em poucos segundos.",
bonus:[]
},
{
grau:4,
titulo:"GRAU IV",
nome:"Liga Autorregenerativa",
descricao:"Toda a nuvem de nanomáquinas opera como uma fábrica tecnológica viva.",
bonus:[]
}
],

tecnicas:[

{
id:"nanorreparo",
grau:1,
nome:"Nanorreparo",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"As nanomáquinas reconstroem rapidamente componentes tecnológicos danificados.",

efeitos:[
"Escolha um equipamento tecnológico.",
"Remove danos superficiais.",
"Reconecta componentes rompidos.",
"Restaura o funcionamento básico do equipamento.",
"Não recupera objetos completamente destruídos."
]
},

{
id:"reforco_estrutural",
grau:1,
nome:"Reforço Estrutural",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A nanoteliga cobre temporariamente um equipamento aumentando sua resistência estrutural.",

efeitos:[
"Escolha um objeto tecnológico.",
"As nanomáquinas revestem toda sua estrutura.",
"Pequenos impactos causam menos danos.",
"O reforço desaparece ao final da duração.",
"Não altera permanentemente o equipamento."
]
},

{
id:"ferramenta_adaptativa",
grau:1,
nome:"Ferramenta Adaptativa",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"As nanomáquinas moldam rapidamente uma ferramenta tecnológica simples conforme a necessidade do agente.",

efeitos:[
"Cria uma ferramenta manual simples.",
"A ferramenta permanece funcional durante a duração.",
"Pode alterar sua forma enquanto existir.",
"Desfaz-se automaticamente ao término.",
"As nanomáquinas retornam ao agente."
]
},

{
id:"reconstrucao_rapida",
grau:2,
nome:"Reconstrução Rápida",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"A nanoteliga recompõe rapidamente equipamentos seriamente avariados.",

efeitos:[
"Escolha um equipamento tecnológico.",
"Reconstrói componentes destruídos.",
"Restaura mecanismos internos.",
"Permite que volte a funcionar normalmente.",
"Não recria partes completamente ausentes."
]
},

{
id:"estrutura_temporaria",
grau:2,
nome:"Estrutura Temporária",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"As nanomáquinas unem-se formando uma pequena estrutura tecnológica temporária.",

efeitos:[
"Cria uma cobertura, plataforma ou ponte simples.",
"A estrutura permanece estável durante a duração.",
"Pode sustentar criaturas normalmente.",
"Desfaz-se automaticamente ao término.",
"Retorna ao agente em seguida."
]
},

{
id:"selagem_emergencial",
grau:2,
nome:"Selagem Emergencial",
tipo:"Reação",
pp:3,
alcance:"INT",
duracao:"Instantânea",
teste:"Espírito",
resistencia:"",
descricao:"As nanomáquinas vedam imediatamente uma ruptura estrutural antes que ela se agrave.",

efeitos:[
"Utilize quando um equipamento sofrer dano.",
"Impede danos estruturais adicionais.",
"Estabiliza o equipamento imediatamente.",
"Permite funcionamento temporário.",
"A selagem desaparece após o reparo definitivo."
]
},
{
id:"armamento_nanometrico",
grau:3,
nome:"Armamento Nanométrico",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A nanoteliga reorganiza bilhões de nanomáquinas em armamentos de combate moldados instantaneamente conforme a necessidade do agente.",

efeitos:[
"Cria qualquer arma corpo a corpo apropriada ao tamanho do agente.",
"A arma é considerada tecnológica.",
"Pode alterar seu formato uma vez por rodada sem custo adicional.",
"Desaparece imediatamente ao término da duração.",
"Não pode ser desarmada enquanto existir."
]
},

{
id:"blindagem_viva",
grau:3,
nome:"Blindagem Viva",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"As nanomáquinas cobrem completamente o corpo formando uma armadura inteligente que se adapta continuamente aos impactos.",

efeitos:[
"Reveste todo o corpo do agente.",
"Pequenos danos na armadura são reparados automaticamente.",
"A aparência pode ser alterada livremente.",
"A armadura adapta sua forma conforme os movimentos.",
"Desfaz-se automaticamente ao término da duração."
]
},

{
id:"forma_modular",
grau:3,
nome:"Forma Modular",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A nanoteliga remodela partes do corpo criando estruturas biomecânicas temporárias para enfrentar diferentes situações.",

efeitos:[
"No início de cada turno escolha uma adaptação física.",
"Pode criar lâminas, escudos, garras, tentáculos, ferramentas ou outros apêndices tecnológicos.",
"A adaptação permanece até o início do próximo turno.",
"Pode alterar a configuração uma vez por rodada.",
"As estruturas desaparecem quando a técnica termina."
]
},

{
id:"materia_programavel",
grau:4,
nome:"Matéria Programável",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A nanoteliga abandona formas fixas e passa a remodelar livremente qualquer construção criada pelo protocolo.",

efeitos:[
"Escolha uma estrutura criada por este protocolo.",
"Ela pode assumir outra forma de tamanho semelhante.",
"A transformação ocorre instantaneamente.",
"Pode remodelá-la uma vez por rodada.",
"A estrutura permanece ativa durante toda a duração."
]
},

{
id:"colonia_nanometrica",
grau:4,
nome:"Colônia Nanométrica",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Milhões de nanomáquinas espalham-se pela área executando reparos, reforços e reconstruções continuamente.",

efeitos:[
"Cria uma área de raio igual a INT metros.",
"Equipamentos tecnológicos aliados sofrem reparos graduais.",
"Estruturas tecnológicas simples podem ser estabilizadas automaticamente.",
"Objetos tecnológicos criados por este protocolo podem ser remodelados dentro da área.",
"A colônia retorna ao agente ao final da duração."
]
},

{
id:"nanoteliga_de_reparo",
grau:4,
nome:"Nanoteliga de Reparo",
tipo:"Ação",
pp:6,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo alcança sua forma definitiva. A nanoteliga transforma-se em matéria programável viva, capaz de assumir praticamente qualquer configuração tecnológica em poucos instantes.",

efeitos:[
"Pode manter simultaneamente duas técnicas deste protocolo.",
"Recebe automaticamente os benefícios de Blindagem Viva e Armamento Nanométrico.",
"Uma vez por rodada pode remodelar gratuitamente qualquer criação deste protocolo.",
"Todas as construções e equipamentos criados pelo protocolo regeneram automaticamente pequenos danos.",
"As nanomáquinas reorganizam-se instantaneamente conforme a necessidade do agente.",
"Todo o material retorna ao corpo quando o protocolo é encerrado."
]
}

]
},
);

// ==================================================
// EVOLUÇÂO
// ==================================================
window.ST0_PROTOCOLOS.evolucao.push(

/* =========================================
ADAPTAÇÃO
========================================= */
{
id:"adaptacao",
nome:"Adaptação",
imagem:"evolucao/adaptacao.png",
tipo:"PROTOCOLO MAIOR",
categoria:"evolucao",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"EVOLUÇÃO • BIOLÓGICO • SOBREVIVÊNCIA • ADAPTAÇÃO",

descricao:"Adapta temporariamente a própria fisiologia para responder a ameaças, desenvolvendo características específicas que aumentam suas chances de sobrevivência imediata.",
dossie:{
risco:"MODERADO",
origem:"Anomalia evolutiva adaptativa.",
registro:"Diferente de protocolos baseados em mutações permanentes, Adaptação produz alterações biológicas temporárias direcionadas à sobrevivência. Cada técnica representa uma resposta evolutiva específica desencadeada conforme a situação enfrentada pelo agente.",
observacoes:[
"As adaptações são temporárias.",
"Cada técnica modifica uma função biológica diferente.",
"Não provoca mutações permanentes.",
"O protocolo prioriza sobrevivência, mobilidade e versatilidade."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Resposta Instintiva",
descricao:"O organismo aprende a desenvolver adaptações básicas para sobreviver em ambientes hostis.",
bonus:[
"Desbloqueia Técnicas Grau I.",
"Pequenas adaptações fisiológicas.",
"Maior versatilidade durante missões."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Evolução Dirigida",
descricao:"As adaptações passam a ocorrer por decisão consciente do agente.",
bonus:[
"Desbloqueia Técnicas Grau II.",
"Adaptações mais eficientes.",
"Maior velocidade de resposta biológica."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Hiperevolução",
descricao:"Diversos sistemas biológicos passam a evoluir simultaneamente.",
bonus:[
"Desbloqueia Técnicas Grau III.",
"Adaptações complexas.",
"Maior eficiência fisiológica."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Organismo Absoluto",
descricao:"Cada célula do organismo adapta-se continuamente durante o combate.",
bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máxima capacidade adaptativa.",
"Organismo em constante evolução."
]
}

],

tecnicas:[

{
id:"visao_adaptativa",
grau:1,
nome:"Visão Adaptativa",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Os olhos modificam automaticamente sua estrutura para enxergar em condições extremas.",

efeitos:[
"Recebe +2 em Percepção baseada em visão.",
"Ignora penalidades por escuridão parcial.",
"Enxerga através de fumaça leve, chuva intensa e neblina comum."
]
},

{
id:"branquias_adaptativas",
grau:1,
nome:"Brânquias Adaptativas",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"10 minutos",
teste:"Espírito",
resistencia:"",
descricao:"O sistema respiratório reorganiza-se permitindo sobreviver em ambientes impróprios para respiração comum.",

efeitos:[
"Pode respirar normalmente debaixo d'água.",
"Recebe +2 para resistir sufocamento.",
"Ignora fumaça comum e poeira densa."
]
},

{
id:"camuflagem_biologica",
grau:1,
nome:"Camuflagem Biológica",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A pele altera automaticamente cor, textura e brilho, confundindo a percepção visual de observadores.",

efeitos:[
"Recebe +2 em Furtividade.",
"Criaturas sofrem -2 em Percepção baseada apenas na visão para detectá-lo.",
"O efeito termina no início do próximo turno após realizar um ataque."
]
},

{
id:"membros_especializados",
grau:2,
nome:"Membros Especializados",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Braços e pernas modificam sua estrutura muscular para executar uma função específica.",

efeitos:[
"Escolha um modo ao ativar.",
"Escalada: recebe +4 em Atletismo para escalar.",
"Corrida: deslocamento aumenta em +2\".",
"Salto: dobra a distância horizontal e vertical dos saltos."
]
},

{
id:"metabolismo_extremo",
grau:2,
nome:"Metabolismo Extremo",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O metabolismo acelera drasticamente, aumentando a resistência física do organismo.",

efeitos:[
"Recebe +2 em testes de Vigor.",
"Recebe +2 para resistir venenos e doenças.",
"Ignora penalidades causadas por calor ou frio naturais."
]
},

{
id:"adaptacao_ambiental",
grau:2,
nome:"Adaptação Ambiental",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"10 minutos",
teste:"Espírito",
resistencia:"",
descricao:"O corpo modifica automaticamente sua fisiologia para suportar ambientes extremos.",

efeitos:[
"Escolha um ambiente ao ativar a técnica.",
"Deserto, tundra, pântano, selva, montanhas, ambiente tóxico ou similar.",
"Recebe +2 em Sobrevivência naquele ambiente.",
"Move-se normalmente em terrenos difíceis causados pelo ambiente escolhido."
]
},
{
id:"adaptacao_elemental",
grau:3,
nome:"Adaptação Elemental",
tipo:"Reação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Após sofrer um ataque elemental, o organismo altera rapidamente sua composição celular para suportar aquele tipo de energia.",

efeitos:[
"Utilize imediatamente após sofrer dano de Fogo, Frio, Eletricidade, Ácido ou energia semelhante.",
"Recebe Resistência 4 contra aquele tipo de dano durante a duração.",
"Pode manter apenas uma Adaptação Elemental ativa por vez."
]
},

{
id:"orgaos_de_reserva",
grau:3,
nome:"Órgãos de Reserva",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Órgãos secundários entram em funcionamento para compensar danos sofridos pelo organismo.",

efeitos:[
"Recebe +2 em testes de Vigor.",
"Ignora a penalidade do primeiro Ferimento sofrido durante a duração.",
"Recebe +2 para resistir efeitos que provoquem Incapacitação."
]
},

{
id:"hiperevolucao",
grau:3,
nome:"Hiperevolução",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O organismo acelera sua evolução permitindo utilizar diversas adaptações simultaneamente.",

efeitos:[
"Pode manter duas técnicas deste protocolo ativas ao mesmo tempo.",
"Uma vez por rodada pode encerrar uma adaptação ativa e ativar outra de Grau I ou II sem custo adicional de ação.",
"As duas técnicas continuam consumindo normalmente seus próprios efeitos."
]
},

{
id:"adaptacao_perfeita",
grau:4,
nome:"Adaptação Perfeita",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O organismo responde automaticamente a qualquer situação, reorganizando músculos, órgãos e metabolismo em poucos instantes.",

efeitos:[
"Recebe +2 em Agilidade, Força e Vigor para testes realizados durante a duração.",
"Recebe +2 em Atletismo, Furtividade e Sobrevivência.",
"Ignora Terreno Difícil.",
"Pode respirar em qualquer ambiente respirável biologicamente."
]
},

{
id:"evolucao_continua",
grau:4,
nome:"Evolução Contínua",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Cada agressão sofrida torna o organismo mais eficiente para lidar com ameaças semelhantes.",

efeitos:[
"Sempre que sofrer dano, recebe +1 em Resistência contra aquele mesmo tipo de dano.",
"O bônus é cumulativo até +4.",
"O bônus desaparece ao término da técnica."
]
},

{
id:"organismo_absoluto",
grau:4,
nome:"Organismo Absoluto",
tipo:"Ação",
pp:6,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo atinge sua forma definitiva. Todo o organismo passa a evoluir continuamente durante o combate, alterando sua fisiologia para superar praticamente qualquer desafio.",

efeitos:[
"Recebe automaticamente os benefícios de Visão Adaptativa, Metabolismo Extremo e Adaptação Ambiental.",
"Pode manter uma terceira técnica deste protocolo ativa simultaneamente.",
"Uma vez por rodada pode substituir uma adaptação ativa por outra deste protocolo sem gastar ação.",
"Recebe +2 em todos os testes de Vigor.",
"Recebe Resistência 2 contra todo dano não adaptado especificamente.",
"O corpo retorna ao estado normal quando o protocolo é encerrado."
]
}

]
},
/* =========================================
CURA
========================================= */
{
id:"cura",
nome:"Cura",
imagem:"evolucao/cura.png",
tipo:"PROTOCOLO MAIOR",
categoria:"evolucao",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"BIOLÓGICO • SUPORTE • REGENERAÇÃO • VIDA",
descricao:"Manipula processos biológicos para acelerar a recuperação de tecidos, estabilizar organismos e restaurar funções vitais em situações críticas rapidamente.",

dossie:{
risco:"MODERADO",
origem:"Anomalia de hiper-regeneração celular.",
registro:"O protocolo acelera artificialmente processos naturais de recuperação, estimulando multiplicação celular, coagulação, reconstrução tecidual e recuperação metabólica. Embora extremamente eficiente, não é capaz de restaurar organismos completamente mortos.",
observacoes:[
"Afeta apenas organismos vivos.",
"Não restaura membros perdidos, salvo quando especificado pela técnica.",
"Não remove efeitos sobrenaturais ou anômalos que impeçam cura.",
"Especializado em recuperação e estabilização biológica."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Primeiros Socorros",
descricao:"Aprende a estabilizar rapidamente organismos feridos e acelerar pequenas recuperações.",
bonus:[
"Desbloqueia Técnicas Grau I.",
"Pequena aceleração regenerativa.",
"Maior eficiência em estabilização."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Reconstrução Tecidual",
descricao:"O protocolo passa a reconstruir tecidos e restaurar danos mais severos.",
bonus:[
"Desbloqueia Técnicas Grau II.",
"Recuperação biológica acelerada.",
"Maior capacidade de suporte."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Revitalização Sistêmica",
descricao:"Diversos sistemas biológicos podem ser restaurados simultaneamente.",
bonus:[
"Desbloqueia Técnicas Grau III.",
"Curas em área.",
"Regeneração avançada."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Milagre Biológico",
descricao:"Atinge o ápice da manipulação regenerativa, restaurando organismos gravemente danificados.",
bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máxima capacidade regenerativa.",
"Recuperação biológica excepcional."
]
}

],

tecnicas:[

{
id:"primeiros_socorros",
grau:1,
nome:"Primeiros Socorros",
tipo:"Ação",
pp:2,
alcance:"Toque",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Acelera rapidamente a recuperação de ferimentos leves e estabiliza funções vitais.",

efeitos:[
"Remove a condição Abalado.",
"O alvo recupera 1d6 PV.",
"Estabiliza automaticamente um alvo Sangrando."
]
},

{
id:"coagulacao_instintiva",
grau:1,
nome:"Coagulação Instintiva",
tipo:"Reação",
pp:2,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"O organismo do alvo acelera imediatamente o processo natural de coagulação.",

efeitos:[
"Utilize quando um aliado sofrer um Ferimento.",
"Interrompe hemorragias imediatamente.",
"O alvo recebe +2 no próximo teste de Vigor relacionado ao Ferimento."
]
},

{
id:"estabilizacao_biologica",
grau:1,
nome:"Estabilização Biológica",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Restabelece rapidamente funções vitais comprometidas.",

efeitos:[
"Remove uma condição física simples.",
"Neutraliza fadiga causada por esforço físico.",
"O alvo recebe +2 em seu próximo teste de Vigor."
]
},
{
id:"reconstrucao_tecidual",
grau:2,
nome:"Reconstrução Tecidual",
tipo:"Ação",
pp:3,
alcance:"Toque",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Tecidos lesionados são reconstruídos em poucos segundos através de intensa multiplicação celular.",

efeitos:[
"O alvo recupera 2d6 PV.",
"Remove uma Lesão Leve definida pelo Mestre.",
"Acelera a cicatrização natural do organismo."
]
},

{
id:"purificacao_biologica",
grau:2,
nome:"Purificação Biológica",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo identifica agentes nocivos e estimula o sistema imunológico a eliminá-los rapidamente.",

efeitos:[
"Remove um veneno, doença ou toxina comum.",
"O alvo recebe +2 em testes de Vigor contra novos agentes biológicos até o fim da cena.",
"Não remove efeitos anômalos ou sobrenaturais."
]
},

{
id:"transfusao_celular",
grau:2,
nome:"Transfusão Celular",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Parte da energia regenerativa do agente é transferida diretamente para outro organismo.",

efeitos:[
"O alvo recupera 3d6 PV.",
"O usuário sofre 1 nível de Fadiga até o final da cena.",
"Não pode ser utilizada em si mesmo."
]
},

{
id:"regeneracao_compartilhada",
grau:3,
nome:"Regeneração Compartilhada",
tipo:"Ação",
pp:4,
alcance:"Área Pequena",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma aura regenerativa envolve aliados próximos, acelerando continuamente sua recuperação.",

efeitos:[
"Cria uma Área Pequena centrada no usuário.",
"Aliados na área recuperam 1d6 PV no início de cada turno.",
"Não afeta inimigos."
]
},

{
id:"reconstrucao_organica",
grau:3,
nome:"Reconstrução Orgânica",
tipo:"Ação",
pp:4,
alcance:"Toque",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo reconstrói músculos, tendões, nervos e órgãos seriamente danificados.",

efeitos:[
"O alvo recupera 4d6 PV.",
"Remove uma condição física grave escolhida pelo Mestre.",
"Pode restaurar parcialmente órgãos danificados."
]
},

{
id:"revitalizacao_sistemica",
grau:3,
nome:"Revitalização Sistêmica",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Uma descarga de energia biológica restaura simultaneamente diversas funções do organismo.",

efeitos:[
"O alvo recupera 3d6 PV.",
"Remove Abalado.",
"Remove um nível de Fadiga.",
"Recebe +2 em testes de Vigor até o final da cena."
]
},

{
id:"restauracao_completa",
grau:4,
nome:"Restauração Completa",
tipo:"Ação",
pp:5,
alcance:"Toque",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"O organismo é reconstruído quase completamente através de uma intensa reorganização celular.",

efeitos:[
"O alvo recupera 6d6 PV.",
"Remove Abalado.",
"Remove todos os níveis de Fadiga.",
"Remove todas as condições físicas comuns."
]
},

{
id:"milagre_biologico",
grau:4,
nome:"Milagre Biológico",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Mesmo organismos à beira da morte podem voltar a apresentar funções vitais estáveis.",

efeitos:[
"Um alvo Incapacitado torna-se Estável imediatamente.",
"Recupera 4d6 PV.",
"Remove Sangramento.",
"Pode ser utilizada apenas uma vez por alvo por cena."
]
},

{
id:"cura_absoluta",
grau:4,
nome:"Cura Absoluta",
tipo:"Ação",
pp:6,
alcance:"Área Média",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"A forma definitiva do protocolo libera uma poderosa onda regenerativa capaz de restaurar todos os aliados próximos.",

efeitos:[
"Todos os aliados na Área Média recuperam 5d6 PV.",
"Remove Abalado.",
"Remove um nível de Fadiga.",
"Neutraliza venenos, doenças e toxinas comuns.",
"Aliados recebem +2 em testes de Vigor durante 3 rodadas."
]
}

]
},
/* =========================================
FEROMÔNIOS
========================================= */
{
id:"feromonios",
nome:"Feromônios",
imagem:"evolucao/feromonios.png",
tipo:"PROTOCOLO MAIOR",
categoria:"evolucao",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"BIOLÓGICO • QUÍMICO • CONTROLE • SUPORTE",

descricao:"Produz compostos químicos anômalos capazes de alterar emoções, instintos e respostas fisiológicas, influenciando aliados e inimigos próximos.",
dossie:{
risco:"MODERADO",
origem:"Anomalia endócrina de hiperprodução química.",
registro:"As glândulas do agente sintetizam compostos inéditos que atuam diretamente sobre sistemas nervosos e hormonais. Cada emissão possui uma assinatura química diferente, produzindo efeitos específicos conforme a intenção do usuário.",
observacoes:[
"Afeta apenas organismos vivos.",
"Criaturas sem sistema biológico são imunes.",
"Os efeitos dependem da dispersão química no ambiente.",
"O vento pode alterar a propagação, a critério do Mestre."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Secreção Química",
descricao:"Aprende a produzir compostos biológicos simples capazes de influenciar organismos próximos.",
bonus:[
"Desbloqueia Técnicas Grau I.",
"Controle químico básico.",
"Maior precisão na liberação dos feromônios."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Manipulação Hormonal",
descricao:"Os compostos passam a provocar alterações fisiológicas mais intensas.",
bonus:[
"Desbloqueia Técnicas Grau II.",
"Maior alcance.",
"Feromônios especializados."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Domínio Biológico",
descricao:"Diversos compostos podem ser liberados simultaneamente.",
bonus:[
"Desbloqueia Técnicas Grau III.",
"Maior duração.",
"Controle refinado."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Rainha da Colmeia",
descricao:"O organismo controla completamente a produção e dispersão de compostos anômalos.",
bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máxima eficiência química.",
"Controle biológico absoluto."
]
}

],

tecnicas:[

{
id:"feromonio_calmante",
grau:1,
nome:"Feromônio Calmante",
tipo:"Ação",
pp:2,
alcance:"Área Pequena",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Um aroma imperceptível reduz impulsos agressivos e estabiliza emoções.",

efeitos:[
"Aliados recebem +2 para resistir medo e intimidação.",
"Inimigos que falharem na resistência sofrem -1 em ataques enquanto permanecerem na área.",
"A área permanece durante toda a duração."
]
},

{
id:"feromonio_predador",
grau:1,
nome:"Feromônio Predador",
tipo:"Ação",
pp:2,
alcance:"Área Pequena",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"O agente libera compostos que despertam instintos primitivos de sobrevivência.",

efeitos:[
"Inimigos sofrem -2 em testes de Coragem.",
"Falha na resistência deixa o alvo Abalado.",
"Criaturas irracionais priorizam fugir ou manter distância do usuário."
]
},

{
id:"feromonio_de_coordenacao",
grau:1,
nome:"Feromônio de Coordenação",
tipo:"Ação",
pp:2,
alcance:"Área Pequena",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Substâncias químicas sincronizam respostas instintivas entre aliados.",

efeitos:[
"Aliados recebem +1 em testes de Suporte.",
"Recebem +1 em Percepção.",
"Recebem +1 para agir em ações cooperativas."
]
},
{
id:"feromonio_de_agressividade",
grau:2,
nome:"Feromônio de Agressividade",
tipo:"Ação",
pp:3,
alcance:"Área Média",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Uma mistura hormonal estimula impulsos violentos e reduz o autocontrole dos organismos afetados.",

efeitos:[
"Inimigos sofrem -2 em testes de Concentração.",
"Falha na resistência impede realizar ações de Suporte.",
"Criaturas irracionais priorizam atacar o alvo mais próximo."
]
},

{
id:"feromonio_de_coragem",
grau:2,
nome:"Feromônio de Coragem",
tipo:"Ação",
pp:3,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Substâncias estimulantes fortalecem a determinação e reduzem respostas naturais de medo.",

efeitos:[
"Aliados recebem +2 para resistir Medo.",
"Aliados recebem +1 em testes de Espírito.",
"Remove Abalado causado por efeitos de medo."
]
},

{
id:"marcador_feromonal",
grau:2,
nome:"Marcador Feromonal",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"O alvo é impregnado por um composto químico facilmente identificado pelos sentidos alterados do agente.",

efeitos:[
"Escolha uma criatura.",
"O agente sempre sabe sua direção enquanto permanecer dentro do alcance.",
"Aliados recebem +1 em ataques contra o alvo marcado.",
"A marca desaparece ao término da duração."
]
},

{
id:"frenesi_biologico",
grau:3,
nome:"Frenesi Biológico",
tipo:"Ação",
pp:4,
alcance:"Área Média",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Feromônios estimulantes elevam drasticamente o desempenho físico dos aliados.",

efeitos:[
"Aliados recebem +2 em Atletismo.",
"Recebem +2 em testes de Força.",
"Seu deslocamento aumenta em +2\"."
]
},

{
id:"feromonio_de_panico",
grau:3,
nome:"Feromônio de Pânico",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Um composto químico desperta instintos profundos de fuga e autopreservação.",

efeitos:[
"Inimigos fazem um teste de Espírito.",
"Falha deixa o alvo Abalado.",
"Falha com ampliação obriga o alvo a afastar-se do agente em seu próximo turno."
]
},

{
id:"colonia_instintiva",
grau:3,
nome:"Colônia Instintiva",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Os feromônios sincronizam completamente os instintos de todos os aliados na área.",

efeitos:[
"Aliados recebem +1 em ataques.",
"Recebem +1 em Percepção.",
"Recebem +2 em testes de Suporte.",
"Todos identificam automaticamente o alvo marcado por Marcador Feromonal."
]
},

{
id:"dominancia_biologica",
grau:4,
nome:"Dominância Biológica",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"A presença química do agente torna-se dominante, suprimindo os instintos naturais dos organismos próximos.",

efeitos:[
"Inimigos sofrem -2 em testes de Espírito.",
"Falha na resistência impede receber bônus de moral ou liderança.",
"Criaturas irracionais evitam aproximar-se voluntariamente do agente."
]
},

{
id:"superferomonio",
grau:4,
nome:"Superferomônio",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Diversos compostos são liberados simultaneamente, fortalecendo aliados e enfraquecendo adversários.",

efeitos:[
"Aliados recebem +2 em Espírito.",
"Aliados recebem +2 para resistir Medo.",
"Inimigos sofrem -2 em testes de Espírito.",
"Todos os efeitos permanecem enquanto durar a técnica."
]
},

{
id:"rainha_da_colmeia",
grau:4,
nome:"Rainha da Colmeia",
tipo:"Ação",
pp:6,
alcance:"Área Enorme",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"O protocolo atinge seu estado máximo. O ambiente torna-se completamente saturado por compostos biológicos anômalos, moldando instintos e respostas fisiológicas de todos os organismos presentes.",

efeitos:[
"Aliados recebem +2 em ataques, Percepção e testes de Espírito.",
"Inimigos sofrem -2 em ataques e testes de Espírito.",
"Uma vez por rodada o agente pode alternar gratuitamente entre os efeitos de Feromônio Calmante, Predador, Coragem ou Pânico.",
"Criaturas irracionais consideram o agente o organismo dominante da área.",
"A área permanece ativa durante toda a duração."
]
}

]
},
/* =========================================
HEMOCINESE
========================================= */
{
id:"hemocinese",
nome:"Hemocinese",
imagem:"evolucao/hemocinese.png",
tipo:"PROTOCOLO MAIOR",
categoria:"evolucao",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"BIOLÓGICO • SANGUE • CONTROLE • OFENSIVO",

descricao:"Manipula o próprio sangue como uma arma viva, alterando suas propriedades para criar projéteis, lâminas e estruturas biológicas.",
dossie:{
risco:"ALTO",
origem:"Anomalia hematológica autorregenerativa.",
registro:"As células sanguíneas sofrem mutações temporárias que impedem sua degradação fora do corpo durante a execução das técnicas. Embora extremamente versátil, o protocolo exige grande controle fisiológico para evitar exaustão do organismo.",
observacoes:[
"O protocolo utiliza exclusivamente o sangue do próprio usuário, salvo quando uma técnica especificar o contrário.",
"O sangue manipulado permanece biologicamente ativo.",
"Ferimentos excessivos podem limitar determinadas técnicas, a critério do Mestre.",
"Especializado em ataque, controle e construções biológicas."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Sangue Vivo",
descricao:"Aprende a controlar pequenas quantidades de sangue e moldá-las em ataques simples.",
bonus:[
"Desbloqueia Técnicas Grau I.",
"Manipulação hematológica básica.",
"Maior controle do fluxo sanguíneo."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Arsenal Hemático",
descricao:"O sangue assume formas complexas e passa a servir como armamento biológico.",
bonus:[
"Desbloqueia Técnicas Grau II.",
"Maior volume de sangue manipulado.",
"Construções hematológicas avançadas."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Maré Escarlate",
descricao:"Grandes quantidades de sangue podem ser manipuladas simultaneamente durante o combate.",
bonus:[
"Desbloqueia Técnicas Grau III.",
"Controle em área.",
"Maior alcance."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Soberano Carmesim",
descricao:"Todo o sangue do organismo torna-se uma extensão da vontade do agente.",
bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máximo controle hematológico.",
"Domínio absoluto sobre as próprias construções."
]
}

],

tecnicas:[

{
id:"agulhas_de_sangue",
grau:1,
nome:"Agulhas de Sangue",
tipo:"Ação",
pp:2,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Finas agulhas cristalizadas de sangue são disparadas contra um alvo com alta velocidade.",

efeitos:[
"Causa 2d6 de dano perfurante.",
"Ignora metade da Cobertura.",
"Pode atingir objetos pequenos com precisão."
]
},

{
id:"lamina_hematica",
grau:1,
nome:"Lâmina Hemática",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O sangue endurece formando uma lâmina afiada empunhada pelo próprio agente.",

efeitos:[
"Cria uma arma corpo a corpo biológica.",
"Causa For+d8 de dano.",
"Recebe AP 1.",
"A arma desaparece ao término da duração."
]
},

{
id:"coagulacao_forcada",
grau:1,
nome:"Coagulação Forçada",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"O agente interfere na circulação sanguínea do alvo provocando um bloqueio temporário.",

efeitos:[
"Causa 2d6 de dano.",
"Falha na resistência deixa o alvo Abalado.",
"Não afeta criaturas sem sistema circulatório."
]
},
{
id:"chicote_hematologico",
grau:2,
nome:"Chicote Hematológico",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O sangue endurece formando um longo chicote flexível capaz de atacar à distância e prender adversários.",

efeitos:[
"Cria uma arma de alcance INT.",
"Causa For+d8 de dano.",
"Pode realizar Manobras de Agarrar utilizando Espírito.",
"Pode recolher-se instantaneamente ao final do ataque."
]
},

{
id:"escudo_hematico",
grau:2,
nome:"Escudo Hemático",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O sangue solidifica-se em uma barreira resistente que acompanha todos os movimentos do agente.",

efeitos:[
"Recebe +2 em Aparar.",
"Recebe +2 de Resistência contra ataques à distância.",
"O escudo move-se junto ao usuário.",
"Pode alterar sua forma livremente durante a duração."
]
},

{
id:"projeteis_escarlates",
grau:2,
nome:"Projéteis Escarlates",
tipo:"Ação",
pp:3,
alcance:"INT x3",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Diversos fragmentos cristalizados de sangue são lançados simultaneamente contra múltiplos alvos.",

efeitos:[
"Causa 4d6 de dano perfurante.",
"Pode dividir os disparos entre até três alvos.",
"Ignora Cobertura Leve."
]
},

{
id:"mare_escarlate",
grau:3,
nome:"Maré Escarlate",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Uma enorme quantidade de sangue cobre o terreno, dificultando movimentos e atacando qualquer criatura que atravesse a área.",

efeitos:[
"Cria uma Área Grande.",
"A área torna-se Terreno Difícil.",
"Criaturas que entrarem ou iniciarem o turno na área sofrem 3d6 de dano.",
"Falha na resistência deixa o alvo Caído."
]
},

{
id:"lancas_carmesins",
grau:3,
nome:"Lanças Carmesins",
tipo:"Ação",
pp:4,
alcance:"INT x3",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Diversas lanças maciças de sangue cristalizado atravessam o campo de batalha em alta velocidade.",

efeitos:[
"Causa 5d6 de dano perfurante.",
"Ignore Armadura Natural.",
"Pode atravessar até dois alvos alinhados."
]
},

{
id:"armadura_hematica",
grau:3,
nome:"Armadura Hemática",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Camadas densas de sangue envolvem o corpo formando uma armadura biológica viva.",

efeitos:[
"Recebe +4 de Resistência.",
"Recebe +2 para resistir Manobras.",
"A armadura regenera pequenos danos automaticamente.",
"Pode assumir qualquer aparência orgânica."
]
},

{
id:"prisao_sanguinea",
grau:4,
nome:"Prisão Sanguínea",
tipo:"Ação",
pp:5,
alcance:"INT x2",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"Correntes e placas de sangue endurecido aprisionam completamente o alvo.",

efeitos:[
"Causa 4d6 de dano.",
"Falha na resistência deixa o alvo Imobilizado.",
"O alvo pode repetir o teste no início de cada turno."
]
},

{
id:"tempestade_escarlate",
grau:4,
nome:"Tempestade Escarlate",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Milhares de projéteis hematológicos são disparados simultaneamente em todas as direções.",

efeitos:[
"Causa 6d6 de dano perfurante.",
"Ignora Cobertura.",
"Todas as criaturas na área são afetadas."
]
},

{
id:"soberano_carmesim",
grau:4,
nome:"Soberano Carmesim",
tipo:"Ação",
pp:6,
alcance:"Área Enorme",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo atinge sua forma definitiva. Todo o sangue manipulado torna-se uma extensão perfeita da vontade do agente, assumindo instantaneamente qualquer configuração ofensiva ou defensiva.",

efeitos:[
"Recebe automaticamente os benefícios de Lâmina Hemática, Escudo Hemático e Armadura Hemática.",
"Uma vez por rodada pode criar gratuitamente uma arma ou estrutura de sangue sem gastar ação.",
"Construções hematológicas causam +2 de dano.",
"Pode remodelar qualquer criação deste protocolo uma vez por rodada.",
"O sangue retorna ao organismo quando o protocolo é encerrado."
]
}

]
},
/* =========================================
MUTAÇÃO
========================================= */
{
id:"mutacao",
nome:"Mutação",
imagem:"evolucao/mutacao.png",
tipo:"PROTOCOLO MAIOR",
categoria:"evolucao",
matriz:"Instável",
modoBonus:"acumulativo",
classificacao:"BIOLÓGICO • MUTAÇÃO • TRANSFORMAÇÃO • COMBATE",

descricao:"O organismo sofre mutações rápidas e controladas, alterando sua estrutura para desenvolver adaptações temporárias voltadas ao combate.",
dossie:{
risco:"ALTO",
origem:"Anomalia de mutação genética acelerada.",
registro:"Ao contrário de Quimerismo, as alterações não reproduzem características animais específicas. O protocolo cria estruturas completamente inéditas, moldadas apenas pela necessidade do combate, permitindo ao organismo desenvolver armas naturais, blindagens e adaptações físicas extremas.",
observacoes:[
"As mutações são temporárias.",
"O agente mantém consciência durante todas as transformações.",
"As alterações desaparecem ao término das técnicas.",
"Especializado em combate corpo a corpo e transformação biológica."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Alteração Genética",
descricao:"O organismo aprende a realizar pequenas mutações controladas.",
bonus:[
"Desbloqueia Técnicas Grau I.",
"Mutações simples.",
"Maior controle corporal."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Hipermutação",
descricao:"Novas estruturas biológicas passam a surgir durante o combate.",
bonus:[
"Desbloqueia Técnicas Grau II.",
"Mutações ofensivas.",
"Maior versatilidade."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Metamorfose Viva",
descricao:"Diversas mutações podem coexistir simultaneamente.",
bonus:[
"Desbloqueia Técnicas Grau III.",
"Transformações complexas.",
"Grande capacidade adaptativa."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Forma Evolutiva",
descricao:"O corpo torna-se uma plataforma biológica capaz de remodelar-se continuamente durante o combate.",
bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máxima eficiência mutacional.",
"Transformação total."
]
}

],

tecnicas:[

{
id:"garras_osseas",
grau:1,
nome:"Garras Ósseas",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"As mãos sofrem uma mutação rápida formando longas garras biológicas extremamente resistentes.",

efeitos:[
"Ataques desarmados causam For+d8.",
"Recebem AP 1.",
"São consideradas armas naturais."
]
},

{
id:"hipertrofia_muscular",
grau:1,
nome:"Hipertrofia Muscular",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Os músculos expandem-se rapidamente aumentando força e potência física.",

efeitos:[
"Recebe +2 em testes de Força.",
"Recebe +2 em Atletismo.",
"A capacidade de carga é dobrada."
]
},

{
id:"pele_quitinosa",
grau:1,
nome:"Pele Quitinosa",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A pele desenvolve placas orgânicas semelhantes à quitina de artrópodes.",

efeitos:[
"Recebe +2 de Resistência.",
"Recebe +2 para resistir cortes e perfurações.",
"A aparência torna-se visivelmente monstruosa."
]
},
{
id:"membros_extras",
grau:2,
nome:"Membros Extras",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Novos braços ou tentáculos musculares surgem do corpo ampliando sua capacidade física durante o combate.",

efeitos:[
"Recebe +2 em testes para Agarrar.",
"Pode manipular um objeto adicional.",
"Recebe +2 em testes de Escalar.",
"Os membros desaparecem ao término da duração."
]
},

{
id:"cauda_de_combate",
grau:2,
nome:"Cauda de Combate",
tipo:"Ação",
pp:3,
alcance:"Adjacente",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma poderosa cauda muscular cresce rapidamente, servindo como arma e apoio para equilíbrio.",

efeitos:[
"A cauda realiza um ataque por turno causando For+d8 de dano.",
"Recebe +2 para resistir ser Derrubado.",
"Pode utilizar a cauda para empurrar criaturas até 2\"."
]
},

{
id:"espinhos_retrateis",
grau:2,
nome:"Espinhos Retráteis",
tipo:"Reação",
pp:3,
alcance:"Adjacente",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Centenas de espinhos ósseos são projetados instantaneamente quando o agente é atingido.",

efeitos:[
"Utilize quando sofrer um ataque corpo a corpo.",
"O atacante sofre 3d6 de dano perfurante.",
"Ignora Armadura Natural."
]
},

{
id:"forma_colossal",
grau:3,
nome:"Forma Colossal",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O organismo aumenta drasticamente sua massa muscular e estrutura corporal, tornando-se uma criatura gigantesca.",

efeitos:[
"O tamanho aumenta em uma categoria.",
"Recebe +2 em Força.",
"Recebe +2 de Resistência.",
"Seu deslocamento é reduzido em 1\"."
]
},

{
id:"metamorfose_agressiva",
grau:3,
nome:"Metamorfose Agressiva",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Diversas mutações ofensivas manifestam-se simultaneamente durante o combate.",

efeitos:[
"Recebe os benefícios de Garras Ósseas e Hipertrofia Muscular.",
"Recebe +1 em ataques corpo a corpo.",
"Pode alternar livremente a aparência das mutações durante a duração."
]
},

{
id:"corpo_amorfo",
grau:3,
nome:"Corpo Amorfo",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A estrutura corporal perde temporariamente sua forma rígida, tornando-se altamente maleável.",

efeitos:[
"Recebe +2 para escapar de Agarrões.",
"Pode atravessar pequenas aberturas onde sua cabeça consiga passar.",
"Recebe Resistência 2 contra dano contundente."
]
},

{
id:"avatar_mutante",
grau:4,
nome:"Avatar Mutante",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O organismo entra em um estado de mutação total, ampliando drasticamente seu potencial ofensivo e defensivo.",

efeitos:[
"Recebe +2 em Força e Agilidade.",
"Recebe +2 em Aparar.",
"Recebe +2 de Resistência.",
"Recebe +2 em todos os ataques corpo a corpo."
]
},

{
id:"arsenal_vivo",
grau:4,
nome:"Arsenal Vivo",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O corpo passa a produzir continuamente armas biológicas moldadas conforme a necessidade do combate.",

efeitos:[
"Uma vez por rodada pode criar gratuitamente uma arma natural diferente.",
"As armas causam For+d10 de dano.",
"Recebem AP 2.",
"Desaparecem ao final da duração."
]
},

{
id:"forma_evolutiva",
grau:4,
nome:"Forma Evolutiva",
tipo:"Ação",
pp:6,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo atinge sua forma definitiva. O corpo remodela-se continuamente, combinando múltiplas mutações em uma única forma de combate perfeita.",

efeitos:[
"Recebe automaticamente os benefícios de Garras Ósseas, Pele Quitinosa e Hipertrofia Muscular.",
"Pode manter simultaneamente uma técnica adicional deste protocolo.",
"Uma vez por rodada pode substituir gratuitamente uma mutação ativa por outra deste protocolo.",
"Recebe +2 em testes de Força, Agilidade e Atletismo.",
"Todas as armas naturais recebem AP 2."
]
}

]
},
/* =========================================
OSTEOCINESE
========================================= */
{
id:"osteocinese",
nome:"Osteocinese",
imagem:"evolucao/osteocinese.png",
tipo:"PROTOCOLO MAIOR",
categoria:"evolucao",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"BIOLÓGICO • OSSOS • CONSTRUÇÃO • COMBATE",

descricao:"Controla os próprios ossos para formar armas, armaduras, espinhos e outras estruturas resistentes durante qualquer situação de combate prolongado.",
dossie:{
risco:"ALTO",
origem:"Anomalia osteogênica acelerada.",
registro:"O protocolo acelera a produção de tecido ósseo em níveis impossíveis para organismos normais. As estruturas produzidas permanecem ligadas ao metabolismo do agente enquanto estiverem ativas, podendo ser remodeladas continuamente durante o combate.",
observacoes:[
"As estruturas são compostas pelos próprios ossos do usuário.",
"Os ossos produzidos desaparecem ao término das técnicas.",
"Não manipula ossos de outras criaturas.",
"Especializado em combate e defesa estrutural."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Calcificação",
descricao:"Aprende a manipular pequenas estruturas ósseas externas.",
bonus:[
"Desbloqueia Técnicas Grau I.",
"Armas ósseas simples.",
"Controle básico da estrutura esquelética."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Arsenal Esquelético",
descricao:"Os ossos passam a formar equipamentos completos de combate.",
bonus:[
"Desbloqueia Técnicas Grau II.",
"Construções maiores.",
"Maior resistência estrutural."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Fortaleza Óssea",
descricao:"Grandes quantidades de tecido ósseo podem ser produzidas rapidamente.",

bonus:[
"Desbloqueia Técnicas Grau III.",
"Estruturas defensivas.",
"Produção acelerada."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Imperador de Ossos",
descricao:"Todo o sistema esquelético torna-se uma fábrica biológica viva.",

bonus:[
"Desbloqueia Técnicas Grau IV.",
"Controle absoluto da estrutura óssea.",
"Máxima eficiência osteogênica."
]
}

],

tecnicas:[

{
id:"lamina_ossea",
grau:1,
nome:"Lâmina Óssea",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Lâminas de osso crescem rapidamente a partir dos braços do agente.",

efeitos:[
"Cria uma arma corpo a corpo.",
"Causa For+d8 de dano.",
"Recebe AP 1."
]
},

{
id:"espinhos_osseos",
grau:1,
nome:"Espinhos Ósseos",
tipo:"Reação",
pp:2,
alcance:"Adjacente",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Espinhos ósseos projetam-se instantaneamente para atingir quem atacar o usuário.",

efeitos:[
"Utilize quando sofrer um ataque corpo a corpo.",
"O atacante sofre 2d6 de dano perfurante.",
"Ignora Armadura Natural."
]
},

{
id:"ossos_densos",
grau:1,
nome:"Ossos Densos",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A densidade do esqueleto aumenta drasticamente tornando o corpo muito mais resistente.",

efeitos:[
"Recebe +2 de Resistência.",
"Recebe +2 para resistir ser Derrubado.",
"Dobra sua capacidade de carga."
]
},
{
id:"escudo_osseo",
grau:2,
nome:"Escudo Ósseo",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Placas ósseas expandem-se pelo antebraço formando um grande escudo orgânico.",

efeitos:[
"Recebe +2 em Aparar.",
"Recebe +2 de Resistência contra ataques à distância.",
"O escudo acompanha todos os movimentos do agente.",
"Pode alterar ligeiramente sua forma durante a duração."
]
},

{
id:"lancas_osseas",
grau:2,
nome:"Lanças Ósseas",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Longas lanças de osso são disparadas em alta velocidade contra os adversários.",

efeitos:[
"Causa 4d6 de dano perfurante.",
"Recebe AP 2.",
"Pode atravessar Cobertura Leve."
]
},

{
id:"prisao_ossea",
grau:2,
nome:"Prisão Óssea",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"Estruturas ósseas emergem do solo aprisionando completamente o alvo.",

efeitos:[
"Causa 2d6 de dano.",
"Falha na resistência deixa o alvo Imobilizado.",
"O alvo pode repetir o teste no início de cada turno."
]
},

{
id:"muralha_ossea",
grau:3,
nome:"Muralha Óssea",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma enorme parede de osso cresce rapidamente protegendo a área escolhida.",

efeitos:[
"Cria uma barreira de até INT metros de comprimento.",
"Fornece Cobertura Pesada.",
"Possui Resistência 12.",
"Desaparece ao término da duração."
]
},

{
id:"floresta_de_ossos",
grau:3,
nome:"Floresta de Ossos",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Centenas de espinhos ósseos irrompem do solo cobrindo toda a região.",

efeitos:[
"Causa 4d6 de dano perfurante.",
"Transforma a área em Terreno Difícil.",
"Criaturas que entrarem ou iniciarem o turno na área sofrem 3d6 de dano."
]
},

{
id:"armadura_esqueletica",
grau:3,
nome:"Armadura Esquelética",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Diversas placas ósseas revestem completamente o corpo formando uma armadura viva.",

efeitos:[
"Recebe +4 de Resistência.",
"Recebe +2 em Aparar.",
"Recebe +2 para resistir Manobras.",
"A armadura pode remodelar pequenas partes livremente."
]
},

{
id:"fortaleza_ossea",
grau:4,
nome:"Fortaleza Óssea",
tipo:"Ação",
pp:5,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O terreno transforma-se em uma verdadeira fortaleza composta por muralhas, espinhos e estruturas ósseas.",

efeitos:[
"Cria até três estruturas ósseas diferentes na área.",
"As estruturas fornecem Cobertura Pesada.",
"Inimigos tratam toda a área como Terreno Difícil.",
"As construções permanecem durante toda a duração."
]
},

{
id:"colosso_esqueletico",
grau:4,
nome:"Colosso Esquelético",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma gigantesca estrutura óssea envolve o usuário formando um avatar de combate.",

efeitos:[
"Recebe +2 em Força.",
"Recebe +4 de Resistência.",
"Seus ataques corpo a corpo causam +2d6 de dano.",
"Seu tamanho aumenta em uma categoria."
]
},

{
id:"imperador_de_ossos",
grau:4,
nome:"Imperador de Ossos",
tipo:"Ação",
pp:6,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo alcança sua forma definitiva. O sistema esquelético produz continuamente armas, armaduras e estruturas orgânicas que obedecem instantaneamente ao agente.",

efeitos:[
"Recebe automaticamente os benefícios de Lâmina Óssea, Escudo Ósseo e Armadura Esquelética.",
"Uma vez por rodada pode criar gratuitamente qualquer estrutura deste protocolo.",
"Todas as armas ósseas recebem AP 2.",
"Estruturas criadas possuem Resistência +4.",
"Pode remodelar qualquer criação deste protocolo uma vez por rodada."
]
}

]
},
/* =========================================
QUIMERISMO
========================================= */
{
id:"quimerismo",
nome:"Quimerismo",
imagem:"evolucao/quimerismo.png",
tipo:"PROTOCOLO MAIOR",
categoria:"evolucao",
matriz:"Instável",
modoBonus:"acumulativo",
classificacao:"BIOLÓGICO • HÍBRIDO • ADAPTAÇÃO • COMBATE",
descricao:"Incorpora temporariamente características de diferentes espécies para combinar força, velocidade, resistência e sentidos, criando formas híbridas adaptadas para qualquer situação de combate.",

dossie:{
risco:"ALTO",
origem:"Anomalia de recombinação genética interespecífica.",
registro:"Diferente de Mutação, este protocolo não cria novas estruturas biológicas. Todas as alterações reproduzem adaptações encontradas em espécies existentes, podendo ser combinadas para formar organismos híbridos altamente especializados.",
observacoes:[
"As transformações são temporárias.",
"Cada técnica utiliza características inspiradas em espécies reais.",
"Pode combinar adaptações de diferentes animais.",
"Especializado em versatilidade biológica."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Instintos Primordiais",
descricao:"Aprende a reproduzir adaptações biológicas simples de diferentes espécies.",
bonus:[
"Desbloqueia Técnicas Grau I.",
"Transformações parciais.",
"Maior percepção sensorial."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Predador Híbrido",
descricao:"O organismo combina simultaneamente características de diferentes animais.",
bonus:[
"Desbloqueia Técnicas Grau II.",
"Maior eficiência física.",
"Combinações híbridas."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Quimera Viva",
descricao:"Diversas adaptações animais coexistem durante o combate.",
bonus:[
"Desbloqueia Técnicas Grau III.",
"Transformações complexas.",
"Maior capacidade adaptativa."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Alfa Primordial",
descricao:"O organismo atinge o ápice da recombinação genética animal.",

bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máxima estabilidade genética.",
"Forma híbrida perfeita."
]
}

],

tecnicas:[

{
id:"garras_do_predador",
grau:1,
nome:"Garras do Predador",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"As mãos assumem características de grandes felinos, desenvolvendo garras afiadas e musculatura poderosa.",

efeitos:[
"Ataques desarmados causam For+d8 de dano.",
"Recebem AP 1.",
"Recebe +2 em Atletismo para Escalar."
]
},

{
id:"olhos_do_cacador",
grau:1,
nome:"Olhos do Caçador",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Os olhos assumem características de aves de rapina e predadores noturnos.",

efeitos:[
"Recebe +2 em Percepção.",
"Ignora penalidades por escuridão parcial.",
"Recebe +2 para localizar criaturas ocultas."
]
},

{
id:"pele_de_reptil",
grau:1,
nome:"Pele de Réptil",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Escamas resistentes recobrem parte do corpo aumentando sua proteção natural.",

efeitos:[
"Recebe +2 de Resistência.",
"Recebe +2 para resistir calor natural.",
"A pele retorna ao normal ao término da duração."
]
},
{
id:"asas_do_falcao",
grau:2,
nome:"Asas do Falcão",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Grandes asas emplumadas crescem nas costas do agente, permitindo dominar os céus por curtos períodos.",

efeitos:[
"Recebe Voo 8\".",
"Pode permanecer pairando.",
"Recebe +2 em testes de Atletismo relacionados ao voo."
]
},

{
id:"mandibulas_do_titan",
grau:2,
nome:"Mandíbulas do Titã",
tipo:"Ação",
pp:3,
alcance:"Adjacente",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A mandíbula transforma-se em uma poderosa estrutura inspirada nos maiores predadores da natureza.",

efeitos:[
"Recebe um ataque de mordida causando For+d10 de dano.",
"Se causar um Ferimento, pode realizar um Agarrão gratuitamente.",
"Recebe AP 1."
]
},

{
id:"cauda_do_escorpiao",
grau:2,
nome:"Cauda do Escorpião",
tipo:"Ação",
pp:3,
alcance:"Adjacente",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Uma longa cauda articulada termina em um ferrão venenoso extremamente preciso.",

efeitos:[
"Causa For+d8 de dano perfurante.",
"Falha na resistência deixa o alvo Envenenado.",
"A cauda pode atacar uma vez por rodada."
]
},

{
id:"forma_quimerica",
grau:3,
nome:"Forma Quimérica",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Diversas adaptações animais manifestam-se simultaneamente formando um predador híbrido.",

efeitos:[
"Recebe automaticamente os benefícios de Garras do Predador e Pele de Réptil.",
"Recebe +2 em Atletismo.",
"Seu deslocamento aumenta em +2\"."
]
},

{
id:"instinto_alfa",
grau:3,
nome:"Instinto Alfa",
tipo:"Ação",
pp:4,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"A presença do agente desperta instintos de caça em aliados enquanto intimida adversários.",

efeitos:[
"Aliados recebem +1 em ataques corpo a corpo.",
"Inimigos sofrem -2 em testes de Medo.",
"Criaturas irracionais hesitam em aproximar-se do usuário."
]
},

{
id:"sentidos_absolutos",
grau:3,
nome:"Sentidos Absolutos",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Audição, olfato, visão e percepção alcançam níveis encontrados apenas nos maiores predadores do planeta.",

efeitos:[
"Recebe +4 em Percepção.",
"Detecta criaturas ocultas pelo cheiro ou som.",
"Ignora penalidades por baixa visibilidade."
]
},

{
id:"predador_supremo",
grau:4,
nome:"Predador Supremo",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O organismo combina as melhores adaptações ofensivas e defensivas da natureza em uma única forma híbrida.",

efeitos:[
"Recebe +2 em Força e Agilidade.",
"Recebe +2 de Resistência.",
"Recebe +2 em ataques corpo a corpo.",
"Seu deslocamento aumenta em +2\"."
]
},

{
id:"enxame_de_predadores",
grau:4,
nome:"Enxame de Predadores",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Feromônios e vocalizações ancestrais despertam o terror instintivo nos inimigos próximos.",

efeitos:[
"Inimigos fazem um teste de Espírito.",
"Falha deixa o alvo Abalado.",
"Falha com ampliação também deixa o alvo Caído.",
"Criaturas irracionais tentam fugir da área."
]
},

{
id:"alfa_primordial",
grau:4,
nome:"Alfa Primordial",
tipo:"Ação",
pp:6,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo alcança sua forma definitiva. O agente torna-se uma quimera perfeita, reunindo as características mais eficientes de inúmeros predadores em um único organismo.",

efeitos:[
"Recebe automaticamente os benefícios de Garras do Predador, Pele de Réptil, Asas do Falcão e Sentidos Absolutos.",
"Uma vez por rodada pode substituir gratuitamente uma adaptação deste protocolo por outra.",
"Recebe +2 em Força, Agilidade e Atletismo.",
"Recebe Voo 8\".",
"Todos os ataques naturais recebem AP 2."
]
}

]
},
/* =========================================
REGENERAÇÃO
========================================= */
{
id:"regeneracao",
nome:"Regeneração",
imagem:"evolucao/regeneracao.png",
tipo:"PROTOCOLO MAIOR",
categoria:"evolucao",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"BIOLÓGICO • REGENERAÇÃO • SOBREVIVÊNCIA • RESISTÊNCIA",

descricao:"Acelera drasticamente a recuperação do próprio corpo, reconstruindo tecidos, músculos, órgãos e ossos para sobreviver mesmo aos ferimentos mais graves.",
dossie:{
risco:"ALTO",
origem:"Anomalia de regeneração celular contínua.",
registro:"As células do agente permanecem em constante divisão e substituição durante o combate. Mesmo lesões severas podem ser reparadas em poucos instantes, tornando o usuário extremamente difícil de incapacitar.",
observacoes:[
"Afeta apenas o próprio usuário.",
"Não pode restaurar membros perdidos, salvo quando especificado.",
"Não impede dano, apenas acelera sua recuperação.",
"Especializado em sobrevivência prolongada."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Recuperação Celular",
descricao:"O organismo aprende a acelerar a cicatrização de pequenos ferimentos.",
bonus:[
"Desbloqueia Técnicas Grau I.",
"Regeneração básica.",
"Maior resistência fisiológica."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Reconstrução Orgânica",
descricao:"Tecidos e músculos passam a ser reconstruídos rapidamente durante o combate.",

bonus:[
"Desbloqueia Técnicas Grau II.",
"Recuperação acelerada.",
"Maior tolerância a ferimentos."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Regeneração Massiva",
descricao:"Órgãos internos e estruturas complexas regeneram-se continuamente.",

bonus:[
"Desbloqueia Técnicas Grau III.",
"Regeneração constante.",
"Alta capacidade de recuperação."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Imortalidade Biológica",
descricao:"O organismo alcança o ápice da regeneração celular.",

bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máxima regeneração.",
"Sobrevivência extrema."
]
}

],

tecnicas:[

{
id:"cicatrizacao_rapida",
grau:1,
nome:"Cicatrização Rápida",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"O organismo fecha rapidamente cortes e lesões superficiais.",

efeitos:[
"Recupera 2d6 PV.",
"Remove Sangramento.",
"Recebe +2 no próximo teste de Vigor."
]
},

{
id:"metabolismo_regenerativo",
grau:1,
nome:"Metabolismo Regenerativo",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O metabolismo acelera continuamente reparando pequenos danos sofridos durante o combate.",

efeitos:[
"Recupera 1d6 PV no início de cada turno.",
"Recebe +2 contra venenos e doenças.",
"Os efeitos encerram ao término da duração."
]
},

{
id:"coagulacao_total",
grau:1,
nome:"Coagulação Total",
tipo:"Reação",
pp:2,
alcance:"Pessoal",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"O corpo interrompe instantaneamente qualquer hemorragia e estabiliza os tecidos lesionados.",

efeitos:[
"Utilize ao sofrer um Ferimento.",
"Remove Sangramento.",
"Recebe +2 no teste de Vigor relacionado ao Ferimento."
]
},
{
id:"reconstrucao_celular",
grau:2,
nome:"Reconstrução Celular",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Uma intensa divisão celular recompõe rapidamente músculos, pele e tecidos lesionados.",

efeitos:[
"Recupera 4d6 PV.",
"Remove Abalado.",
"Recebe +2 em testes de Vigor até o final da cena."
]
},

{
id:"orgaos_redundantes",
grau:2,
nome:"Órgãos Redundantes",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Órgãos secundários entram em funcionamento caso estruturas vitais sejam comprometidas.",

efeitos:[
"Recebe +2 em testes de Vigor.",
"Ignora a penalidade do primeiro Ferimento sofrido durante a duração.",
"Recebe +2 para resistir efeitos de Incapacitação."
]
},

{
id:"renovacao_biologica",
grau:2,
nome:"Renovação Biológica",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Todo o organismo entra em um intenso ciclo de renovação celular.",

efeitos:[
"Recupera 2d6 PV no início de cada turno.",
"Remove um nível de Fadiga ao ser ativada.",
"Recebe +2 para resistir efeitos biológicos."
]
},

{
id:"regeneracao_continua",
grau:3,
nome:"Regeneração Contínua",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Mesmo durante o combate, o corpo recompõe constantemente qualquer tecido lesionado.",

efeitos:[
"Recupera 3d6 PV no início de cada turno.",
"Remove automaticamente Sangramento.",
"Recebe +2 em todos os testes de Vigor."
]
},

{
id:"reconstituicao_organica",
grau:3,
nome:"Reconstituição Orgânica",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Órgãos, músculos e estruturas internas gravemente danificados são rapidamente reconstruídos.",

efeitos:[
"Recupera 6d6 PV.",
"Remove Abalado.",
"Remove todos os níveis de Fadiga.",
"Neutraliza venenos e doenças comuns."
]
},

{
id:"sobrevivente_absoluto",
grau:3,
nome:"Sobrevivente Absoluto",
tipo:"Reação",
pp:4,
alcance:"Pessoal",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Mesmo após um golpe potencialmente fatal, o organismo reage imediatamente para preservar a vida.",

efeitos:[
"Utilize quando ficar Incapacitado.",
"Permanece Estável.",
"Recupera 3d6 PV.",
"Pode ser utilizada apenas uma vez por cena."
]
},

{
id:"regeneracao_perfeita",
grau:4,
nome:"Regeneração Perfeita",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O metabolismo entra em seu estado máximo, reparando continuamente praticamente qualquer lesão sofrida.",

efeitos:[
"Recupera 4d6 PV no início de cada turno.",
"Remove automaticamente Abalado.",
"Remove Sangramento sempre que ocorrer.",
"Recebe +2 em Resistência."
]
},

{
id:"renascimento_biologico",
grau:4,
nome:"Renascimento Biológico",
tipo:"Reação",
pp:5,
alcance:"Pessoal",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Uma explosão de atividade celular impede que o organismo entre em colapso definitivo.",

efeitos:[
"Utilize quando sofreria Incapacitação.",
"Permanece com 1 PV.",
"Remove Abalado.",
"Remove Sangramento.",
"Pode ser utilizada apenas uma vez por cena."
]
},

{
id:"imortalidade_biologica",
grau:4,
nome:"Imortalidade Biológica",
tipo:"Ação",
pp:6,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo alcança sua forma definitiva. Cada célula do organismo passa a reconstruir imediatamente qualquer tecido danificado, tornando o agente praticamente impossível de deter enquanto a técnica permanecer ativa.",

efeitos:[
"Recebe automaticamente os benefícios de Metabolismo Regenerativo, Regeneração Contínua e Órgãos Redundantes.",
"Recupera 4d6 PV no início de cada turno.",
"Remove automaticamente Abalado, Sangramento e um nível de Fadiga por rodada.",
"Recebe +2 em todos os testes de Vigor.",
"Enquanto durar a técnica, efeitos de venenos e doenças comuns são imediatamente neutralizados."
]
}

]
},
/* =========================================
SIMBIOSE
========================================= */
{
id:"simbiose",
nome:"Simbiose",
imagem:"evolucao/simbiose.png",
tipo:"PROTOCOLO MAIOR",
categoria:"evolucao",
matriz:"Anômala",
modoBonus:"acumulativo",
classificacao:"BIOLÓGICO • SIMBIONTE • PARASITA • ADAPTAÇÃO",

descricao:"Controla um organismo simbionte para criar armas, armaduras, tentáculos e estruturas vivas que protegem e fortalecem continuamente seu hospedeiro.",
dossie:{
risco:"EXTREMO",
origem:"Organismo simbiótico de origem anômala.",
registro:"O simbionte estabelece uma ligação permanente com o sistema nervoso do agente, compartilhando impulsos motores e respostas fisiológicas. Embora obedeça ao hospedeiro, demonstra instintos próprios de autopreservação durante situações críticas.",
observacoes:[
"O simbionte nunca abandona voluntariamente o hospedeiro.",
"Todas as estruturas são compostas pelo próprio organismo simbiótico.",
"O simbionte regenera naturalmente seus tecidos.",
"Especializado em adaptação ofensiva e defensiva."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Ligação Simbiótica",
descricao:"O organismo estabelece sua primeira conexão completa com o hospedeiro.",
bonus:[
"Desbloqueia Técnicas Grau I.",
"Controle básico do simbionte.",
"Proteção biológica inicial."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Expansão Orgânica",
descricao:"O simbionte passa a moldar grandes estruturas externas.",

bonus:[
"Desbloqueia Técnicas Grau II.",
"Maior massa simbiótica.",
"Construções biológicas."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Fusão Completa",
descricao:"Hospedeiro e simbionte passam a agir praticamente como um único organismo.",

bonus:[
"Desbloqueia Técnicas Grau III.",
"Resposta automática.",
"Maior agressividade."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Forma Perfeita",
descricao:"A simbiose atinge sua evolução máxima.",

bonus:[
"Desbloqueia Técnicas Grau IV.",
"Controle absoluto.",
"Máxima integração biológica."
]
}

],

tecnicas:[

{
id:"armas_simbioticas",
grau:1,
nome:"Armas Simbióticas",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O simbionte transforma parte do braço em uma poderosa arma orgânica.",

efeitos:[
"Cria qualquer arma corpo a corpo.",
"Causa For+d8 de dano.",
"Recebe AP 1.",
"Pode alterar sua forma uma vez por rodada."
]
},

{
id:"pele_simbiotica",
grau:1,
nome:"Pele Simbiótica",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O organismo cobre o corpo formando uma camada viva extremamente resistente.",

efeitos:[
"Recebe +2 de Resistência.",
"Recebe +2 para resistir cortes e perfurações.",
"O simbionte regenera pequenos danos automaticamente."
]
},

{
id:"tentaculos_simbioticos",
grau:1,
nome:"Tentáculos Simbióticos",
tipo:"Ação",
pp:2,
alcance:"Adjacente",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Tentáculos vivos surgem das costas do agente auxiliando em combate e movimentação.",

efeitos:[
"Recebe +2 em testes para Agarrar.",
"Pode manipular um objeto adicional.",
"Os tentáculos podem realizar pequenas interações."
]
},
{
id:"escudo_vivo",
grau:2,
nome:"Escudo Vivo",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O simbionte expande-se rapidamente formando uma enorme barreira orgânica que reage automaticamente aos impactos.",

efeitos:[
"Recebe +2 em Aparar.",
"Recebe +2 de Resistência contra ataques à distância.",
"O escudo pode mudar de formato livremente.",
"Pequenos danos são regenerados automaticamente."
]
},

{
id:"chicote_simbiotico",
grau:2,
nome:"Chicote Simbiótico",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O simbionte alonga parte do próprio corpo formando um enorme chicote orgânico extremamente flexível.",

efeitos:[
"Causa For+d8 de dano.",
"Pode realizar Agarrões usando Espírito.",
"Alcança alvos até INT metros."
]
},

{
id:"salto_parasitico",
grau:2,
nome:"Salto Parasitário",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O simbionte fortalece instantaneamente músculos e tendões permitindo deslocamentos explosivos.",

efeitos:[
"Recebe +4\" de deslocamento.",
"Recebe +2 em Atletismo.",
"Pode saltar distâncias equivalentes ao dobro do deslocamento."
]
},

{
id:"forma_simbiotica",
grau:3,
nome:"Forma Simbiótica",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Hospedeiro e simbionte fundem-se completamente em uma poderosa forma híbrida de combate.",

efeitos:[
"Recebe automaticamente os benefícios de Pele Simbiótica e Armas Simbióticas.",
"Recebe +2 em Força.",
"Recebe +2 em Atletismo."
]
},

{
id:"enxame_simbiotico",
grau:3,
nome:"Enxame Simbiótico",
tipo:"Ação",
pp:4,
alcance:"Área Média",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Fragmentos vivos do simbionte espalham-se pela área atacando qualquer inimigo próximo.",

efeitos:[
"Criaturas na área sofrem 3d6 de dano por rodada.",
"Falha na resistência deixa o alvo Abalado.",
"A área permanece ativa por 3 rodadas."
]
},

{
id:"regeneracao_simbiotica",
grau:3,
nome:"Regeneração Simbiótica",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O simbionte reconstrói continuamente os tecidos lesionados do hospedeiro.",

efeitos:[
"Recupera 2d6 PV no início de cada turno.",
"Remove Sangramento automaticamente.",
"Recebe +2 em testes de Vigor."
]
},

{
id:"avatar_simbiotico",
grau:4,
nome:"Avatar Simbiótico",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O simbionte cobre completamente o agente formando um gigantesco guerreiro biológico.",

efeitos:[
"Recebe +2 em Força.",
"Recebe +4 de Resistência.",
"Recebe +2 em Aparar.",
"Seu tamanho aumenta em uma categoria."
]
},

{
id:"dominio_parasitico",
grau:4,
nome:"Domínio Parasitário",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Tentáculos vivos emergem do simbionte atacando tudo ao redor do hospedeiro.",

efeitos:[
"Causa 5d6 de dano.",
"Inimigos que falharem na resistência ficam Agarrados.",
"Os tentáculos permanecem durante toda a duração."
]
},

{
id:"forma_perfeita",
grau:4,
nome:"Forma Perfeita",
tipo:"Ação",
pp:6,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O protocolo alcança seu ápice. Hospedeiro e simbionte tornam-se um único organismo capaz de remodelar instantaneamente qualquer parte do próprio corpo para responder a qualquer ameaça.",

efeitos:[
"Recebe automaticamente os benefícios de Armas Simbióticas, Pele Simbiótica, Tentáculos Simbióticos e Regeneração Simbiótica.",
"Uma vez por rodada pode criar gratuitamente qualquer arma ou estrutura deste protocolo.",
"Recebe +2 em Força, Agilidade e Vigor.",
"Todas as armas simbióticas recebem AP 2.",
"O simbionte remodela qualquer parte do corpo livremente durante a duração."
]
}

]
},
/* =========================================
TOXINAS
========================================= */
{
id:"toxinas",
nome:"Toxinas",
imagem:"evolucao/toxinas.png",
tipo:"PROTOCOLO MAIOR",
categoria:"evolucao",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"BIOLÓGICO • VENENO • ÁCIDO • CONTAMINAÇÃO",

descricao:"Produz compostos biológicos anômalos para criar neurotoxinas, corrosivos, venenos paralisantes e agentes infecciosos capazes de enfraquecer qualquer organismo durante o combate prolongado.",
dossie:{
risco:"ALTO",
origem:"Anomalia bioquímica adaptativa.",
registro:"O protocolo altera constantemente a composição química das secreções corporais, permitindo ao agente produzir diferentes toxinas em segundos. Cada substância possui propriedades específicas, podendo incapacitar, corroer ou enfraquecer organismos e equipamentos.",
observacoes:[
"As toxinas afetam apenas criaturas vivas, salvo quando especificado.",
"Um mesmo alvo pode sofrer apenas um efeito contínuo deste protocolo por vez.",
"Criaturas imunes a venenos ignoram efeitos biológicos, mas ainda podem sofrer danos ácidos quando indicado.",
"Especializado em desgaste, controle e enfraquecimento."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Glândulas Tóxicas",
descricao:"O organismo aprende a sintetizar compostos venenosos simples.",
bonus:[
"Desbloqueia Técnicas Grau I.",
"Produção básica de toxinas.",
"Maior resistência a venenos."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Bioquímica Letal",
descricao:"Novos agentes corrosivos e neurotóxicos passam a ser produzidos.",
bonus:[
"Desbloqueia Técnicas Grau II.",
"Maior variedade química.",
"Toxinas mais potentes."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Contaminação Adaptativa",
descricao:"O organismo libera compostos persistentes capazes de dominar grandes áreas.",
bonus:[
"Desbloqueia Técnicas Grau III.",
"Nuvens tóxicas.",
"Contaminação contínua."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Apocalipse Bioquímico",
descricao:"O agente domina completamente sua bioquímica anômala, produzindo qualquer toxina instantaneamente.",
bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máxima produção química.",
"Controle absoluto das toxinas."
]
}

],

tecnicas:[

{
id:"veneno_neurotoxico",
grau:1,
nome:"Veneno Neurotóxico",
tipo:"Ação",
pp:2,
alcance:"Adjacente",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Uma potente neurotoxina é inoculada no alvo durante um ataque.",

efeitos:[
"Causa 2d6 de dano.",
"Falha na resistência reduz o Deslocamento em 2\".",
"O efeito dura 3 rodadas."
]
},

{
id:"acido_biologico",
grau:1,
nome:"Ácido Biológico",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"O agente dispara um jato de ácido altamente corrosivo produzido por glândulas especializadas.",

efeitos:[
"Causa 3d6 de dano ácido.",
"Ignora Armadura Natural.",
"Objetos comuns podem ser corroídos."
]
},

{
id:"esporos_toxicos",
grau:1,
nome:"Esporos Tóxicos",
tipo:"Ação",
pp:2,
alcance:"Área Pequena",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Microrganismos anômalos espalham-se pela área liberando compostos irritantes.",

efeitos:[
"Criaturas na área fazem teste de Vigor.",
"Falha deixa o alvo Abalado.",
"A área permanece contaminada por 3 rodadas."
]
},
{
id:"toxina_paralisante",
grau:2,
nome:"Toxina Paralisante",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Uma poderosa neurotoxina compromete rapidamente o funcionamento dos músculos do alvo.",

efeitos:[
"Causa 3d6 de dano.",
"Falha na resistência reduz Agilidade em -2.",
"O alvo tem seu deslocamento reduzido pela metade durante a duração."
]
},

{
id:"sangue_corrosivo",
grau:2,
nome:"Sangue Corrosivo",
tipo:"Reação",
pp:3,
alcance:"Adjacente",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O sangue do agente transforma-se em um poderoso ácido biológico que reage violentamente quando exposto.",

efeitos:[
"Durante a duração, qualquer criatura que causar dano corpo a corpo sofre 2d6 de dano ácido.",
"Ignora Armadura Natural.",
"Objetos metálicos simples podem ser danificados."
]
},

{
id:"toque_necrotico",
grau:2,
nome:"Toque Necrótico",
tipo:"Ação",
pp:3,
alcance:"Adjacente",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Uma mistura de toxinas destrói rapidamente tecidos vivos ao simples toque.",

efeitos:[
"Causa 4d6 de dano.",
"Falha na resistência deixa o alvo Envenenado.",
"O alvo sofre -2 em testes de Vigor enquanto permanecer Envenenado."
]
},

{
id:"nuvem_venenosa",
grau:3,
nome:"Nuvem Venenosa",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Uma espessa nuvem tóxica cobre toda a região, contaminando qualquer criatura que a atravesse.",

efeitos:[
"Criaturas que entrarem ou iniciarem o turno na área sofrem 3d6 de dano.",
"Falha na resistência deixa o alvo Abalado.",
"A área permanece ativa durante 3 rodadas."
]
},

{
id:"praga_bioquimica",
grau:3,
nome:"Praga Bioquímica",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Microrganismos anômalos aderem ao organismo do alvo liberando toxinas continuamente.",

efeitos:[
"Causa 2d6 de dano no momento da aplicação.",
"O alvo sofre 2d6 de dano no início de cada turno.",
"Falha na resistência reduz Vigor em -2 durante a duração."
]
},

{
id:"veneno_adaptativo",
grau:3,
nome:"Veneno Adaptativo",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"O organismo produz toxinas diferentes para cada alvo, explorando suas fraquezas biológicas.",

efeitos:[
"Se atingir o mesmo alvo novamente durante a duração, causa +2d6 de dano.",
"Ignora imunidades parciais a venenos.",
"Pode alterar o tipo de toxina uma vez por rodada."
]
},

{
id:"mar_bioquimico",
grau:4,
nome:"Mar Bioquímico",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"O ambiente é completamente saturado por compostos químicos anômalos extremamente agressivos.",

efeitos:[
"Criaturas na área sofrem 4d6 de dano no início de cada turno.",
"Falha na resistência deixa o alvo Envenenado.",
"A área permanece contaminada durante toda a duração."
]
},

{
id:"coquetel_letal",
grau:4,
nome:"Coquetel Letal",
tipo:"Ação",
pp:5,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Diversas toxinas diferentes são combinadas em um único ataque devastador.",

efeitos:[
"Causa 7d6 de dano.",
"Falha na resistência deixa o alvo Abalado e Envenenado.",
"Ignora Armadura Natural."
]
},

{
id:"apocalipse_bioquimico",
grau:4,
nome:"Apocalipse Bioquímico",
tipo:"Ação",
pp:6,
alcance:"Área Enorme",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"O protocolo alcança sua forma definitiva. O organismo transforma-se em uma fábrica viva de agentes químicos anômalos, liberando continuamente diferentes toxinas capazes de devastar qualquer campo de batalha.",

efeitos:[
"Recebe automaticamente os benefícios de Sangue Corrosivo e Veneno Adaptativo.",
"Uma vez por rodada pode alternar gratuitamente entre qualquer efeito contínuo deste protocolo.",
"Criaturas que iniciarem o turno na área sofrem 4d6 de dano ácido ou venenoso (à escolha do agente).",
"Falha na resistência deixa o alvo Envenenado e Abalado.",
"As toxinas ignoram imunidades parciais e resistências comuns a venenos."
]
}

]
},
);

// ==================================================
//                MISTICO
// ==================================================
window.ST0_PROTOCOLOS.mistico.push(

/* ==================================================
                    ASTROMANCIA
================================================== */
{

id:"astromancia",
nome:"Astromancia",
imagem:"mistico/astromancia.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mistico",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"CELESTIAL • ENERGIA • CONSTELAÇÕES • COSMOS",
descricao:"A Astromancia canaliza energia anômala associada aos corpos celestes, manipulando radiações cósmicas, gravidade e ressonâncias estelares para atacar, proteger e controlar distâncias.",
dossie:{
risco:"ALTO",
origem:"Anomalia de ressonância cosmológica.",
registro:"Os primeiros registros surgiram muito antes do Evento Zero, quando antigos observadores afirmavam receber poder diretamente das estrelas. Estudos modernos demonstram que determinadas configurações celestes amplificam manifestações anômalas extremamente raras. Apesar das inúmeras pesquisas, nenhuma teoria explica completamente a origem dessa energia.",
observacoes:[
"As técnicas desta árvore são consideradas manifestações energéticas.",
"Os efeitos luminosos variam conforme cada usuário.",
"Constelações servem como foco simbólico para canalização das técnicas.",
"Especializado em ataques de energia, controle espacial e fortalecimento corporal."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Observador Celeste",
descricao:"O agente desperta sua percepção para os padrões do firmamento, aprendendo a canalizar pequenas quantidades de energia estelar.",

bonus:[
"Desbloqueia Técnicas Grau I.",
"Canalização básica da energia cósmica.",
"Percepção ampliada durante a noite."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Astrólogo Arcano",
descricao:"A ligação entre o agente e as constelações torna-se estável, permitindo condensar energia celeste em formas ofensivas e defensivas.",

bonus:[
"Desbloqueia Técnicas Grau II.",
"Maior estabilidade energética.",
"Constelações fortalecem as manifestações."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Arauto das Constelações",
descricao:"O usuário passa a manipular grandes concentrações de energia estelar, reproduzindo fenômenos inspirados pelo cosmos.",

bonus:[
"Desbloqueia Técnicas Grau III.",
"Energia cósmica intensificada.",
"Fenômenos celestes tornam-se mais destrutivos."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Avatar do Firmamento",
descricao:"O agente torna-se um verdadeiro catalisador da energia das estrelas, fazendo seu corpo irradiar o brilho das constelações.",

bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máxima sintonia cósmica.",
"Domínio absoluto da Astromancia."
]
}

],

tecnicas:[

{
id:"centelha_estelar",
grau:1,
nome:"Centelha Estelar",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Uma pequena concentração de energia estelar é lançada contra o alvo como um projétil extremamente veloz.",

efeitos:[
"Causa 2d6 de dano Energético.",
"Conta como ataque à distância.",
"Em uma Ampliação causa +1d6 de dano."
]
},

{
id:"orbita",
grau:1,
nome:"Órbita",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Fragmentos luminosos passam a orbitar constantemente o agente formando uma pequena constelação defensiva.",

efeitos:[
"Recebe +1 em Aparar.",
"A primeira criatura que acertá-lo corpo a corpo em cada rodada sofre 1d6 de dano Energético.",
"Os fragmentos iluminam uma área de 2 metros."
]
},

{
id:"constelacao_do_cacador",
grau:1,
nome:"Constelação do Caçador",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"A energia das antigas constelações guia os movimentos do usuário, tornando seus ataques mais precisos.",

efeitos:[
"Recebe +1 em Atirar.",
"Recebe +1 em Percepção.",
"Uma vez por rodada pode repetir um teste de Atirar."
]
},

{
id:"cometa",
grau:2,
nome:"Cometa",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Um projétil concentrado de energia estelar atravessa o campo de batalha como um cometa.",

efeitos:[
"Causa 3d6 de dano Energético.",
"Ignora 2 pontos de Armadura.",
"Se obtiver Ampliação empurra o alvo 2 metros."
]
},
{
id:"nebulosa",
grau:2,
nome:"Nebulosa",
tipo:"Ação",
pp:3,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Uma densa nuvem de poeira estelar envolve a área, distorcendo a visão e absorvendo parte da energia ao redor.",

efeitos:[
"A área torna-se Obscurecida.",
"Criaturas dentro da área sofrem -2 em Atirar.",
"O agente enxerga normalmente através da Nebulosa."
]
},

{
id:"coroa_boreal",
grau:2,
nome:"Coroa Boreal",
tipo:"Ação",
pp:3,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Uma coroa luminosa formada por fragmentos estelares envolve o usuário protegendo seu corpo.",

efeitos:[
"Recebe +2 de Resistência.",
"Recebe +2 para resistir a efeitos de Medo.",
"O corpo passa a emitir luz intensa."
]
},

{
id:"eclipse",
grau:2,
nome:"Eclipse",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"A luz ao redor do alvo desaparece enquanto sua percepção é parcialmente obscurecida.",

efeitos:[
"O alvo fica Vulnerável.",
"Falha na resistência também deixa o alvo Abalado.",
"Criaturas afetadas sofrem -2 em Percepção."
]
},

{
id:"via_lactea",
grau:3,
nome:"Via Láctea",
tipo:"Ação",
pp:4,
alcance:"Cone",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Milhares de partículas estelares avançam como um rio luminoso devastando tudo em seu caminho.",

efeitos:[
"Causa 4d6 de dano Energético.",
"Afeta todas as criaturas no cone.",
"Em uma Ampliação ignora 4 pontos de Armadura."
]
},

{
id:"chuva_de_meteoros",
grau:3,
nome:"Chuva de Meteoros",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Diversos fragmentos cósmicos atingem simultaneamente a região escolhida.",

efeitos:[
"Causa 4d6 de dano.",
"Falha na resistência deixa o alvo Caído.",
"Objetos comuns na área podem ser destruídos."
]
},

{
id:"cosmos_ascendente",
grau:3,
nome:"Cosmos Ascendente",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"O agente desperta totalmente sua ligação com as estrelas, fazendo seu corpo irradiar energia cósmica.",

efeitos:[
"Recebe +2 em Atacar.",
"Recebe +2 em Correr.",
"Todo ataque causa +1d6 de dano Energético."
]
},

{
id:"supernova",
grau:4,
nome:"Supernova",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Uma estrela anômala colapsa instantaneamente liberando uma explosão de energia devastadora.",

efeitos:[
"Causa 6d6 de dano Energético.",
"Ignora 4 pontos de Armadura.",
"Falha na resistência deixa o alvo Abalado."
]
},

{
id:"horizonte_de_eventos",
grau:4,
nome:"Horizonte de Eventos",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"O espaço ao redor do alvo torna-se extremamente denso, aprisionando qualquer tentativa de movimento.",

efeitos:[
"O alvo fica Restrito.",
"Falha na resistência também reduz o Deslocamento para 0.",
"Criaturas Presas sofrem -2 para atacar."
]
},

{
id:"firmamento",
grau:4,
nome:"Firmamento",
tipo:"Ação",
pp:6,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"O agente atinge o ápice da Astromancia tornando-se um verdadeiro avatar das estrelas.",

efeitos:[
"Recebe automaticamente os benefícios de Coroa Boreal e Cosmos Ascendente.",
"Todos os ataques causam +2d6 de dano Energético.",
"Recebe +2 de Resistência.",
"Uma vez por rodada pode repetir gratuitamente qualquer teste de Atacar ou Espírito.",
"Emite intensa luz estelar num raio de 12 metros."
]
}

]
},


/* ==================================================
                    BRUXARIA
================================================== */

{

id:"bruxaria",
nome:"Bruxaria",
imagem:"mistico/bruxaria.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mistico",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"OCULTISMO • HEXES • BIOQUÍMICA • RITUAL",

descricao:"Combina compostos, catalisadores e rituais para provocar alterações físicas, neurológicas e energéticas, manifestando efeitos conhecidos como maldições anômalas.",
dossie:{
risco:"ALTO",
origem:"Anomalia ritualística adaptativa.",
registro:"Investigações indicam que a eficácia do protocolo depende mais da execução correta dos rituais do que dos materiais empregados. Curiosamente, reproduzir os mesmos procedimentos em laboratório raramente produz resultados equivalentes. Hipóteses atuais sugerem que símbolos, objetos pessoais e componentes naturais funcionam como catalisadores de ressonâncias anômalas extremamente específicas.",
observacoes:[
"Maldições são efeitos anômalos, não sobrenaturais.",
"Bonecos, amuletos e caldeirões funcionam apenas como catalisadores.",
"Grande parte das técnicas utiliza componentes naturais contaminados por Anomalias.",
"Especializado em desgaste, controle, enfraquecimento e suporte."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Aprendiz de Bruxa",
descricao:"O usuário aprende pequenas maldições, preparados químicos rudimentares e métodos tradicionais de canalização.",

bonus:[
"Desbloqueia Técnicas Grau I.",
"Manipulação básica de catalisadores.",
"Maior resistência a efeitos anômalos psíquicos."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Bruxa do Brejo",
descricao:"Os rituais tornam-se mais refinados, permitindo produzir compostos e maldições significativamente mais poderosos.",

bonus:[
"Desbloqueia Técnicas Grau II.",
"Catalisadores mais eficientes.",
"Hexes mais estáveis."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Senhora do Sabá",
descricao:"O usuário domina rituais complexos capazes de alterar completamente uma região do campo de batalha.",

bonus:[
"Desbloqueia Técnicas Grau III.",
"Rituais de grande escala.",
"Maldições persistentes."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Bruxa Ancestral",
descricao:"A Bruxaria alcança sua forma máxima, transformando qualquer ambiente em um enorme foco de ressonância anômala.",

bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máximo domínio ritualístico.",
"Controle absoluto sobre catalisadores."
]
}

],

tecnicas:[

{
id:"mau_olhado",
grau:1,
nome:"Mau-Olhado",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"O usuário fixa o olhar sobre o alvo enquanto ativa um pequeno ritual de ressonância negativa.",

efeitos:[
"O alvo sofre -1 em todos os testes.",
"Falha na resistência aumenta a penalidade para -2.",
"O efeito dura 3 rodadas."
]
},

{
id:"elixir_restaurador",
grau:1,
nome:"Elixir Restaurador",
tipo:"Ação",
pp:2,
alcance:"Adjacente",
duracao:"Instantâneo",
teste:"",
resistencia:"",
descricao:"Um preparado biológico extremamente instável acelera temporariamente a recuperação celular.",

efeitos:[
"Remove a condição Abalado.",
"Restaura 1 Ferimento ou cura 2d6 de dano, conforme a regra da campanha.",
"Não afeta construtos."
]
},

{
id:"boneco_simpatia",
grau:1,
nome:"Boneco Simpático",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Utilizando um pequeno catalisador confeccionado com materiais do alvo, o usuário estabelece uma ligação anômala temporária.",

efeitos:[
"O alvo sofre -2 em Atletismo.",
"Falha na resistência também reduz seu Deslocamento pela metade.",
"O vínculo encerra caso o boneco seja destruído."
]
},

{
id:"caldeirao_anomalo",
grau:2,
nome:"Caldeirão Anômalo",
tipo:"Ação",
pp:3,
alcance:"Adjacente",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Um recipiente ritualístico é utilizado para sintetizar rapidamente compostos anômalos altamente instáveis.",

efeitos:[
"Uma vez por rodada o usuário escolhe um aliado adjacente.",
"O aliado recebe +1 em um teste ou recupera a condição Abalado.",
"O caldeirão permanece ativo durante toda a duração."
]
},
{
id:"praga_do_corvo",
grau:2,
nome:"Praga do Corvo",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Fragmentos de energia anômala assumem temporariamente a forma de corvos negros que perseguem o alvo, desorientando seus sentidos.",

efeitos:[
"Causa 2d6 de dano.",
"O alvo sofre -2 em Percepção.",
"Falha na resistência também impede o uso de Reações até o início do próximo turno."
]
},

{
id:"espinhos_da_floresta",
grau:2,
nome:"Espinhos da Floresta",
tipo:"Ação",
pp:3,
alcance:"Área Média",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Raízes e vegetação contaminadas por energia anômala emergem do solo prendendo tudo ao redor.",

efeitos:[
"A área torna-se Terreno Difícil.",
"Quem falhar na resistência fica Restrito.",
"Criaturas que entrarem na área sofrem 2d6 de dano."
]
},

{
id:"nevoa_da_bruxa",
grau:3,
nome:"Névoa da Bruxa",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Um aerossol produzido a partir de compostos naturais anômalos espalha-se lentamente pelo ambiente alterando percepção e equilíbrio.",

efeitos:[
"A área torna-se Fortemente Obscurecida.",
"Criaturas que iniciarem o turno na área fazem teste de Vigor.",
"Falha deixa o alvo Abalado."
]
},

{
id:"hex_ancestral",
grau:3,
nome:"Hex Ancestral",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Um complexo padrão simbólico enfraquece continuamente a estabilidade física e mental do alvo.",

efeitos:[
"O alvo sofre -2 em todos os testes.",
"Não pode receber bônus positivos enquanto durar o efeito.",
"Falha na resistência também reduz a Resistência em -1."
]
},

{
id:"marca_da_lua_negra",
grau:3,
nome:"Marca da Lua Negra",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Uma marca ritualística invisível passa a drenar lentamente a vitalidade do organismo marcado.",

efeitos:[
"Causa 2d6 de dano imediatamente.",
"No início de cada turno o alvo sofre 1d6 de dano.",
"Enquanto a marca existir o usuário recupera 1 PP quando o alvo ficar Abalado (máximo 1 vez por rodada)."
]
},

{
id:"saba",
grau:4,
nome:"Sabá",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Diversos catalisadores ritualísticos são ativados simultaneamente criando um grande campo de ressonância anômala.",

efeitos:[
"Aliados na área recebem +1 em todos os testes.",
"Inimigos sofrem -1 em todos os testes.",
"O usuário pode realizar uma Ação Livre adicional por rodada para utilizar uma técnica de Grau I."
]
},

{
id:"maldicao_eterna",
grau:4,
nome:"Maldição Eterna",
tipo:"Ação",
pp:5,
alcance:"INT x2",
duracao:"Cena",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Uma poderosa maldição adapta continuamente seus efeitos ao organismo do alvo, tornando-se cada vez mais difícil de resistir.",

efeitos:[
"O alvo sofre -2 em todos os testes.",
"Não pode recuperar PP por meios naturais.",
"No início de cada turno sofre 2d6 de dano.",
"Uma Ampliação impede o alvo de remover a maldição até o fim da cena."
]
},

{
id:"covil_da_bruxa",
grau:4,
nome:"Covil da Bruxa",
tipo:"Ação",
pp:6,
alcance:"Área Enorme",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"O ambiente é completamente convertido em um gigantesco foco de ressonância anômala onde compostos bioquímicos, catalisadores e padrões ritualísticos atuam em perfeita sincronia.",

efeitos:[
"Recebe automaticamente os benefícios de Caldeirão Anômalo e Sabá.",
"Inimigos na área sofrem 3d6 de dano no início de cada turno.",
"Falha na resistência deixa o alvo Abalado.",
"O terreno torna-se Difícil para inimigos.",
"O usuário ignora penalidades causadas por Terreno Difícil e Obscurecimento dentro da área."
]
}
],
},
/* ==================================================
                  CARTOMANCIA
================================================== */

{

id:"cartomancia",
nome:"Cartomancia",
imagem:"mistico/cartomancia.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mistico",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"PROBABILIDADE • CATALISADORES • ENERGIA • OCULTISMO",

descricao:"A Cartomancia utiliza cartas anômalas como catalisadores para direcionar energia e influenciar probabilidades. Um protocolo ofensivo baseado em precisão, estratégia e adaptação.",
dossie:{
risco:"ALTO",
origem:"Anomalia probabilística catalisada.",
registro:"As cartas utilizadas neste protocolo possuem composição desconhecida e elevada estabilidade energética. Embora qualquer formato possa funcionar, usuários demonstram maior eficiência ao utilizar cartas associadas a símbolos tradicionais, como Arcanos, figuras da corte e naipes convencionais.",
observacoes:[
"O baralho funciona como catalisador das técnicas.",
"As cartas retornam ao usuário após cada manifestação.",
"Não existe qualquer capacidade de prever o futuro.",
"Especializado em ataques precisos, ricochetes, suporte e manipulação probabilística."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Ilusionista",
descricao:"O agente aprende a carregar individualmente cada carta com energia anômala.",

bonus:[
"Desbloqueia Técnicas Grau I.",
"Canalização básica através do baralho.",
"Maior precisão ao arremessar cartas."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Cartomante",
descricao:"O usuário domina combinações entre diferentes cartas, criando efeitos mais complexos.",

bonus:[
"Desbloqueia Técnicas Grau II.",
"Combinações entre cartas.",
"Maior estabilidade energética."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Mestre do Baralho",
descricao:"Diversas cartas podem ser controladas simultaneamente durante o combate.",

bonus:[
"Desbloqueia Técnicas Grau III.",
"Controle avançado do baralho.",
"Manipulação de múltiplos alvos."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Dono da Mesa",
descricao:"Cada carta torna-se uma extensão direta da Anomalia, permitindo controlar completamente o fluxo do combate.",

bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máximo domínio probabilístico.",
"Controle absoluto do baralho."
]
}

],

tecnicas:[

{
id:"as_de_espadas",
grau:1,
nome:"Ás de Espadas",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Uma carta carregada com energia anômala atravessa o campo de batalha em alta velocidade antes de explodir.",

efeitos:[
"Causa 2d6 de dano Energético.",
"Conta como ataque à distância.",
"Em uma Ampliação causa +1d6 de dano."
]
},

{
id:"rainha_de_copas",
grau:1,
nome:"Rainha de Copas",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Uma carta protetora projeta um campo energético temporário ao redor do alvo.",

efeitos:[
"O alvo recebe +2 de Resistência.",
"Recebe +2 para resistir a Medo.",
"A carta permanece orbitando o alvo durante a duração."
]
},

{
id:"coringa",
grau:1,
nome:"Coringa",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"Instantâneo",
teste:"",
resistencia:"",
descricao:"Uma carta imprevisível adapta instantaneamente sua energia conforme a necessidade do momento.",

efeitos:[
"Escolha outra técnica de Grau I deste protocolo.",
"Ela é executada imediatamente sem custo adicional de PP.",
"O Coringa não pode copiar a si mesmo."
]
},

{
id:"rei_de_ouros",
grau:2,
nome:"Rei de Ouros",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Uma carta dourada fortalece temporariamente um aliado através de um padrão energético altamente estável.",

efeitos:[
"O alvo recebe +1 em todos os testes.",
"Recebe +1 de Resistência.",
"O efeito dura 5 rodadas."
]
},
{
id:"valete_de_paus",
grau:2,
nome:"Valete de Paus",
tipo:"Ação",
pp:3,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"A carta ricocheteia entre múltiplos alvos antes de liberar sua carga energética.",

efeitos:[
"Causa 2d6 de dano Energético.",
"Pode atingir até 3 criaturas diferentes num raio de 4 metros.",
"Uma criatura não pode ser atingida mais de uma vez."
]
},

{
id:"arcano_da_torre",
grau:2,
nome:"Arcano da Torre",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Uma carta carregada implode ao atingir o alvo, liberando uma explosão de energia probabilística.",

efeitos:[
"Causa 4d6 de dano Energético.",
"Afeta todas as criaturas numa Área Pequena.",
"Falha na resistência deixa o alvo Abalado."
]
},

{
id:"arcano_da_lua",
grau:3,
nome:"Arcano da Lua",
tipo:"Ação",
pp:4,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"As cartas projetam padrões luminosos que confundem os sentidos e alteram a percepção dos alvos.",

efeitos:[
"A área torna-se Obscurecida.",
"Criaturas que falharem na resistência sofrem -2 em Percepção.",
"Enquanto permanecerem na área não podem receber bônus de flanqueamento."
]
},

{
id:"arcano_da_justica",
grau:3,
nome:"Arcano da Justiça",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Uma carta marca energeticamente o alvo, tornando-o muito mais vulnerável aos ataques subsequentes.",

efeitos:[
"O alvo fica Marcado.",
"Enquanto estiver Marcado sofre +2 de dano de todas as fontes.",
"Falha na resistência também reduz sua Resistência em -1."
]
},

{
id:"roda_da_fortuna",
grau:3,
nome:"Roda da Fortuna",
tipo:"Ação",
pp:4,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"As cartas reorganizam os padrões estatísticos da área favorecendo aliados e prejudicando inimigos.",

efeitos:[
"Aliados recebem +1 em todos os testes.",
"Inimigos sofrem -1 em todos os testes.",
"Os efeitos permanecem enquanto durar a técnica."
]
},

{
id:"arcano_do_sol",
grau:4,
nome:"Arcano do Sol",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Uma carta extremamente carregada libera uma intensa descarga de energia luminosa ao atingir o ponto escolhido.",

efeitos:[
"Causa 6d6 de dano Energético.",
"Ignora 4 pontos de Armadura.",
"Falha na resistência deixa o alvo Abalado."
]
},

{
id:"royal_flush",
grau:4,
nome:"Royal Flush",
tipo:"Ação",
pp:5,
alcance:"INT x2",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Cinco cartas especiais são lançadas simultaneamente, formando uma combinação perfeita antes de convergirem sobre o alvo.",

efeitos:[
"Causa 7d6 de dano Energético.",
"Se o alvo estiver Marcado, causa +2d6 de dano.",
"Ignora Armadura Natural."
]
},

{
id:"cinquenta_e_duas_cartas",
grau:4,
nome:"52 Cartas",
tipo:"Ação",
pp:6,
alcance:"Área Enorme",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Todo o baralho é carregado simultaneamente e lançado sobre a área. As cartas ricocheteiam, alteram suas trajetórias e detonam em sequência, saturando completamente o campo de batalha.",

efeitos:[
"Causa 5d6 de dano Energético em todas as criaturas na área.",
"As cartas ignoram cobertura parcial.",
"Criaturas Marcadas sofrem +2d6 de dano adicional.",
"Falha na resistência deixa o alvo Abalado.",
"Após a técnica, todas as cartas retornam automaticamente ao usuário."
]
}
],
},
/* ==================================================
                  ENCANTAMENTO
================================================== */


{

id:"encantamento",
nome:"Encantamento",
imagem:"mistico/encantamento.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mistico",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"INFUSÃO • ENERGIA • APRIMORAMENTO • CATALISAÇÃO",

descricao:"O Encantamento infunde energia anômala em objetos e organismos, potencializando temporariamente suas propriedades físicas e energéticas.",
dossie:{
risco:"MÉDIO",
origem:"Anomalia de infusão energética.",
registro:"Pesquisas demonstram que determinados materiais conseguem armazenar pequenas quantidades de energia anômala durante curtos períodos. Usuários deste protocolo aprenderam a acelerar esse processo quase instantaneamente, transformando armas, armaduras e equipamentos convencionais em plataformas de alto desempenho.",
observacoes:[
"Os efeitos desaparecem quando a duração termina.",
"Objetos destruídos perdem imediatamente a infusão.",
"O mesmo objeto não pode receber duas técnicas de Encantamento simultaneamente, salvo indicação em contrário.",
"Especializado em fortalecimento, suporte e adaptação tática."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Infusor",
descricao:"O agente aprende a canalizar energia anômala para equipamentos simples.",

bonus:[
"Desbloqueia Técnicas Grau I.",
"Infusão básica de objetos.",
"Maior estabilidade energética."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Catalisador",
descricao:"A energia pode ser distribuída entre diversos equipamentos simultaneamente.",

bonus:[
"Desbloqueia Técnicas Grau II.",
"Infusões mais eficientes.",
"Maior duração dos encantamentos."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Artífice Anômalo",
descricao:"Equipamentos inteiros passam a operar muito acima de seus limites originais.",

bonus:[
"Desbloqueia Técnicas Grau III.",
"Infusão em sistemas complexos.",
"Maior controle energético."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Arquiteto Energético",
descricao:"O usuário transforma qualquer equipamento ao seu redor em um condutor de energia anômala.",

bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máxima eficiência energética.",
"Domínio absoluto da infusão."
]
}

],

tecnicas:[

{
id:"lamina_energizada",
grau:1,
nome:"Lâmina Energizada",
tipo:"Ação",
pp:2,
alcance:"Adjacente",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Uma arma corpo a corpo é envolvida por uma fina camada de energia anômala.",

efeitos:[
"A arma causa +1d6 de dano Energético.",
"Os ataques contam como Energéticos.",
"A arma emite um leve brilho enquanto durar o efeito."
]
},

{
id:"municao_anomala",
grau:1,
nome:"Munição Anômala",
tipo:"Ação",
pp:2,
alcance:"Toque",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Munições recebem uma carga energética estável antes do disparo.",

efeitos:[
"Os ataques à distância causam +1d6 de dano Energético.",
"Ignoram 1 ponto de Armadura.",
"O efeito termina ao fim da duração ou quando toda a munição encantada for utilizada."
]
},

{
id:"blindagem_reforcada",
grau:1,
nome:"Blindagem Reforçada",
tipo:"Ação",
pp:2,
alcance:"Toque",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"A estrutura molecular de uma armadura é temporariamente fortalecida pela energia anômala.",

efeitos:[
"O alvo recebe +2 de Resistência.",
"Recebe +2 para resistir a Empurrões.",
"A armadura torna-se visivelmente mais rígida."
]
},

{
id:"arma_guiada",
grau:2,
nome:"Arma Guiada",
tipo:"Ação",
pp:3,
alcance:"Toque",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"A energia infundida realiza pequenas correções de trajetória durante o disparo.",

efeitos:[
"Recebe +2 em Ataques à Distância.",
"Ignora metade da penalidade por Cobertura.",
"Uma vez por rodada pode repetir um ataque à distância mal sucedido."
]
},
{
id:"campo_condutor",
grau:2,
nome:"Campo Condutor",
tipo:"Ação",
pp:3,
alcance:"Área Pequena",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Um campo de energia anômala sincroniza temporariamente os equipamentos dos aliados próximos.",

efeitos:[
"Aliados na área recebem +1 em todos os testes envolvendo equipamentos.",
"Armas encantadas causam +1d6 de dano Energético adicional.",
"Equipamentos eletrônicos aliados recebem +2 para resistir a interferências."
]
},

{
id:"sobrecarga",
grau:2,
nome:"Sobrecarga",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Um objeto recebe energia muito acima do limite de estabilidade antes de liberar uma explosão concentrada.",

efeitos:[
"Causa 4d6 de dano Energético.",
"Afeta uma Área Pequena.",
"Objetos comuns podem ser destruídos pela explosão."
]
},

{
id:"infusao_cinetica",
grau:3,
nome:"Infusão Cinética",
tipo:"Ação",
pp:4,
alcance:"Toque",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"A energia anômala converte parte do impacto em energia adicional, amplificando golpes e disparos.",

efeitos:[
"Armas encantadas causam +2d6 de dano.",
"Empurrões aumentam em 2 metros.",
"Acertos com Ampliação causam +1d6 adicional."
]
},

{
id:"ressonancia",
grau:3,
nome:"Ressonância",
tipo:"Ação",
pp:4,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Diversos equipamentos compartilham a mesma frequência energética, distribuindo parte da energia entre aliados.",

efeitos:[
"Até três aliados compartilham os benefícios de uma técnica de Grau I deste protocolo.",
"A técnica compartilhada mantém sua duração original.",
"Cada aliado pode receber apenas um efeito de Ressonância por vez."
]
},

{
id:"arsenal_vivo",
grau:3,
nome:"Arsenal Vivo",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"O usuário mantém diversas infusões simultaneamente sem perda significativa de estabilidade.",

efeitos:[
"Pode manter até três técnicas de Encantamento ativas ao mesmo tempo.",
"Recebe +1 em todos os testes envolvendo equipamentos encantados.",
"As técnicas mantidas não exigem nova concentração."
]
},

{
id:"obra_prima",
grau:4,
nome:"Obra-Prima",
tipo:"Ação",
pp:5,
alcance:"Toque",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Um único equipamento recebe uma infusão extremamente refinada, ultrapassando seus limites operacionais.",

efeitos:[
"O equipamento recebe +2 em todos os testes relacionados ao seu uso.",
"Armas causam +2d6 de dano Energético.",
"Armaduras concedem +4 de Resistência.",
"Equipamentos especiais têm seus efeitos ampliados a critério do Mestre."
]
},

{
id:"reator_portatil",
grau:4,
nome:"Reator Portátil",
tipo:"Ação",
pp:5,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"O usuário cria um núcleo temporário de energia anômala que alimenta continuamente equipamentos próximos.",

efeitos:[
"Aliados na área recebem +1 PP no início de cada rodada (até o máximo normal).",
"Equipamentos energizados mantêm seus efeitos sem custos adicionais durante a duração.",
"Dispositivos eletrônicos aliados tornam-se imunes a interferências comuns."
]
},

{
id:"forja_instantanea",
grau:4,
nome:"Forja Instantânea",
tipo:"Ação",
pp:6,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"O campo de batalha transforma-se em uma gigantesca rede de infusão energética, fortalecendo continuamente armas, armaduras e equipamentos aliados.",

efeitos:[
"Recebe automaticamente os benefícios de Lâmina Energizada, Munição Anômala e Blindagem Reforçada.",
"Aliados na área recebem +1 em todos os testes.",
"Armas encantadas causam +2d6 de dano Energético.",
"Armaduras encantadas recebem +2 de Resistência.",
"Os efeitos persistem durante toda a duração da técnica."
]
}
]
},


/* ==================================================
                    GRIMÓRIO
================================================== */

{

id:"grimorio",
nome:"Grimório",
imagem:"mistico/grimorio.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mistico",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"GLIFOS • CONSTRUTOS • ENERGIA • CATALISAÇÃO",

descricao:"O Grimório armazena matrizes energéticas em forma de glifos e círculos, materializando construtos capazes de atacar, proteger e controlar o campo de batalha.",
dossie:{
risco:"ALTO",
origem:"Artefato de canalização anômala.",
registro:"Os Grimórios conhecidos apresentam comportamento impossível de reproduzir por meios convencionais. Seus símbolos reorganizam-se constantemente e apenas indivíduos compatíveis conseguem interpretar corretamente seus glifos. Tentativas de copiar ou fotografar suas páginas resultam em registros incompletos ou totalmente ilegíveis.",
observacoes:[
"O Grimório funciona como catalisador de todas as técnicas.",
"Os construtos são formados por energia anômala solidificada.",
"Cada manifestação é temporária e desaparece ao término da técnica.",
"Especializado em versatilidade, adaptação e suporte tático."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Escriba Arcano",
descricao:"O usuário aprende a manifestar os primeiros glifos e construtos energéticos.",

bonus:[
"Desbloqueia Técnicas Grau I.",
"Canalização básica através do Grimório.",
"Maior estabilidade dos construtos."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Arquivista",
descricao:"O Grimório passa a sustentar diversas matrizes simultaneamente durante o combate.",

bonus:[
"Desbloqueia Técnicas Grau II.",
"Construtos mais resistentes.",
"Maior velocidade de conjuração."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Mestre dos Glifos",
descricao:"As matrizes tornam-se complexas o suficiente para criar grandes estruturas energéticas.",

bonus:[
"Desbloqueia Técnicas Grau III.",
"Glifos avançados.",
"Controle refinado dos construtos."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Grão-Grimório",
descricao:"O artefato opera em perfeita sintonia com seu portador, permitindo múltiplas manifestações simultâneas.",

bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máxima eficiência dos construtos.",
"Domínio absoluto do Grimório."
]
}

],

tecnicas:[

{
id:"correntes_arcanas",
grau:1,
nome:"Correntes Arcanas",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"Correntes de energia surgem de um círculo rúnico e envolvem rapidamente o alvo.",

efeitos:[
"O alvo fica Restrito.",
"Falha na resistência impede Correr.",
"As correntes desaparecem ao término da duração."
]
},

{
id:"disco_sigilar",
grau:1,
nome:"Disco Sigilar",
tipo:"Ação",
pp:2,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Um disco composto por glifos rotativos materializa-se diante do usuário, absorvendo parte do impacto recebido.",

efeitos:[
"Recebe +2 de Resistência.",
"Recebe +2 para resistir a ataques à distância.",
"O disco acompanha os movimentos do usuário."
]
},

{
id:"lanca_runica",
grau:1,
nome:"Lança Rúnica",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"",
descricao:"Um círculo rúnico projeta uma lança de energia condensada contra o alvo.",

efeitos:[
"Causa 2d6 de dano Energético.",
"Ignora 1 ponto de Armadura.",
"Em uma Ampliação causa +1d6 de dano."
]
},

{
id:"impulso_vetorial",
grau:2,
nome:"Impulso Vetorial",
tipo:"Ação",
pp:3,
alcance:"Cone",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"Uma poderosa onda de energia é liberada por um círculo rúnico, lançando tudo à sua frente.",

efeitos:[
"Causa 2d6 de dano.",
"Criaturas que falharem na resistência são empurradas 4 metros.",
"Objetos leves também são arremessados pela onda de impacto."
]
},
{
id:"laco_sigilar",
grau:2,
nome:"Laço Sigilar",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Um laço de energia anômala emerge de um glifo rotativo, envolvendo rapidamente o alvo antes de se contrair.",

efeitos:[
"O alvo fica Restrito.",
"Enquanto permanecer Restrito sofre -2 em Atletismo.",
"O usuário pode puxar o alvo até 2 metros por rodada como Ação Livre."
]
},

{
id:"prisma_arcano",
grau:2,
nome:"Prisma Arcano",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Um prisma geométrico de energia solidificada materializa-se no campo de batalha servindo como cobertura temporária.",

efeitos:[
"Cria Cobertura Média.",
"Possui Resistência equivalente a uma barreira comum definida pelo Mestre.",
"Bloqueia projéteis e linha de visão enquanto permanecer intacto."
]
},

{
id:"matriz_runica",
grau:3,
nome:"Matriz Rúnica",
tipo:"Ação",
pp:4,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Diversos círculos rúnicos sincronizam-se formando uma grande matriz energética que fortalece manifestações anômalas próximas.",

efeitos:[
"Aliados na área recebem +1 em todos os testes.",
"Técnicas Energéticas causam +1d6 de dano.",
"Os efeitos permanecem enquanto durar a matriz."
]
},

{
id:"laminas_astrais",
grau:3,
nome:"Lâminas Astrais",
tipo:"Ação",
pp:4,
alcance:"INT x2",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"",
descricao:"Lâminas de energia surgem ao redor do usuário e avançam contra seus adversários seguindo trajetórias impossíveis.",

efeitos:[
"Causa 4d6 de dano Energético.",
"Pode dividir o dano entre até três criaturas.",
"Em uma Ampliação ignora 2 pontos de Armadura."
]
},

{
id:"espelho_prismatico",
grau:3,
nome:"Espelho Prismático",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Prismas rúnicos distorcem a percepção do usuário criando imagens residuais que confundem os inimigos.",

efeitos:[
"Recebe +2 em Aparar.",
"Recebe +2 para resistir a ataques à distância.",
"A primeira vez que for atingido em cada rodada, o atacante sofre -2 no teste devido às imagens residuais."
]
},

{
id:"grimorio_absoluto",
grau:4,
nome:"Grimório Absoluto",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"O Grimório projeta diversos círculos e glifos simultaneamente, mantendo múltiplos construtos ativos ao mesmo tempo.",

efeitos:[
"Recebe automaticamente os benefícios de Disco Sigilar e Matriz Rúnica.",
"Pode manter uma técnica adicional de Grau I ativa sem custo.",
"Recebe +1 em testes de Espírito enquanto durar."
]
},

{
id:"julgamento_runico",
grau:4,
nome:"Julgamento Rúnico",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Diversos círculos rúnicos sobrepõem-se no céu antes de dispararem dezenas de construtos energéticos contra a área selecionada.",

efeitos:[
"Causa 6d6 de dano Energético.",
"Ignora 4 pontos de Armadura.",
"Falha na resistência deixa o alvo Abalado."
]
},

{
id:"biblioteca_viva",
grau:4,
nome:"Biblioteca Viva",
tipo:"Ação",
pp:6,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"O Grimório opera em sua capacidade máxima, criando continuamente novos glifos e construtos que respondem instantaneamente à vontade do usuário.",

efeitos:[
"Recebe automaticamente os benefícios de Correntes Arcanas, Disco Sigilar e Matriz Rúnica.",
"Uma vez por rodada pode utilizar uma técnica de Grau I sem gastar PP.",
"Construtos criados pelo usuário recebem +2 de Resistência.",
"Recebe +2 em Espírito.",
"Enquanto a técnica permanecer ativa, seus construtos emitem intensa luz rúnica."
]
},
]
},

/* ==================================================
                  NECROMANCIA
================================================== */

{

id:"necromancia",
nome:"Necromancia",
imagem:"mistico/necromancia.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mistico",
matriz:"Instável",
modoBonus:"acumulativo",
classificacao:"ENERGIA RESIDUAL • ENTROPIA • BIOLÓGICO • DRE",

descricao:"A Necromancia manipula a DRE (Densidade Residual Energética), uma energia anômala presente em todos os organismos vivos desde o Evento Zero, permitindo absorver, redirecionar ou dissipar essa energia.",
dossie:{
risco:"ALTO",
origem:"Anomalia biológica residual.",
registro:"Décadas após o Evento Zero foi constatado que praticamente toda forma de vida do planeta passou a acumular pequenas quantidades de Densidade Residual Energética (DRE). A Coalizão acredita que essa energia tornou-se parte da própria biosfera. Usuários classificados como Necromantes desenvolveram a rara capacidade de manipular esse resíduo energético, motivo pelo qual durante séculos foram confundidos com praticantes de magia relacionada aos mortos.",
observacoes:[
"A Necromancia não controla almas nem ressuscita cadáveres.",
"Organismos vivos também possuem DRE, porém em estado muito mais estável.",
"Corpos recém-mortos concentram grandes quantidades de energia residual.",
"Especializado em drenagem, desgaste biológico e manipulação energética."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Condutor Residual",
descricao:"O usuário aprende a detectar e manipular pequenas quantidades de energia residual biológica.",

bonus:[
"Desbloqueia Técnicas Grau I.",
"Percepção da DRE.",
"Canalização básica da energia residual."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Arauto da Entropia",
descricao:"A DRE passa a ser utilizada para acelerar processos de degradação celular e enfraquecimento biológico.",

bonus:[
"Desbloqueia Técnicas Grau II.",
"Maior eficiência na drenagem.",
"Controle ampliado da energia residual."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Guardião dos Ecos",
descricao:"Grandes quantidades de DRE podem ser acumuladas e reutilizadas durante o combate.",

bonus:[
"Desbloqueia Técnicas Grau III.",
"Reservatórios energéticos ampliados.",
"Manipulação avançada da entropia."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Senhor da Entropia",
descricao:"O usuário domina completamente o fluxo da energia residual presente nos organismos ao seu redor.",

bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máxima eficiência na absorção de DRE.",
"Domínio absoluto da Necromancia."
]
}

],

tecnicas:[

{
id:"toque_necrotico",
grau:1,
nome:"Toque Necrótico",
tipo:"Ação",
pp:2,
alcance:"Toque",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"O usuário desestabiliza violentamente a DRE presente nas células do alvo, causando falhas metabólicas instantâneas.",

efeitos:[
"Causa 2d6 de dano Biológico.",
"Falha na resistência deixa o alvo Vulnerável até o início do próximo turno.",
"Em uma Ampliação causa +1d6 de dano."
]
},

{
id:"roubo_vital",
grau:1,
nome:"Roubo Vital",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Parte da DRE do alvo é extraída e absorvida pelo usuário antes que o organismo consiga estabilizá-la.",

efeitos:[
"Causa 2d6 de dano Biológico.",
"O usuário recupera 1 PP caso cause pelo menos uma Ferida.",
"Não pode recuperar PP acima do máximo."
]
},

{
id:"eco_residual",
grau:1,
nome:"Eco Residual",
tipo:"Ação",
pp:2,
alcance:"Área Pequena",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"O usuário percebe rastros de DRE deixados por organismos vivos ou mortos, reconstruindo parcialmente acontecimentos recentes.",

efeitos:[
"Recebe +2 em Percepção e Investigação relacionadas à área.",
"Pode identificar quantos organismos passaram pelo local recentemente.",
"Pode distinguir assinaturas energéticas diferentes a critério do Mestre."
]
},

{
id:"putrefacao",
grau:2,
nome:"Putrefação",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"A estabilidade biológica do alvo entra em colapso, acelerando processos naturais de deterioração celular.",

efeitos:[
"O alvo recebe -2 de Resistência.",
"Enquanto durar sofre 1d6 de dano Biológico no início de cada turno.",
"Os efeitos encerram imediatamente caso a técnica seja dissipada."
]
},
{
id:"maos_residuais",
grau:2,
nome:"Mãos Residuais",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"A DRE presente no ambiente se condensa em braços espectrais de energia escura que agarram violentamente o alvo.",

efeitos:[
"O alvo fica Restrito.",
"Enquanto permanecer Restrito sofre -2 em Atletismo.",
"Falha na resistência impede Correr."
]
},

{
id:"nevoa_entropica",
grau:2,
nome:"Névoa Entrópica",
tipo:"Ação",
pp:3,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Uma névoa composta por partículas de DRE instável acelera o desgaste biológico de qualquer organismo que atravesse a área.",

efeitos:[
"Criaturas na área sofrem 2d6 de dano Biológico ao iniciarem seu turno.",
"Falha na resistência deixa o alvo Fatigado.",
"A área conta como Terreno Difícil."
]
},

{
id:"colapso_celular",
grau:3,
nome:"Colapso Celular",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"A DRE do alvo entra em colapso por alguns instantes, causando uma falha sistêmica em seu organismo.",

efeitos:[
"Causa 5d6 de dano Biológico.",
"Ignora 2 pontos de Armadura.",
"Em uma Ampliação deixa o alvo Abalado."
]
},

{
id:"legado_residual",
grau:3,
nome:"Legado Residual",
tipo:"Ação",
pp:4,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"O usuário passa a absorver automaticamente a DRE liberada por organismos derrotados próximos.",

efeitos:[
"Sempre que uma criatura sofrer uma Ferida em até INT metros, recupere 1 PP.",
"Pode recuperar no máximo 2 PP por rodada.",
"Não ultrapassa o PP máximo."
]
},

{
id:"mortalidade",
grau:3,
nome:"Mortalidade",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"O fluxo energético do alvo é marcado, tornando seu organismo cada vez mais instável conforme acumula danos.",

efeitos:[
"O alvo fica Marcado.",
"Enquanto estiver Ferido recebe +1d6 de dano Biológico de qualquer fonte.",
"Falha na resistência também reduz sua Resistência em -1."
]
},

{
id:"entropia",
grau:4,
nome:"Entropia",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Toda a DRE presente na área entra em desequilíbrio, acelerando continuamente o desgaste dos organismos afetados.",

efeitos:[
"Criaturas na área sofrem 2d6 de dano Biológico no início de cada turno.",
"Recebem -2 de Resistência.",
"Terreno orgânico torna-se deteriorado enquanto durar a técnica."
]
},

{
id:"colheita",
grau:4,
nome:"Colheita",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"O usuário absorve instantaneamente toda DRE liberada por organismos derrotados, convertendo-a em energia para alimentar suas próprias manifestações.",

efeitos:[
"Sempre que uma criatura for Incapacitada em até INT metros, recupere 2 PP.",
"Recebe +1 em Espírito até o início do próximo turno.",
"Não pode recuperar PP acima do máximo."
]
},

{
id:"requiem",
grau:4,
nome:"Réquiem",
tipo:"Ação",
pp:6,
alcance:"Área Grande",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Toda a DRE presente na região é atraída para um único ponto antes de ser liberada em uma devastadora onda entrópica que rompe o equilíbrio energético dos organismos próximos.",

efeitos:[
"Causa 6d6 de dano Biológico.",
"Ignora 4 pontos de Armadura.",
"Criaturas que falharem na resistência ficam Abaladas.",
"Para cada criatura Incapacitada pela técnica, recupere 1 PP (máximo de 3 PP)."
]
}
]
},


/* ==================================================
                  RITUALISMO
================================================== */

{

id:"ritualismo",
nome:"Ritualismo",
imagem:"mistico/ritualismo.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mistico",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"RITUAIS • CÍRCULOS • CANALIZAÇÃO • PREPARAÇÃO",

descricao:"O Ritualismo utiliza matrizes geométricas para concentrar energia anômala em uma área. Quanto maior o tempo de preparação, mais eficientes e duradouros tornam-se seus rituais.",
dossie:{
risco:"MÉDIO",
origem:"Anomalia de canalização ritualística.",
registro:"Pesquisadores da Coalizão concluíram que determinadas geometrias energéticas amplificam significativamente a estabilidade das Anomalias. Usuários do Ritualismo aprenderam a construir essas matrizes em campo utilizando glifos, marcadores e círculos de energia, permitindo criar áreas temporárias capazes de fortalecer aliados, enfraquecer inimigos ou alterar as propriedades do ambiente.",
observacoes:[
"A maioria das técnicas exige uma Preparação antes da ativação.",
"Os rituais permanecem ativos em uma área fixa.",
"O usuário pode encerrar um ritual voluntariamente como Ação Livre.",
"Especializado em suporte, fortalecimento e controle territorial."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Iniciador",
descricao:"O usuário aprende a construir pequenos círculos ritualísticos de rápida execução.",

bonus:[
"Desbloqueia Técnicas Grau I.",
"Preparação eficiente de pequenos rituais.",
"Maior estabilidade dos círculos."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Condutor",
descricao:"Diversos círculos podem operar simultaneamente sem interferência energética.",

bonus:[
"Desbloqueia Técnicas Grau II.",
"Maior alcance dos rituais.",
"Canalização aprimorada."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Arquiteto Ritual",
descricao:"Grandes matrizes energéticas passam a ser construídas em operações de longa duração.",

bonus:[
"Desbloqueia Técnicas Grau III.",
"Matrizes complexas.",
"Maior eficiência energética."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Grande Ritualista",
descricao:"O usuário domina completamente a construção de complexas redes ritualísticas capazes de alterar o campo de batalha inteiro.",

bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máxima estabilidade ritualística.",
"Domínio absoluto das matrizes."
]
}

],

tecnicas:[

{
id:"circulo_de_protecao",
grau:1,
nome:"Círculo de Proteção",
tipo:"Ação",
pp:2,
alcance:"Área Pequena",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Após uma breve preparação, um círculo ritualístico fortalece todos os aliados posicionados em seu interior.",

efeitos:[
"Preparação: 1 rodada.",
"Aliados na área recebem +2 de Resistência.",
"O efeito termina imediatamente ao deixar o círculo."
]
},

{
id:"ritual_de_purificacao",
grau:1,
nome:"Ritual de Purificação",
tipo:"Ação",
pp:2,
alcance:"Área Pequena",
duracao:"Instantâneo",
teste:"",
resistencia:"",
descricao:"Uma matriz energética remove impurezas e estabiliza temporariamente a energia anômala dos aliados.",

efeitos:[
"Preparação: 1 rodada.",
"Remove um efeito negativo em cada aliado dentro da área.",
"Também encerra efeitos de Envenenado ou Sangramento, se houver."
]
},

{
id:"ancoragem",
grau:1,
nome:"Ancoragem",
tipo:"Ação",
pp:2,
alcance:"Área Pequena",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"Runas distribuídas ao redor da área estabilizam o espaço, dificultando deslocamentos bruscos.",

efeitos:[
"Preparação: 1 rodada.",
"Criaturas que falharem na resistência ficam com metade do Deslocamento.",
"Investidas e Empurrões contra criaturas dentro da área sofrem -2."
]
},

{
id:"ritual_de_fortificacao",
grau:2,
nome:"Ritual de Fortificação",
tipo:"Ação",
pp:3,
alcance:"Área Pequena",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Um conjunto de glifos reforça temporariamente armas, armaduras e equipamentos aliados.",

efeitos:[
"Preparação: 2 rodadas.",
"Aliados recebem +1 em todos os testes envolvendo equipamentos.",
"Armas causam +1d6 de dano Energético enquanto permanecerem na área."
]
},
{
id:"circulo_restaurador",
grau:2,
nome:"Círculo Restaurador",
tipo:"Ação",
pp:3,
alcance:"Área Pequena",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Uma matriz ritualística estabiliza continuamente a energia dos aliados posicionados em seu interior.",

efeitos:[
"Preparação: 2 rodadas.",
"Aliados recuperam 1 PP no início do turno (máximo normal).",
"Aliados recebem +2 para resistir a efeitos de Medo e Abalo."
]
},

{
id:"vinculacao",
grau:2,
nome:"Vinculação",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Dois círculos menores unem energeticamente aliados, sincronizando parte de suas capacidades.",

efeitos:[
"Preparação: 2 rodadas.",
"Escolha dois aliados.",
"Ambos recebem +1 em todos os testes enquanto permanecerem a até INT metros um do outro."
]
},

{
id:"grande_matriz",
grau:3,
nome:"Grande Matriz",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Diversos círculos ritualísticos conectam-se formando uma enorme rede de canalização energética.",

efeitos:[
"Preparação: 3 rodadas.",
"Aliados na área recebem +2 em todos os testes.",
"Recuperam 1 PP ao início do turno (máximo normal).",
"Recebem +2 de Resistência."
]
},

{
id:"ritual_de_supressao",
grau:3,
nome:"Ritual de Supressão",
tipo:"Ação",
pp:4,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Uma matriz de interferência reduz drasticamente a estabilidade das manifestações anômalas dentro da área.",

efeitos:[
"Preparação: 3 rodadas.",
"Inimigos sofrem -2 em testes envolvendo Protocolos.",
"Falha na resistência também aumenta em +1 PP o custo da próxima técnica utilizada."
]
},

{
id:"ritual_de_convergencia",
grau:3,
nome:"Ritual de Convergência",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"Instantâneo",
teste:"",
resistencia:"",
descricao:"Toda a energia armazenada na matriz é redistribuída simultaneamente entre os aliados presentes.",

efeitos:[
"Preparação: 3 rodadas.",
"Todos os aliados recuperam 2 PP.",
"Remove a condição Abalado.",
"Não ultrapassa o PP máximo."
]
},

{
id:"grande_ritual",
grau:4,
nome:"Grande Ritual",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Uma vasta rede de círculos ritualísticos transforma completamente a área em um ponto de estabilização anômala.",

efeitos:[
"Preparação: 5 rodadas.",
"Aliados recebem +2 em todos os testes.",
"Recebem +2 de Resistência.",
"Recuperam 1 PP no início de cada turno."
]
},

{
id:"circulo_absoluto",
grau:4,
nome:"Círculo Absoluto",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Uma gigantesca matriz ritualística domina completamente o campo de batalha, estabilizando aliados e enfraquecendo qualquer manifestação hostil.",

efeitos:[
"Preparação: 5 rodadas.",
"Inimigos sofrem -2 em todos os testes.",
"Aliados recebem +2 em todos os testes.",
"Inimigos que falharem na resistência ficam Abalados."
]
},

{
id:"convergencia_total",
grau:4,
nome:"Convergência Total",
tipo:"Ação",
pp:6,
alcance:"Área Enorme",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"O ápice do Ritualismo. Diversas matrizes entram em funcionamento simultaneamente, alimentando umas às outras até transformar completamente a região.",

efeitos:[
"Preparação: 5 rodadas.",
"Recebe automaticamente os benefícios de Círculo de Proteção, Círculo Restaurador e Grande Matriz.",
"Aliados recuperam 2 PP imediatamente ao ativar o ritual.",
"O usuário recebe +2 em Espírito enquanto o ritual permanecer ativo.",
"Apenas um Grande Ritual pode permanecer ativo por vez."
]
},
]
},


/* ==================================================
                      RUNAS
================================================== */

{

id:"runas",
nome:"Runas",
imagem:"mistico/runas.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mistico",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"INSCRIÇÕES • MARCAÇÃO • ATIVAÇÃO • CATALISAÇÃO",

descricao:"Runas são inscrições anômalas que armazenam energia até serem ativadas por um gatilho específico, liberando seus efeitos no momento programado.",
dossie:{
risco:"MÉDIO",
origem:"Anomalia de inscrição energética.",
registro:"Cada runa funciona como um circuito energético incompleto. Enquanto permanece inscrita, mantém sua carga armazenada de forma estável. Quando o gatilho programado é atendido, toda a energia acumulada é liberada instantaneamente, produzindo o efeito desejado.",
observacoes:[
"Cada runa possui um gatilho de ativação.",
"Uma superfície pode conter apenas uma runa ativa, salvo indicação em contrário.",
"Runas permanecem até serem ativadas ou dissipadas.",
"Especializado em preparação, armadilhas e defesa territorial."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Escriba",
descricao:"O usuário aprende as primeiras inscrições energéticas.",

bonus:[
"Desbloqueia Técnicas Grau I.",
"Inscrições básicas.",
"Maior estabilidade das runas."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Runista",
descricao:"Diversas runas podem permanecer ativas simultaneamente.",

bonus:[
"Desbloqueia Técnicas Grau II.",
"Maior capacidade de inscrições.",
"Programação de gatilhos avançados."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Mestre Rúnico",
descricao:"As inscrições passam a compartilhar energia entre si.",

bonus:[
"Desbloqueia Técnicas Grau III.",
"Runas interligadas.",
"Maior alcance energético."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Arquiteto Rúnico",
descricao:"Grandes redes de inscrições podem ser construídas em poucos instantes.",

bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máxima estabilidade rúnica.",
"Domínio absoluto das inscrições."
]
}

],

tecnicas:[

{
id:"runa_explosiva",
grau:1,
nome:"Runa Explosiva",
tipo:"Ação",
pp:2,
alcance:"Toque",
duracao:"Cena",
teste:"Espírito",
resistencia:"Agilidade",
descricao:"Uma runa é gravada em uma superfície e permanece dormente até ser ativada.",

efeitos:[
"Ativação: Contato ou comando do usuário.",
"Causa 3d6 de dano Energético em Área Pequena.",
"Após ativada, a runa é destruída."
]
},

{
id:"runa_de_alarme",
grau:1,
nome:"Runa de Alarme",
tipo:"Ação",
pp:2,
alcance:"Toque",
duracao:"Cena",
teste:"",
resistencia:"",
descricao:"Uma inscrição detecta qualquer intrusão dentro da área programada.",

efeitos:[
"Ativação: Movimento.",
"O usuário identifica imediatamente a ativação da runa.",
"Pode ser programada para ignorar criaturas específicas."
]
},

{
id:"runa_de_reforco",
grau:1,
nome:"Runa de Reforço",
tipo:"Ação",
pp:2,
alcance:"Toque",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Uma runa fortalece temporariamente a estrutura de um equipamento.",

efeitos:[
"Ativação: Imediata.",
"Armas recebem +1d6 de dano Energético ou armaduras concedem +2 de Resistência.",
"Apenas uma Runa de Reforço pode afetar o mesmo equipamento."
]
},

{
id:"runa_de_aprisionamento",
grau:2,
nome:"Runa de Aprisionamento",
tipo:"Ação",
pp:3,
alcance:"Toque",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"Ao ser ativada, a runa projeta correntes energéticas que prendem o alvo ao solo.",

efeitos:[
"Ativação: Contato.",
"O alvo fica Restrito.",
"Falha na resistência impede Correr."
]
},
{
id:"runa_cinetica",
grau:2,
nome:"Runa Cinética",
tipo:"Ação",
pp:3,
alcance:"Toque",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Força",
descricao:"A runa acumula energia vetorial e a libera em uma poderosa onda de impacto quando ativada.",

efeitos:[
"Ativação: Contato ou comando do usuário.",
"Causa 2d6 de dano Energético em Cone.",
"Criaturas que falharem na resistência são empurradas 4 metros e ficam Caídas."
]
},

{
id:"runa_restauradora",
grau:2,
nome:"Runa Restauradora",
tipo:"Ação",
pp:3,
alcance:"Toque",
duracao:"Instantâneo",
teste:"",
resistencia:"",
descricao:"Uma inscrição estabiliza imediatamente a energia de quem a ativa.",

efeitos:[
"Ativação: Contato de um aliado ou comando do usuário.",
"O alvo recupera 2 PP.",
"Remove a condição Abalado.",
"A runa é consumida após a ativação."
]
},

{
id:"runa_de_reflexao",
grau:3,
nome:"Runa de Reflexão",
tipo:"Ação",
pp:4,
alcance:"Toque",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Inscrita sobre um escudo, armadura ou cobertura, a runa devolve parte da energia recebida ao agressor.",

efeitos:[
"Ativação: Ao sofrer um ataque.",
"O atacante sofre 3d6 de dano Energético.",
"A runa pode ser ativada apenas uma vez por rodada."
]
},

{
id:"rede_runica",
grau:3,
nome:"Rede Rúnica",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"Cena",
teste:"",
resistencia:"",
descricao:"Diversas runas são conectadas por uma mesma matriz energética, permitindo que compartilhem informações e ativação.",

efeitos:[
"Até quatro runas tornam-se vinculadas.",
"Uma runa pode ativar qualquer outra da rede.",
"O usuário pode ativar qualquer runa da rede como Ação Livre."
]
},

{
id:"runa_de_supressao",
grau:3,
nome:"Runa de Supressão",
tipo:"Ação",
pp:4,
alcance:"Toque",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Ao ser ativada, a inscrição interfere na estabilidade anômala do alvo, dificultando a utilização de Protocolos.",

efeitos:[
"Ativação: Contato.",
"O alvo sofre -2 em testes envolvendo Protocolos.",
"A próxima técnica utilizada pelo alvo custa +1 PP."
]
},

{
id:"campo_runico",
grau:4,
nome:"Campo Rúnico",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"Cena",
teste:"",
resistencia:"",
descricao:"Uma vasta região é coberta por dezenas de inscrições interligadas capazes de responder a qualquer invasão.",

efeitos:[
"O usuário pode manter até seis runas diferentes na área.",
"Todas compartilham a mesma Rede Rúnica.",
"Cada runa pode possuir um gatilho diferente."
]
},

{
id:"reacao_em_cadeia",
grau:4,
nome:"Reação em Cadeia",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"Instantâneo",
teste:"",
resistencia:"",
descricao:"A ativação de uma única runa desencadeia uma sequência programada de ativações em todas as inscrições vinculadas.",

efeitos:[
"Todas as runas da Rede Rúnica são ativadas imediatamente.",
"Cada runa resolve seus efeitos normalmente.",
"Uma mesma criatura não pode ser afetada duas vezes pela mesma runa."
]
},

{
id:"cidade_runica",
grau:4,
nome:"Cidade Rúnica",
tipo:"Ação",
pp:6,
alcance:"Área Enorme",
duracao:"Cena",
teste:"",
resistencia:"",
descricao:"O usuário transforma toda a região em um gigantesco circuito rúnico, onde cada superfície pode funcionar como um ponto de ativação.",

efeitos:[
"O limite de runas ativas torna-se 10.",
"As runas podem ser inscritas em qualquer superfície sólida da área.",
"Todas as runas passam a integrar automaticamente uma única Rede Rúnica.",
"O usuário pode escolher quais runas serão ativadas sempre que um gatilho for acionado."
]
},
]
},

/* ==================================================
                   SELAMENTO
================================================== */

{

id:"selamento",
nome:"Selamento",
imagem:"mistico/selamento.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mistico",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"SUPRESSÃO • CONTENÇÃO • INTERDIÇÃO • ANULAÇÃO",

descricao:"O Selamento utiliza matrizes de contenção para interromper ou restringir o fluxo de energia anômala, enfraquecendo Protocolos, Anomalias e outras manifestações energéticas.",
dossie:{
risco:"ALTO",
origem:"Anomalia de contenção energética.",
registro:"Pesquisadores da Coalizão acreditam que os primeiros usuários deste protocolo surgiram durante as tentativas de conter Anomalias extremamente instáveis. Ao invés de destruir essas manifestações, descobriram ser muito mais eficiente restringir o fluxo energético responsável por sua existência.",
observacoes:[
"Especializado em neutralizar Protocolos e Anomalias.",
"Grande parte das técnicas afeta apenas manifestações energéticas.",
"Pouco eficiente para causar dano direto.",
"Considerado um dos protocolos mais valiosos em operações de contenção."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Contensor",
descricao:"O usuário aprende os primeiros selos capazes de limitar o fluxo de energia anômala.",

bonus:[
"Desbloqueia Técnicas Grau I.",
"Selos básicos de contenção.",
"Maior estabilidade energética."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Interditor",
descricao:"Os selos passam a interferir diretamente em manifestações anômalas ativas.",

bonus:[
"Desbloqueia Técnicas Grau II.",
"Supressão aprimorada.",
"Maior eficiência contra Protocolos."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Executor",
descricao:"Grandes matrizes de contenção tornam-se capazes de aprisionar enormes quantidades de energia.",

bonus:[
"Desbloqueia Técnicas Grau III.",
"Contenção avançada.",
"Maior estabilidade dos selos."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Carcereiro",
descricao:"O usuário domina completamente a arte da contenção energética.",

bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máxima eficiência dos selamentos.",
"Domínio absoluto das matrizes de contenção."
]
}

],

tecnicas:[

{
id:"selo_de_restricao",
grau:1,
nome:"Selo de Restrição",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"Um selo é marcado sobre o alvo, limitando parcialmente seus movimentos através da supressão energética.",

efeitos:[
"O alvo tem seu Deslocamento reduzido pela metade.",
"Não pode Correr enquanto permanecer afetado.",
"Falha na resistência também impõe -1 em Atletismo."
]
},

{
id:"selo_silencioso",
grau:1,
nome:"Selo Silencioso",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Uma marca de contenção interfere no fluxo energético do alvo, tornando qualquer manifestação anômala mais difícil.",

efeitos:[
"A próxima técnica utilizada pelo alvo custa +1 PP.",
"O alvo sofre -2 em testes para manter técnicas sustentadas.",
"Não afeta criaturas sem Protocolos."
]
},

{
id:"marca_de_contencao",
grau:1,
nome:"Marca de Contenção",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Uma inscrição energética reduz temporariamente a estabilidade das manifestações anômalas do alvo.",

efeitos:[
"O alvo sofre -1 em Espírito.",
"Recebe -2 em testes envolvendo Protocolos.",
"Anomalias sustentadas tornam-se visivelmente instáveis."
]
},

{
id:"correntes_de_selamento",
grau:2,
nome:"Correntes de Selamento",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"Correntes formadas por matrizes de contenção aprisionam o alvo e enfraquecem sua energia anômala.",

efeitos:[
"O alvo fica Restrito.",
"Enquanto permanecer preso sofre -2 em testes envolvendo Protocolos.",
"Falha na resistência impede qualquer movimento voluntário."
]
},
{
id:"zona_nula",
grau:2,
nome:"Zona Nula",
tipo:"Ação",
pp:3,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Uma matriz de contenção cria uma região onde a energia anômala torna-se instável e difícil de controlar.",

efeitos:[
"Todas as criaturas na área sofrem -2 em testes envolvendo Protocolos.",
"O custo de técnicas aumenta em +1 PP.",
"Técnicas sustentadas exigem um novo teste de manutenção a cada rodada."
]
},

{
id:"ruptura_arcana",
grau:2,
nome:"Ruptura Arcana",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"Instantâneo",
teste:"Espírito",
resistencia:"Espírito",
descricao:"O usuário rompe violentamente a estabilidade de uma manifestação anômala ativa.",

efeitos:[
"Escolha uma técnica sustentada dentro do alcance.",
"O usuário realiza um teste resistido de Espírito.",
"Se vencer, a técnica é imediatamente dissipada.",
"Em uma Ampliação o alvo também fica Abalado."
]
},

{
id:"prisao_hexagonal",
grau:3,
nome:"Prisão Hexagonal",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"Seis pilares de contenção erguem uma prisão energética capaz de limitar completamente os movimentos do alvo.",

efeitos:[
"O alvo fica Imobilizado.",
"Não pode utilizar Investidas ou Correr.",
"Sofre -2 em todos os testes envolvendo Protocolos."
]
},

{
id:"selo_absoluto",
grau:3,
nome:"Selo Absoluto",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"1 rodada",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Uma poderosa matriz de supressão bloqueia temporariamente o fluxo de energia anômala do alvo.",

efeitos:[
"O alvo não pode utilizar Protocolos até o início do próximo turno.",
"Técnicas sustentadas são imediatamente encerradas.",
"Não afeta habilidades que não dependam de energia anômala."
]
},

{
id:"interdicao",
grau:3,
nome:"Interdição",
tipo:"Ação",
pp:4,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Uma área inteira é marcada por selos de contenção que dificultam qualquer manifestação energética.",

efeitos:[
"Criaturas na área sofrem -2 em Espírito.",
"Recebem -2 em testes envolvendo Protocolos.",
"O custo de todas as técnicas aumenta em +1 PP."
]
},

{
id:"dominio_de_contencao",
grau:4,
nome:"Domínio de Contenção",
tipo:"Ação",
pp:5,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Uma gigantesca rede de selos cobre toda a área, enfraquecendo continuamente qualquer manifestação anômala.",

efeitos:[
"Criaturas hostis sofrem -2 em todos os testes envolvendo Protocolos.",
"O custo de técnicas aumenta em +1 PP.",
"Técnicas sustentadas sofrem -2 em testes de manutenção."
]
},

{
id:"carcere_energetico",
grau:4,
nome:"Cárcere Energético",
tipo:"Ação",
pp:5,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"Diversas matrizes de contenção convergem para aprisionar completamente a energia anômala de um único alvo.",

efeitos:[
"O alvo fica Imobilizado.",
"Não pode utilizar Protocolos.",
"Recebe -2 em Resistência enquanto permanecer aprisionado."
]
},

{
id:"selamento_absoluto",
grau:4,
nome:"Selamento Absoluto",
tipo:"Ação",
pp:6,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Espírito",
descricao:"O ápice do protocolo. Centenas de selos sincronizam-se formando uma gigantesca matriz de contenção capaz de neutralizar quase toda atividade anômala dentro da região.",

efeitos:[
"Criaturas hostis sofrem -4 em testes envolvendo Protocolos.",
"O custo de todas as técnicas aumenta em +2 PP.",
"Técnicas sustentadas são imediatamente dissipadas ao entrar na área.",
"Criaturas que falharem na resistência ficam Abaladas."
]
},
]
},

/* ==================================================
                   XAMANISMO
================================================== */

{

id:"xamanismo",
nome:"Xamanismo",
imagem:"mistico/xamanismo.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mistico",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"BIOSFERA • SIMBIOSE • FAUNA • FLORA",

descricao:"O Xamanismo estabelece uma conexão com a biosfera anômala, manipulando plantas, fungos e outros organismos para controlar e transformar o ambiente ao seu redor.",
dossie:{
risco:"MÉDIO",
origem:"Anomalia de simbiose biológica.",
registro:"Décadas de estudos demonstraram que a flora e a microbiota do planeta desenvolveram uma complexa rede energética após a contaminação atmosférica. Usuários classificados como Xamãs conseguem interagir diretamente com essa rede, acelerando o crescimento vegetal, estimulando colônias fúngicas e reorganizando ecossistemas locais em poucos segundos.",
observacoes:[
"O protocolo depende da presença de matéria orgânica ou solo natural.",
"Ambientes ricos em vegetação potencializam diversas técnicas.",
"Não utiliza espíritos ou entidades sobrenaturais.",
"Especializado em controle territorial, suporte e adaptação ambiental."
]
},

graus:[

{
grau:1,
titulo:"GRAU I",
nome:"Vinculado",
descricao:"O usuário estabelece sua primeira conexão consciente com a biosfera anômala.",

bonus:[
"Desbloqueia Técnicas Grau I.",
"Maior sensibilidade à vida ao redor.",
"Estimulação biológica básica."
]
},

{
grau:2,
titulo:"GRAU II",
nome:"Condutor Natural",
descricao:"A vegetação responde rapidamente aos estímulos energéticos do usuário.",

bonus:[
"Desbloqueia Técnicas Grau II.",
"Maior alcance da simbiose.",
"Crescimento vegetal acelerado."
]
},

{
grau:3,
titulo:"GRAU III",
nome:"Guardião da Biosfera",
descricao:"Grandes áreas podem ser sincronizadas simultaneamente.",

bonus:[
"Desbloqueia Técnicas Grau III.",
"Controle avançado do ambiente.",
"Maior estabilidade biológica."
]
},

{
grau:4,
titulo:"GRAU IV",
nome:"Avatar da Biosfera",
descricao:"O usuário torna-se um catalisador vivo da rede biológica anômala.",

bonus:[
"Desbloqueia Técnicas Grau IV.",
"Máxima integração com a biosfera.",
"Domínio absoluto da simbiose."
]
}

],

tecnicas:[

{
id:"raizes_emergentes",
grau:1,
nome:"Raízes Emergentes",
tipo:"Ação",
pp:2,
alcance:"INT",
duracao:"3 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"Raízes e cipós rompem o solo e prendem rapidamente o alvo.",

efeitos:[
"O alvo fica Restrito.",
"Falha na resistência impede Correr.",
"O terreno na área torna-se Difícil."
]
},

{
id:"crescimento_acelerado",
grau:1,
nome:"Crescimento Acelerado",
tipo:"Ação",
pp:2,
alcance:"Área Pequena",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"A vegetação cresce de forma explosiva, formando barreiras naturais e dificultando a movimentação.",

efeitos:[
"A área torna-se Terreno Difícil.",
"Aliados atrás da vegetação recebem Cobertura Média.",
"A vegetação desaparece gradualmente ao término da duração."
]
},

{
id:"esporos_restauradores",
grau:1,
nome:"Esporos Restauradores",
tipo:"Ação",
pp:2,
alcance:"Área Pequena",
duracao:"Instantâneo",
teste:"",
resistencia:"",
descricao:"Uma nuvem de esporos simbióticos estabiliza temporariamente o metabolismo dos aliados.",

efeitos:[
"Todos os aliados na área recuperam 1 PP.",
"Recebem +2 para resistir a Veneno e Doenças até o fim da cena.",
"Não ultrapassa o PP máximo."
]
},

{
id:"cipos_constritores",
grau:2,
nome:"Cipós Constritores",
tipo:"Ação",
pp:3,
alcance:"INT",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Força",
descricao:"Espessas videiras se enrolam continuamente ao redor do alvo, comprimindo seus movimentos.",

efeitos:[
"O alvo fica Imobilizado.",
"Enquanto permanecer preso sofre -2 em Atletismo.",
"Pode repetir o teste de resistência ao final de cada turno."
]
},
{
id:"flores_toxicas",
grau:2,
nome:"Flores Tóxicas",
tipo:"Ação",
pp:3,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"Espírito",
resistencia:"Vigor",
descricao:"Flores anômalas desabrocham rapidamente liberando um pólen altamente irritante e tóxico.",

efeitos:[
"A área torna-se contaminada.",
"Criaturas que iniciarem o turno na área sofrem 2d6 de dano Biológico.",
"Falha na resistência deixa o alvo Envenenado."
]
},

{
id:"micelio_sensorial",
grau:2,
nome:"Micélio Sensorial",
tipo:"Ação",
pp:3,
alcance:"Área Grande",
duracao:"Cena",
teste:"",
resistencia:"",
descricao:"Uma rede de fungos microscópicos espalha-se pelo solo transmitindo qualquer vibração diretamente ao usuário.",

efeitos:[
"O usuário detecta qualquer criatura em contato com o solo dentro da área.",
"Recebe +2 em Percepção e Sobrevivência.",
"Inimigos não recebem benefícios por Furtividade enquanto estiverem sobre o solo afetado."
]
},

{
id:"floresta_instantanea",
grau:3,
nome:"Floresta Instantânea",
tipo:"Ação",
pp:4,
alcance:"Área Grande",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"A biosfera responde violentamente, fazendo árvores, raízes e vegetação crescerem em poucos segundos.",

efeitos:[
"A área inteira torna-se Terreno Difícil.",
"Aliados recebem Cobertura Média.",
"Inimigos sofrem -2 em Atletismo."
]
},

{
id:"colonia_fungica",
grau:3,
nome:"Colônia Fúngica",
tipo:"Ação",
pp:4,
alcance:"Área Média",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Uma colônia de fungos simbióticos espalha-se rapidamente fortalecendo aliados e enfraquecendo organismos hostis.",

efeitos:[
"Aliados recuperam 1 PP no início do turno.",
"Inimigos sofrem -2 em Vigor.",
"Criaturas Envenenadas também ficam Abaladas."
]
},

{
id:"guardiao_vegetal",
grau:3,
nome:"Guardião Vegetal",
tipo:"Ação",
pp:4,
alcance:"INT",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Raízes, cipós e troncos formam um enorme construto vegetal controlado diretamente pelo usuário.",

efeitos:[
"O Guardião ocupa um espaço Grande.",
"Possui Resistência +2 e Aparar +2.",
"Uma vez por rodada pode realizar um ataque causando 4d6 de dano Biológico e deixando o alvo Restrito até o início do próximo turno."
]
},

{
id:"coracao_da_floresta",
grau:4,
nome:"Coração da Floresta",
tipo:"Ação",
pp:5,
alcance:"Área Enorme",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"Toda a vegetação da região entra em perfeita sintonia com o usuário, protegendo aliados e dificultando o avanço inimigo.",

efeitos:[
"Aliados recebem +2 em Resistência.",
"Inimigos tratam toda a área como Terreno Difícil.",
"Aliados recebem Cobertura Média enquanto permanecerem na área."
]
},

{
id:"simbiose_total",
grau:4,
nome:"Simbiose Total",
tipo:"Ação",
pp:5,
alcance:"Pessoal",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"O organismo do usuário sincroniza completamente com a biosfera anômala, regenerando-se e respondendo aos estímulos do ambiente.",

efeitos:[
"Recebe +2 em Força e Vigor.",
"Recupera 1 PP no início de cada turno.",
"Recebe +2 para resistir a Venenos, Doenças e efeitos Biológicos."
]
},

{
id:"ecossistema_absoluto",
grau:4,
nome:"Ecossistema Absoluto",
tipo:"Ação",
pp:6,
alcance:"Área Enorme",
duracao:"5 rodadas",
teste:"",
resistencia:"",
descricao:"A região inteira responde ao chamado da biosfera anômala. Raízes, fungos, cipós e vegetação transformam o campo de batalha em um ambiente completamente vivo e hostil aos inimigos.",

efeitos:[
"A área inteira torna-se Terreno Difícil para inimigos.",
"Aliados recebem +2 em todos os testes.",
"Inimigos sofrem 2d6 de dano Biológico no início de cada turno.",
"Aliados recuperam 1 PP no início do turno.",
"Criaturas Restritas na área sofrem -2 em Resistência."
]
},
]
},
);
// ==================================================
// MENTAIS
// ==================================================

window.ST0_PROTOCOLOS.mentais.push(
/* ==================================================
                 CLARIVIDÊNCIA
================================================== */

{
id:"clarividencia",
nome:"Clarividência",
imagem:"mentais/clarividencia.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mentais",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"Mental",
descricao:"Projeta os sentidos além do próprio corpo para observar pessoas, objetos e locais distantes sem deslocar a própria consciência.",
dossie:"A Clarividência amplia a percepção para além das limitações físicas do corpo, permitindo observar ambientes remotos através de um fenômeno psíquico ainda não compreendido pela Coalizão. Diferente da Projeção Astral, a consciência permanece ancorada ao corpo durante todo o processo, reduzindo significativamente os riscos de interferência anômala. Agentes especializados utilizam este protocolo para reconhecimento, vigilância, busca de alvos, análise de cenários e coleta de informações antes de operações críticas.",

graus:[
{
grau:"I",
descricao:"Expande os sentidos para observar áreas próximas e acompanhar alvos dentro do alcance do protocolo."
},
{
grau:"II",
descricao:"Aumenta o alcance da percepção e permite alternar rapidamente entre diferentes pontos de observação."
},
{
grau:"III",
descricao:"A percepção torna-se mais precisa, identificando detalhes ocultos e acompanhando múltiplos alvos simultaneamente."
},
{
grau:"IV",
descricao:"Os sentidos ultrapassam grandes distâncias, permitindo reconhecimento estratégico e vigilância contínua de áreas extensas."
}
],

tecnicas:[

{
nome:"Olhar Remoto",
grau:1,
pp:1,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Projeta a percepção para um ponto dentro do alcance, permitindo observar o ambiente sem deslocar o corpo."
},

{
nome:"Foco Longínquo",
grau:1,
pp:1,
acao:"Livre",
alcance:"Pessoal",
duracao:"5 Rodadas",
descricao:"Ignora parcialmente obstáculos visuais, ampliando detalhes e facilitando identificar criaturas ou objetos distantes."
},

{
nome:"Visão Panorâmica",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Amplia o campo de visão, reduzindo pontos cegos e dificultando aproximações despercebidas."
},

{
nome:"Marca Visual",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"10 Minutos",
descricao:"Após observar um alvo, acompanha sua posição enquanto permanecer dentro do alcance do protocolo."
},

{
nome:"Leitura de Ambiente",
grau:3,
pp:2,
acao:"Ação",
alcance:"Espírito x2",
duracao:"Instantânea",
descricao:"Analisa rapidamente um ambiente, destacando rotas, coberturas, entradas, saídas e possíveis ameaças."
},

{
nome:"Observador Silencioso",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito x2",
duracao:"10 Rodadas",
descricao:"Projeta a percepção sem emitir qualquer assinatura anômala perceptível para outros protocolos mentais."
},



{
nome:"Perspectiva Elevada",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Projeta a visão para uma posição elevada, obtendo uma perspectiva ampla da área observada."
},

{
nome:"Visão Compartilhada",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Compartilha temporariamente a percepção obtida pelo protocolo com um aliado disposto dentro do alcance."
},

{
nome:"Rastreamento Visual",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito x4",
duracao:"10 Rodadas",
descricao:"Mantém a percepção continuamente fixada em um alvo observado, acompanhando seus deslocamentos enquanto permanecer dentro do alcance."
},

{
nome:"Campo de Vigilância",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito x3",
duracao:"5 Rodadas",
descricao:"Distribui a percepção entre diferentes pontos da área, monitorando simultaneamente múltiplas direções."
},

{
nome:"Olho Estratégico",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito x4",
duracao:"Instantânea",
descricao:"Analisa completamente um ambiente, identificando movimentações, rotas, coberturas, posições elevadas e possíveis ameaças."
},

{
nome:"Horizonte Infinito",
grau:4,
pp:6,
acao:"Ação",
alcance:"Especial",
duracao:"10 Rodadas",
descricao:"Projeta a percepção até o limite do protocolo, permitindo observar regiões extremamente distantes sem deslocar a própria consciência."

}
]
},
/* ==================================================
                    COGNIÇÃO
================================================== */

{
id:"cognicao",
nome:"Cognição",
imagem:"mentais/cognicao.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mentais",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"Mental",
descricao:"Aprimora as capacidades cognitivas para acelerar raciocínio, percepção, aprendizado e tomada de decisões em qualquer situação com extrema eficiência.",
dossie:"A Cognição potencializa o processamento cerebral por meio da atividade anômala, ampliando drasticamente a velocidade com que informações são analisadas e decisões são tomadas. Usuários desenvolvem capacidades intelectuais muito acima do padrão humano, tornando-se estrategistas, investigadores e analistas excepcionais. Diferente da Telepatia, este protocolo atua exclusivamente sobre a própria mente, sem interferir diretamente na consciência de terceiros.",

graus:[
{
grau:"I",
descricao:"Aumenta a velocidade de raciocínio e melhora a capacidade de análise durante situações de pressão."
},
{
grau:"II",
descricao:"Permite processar grandes quantidades de informações e reagir com maior eficiência."
},
{
grau:"III",
descricao:"A mente alcança desempenho extraordinário, identificando padrões e soluções quase instantaneamente."
},
{
grau:"IV",
descricao:"O processamento cognitivo aproxima-se dos limites teóricos da capacidade humana, executando análises extremamente complexas em segundos."
}
],

tecnicas:[

{
nome:"Análise Instantânea",
grau:1,
pp:1,
acao:"Livre",
alcance:"Pessoal",
duracao:"1 Rodada",
descricao:"Processa rapidamente informações do ambiente, facilitando avaliações e decisões imediatas."
},

{
nome:"Foco Absoluto",
grau:1,
pp:1,
acao:"Livre",
alcance:"Pessoal",
duracao:"5 Rodadas",
descricao:"Elimina distrações, aumentando significativamente a concentração durante tarefas complexas."
},

{
nome:"Memória Eidética",
grau:2,
pp:2,
acao:"Livre",
alcance:"Pessoal",
duracao:"Especial",
descricao:"Recorda com extrema precisão informações anteriormente observadas pelo usuário."
},

{
nome:"Cálculo Balístico",
grau:2,
pp:2,
acao:"Livre",
alcance:"Pessoal",
duracao:"1 Rodada",
descricao:"Calcula trajetórias, distâncias e movimentos para otimizar ações que dependam de precisão."
},

{
nome:"Leitura de Padrões",
grau:3,
pp:3,
acao:"Ação Livre",
alcance:"Pessoal",
duracao:"5 Rodadas",
descricao:"Identifica padrões de comportamento, movimentação ou funcionamento com grande rapidez."
},

{
nome:"Aprendizado Relâmpago",
grau:3,
pp:3,
acao:"Ação",
alcance:"Pessoal",
duracao:"Especial",
descricao:"Assimila rapidamente novos conhecimentos, procedimentos ou informações durante uma operação."
},


{
nome:"Processamento Paralelo",
grau:3,
pp:3,
acao:"Livre",
alcance:"Pessoal",
duracao:"5 Rodadas",
descricao:"Executa múltiplas linhas de raciocínio simultaneamente, reduzindo a sobrecarga durante situações complexas."
},

{
nome:"Predição Tática",
grau:4,
pp:4,
acao:"Livre",
alcance:"Pessoal",
duracao:"3 Rodadas",
descricao:"Analisa inúmeras possibilidades em instantes, antecipando as ações mais prováveis dos oponentes durante o combate."
},

{
nome:"Mente Estratégica",
grau:4,
pp:4,
acao:"Ação",
alcance:"Pessoal",
duracao:"10 Minutos",
descricao:"Organiza rapidamente grandes volumes de informações, facilitando planejamento, coordenação e tomada de decisões sob pressão."
},

{
nome:"Sobrecarga Cognitiva",
grau:4,
pp:5,
acao:"Livre",
alcance:"Pessoal",
duracao:"3 Rodadas",
descricao:"Leva o cérebro ao limite, ampliando drasticamente velocidade de raciocínio, percepção e capacidade de processamento mental."
},

{
nome:"Gênio Instantâneo",
grau:4,
pp:5,
acao:"Ação",
alcance:"Pessoal",
duracao:"Especial",
descricao:"Resolve problemas extremamente complexos, identifica soluções improváveis e realiza deduções quase impossíveis em poucos instantes."
},

{
nome:"Singularidade Cognitiva",
grau:4,
pp:6,
acao:"Livre",
alcance:"Pessoal",
duracao:"5 Rodadas",
descricao:"Eleva temporariamente o processamento cerebral ao máximo, executando análises, cálculos e estratégias com eficiência sobre-humana."
}
]

},
/* ==================================================
                  NEUROCINESE
================================================== */

{
id:"neurocinese",
nome:"Neurocinese",
imagem:"mentais/neurocinese.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mentais",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"Mental",
descricao:"Manipula impulsos do sistema nervoso para alterar movimentos, sentidos e respostas fisiológicas de organismos vivos com extrema precisão.",
dossie:"A Neurocinese atua diretamente sobre os impulsos bioelétricos do sistema nervoso, permitindo interferir na comunicação entre cérebro, nervos e músculos. Diferente da Telepatia, este protocolo não acessa pensamentos, memórias ou emoções, limitando-se exclusivamente ao funcionamento fisiológico do organismo. Seu uso é frequente em contenção, incapacitação e suporte médico, exigindo enorme precisão para evitar danos permanentes.",

graus:[
{
grau:"I",
descricao:"Permite interferências simples nos impulsos nervosos, alterando movimentos e sensações localizadas."
},
{
grau:"II",
descricao:"Amplia o controle sobre grupos musculares e respostas sensoriais mais complexas."
},
{
grau:"III",
descricao:"Manipula simultaneamente diferentes sistemas nervosos com elevado nível de precisão."
},
{
grau:"IV",
descricao:"Alcança domínio quase absoluto sobre impulsos neurais, permitindo intervenções extremamente refinadas."
}
],

tecnicas:[

{
nome:"Espasmo Neural",
grau:1,
pp:1,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Provoca uma contração involuntária que prejudica momentaneamente os movimentos do alvo."
},

{
nome:"Anestesia Local",
grau:1,
pp:1,
acao:"Ação",
alcance:"Toque",
duracao:"5 Rodadas",
descricao:"Suprime temporariamente a sensibilidade de uma região específica do corpo."
},

{
nome:"Sobrecarga Sensorial",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Amplifica temporariamente estímulos nervosos, dificultando concentração e coordenação do alvo."
},

{
nome:"Bloqueio Motor",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"1 Rodada",
descricao:"Interrompe parcialmente os impulsos nervosos responsáveis pelos movimentos voluntários."
},

{
nome:"Reflexos Forçados",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Estimula artificialmente reflexos musculares, provocando movimentos involuntários rápidos."
},

{
nome:"Silêncio Neural",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Reduz drasticamente a transmissão de impulsos nervosos em uma região específica do organismo."
},
{
nome:"Hiperestimulação",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Acelera impulsos nervosos, aumentando temporariamente velocidade de reação ou sobrecarregando o sistema neural do alvo."
},

{
nome:"Paralisia Neural",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Interrompe temporariamente a comunicação entre cérebro e músculos, impedindo movimentos voluntários sem afetar a consciência."
},

{
nome:"Controle Muscular",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Manipula grupos musculares específicos, forçando movimentos involuntários ou impedindo determinadas ações físicas."
},

{
nome:"Supressão Sensorial",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Bloqueia temporariamente um dos sentidos do alvo ao interromper os impulsos nervosos correspondentes."
},

{
nome:"Reinicialização Neural",
grau:4,
pp:5,
acao:"Ação",
alcance:"Toque",
duracao:"Instantânea",
descricao:"Restaura padrões normais de atividade nervosa, encerrando efeitos fisiológicos causados por Neurocinese ou condições semelhantes."
},

{
nome:"Domínio Neural",
grau:4,
pp:6,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Assume controle completo do sistema nervoso periférico do alvo, limitando seus movimentos sem acessar pensamentos ou memórias."
}

]
},

/* ==================================================
                  PRECOGNIÇÃO
================================================== */

{
id:"precognicao",
nome:"Precognição",
imagem:"mentais/precognicao.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mentais",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"Mental",
descricao:"Percebe probabilidades futuras para antecipar acontecimentos, prever ações e reagir antes que eventos ocorram durante qualquer situação crítica.",
dossie:"A Precognição interpreta milhares de probabilidades futuras geradas pela atividade anômala do cérebro. Em vez de revelar um destino absoluto, o protocolo calcula continuamente possibilidades, permitindo antecipar movimentos, prever ameaças e explorar oportunidades antes que ocorram.",

graus:[
{
grau:"I",
descricao:"Antecipa acontecimentos imediatos e reduz drasticamente o fator surpresa."
},
{
grau:"II",
descricao:"Prevê ações de curto prazo durante confrontos e operações."
},
{
grau:"III",
descricao:"Analisa diversas probabilidades simultaneamente durante o combate."
},
{
grau:"IV",
descricao:"Enxerga cadeias complexas de acontecimentos futuros com enorme precisão."
}
],

tecnicas:[

{
nome:"Instinto Premonitório",
grau:1,
pp:1,
acao:"Livre",
alcance:"Pessoal",
duracao:"1 Rodada",
descricao:"Até o início do seu próximo turno você não pode ser Surpreendido."
},

{
nome:"Leitura de Intenção",
grau:1,
pp:1,
acao:"Livre",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Após um alvo declarar uma ação, você pode alterar a ação que havia declarado neste turno."
},

{
nome:"Janela de Oportunidade",
grau:2,
pp:2,
acao:"Livre",
alcance:"Pessoal",
duracao:"Instantânea",
descricao:"Após uma criatura concluir sua ação, você pode agir imediatamente antes da próxima iniciativa."
},

{
nome:"Resposta Antecipada",
grau:2,
pp:2,
acao:"Reação",
alcance:"Pessoal",
duracao:"Instantânea",
descricao:"Quando for alvo de um ataque, pode realizar imediatamente uma ação de Movimento antes da rolagem."
},

{
nome:"Destino Adiado",
grau:3,
pp:3,
acao:"Livre",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Após um inimigo declarar uma ação, ele passa a agir no final da iniciativa deste turno."
},

{
nome:"Momento Perfeito",
grau:3,
pp:3,
acao:"Livre",
alcance:"Pessoal",
duracao:"Instantânea",
descricao:"Você pode esperar qualquer resultado de uma ação antes de declarar sua própria ação neste turno."
},
{
nome:"Caminho Favorável",
grau:3,
pp:3,
acao:"Livre",
alcance:"Pessoal",
duracao:"1 Rodada",
descricao:"Uma vez neste turno, após realizar um Teste, você pode rerrolá-lo, mantendo obrigatoriamente o novo resultado."
},

{
nome:"Futuro Compartilhado",
grau:4,
pp:4,
acao:"Livre",
alcance:"Espírito",
duracao:"1 Rodada",
descricao:"Escolha um aliado. Ele recebe os benefícios de Instinto Premonitório até o início do próximo turno."
},

{
nome:"Intervenção Temporal",
grau:4,
pp:4,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Quando uma criatura concluir uma ação, você pode realizar imediatamente uma ação Livre ou de Movimento."
},

{
nome:"Linha Alternativa",
grau:4,
pp:5,
acao:"Livre",
alcance:"Pessoal",
duracao:"Instantânea",
descricao:"Após qualquer criatura realizar um Teste, você pode obrigá-la a rerrolar, mantendo obrigatoriamente o novo resultado."
},

{
nome:"Destino Inevitável",
grau:4,
pp:5,
acao:"Livre",
alcance:"Espírito",
duracao:"1 Rodada",
descricao:"Escolha uma criatura. Ela não pode adiar, interromper ou alterar voluntariamente a ação declarada neste turno."
},

{
nome:"Oráculo",
grau:4,
pp:6,
acao:"Livre",
alcance:"Especial",
duracao:"1 Rodada",
descricao:"Até o início do seu próximo turno, você pode agir em qualquer momento da iniciativa, interrompendo ações normalmente."
}

]
},
/* ==================================================
               PROJEÇÃO ASTRAL
================================================== */

{
id:"projecao_astral",
nome:"Projeção Astral",
imagem:"mentais/projecao.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mentais",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"Mental",
descricao:"Projeta e manipula consciências fora do corpo físico para explorar ambientes, transportar aliados e interagir com o plano astral.",
dossie:"A Projeção Astral permite separar temporariamente a consciência do corpo físico e estabilizá-la em um estado anômalo independente. Diferente da Clarividência, a consciência realmente deixa o corpo, podendo deslocar-se livremente, atravessar barreiras físicas e interagir com fenômenos exclusivos do plano astral. Usuários experientes aprendem a projetar outras consciências, resgatar aliados perdidos, proteger mentes vulneráveis e estabelecer conexões entre indivíduos projetados.",

graus:[
{
grau:"I",
descricao:"Projeta a própria consciência por curtas distâncias com estabilidade limitada."
},
{
grau:"II",
descricao:"Permite projetar outras consciências e ampliar o tempo de permanência astral."
},
{
grau:"III",
descricao:"Controla simultaneamente múltiplas consciências projetadas com elevada estabilidade."
},
{
grau:"IV",
descricao:"Domina completamente a manipulação de consciências e do plano astral."
}
],

tecnicas:[

{
nome:"Desdobramento",
grau:1,
pp:1,
acao:"Ação",
alcance:"Pessoal",
duracao:"5 Rodadas",
descricao:"Projeta sua consciência para fora do corpo, podendo atravessar objetos físicos durante a projeção."
},

{
nome:"Retorno Instantâneo",
grau:1,
pp:1,
acao:"Reação",
alcance:"Pessoal",
duracao:"Instantânea",
descricao:"Encerra imediatamente sua projeção astral, retornando ao corpo físico sem consumir outra ação."
},

{
nome:"Projeção Compartilhada",
grau:2,
pp:2,
acao:"Ação",
alcance:"Toque",
duracao:"5 Rodadas",
descricao:"Projeta voluntariamente a consciência de um aliado para o plano astral enquanto seu corpo permanece inconsciente."
},

{
nome:"Elo Astral",
grau:2,
pp:2,
acao:"Livre",
alcance:"Espírito",
duracao:"10 Rodadas",
descricao:"Permite que consciências projetadas compartilhem comunicação e percepção entre si independentemente da distância."
},

{
nome:"Resgate Astral",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Localiza e conduz uma consciência projetada de volta ao seu corpo físico com segurança."
},

{
nome:"Âncora Espiritual",
grau:3,
pp:3,
acao:"Livre",
alcance:"Espírito",
duracao:"10 Rodadas",
descricao:"Impede que uma consciência projetada seja deslocada ou separada involuntariamente de seu corpo."
},
{
nome:"Prisão Astral",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Impede que uma consciência projetada retorne voluntariamente ao corpo enquanto a técnica permanecer ativa."
},

{
nome:"Expulsão Astral",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito",
duracao:"1 Rodada",
descricao:"Força uma criatura a realizar um teste de Espírito. Em falha, sua consciência é projetada temporariamente para o plano astral."
},

{
nome:"Travessia Coletiva",
grau:4,
pp:4,
acao:"Ação",
alcance:"Toque",
duracao:"5 Rodadas",
descricao:"Projeta simultaneamente as consciências de até cinco criaturas voluntárias para o plano astral."
},

{
nome:"Manifestação Astral",
grau:4,
pp:5,
acao:"Livre",
alcance:"Pessoal",
duracao:"5 Rodadas",
descricao:"Sua consciência projetada pode interagir normalmente com criaturas, objetos e fenômenos existentes no plano astral."
},

{
nome:"Passagem Astral",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Move instantaneamente uma consciência projetada para qualquer ponto dentro do alcance do protocolo."
},

{
nome:"Domínio Astral",
grau:4,
pp:6,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Cria uma região astral onde apenas consciências projetadas podem entrar, sair ou interagir livremente."
}

]
},
/* ==================================================
                  PSIOMETRIA
================================================== */

{
id:"psiometria",
nome:"Psiometria",
imagem:"mentais/psiometria.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mentais",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"Mental",
descricao:"Obtém informações residuais de pessoas, objetos e ambientes ao interpretar impressões psíquicas deixadas por acontecimentos passados.",
dossie:"A Psiometria interpreta ecos psíquicos residuais presentes em pessoas, objetos e ambientes. Toda interação significativa deixa pequenas marcas anômalas que podem ser reconstruídas por usuários treinados. O protocolo é amplamente utilizado em investigações, inteligência e operações forenses, permitindo reconstruir eventos, identificar indivíduos e localizar informações ocultas sem depender de testemunhas ou registros convencionais.",

graus:[
{
grau:"I",
descricao:"Detecta impressões psíquicas simples e acontecimentos recentes."
},
{
grau:"II",
descricao:"Obtém informações detalhadas sobre pessoas, objetos e ambientes."
},
{
grau:"III",
descricao:"Reconstrói eventos completos e identifica múltiplos envolvidos."
},
{
grau:"IV",
descricao:"Acessa ecos extremamente antigos e interpreta vestígios quase imperceptíveis."
}
],

tecnicas:[

{
nome:"Leitura Residual",
grau:1,
pp:1,
acao:"Ação",
alcance:"Toque",
duracao:"Instantânea",
descricao:"Obtém uma impressão psíquica recente deixada em um objeto ou ambiente."
},

{
nome:"Eco Emocional",
grau:1,
pp:1,
acao:"Ação",
alcance:"Toque",
duracao:"Instantânea",
descricao:"Identifica a emoção predominante registrada em uma pessoa, objeto ou local."
},

{
nome:"Rastro Psíquico",
grau:2,
pp:2,
acao:"Ação",
alcance:"Toque",
duracao:"10 Minutos",
descricao:"Identifica a direção seguida pelo último indivíduo que deixou uma impressão psíquica marcante."
},

{
nome:"Fragmento do Passado",
grau:2,
pp:2,
acao:"Ação",
alcance:"Toque",
duracao:"Instantânea",
descricao:"Reconstrói brevemente um acontecimento recente relacionado ao alvo analisado."
},

{
nome:"Marca Espiritual",
grau:3,
pp:3,
acao:"Ação",
alcance:"Toque",
duracao:"Especial",
descricao:"Memoriza a assinatura psíquica de uma criatura para reconhecê-la novamente no futuro."
},

{
nome:"Reconstrução Parcial",
grau:3,
pp:3,
acao:"Ação",
alcance:"Toque",
duracao:"Instantânea",
descricao:"Revela uma sequência mais completa dos acontecimentos registrados em um objeto ou ambiente."
},
{
nome:"Ecos Sobrepostos",
grau:3,
pp:3,
acao:"Ação",
alcance:"Toque",
duracao:"Instantânea",
descricao:"Separa diferentes impressões psíquicas presentes no mesmo objeto ou ambiente, identificando indivíduos distintos."
},

{
nome:"Memória Material",
grau:4,
pp:4,
acao:"Ação",
alcance:"Toque",
duracao:"Instantânea",
descricao:"Reconstrói com riqueza de detalhes os acontecimentos mais significativos registrados em um objeto ou ambiente."
},

{
nome:"Assinatura Psíquica",
grau:4,
pp:4,
acao:"Ação",
alcance:"Toque",
duracao:"Especial",
descricao:"Registra permanentemente a impressão psíquica de uma criatura, permitindo reconhecê-la sempre que novos vestígios forem encontrados."
},

{
nome:"Linha dos Acontecimentos",
grau:4,
pp:5,
acao:"Ação",
alcance:"Toque",
duracao:"Instantânea",
descricao:"Revela a sequência cronológica aproximada dos eventos mais importantes relacionados ao alvo analisado."
},

{
nome:"Vestígio Primordial",
grau:4,
pp:5,
acao:"Ação",
alcance:"Toque",
duracao:"Instantânea",
descricao:"Acessa a impressão psíquica mais antiga ainda preservada em um objeto, estrutura ou ambiente."
},

{
nome:"Arquivo Psíquico",
grau:4,
pp:6,
acao:"Ação",
alcance:"Toque",
duracao:"10 Minutos",
descricao:"Reconstrói praticamente todo o histórico psíquico preservado em um alvo, revelando pessoas, acontecimentos e emoções relevantes."
}

]
},
/* ==================================================
                    PSIÔNICA
================================================== */

{
id:"psionica",
nome:"Psiônica",
imagem:"mentais/psionica.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mentais",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"Mental",
descricao:"Materializa energia psíquica em formas tangíveis capazes de atacar, defender e criar estruturas temporárias de pura força mental.",
dossie:"A Psiônica converte atividade cerebral anômala em energia psíquica condensada, tornando pensamentos capazes de produzir efeitos físicos. Diferente da Telecinese, que manipula matéria existente, a Psiônica cria construções inteiramente novas compostas por energia mental. Usuários experientes podem moldar armas, barreiras, plataformas e projéteis, adaptando instantaneamente suas criações às necessidades da missão.",

graus:[
{
grau:"I",
descricao:"Materializa pequenas estruturas psíquicas simples e estáveis."
},
{
grau:"II",
descricao:"Produz construções mais resistentes e versáteis."
},
{
grau:"III",
descricao:"Mantém múltiplas manifestações simultaneamente com grande precisão."
},
{
grau:"IV",
descricao:"Manipula grandes quantidades de energia psíquica, criando estruturas complexas e duradouras."
}
],

tecnicas:[

{
nome:"Lâmina Psíquica",
grau:1,
pp:1,
acao:"Livre",
alcance:"Pessoal",
duracao:"5 Rodadas",
descricao:"Materializa uma lâmina de energia psíquica que conta como uma arma corpo a corpo."
},

{
nome:"Escudo Psíquico",
grau:1,
pp:1,
acao:"Livre",
alcance:"Pessoal",
duracao:"3 Rodadas",
descricao:"Materializa um pequeno escudo de energia psíquica capaz de bloquear ataques."
},

{
nome:"Projétil Psíquico",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Dispara um projétil sólido de energia psíquica contra um alvo."
},

{
nome:"Plataforma Psíquica",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Cria uma plataforma de energia capaz de sustentar uma criatura Média."
},

{
nome:"Muralha Psíquica",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Materializa uma barreira sólida de energia psíquica para bloquear passagem ou proteger uma área."
},

{
nome:"Arsenal Mental",
grau:3,
pp:3,
acao:"Livre",
alcance:"Pessoal",
duracao:"5 Rodadas",
descricao:"Alterna livremente entre qualquer arma psíquica criada por este protocolo sem custo adicional."
},
{
nome:"Construto Psíquico",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Materializa um construto simples de energia psíquica capaz de executar uma única tarefa determinada pelo usuário."
},

{
nome:"Tempestade Psíquica",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Dispara simultaneamente diversos projéteis psíquicos contra uma ou mais criaturas dentro do alcance."
},

{
nome:"Armadura Psíquica",
grau:4,
pp:4,
acao:"Livre",
alcance:"Pessoal",
duracao:"5 Rodadas",
descricao:"Reveste o corpo com energia psíquica sólida, funcionando como uma armadura enquanto permanecer ativa."
},

{
nome:"Prisão Psíquica",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Materializa uma estrutura sólida de energia ao redor de uma criatura, impedindo sua movimentação até que consiga escapar ou a estrutura seja destruída."
},

{
nome:"Avatar Psíquico",
grau:4,
pp:5,
acao:"Ação",
alcance:"Pessoal",
duracao:"5 Rodadas",
descricao:"Cria uma manifestação humanoide de energia psíquica que replica seus movimentos e amplia o alcance de ataques corpo a corpo."
},

{
nome:"Materialização Absoluta",
grau:4,
pp:6,
acao:"Ação",
alcance:"Espírito",
duracao:"10 Rodadas",
descricao:"Materializa simultaneamente múltiplas estruturas de energia psíquica, mantendo todas ativas enquanto houver concentração."
}

]
},
/* ==================================================
                    SINCRONIA
================================================== */

{
id:"sincronia",
nome:"Sincronia",
imagem:"mentais/sincronia.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mentais",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"Mental",
descricao:"Conecta consciências para compartilhar informações, sentidos e coordenação entre aliados durante operações e combates.",
dossie:"A Sincronia estabelece uma rede psíquica entre múltiplas consciências, permitindo que informações sensoriais sejam compartilhadas praticamente em tempo real. Diferente da Telepatia, o protocolo não invade pensamentos nem altera memórias, limitando-se à conexão voluntária entre indivíduos. Agentes sincronizados tornam-se capazes de agir como uma única unidade, reduzindo falhas de comunicação e aumentando drasticamente a eficiência tática.",

graus:[
{
grau:"I",
descricao:"Conecta duas consciências e compartilha informações básicas."
},
{
grau:"II",
descricao:"Amplia a quantidade de participantes e sentidos compartilhados."
},
{
grau:"III",
descricao:"Permite coordenação instantânea entre diversos integrantes da rede."
},
{
grau:"IV",
descricao:"Cria uma rede psíquica altamente eficiente entre grandes equipes."
}
],

tecnicas:[

{
nome:"Conexão Neural",
grau:1,
pp:1,
acao:"Ação",
alcance:"Espírito",
duracao:"10 Minutos",
descricao:"Conecta voluntariamente sua consciência à de uma criatura para comunicação mental bidirecional."
},

{
nome:"Olhos Compartilhados",
grau:1,
pp:1,
acao:"Livre",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Compartilha temporariamente a visão entre duas criaturas conectadas pela rede."
},

{
nome:"Sentidos Integrados",
grau:2,
pp:2,
acao:"Livre",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Permite que criaturas conectadas compartilhem visão, audição e localização umas das outras."
},

{
nome:"Rede Tática",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito x2",
duracao:"10 Minutos",
descricao:"Conecta até cinco criaturas voluntárias em uma única rede psíquica."
},

{
nome:"Resposta Coordenada",
grau:3,
pp:3,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Quando um integrante da rede sofrer um ataque, outro integrante conectado pode realizar imediatamente uma ação Livre."
},

{
nome:"Consciência Coletiva",
grau:3,
pp:3,
acao:"Livre",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Todos os integrantes da rede conhecem imediatamente qualquer informação percebida por outro membro."
},
{
nome:"Reflexos Compartilhados",
grau:3,
pp:3,
acao:"Livre",
alcance:"Espírito x2",
duracao:"3 Rodadas",
descricao:"Quando um integrante da rede obtiver sucesso em um teste de Agilidade para evitar um efeito, outro integrante conectado pode utilizar o mesmo resultado para resistir ao mesmo efeito."
},

{
nome:"Sobrecarga Coletiva",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito x2",
duracao:"3 Rodadas",
descricao:"Todos os integrantes da rede recebem temporariamente um aumento na velocidade de processamento das informações compartilhadas, eliminando atrasos de comunicação."
},

{
nome:"Consenso Instantâneo",
grau:4,
pp:4,
acao:"Livre",
alcance:"Espírito x2",
duracao:"Instantânea",
descricao:"Todos os integrantes conectados podem alterar imediatamente a ação declarada após receber uma nova informação compartilhada pela rede."
},

{
nome:"Rede Inquebrável",
grau:4,
pp:5,
acao:"Livre",
alcance:"Espírito x2",
duracao:"10 Minutos",
descricao:"A conexão permanece ativa mesmo que os integrantes percam contato visual ou fiquem separados por grandes distâncias dentro do alcance do protocolo."
},

{
nome:"Sinapse Coletiva",
grau:4,
pp:5,
acao:"Reação",
alcance:"Espírito x2",
duracao:"Instantânea",
descricao:"Quando um integrante da rede for Surpreendido, todos os demais tomam conhecimento imediato da ameaça e deixam de ser considerados Surpreendidos."
},

{
nome:"Mente Unificada",
grau:4,
pp:6,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Todos os integrantes da rede compartilham continuamente percepção, localização, estado físico e informações sensoriais, funcionando como uma única consciência coordenada."
}

]
},
/* ==================================================
                  TELECINESE
================================================== */

{
id:"telecinese",
nome:"Telecinese",
imagem:"mentais/telecinese.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mentais",
matriz:"Estável",
modoBonus:"acumulativo",
classificacao:"Mental",
descricao:"Manipula matéria à distância por meio de força psíquica, permitindo mover, arremessar, conter e reposicionar objetos ou criaturas.",
dossie:"A Telecinese converte atividade psíquica em campos invisíveis capazes de exercer força sobre a matéria. Diferente da Psiônica, que cria estruturas de energia, este protocolo manipula exclusivamente objetos e criaturas que já existem. Agentes especializados utilizam a Telecinese para combate, contenção, engenharia, resgate e movimentação de cargas sem qualquer contato físico.",

graus:[
{
grau:"I",
descricao:"Manipula pequenos objetos e aplica força telecinética básica."
},
{
grau:"II",
descricao:"Move cargas maiores e controla múltiplos objetos simultaneamente."
},
{
grau:"III",
descricao:"Manipula criaturas e grandes massas com elevada precisão."
},
{
grau:"IV",
descricao:"Exerce força telecinética suficiente para alterar completamente o campo de batalha."
}
],

tecnicas:[

{
nome:"Empurrão Telecinético",
grau:1,
pp:1,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Empurra uma criatura ou objeto em linha reta até 2 metros."
},

{
nome:"Tração Telecinética",
grau:1,
pp:1,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Puxa uma criatura ou objeto até 2 metros em sua direção."
},

{
nome:"Levitador",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Mantém um objeto suspenso no ar enquanto permanecer concentrado."
},

{
nome:"Arremesso",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Arremessa um objeto manipulado contra uma criatura ou ponto dentro do alcance."
},

{
nome:"Contenção Telecinética",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Imobiliza parcialmente uma criatura utilizando força telecinética contínua."
},

{
nome:"Manipulação Precisa",
grau:3,
pp:3,
acao:"Livre",
alcance:"Espírito",
duracao:"10 Minutos",
descricao:"Realiza tarefas delicadas à distância como operar equipamentos, abrir fechaduras ou acionar mecanismos."
},
{
nome:"Escudo Improvisado",
grau:3,
pp:3,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Move um objeto dentro do alcance para interceptar um ataque contra você ou um aliado adjacente."
},

{
nome:"Voo Telecinético",
grau:4,
pp:4,
acao:"Livre",
alcance:"Pessoal",
duracao:"5 Rodadas",
descricao:"Sustenta o próprio corpo através da força telecinética, permitindo deslocar-se livremente pelo ar."
},

{
nome:"Domínio Vetorial",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Empurra, puxa ou arremessa simultaneamente até três objetos ou criaturas dentro do alcance."
},

{
nome:"Colapso Cinético",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Concentra força telecinética sobre um objeto ou estrutura, causando sua quebra ou colapso."
},

{
nome:"Mão Invisível",
grau:4,
pp:5,
acao:"Livre",
alcance:"Espírito x2",
duracao:"10 Minutos",
descricao:"Manipula continuamente diversos objetos independentes dentro do alcance, realizando ações complexas como se utilizasse várias mãos simultaneamente."
},

{
nome:"Gravidade Local",
grau:4,
pp:6,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Aplica intensa força telecinética sobre uma área, dificultando deslocamentos, arremessando objetos soltos e mantendo criaturas sob constante pressão."
}

]
},
/* ==================================================
                  TELEPATIA
================================================== */

{
id:"telepatia",
nome:"Telepatia",
imagem:"mentais/telepatia.png",
tipo:"PROTOCOLO MAIOR",
categoria:"mentais",
matriz:"Especializada",
modoBonus:"acumulativo",
classificacao:"Mental",
descricao:"Lê, transmite e influencia pensamentos, memórias e processos mentais através de conexões psíquicas diretas entre consciências.",
dossie:"A Telepatia estabelece conexões diretas entre consciências, permitindo acessar, transmitir e modificar informações mentais. Diferente da Sincronia, que depende de vínculos voluntários, este protocolo pode conectar-se unilateralmente à mente de outras criaturas. Operadores especializados são capazes de extrair lembranças, implantar sugestões, apagar memórias recentes e romper defesas mentais, tornando a Telepatia uma das ferramentas de inteligência mais valiosas da Coalizão.",

graus:[
{
grau:"I",
descricao:"Estabelece conexões mentais simples e acessa pensamentos superficiais."
},
{
grau:"II",
descricao:"Lê memórias recentes e transmite pensamentos complexos."
},
{
grau:"III",
descricao:"Manipula processos mentais e implanta sugestões temporárias."
},
{
grau:"IV",
descricao:"Domina profundamente memórias, percepções e resistência mental."
}
],

tecnicas:[

{
nome:"Leitura Mental",
grau:1,
pp:1,
acao:"Ação",
alcance:"Espírito",
duracao:"Concentração",
descricao:"Realiza um teste resistido de Espírito para acessar pensamentos superficiais da criatura."
},

{
nome:"Mensagem Mental",
grau:1,
pp:1,
acao:"Livre",
alcance:"Espírito x2",
duracao:"Instantânea",
descricao:"Transmite uma mensagem diretamente à mente de uma criatura conhecida pelo usuário."
},

{
nome:"Sonda Mental",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"1 Rodada",
descricao:"Realiza um teste resistido de Espírito para acessar lembranças recentes do alvo."
},

{
nome:"Sugestão Psíquica",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"Especial",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, implanta uma sugestão simples que não coloque o alvo em risco imediato."
},

{
nome:"Bloqueio Mental",
grau:3,
pp:3,
acao:"Reação",
alcance:"Pessoal",
duracao:"3 Rodadas",
descricao:"Recebe +2 para resistir a protocolos ou efeitos que afetem diretamente sua mente."
},

{
nome:"Ilusão Mental",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Espírito para fazer o alvo perceber imagens, sons ou sensações inexistentes."
},
{
nome:"Extração de Memória",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Realiza um teste resistido de Espírito para visualizar uma lembrança específica conhecida pelo alvo."
},

{
nome:"Apagamento Seletivo",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito",
duracao:"Especial",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, o alvo esquece acontecimentos ocorridos nos últimos minutos, conforme definido pelo usuário."
},

{
nome:"Comando Mental",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito",
duracao:"1 Rodada",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, o alvo executa uma única ordem simples que não resulte em dano direto contra si."
},

{
nome:"Invasão Psíquica",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito",
duracao:"Concentração",
descricao:"Mantém uma conexão mental contínua com o alvo, permitindo acessar pensamentos, emoções e memórias enquanto permanecer concentrado."
},

{
nome:"Colapso Mental",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Realiza um teste resistido de Espírito. Em falha, o alvo fica Abalado; com ampliação, também esquece os acontecimentos do último turno."
},

{
nome:"Domínio Psíquico",
grau:4,
pp:6,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, assume o controle das ações do alvo enquanto a técnica permanecer ativa. O alvo pode repetir o teste de Espírito no final de cada um de seus turnos para encerrar o efeito."
}

]
},
);
// ==================================================
// ANOMALIAS
// ==================================================

window.ST0_PROTOCOLOS.anomalias.push(

/* ==================================================
              DOMÍNIO TEMPORAL
================================================== */

{
id:"dominio_temporal",
nome:"Domínio Temporal",
imagem:"anomalias/dominio_temporal.png",
tipo:"PROTOCOLO MAIOR",
categoria:"anomalias",
matriz:"Anômala",
modoBonus:"acumulativo",
classificacao:"Anomalia",
descricao:"Manipula localmente o fluxo temporal para acelerar, desacelerar, interromper ou reverter pequenos intervalos de tempo.",
dossie:"O Domínio Temporal interfere diretamente na velocidade com que o tempo transcorre em pessoas, objetos e áreas específicas. Diferente de conceitos populares sobre viagens temporais, o protocolo não altera a história nem cria paradoxos, limitando-se a modificar o fluxo temporal dentro de regiões controladas. Usuários experientes tornam-se capazes de acelerar aliados, retardar inimigos e criar zonas onde o próprio tempo deixa de seguir seu ritmo natural.",

graus:[
{
grau:"I",
descricao:"Manipula discretamente o fluxo temporal de indivíduos e pequenos objetos."
},
{
grau:"II",
descricao:"Controla o tempo em pequenas áreas e prolonga os efeitos temporais."
},
{
grau:"III",
descricao:"Interfere simultaneamente no fluxo temporal de múltiplos alvos."
},
{
grau:"IV",
descricao:"Domina completamente o fluxo temporal dentro de áreas limitadas."
}
],

tecnicas:[

{
nome:"Aceleração Temporal",
grau:1,
pp:1,
acao:"Livre",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Aumenta temporariamente a velocidade temporal de uma criatura voluntária."
},

{
nome:"Retardo Temporal",
grau:1,
pp:1,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Reduz o fluxo temporal de uma criatura através de um teste resistido de Espírito."
},

{
nome:"Impulso Cronal",
grau:2,
pp:2,
acao:"Livre",
alcance:"Pessoal",
duracao:"Instantânea",
descricao:"Acelera seu próprio fluxo temporal, permitindo realizar imediatamente uma ação de Movimento."
},

{
nome:"Zona de Dilatação",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Cria uma pequena área onde o tempo transcorre mais lentamente para todas as criaturas em seu interior."
},

{
nome:"Retrocesso Local",
grau:3,
pp:3,
acao:"Reação",
alcance:"Pessoal",
duracao:"Instantânea",
descricao:"Retorna seu corpo ao estado em que se encontrava no início do turno, recuperando sua posição anterior e desfazendo deslocamentos realizados desde então."
},

{
nome:"Estase Temporal",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"1 Rodada",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, o alvo permanece incapaz de executar ações enquanto seu fluxo temporal é temporariamente interrompido."
},
{
nome:"Campo de Estase",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Cria uma área onde o fluxo temporal é drasticamente reduzido. Criaturas que entrarem ou iniciarem o turno na área realizam um teste resistido de Espírito ou sofrem os efeitos de Retardo Temporal enquanto permanecerem na região."
},

{
nome:"Envelhecimento Localizado",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Acelera décadas de desgaste sobre um objeto, estrutura ou equipamento, deteriorando rapidamente sua integridade física sem afetar criaturas."
},

{
nome:"Aceleração Absoluta",
grau:4,
pp:4,
acao:"Livre",
alcance:"Pessoal",
duracao:"3 Rodadas",
descricao:"Seu fluxo temporal é acelerado ao extremo. Durante a duração, você recebe um turno adicional imediatamente após concluir seu turno normal."
},

{
nome:"Parada Temporal",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito",
duracao:"1 Rodada",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, uma criatura fica completamente congelada no tempo até o início do seu próximo turno, tornando-se incapaz de agir, mover-se ou reagir."
},

{
nome:"Reversão Temporal",
grau:4,
pp:5,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Quando uma criatura dentro do alcance concluir uma ação, você pode fazê-la retornar ao estado em que se encontrava no início do turno, desfazendo deslocamentos, interações e efeitos produzidos exclusivamente por essa ação."
},

{
nome:"Domínio Temporal",
grau:4,
pp:6,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Cria uma extensa zona temporal sob seu controle. No início de cada rodada, escolha um dos seguintes efeitos para todas as criaturas na área: Aceleração Temporal, Retardo Temporal ou Estase Temporal."
}

]
},
/* ==================================================
            MANIPULAÇÃO ESPACIAL
================================================== */

{
id:"manipulacao_espacial",
nome:"Manipulação Espacial",
imagem:"anomalias/manipulacao_espacial.png",
tipo:"PROTOCOLO MAIOR",
categoria:"anomalias",
matriz:"Anômala",
modoBonus:"acumulativo",
classificacao:"Anomalia",
descricao:"Manipula a estrutura do espaço para alterar distâncias, posições e trajetórias dentro de uma área limitada.",
dossie:"A Manipulação Espacial interfere diretamente na geometria do espaço físico, comprimindo, expandindo ou deformando distâncias sem recorrer a portais ou viagens dimensionais. Diferente da Manipulação Dimensional, que atua sobre planos de existência distintos, este protocolo modifica exclusivamente o espaço da realidade atual, permitindo controlar deslocamentos, trajetórias e posicionamento com precisão extraordinária.",

graus:[
{
grau:"I",
descricao:"Altera pequenas distâncias e realiza deformações espaciais simples."
},
{
grau:"II",
descricao:"Manipula trajetórias e comprime regiões limitadas do espaço."
},
{
grau:"III",
descricao:"Controla simultaneamente grandes volumes espaciais e múltiplos alvos."
},
{
grau:"IV",
descricao:"Domina completamente a geometria espacial dentro do alcance do protocolo."
}
],

tecnicas:[

{
nome:"Compressão Espacial",
grau:1,
pp:1,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Reduz temporariamente a distância entre dois pontos dentro do alcance, facilitando deslocamentos."
},

{
nome:"Expansão Espacial",
grau:1,
pp:1,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Amplia temporariamente a distância entre dois pontos, dificultando deslocamentos através da área."
},

{
nome:"Desvio Espacial",
grau:2,
pp:2,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Distorce o espaço durante a trajetória de um ataque à distância, alterando seu percurso."
},

{
nome:"Dobra Local",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Dobra uma pequena região do espaço, tornando seu interior maior do que aparenta externamente."
},

{
nome:"Reposicionamento Espacial",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Realiza um teste resistido de Espírito para deslocar instantaneamente uma criatura alguns metros dentro do alcance."
},

{
nome:"Labirinto Espacial",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Distorce continuamente o espaço em uma área, fazendo com que criaturas tenham dificuldade para encontrar caminhos diretos."
},
{
nome:"Aprisionamento Espacial",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, o espaço ao redor do alvo é comprimido, impedindo que ele deixe sua posição voluntariamente enquanto o efeito durar."
},

{
nome:"Curvatura Espacial",
grau:4,
pp:4,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Distorce o espaço ao redor de uma criatura, alterando instantaneamente a trajetória de um ataque ou projétil que a tenha como alvo."
},

{
nome:"Colapso Espacial",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Comprime violentamente uma região do espaço, causando dano a todas as criaturas e objetos em uma Pequena Explosão de Modelo."
},

{
nome:"Espaço Não Euclidiano",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Cria uma área onde distâncias e direções tornam-se inconsistentes. Criaturas tratam todo o terreno da área como Terreno Difícil e realizam testes de Atletismo e Furtividade com -2."
},

{
nome:"Prisão Espacial",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, o alvo fica preso em uma região de espaço comprimido, tornando-se Vulnerável e Incapaz de se deslocar voluntariamente enquanto o efeito permanecer."
},

{
nome:"Domínio Espacial",
grau:4,
pp:6,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Durante a duração, você pode, uma vez por rodada e sem custo adicional de PP, comprimir, expandir ou distorcer uma área dentro do alcance, reproduzindo os efeitos de Compressão Espacial, Expansão Espacial ou Reposicionamento Espacial."
}

]
},
/* ==================================================
          MANIPULAÇÃO DIMENSIONAL
================================================== */

{
id:"manipulacao_dimensional",
nome:"Manipulação Dimensional",
imagem:"anomalias/manipulacao_dimensional.png",
tipo:"PROTOCOLO MAIOR",
categoria:"anomalias",
matriz:"Anômala",
modoBonus:"acumulativo",
classificacao:"Anomalia",
descricao:"Manipula a interação entre diferentes dimensões, permitindo ocultar, aprisionar, acessar e deslocar matéria entre planos paralelos.",
dossie:"A Manipulação Dimensional permite interagir com dimensões paralelas que coexistem com a realidade conhecida. Diferente da Manipulação Espacial, que altera apenas a geometria do espaço físico, este protocolo cria conexões temporárias entre planos distintos, possibilitando armazenar objetos, isolar alvos e acessar regiões inacessíveis através da utilização controlada de bolsões dimensionais.",

graus:[
{
grau:"I",
descricao:"Abre pequenas conexões dimensionais para objetos e interações simples."
},
{
grau:"II",
descricao:"Mantém bolsões dimensionais estáveis e amplia a interação entre dimensões."
},
{
grau:"III",
descricao:"Aprisiona criaturas e manipula grandes regiões dimensionais."
},
{
grau:"IV",
descricao:"Domina completamente as conexões entre planos dimensionais limitados."
}
],

tecnicas:[

{
nome:"Bolso Dimensional",
grau:1,
pp:1,
acao:"Livre",
alcance:"Pessoal",
duracao:"Especial",
descricao:"Cria um pequeno espaço dimensional estável capaz de armazenar objetos transportados pelo usuário."
},

{
nome:"Extração Dimensional",
grau:1,
pp:1,
acao:"Livre",
alcance:"Pessoal",
duracao:"Instantânea",
descricao:"Retira instantaneamente um objeto armazenado em seu Bolso Dimensional."
},

{
nome:"Ocultação Dimensional",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Desloca parcialmente um objeto para uma dimensão paralela, tornando-o inalcançável enquanto o efeito durar."
},

{
nome:"Fenda Dimensional",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Cria uma pequena abertura dimensional capaz de permitir interação limitada entre dois pontos visíveis."
},

{
nome:"Exílio Dimensional",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"1 Rodada",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, o alvo é deslocado temporariamente para uma dimensão paralela, desaparecendo da realidade até o término do efeito."
},

{
nome:"Âncora Dimensional",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Estabiliza o espaço ao redor de uma criatura ou área, impedindo deslocamentos dimensionais enquanto o efeito permanecer."
},
{
nome:"Arsenal Dimensional",
grau:3,
pp:3,
acao:"Livre",
alcance:"Pessoal",
duracao:"5 Rodadas",
descricao:"Durante a duração, você pode armazenar ou retirar objetos do seu Bolso Dimensional como uma ação livre, sem limite de utilizações."
},

{
nome:"Prisão Dimensional",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, o alvo permanece preso em uma pequena dimensão paralela, incapaz de interagir com criaturas ou objetos da realidade principal enquanto o efeito durar."
},

{
nome:"Fissura Dimensional",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Abre uma instável ruptura dimensional que causa dano em uma Pequena Explosão de Modelo e desestabiliza construtos ou barreiras anômalas atingidas."
},

{
nome:"Sobreposição Dimensional",
grau:4,
pp:5,
acao:"Ação",
alcance:"Pessoal",
duracao:"3 Rodadas",
descricao:"Sobrepõe parcialmente seu corpo a uma dimensão paralela, recebendo +2 em Aparar contra ataques Corpo a Corpo e ignorando Terreno Difícil durante a duração."
},

{
nome:"Colapso Dimensional",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Força uma dimensão instável a colapsar sobre um ponto do espaço, causando dano em uma Explosão Média de Modelo e encerrando imediatamente efeitos dimensionais ativos presentes na área."
},

{
nome:"Domínio Dimensional",
grau:4,
pp:6,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Durante a duração, você pode criar, mover ou encerrar Fendas Dimensionais, utilizar Exílio Dimensional ou Ocultação Dimensional uma vez por rodada sem custo adicional de PP."
}

]
},

/* ==================================================
        MANIPULAÇÃO DA CAUSALIDADE
================================================== */

{
id:"manipulacao_causalidade",
nome:"Manipulação da Causalidade",
imagem:"anomalias/manipulacao_causalidade.png",
tipo:"PROTOCOLO MAIOR",
categoria:"anomalias",
matriz:"Anômala",
modoBonus:"acumulativo",
classificacao:"Anomalia",
descricao:"Manipula temporariamente a relação entre causas e consequências, permitindo atrasar, antecipar, redirecionar ou vincular efeitos produzidos por ações.",
dossie:"A Manipulação da Causalidade interfere diretamente nas relações de causa e efeito sem alterar o fluxo temporal ou as probabilidades envolvidas. Usuários desse protocolo são capazes de modificar quando e sobre quem determinadas consequências ocorrerão, tornando suas ações extremamente imprevisíveis em combate. Embora pareça desafiar a lógica, todos os efeitos continuam obedecendo às leis da realidade após a alteração da cadeia causal.",

graus:[
{
grau:"I",
descricao:"Manipula relações causais simples envolvendo um único efeito."
},
{
grau:"II",
descricao:"Controla múltiplas consequências e pequenas cadeias causais."
},
{
grau:"III",
descricao:"Redireciona ou sincroniza efeitos entre diferentes alvos."
},
{
grau:"IV",
descricao:"Domina complexas cadeias de causa e efeito dentro do campo de batalha."
}
],

tecnicas:[

{
nome:"Atraso Causal",
grau:1,
pp:1,
acao:"Livre",
alcance:"Espírito",
duracao:"Especial",
descricao:"Quando uma criatura sofrer os efeitos de uma técnica ou ataque, você pode adiar sua resolução até o início do próximo turno."
},

{
nome:"Consequência Antecipada",
grau:1,
pp:1,
acao:"Livre",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Antecipa imediatamente um efeito contínuo que ocorreria apenas no início do próximo turno."
},

{
nome:"Vínculo Causal",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Espírito. Enquanto durar o efeito, parte das consequências sofridas por um alvo também afetam outro alvo vinculado."
},

{
nome:"Redirecionar Consequência",
grau:2,
pp:2,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Quando uma criatura sofrer um efeito causado por uma técnica, você pode transferir esse efeito para outra criatura válida dentro do alcance."
},

{
nome:"Efeito Condicional",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Escolha uma condição simples, como atacar, mover-se ou utilizar uma técnica. Quando o alvo cumprir essa condição, um efeito previamente definido é imediatamente desencadeado."
},

{
nome:"Corrente Causal",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito x2",
duracao:"Instantânea",
descricao:"Uma consequência causada por você pode se propagar para uma segunda criatura dentro do alcance, resolvendo seus efeitos imediatamente."
},
{
nome:"Inversão Causal",
grau:3,
pp:3,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Quando uma criatura realizar uma ação contra você, realize um teste resistido de Espírito. Em sucesso, a consequência da ação é revertida contra o próprio usuário da ação."
},

{
nome:"Nexo Causal",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Vincula até duas criaturas por uma cadeia causal. Sempre que uma delas sofrer um efeito negativo causado por você, a outra sofre o mesmo efeito, realizando testes de resistência separadamente quando aplicável."
},

{
nome:"Quebra de Causalidade",
grau:4,
pp:4,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Quando uma técnica ou efeito anômalo produzir uma consequência sobre uma criatura, realize um teste resistido de Espírito. Em sucesso, aquela consequência é completamente anulada."
},

{
nome:"Causa Adiada",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Escolha uma técnica utilizada por você. Seus efeitos permanecem suspensos até que você decida desencadeá-los como uma ação livre durante a duração."
},

{
nome:"Cadeia de Eventos",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito x2",
duracao:"3 Rodadas",
descricao:"Escolha uma criatura. Sempre que ela executar uma ação, uma segunda consequência previamente escolhida por você também ocorre imediatamente, desde que seja válida para a situação."
},

{
nome:"Domínio da Causalidade",
grau:4,
pp:6,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Durante a duração, uma vez por rodada, você pode utilizar Atraso Causal, Consequência Antecipada, Redirecionar Consequência ou Inversão Causal sem custo adicional de PP."
}

]
},
/* ==================================================
      MANIPULAÇÃO DA PROBABILIDADE
================================================== */

{
id:"manipulacao_probabilidade",
nome:"Manipulação da Probabilidade",
imagem:"anomalias/manipulacao_probabilidade.png",
tipo:"PROTOCOLO MAIOR",
categoria:"anomalias",
matriz:"Anômala",
modoBonus:"acumulativo",
classificacao:"Anomalia",
descricao:"Manipula probabilidades locais para tornar eventos mais ou menos prováveis dentro dos limites da realidade.",
dossie:"A Manipulação da Probabilidade altera discretamente as chances de determinados acontecimentos ocorrerem sem modificar o tempo ou a cadeia causal. Seus efeitos manifestam-se através de coincidências improváveis, falhas inesperadas e sucessos extraordinários. Quanto maior a intervenção, maior o consumo de energia anômala necessário para manter a estabilidade do fenômeno.",

graus:[
{
grau:"I",
descricao:"Altera pequenas probabilidades envolvendo um único evento."
},
{
grau:"II",
descricao:"Manipula simultaneamente diversas probabilidades locais."
},
{
grau:"III",
descricao:"Produz cadeias de coincidências altamente improváveis."
},
{
grau:"IV",
descricao:"Controla probabilidades complexas em áreas inteiras do campo de batalha."
}
],

tecnicas:[

{
nome:"Boa Fortuna",
grau:1,
pp:1,
acao:"Livre",
alcance:"Espírito",
duracao:"1 Rodada",
descricao:"Uma criatura recebe +2 no próximo teste realizado antes do início do seu próximo turno."
},

{
nome:"Má Fortuna",
grau:1,
pp:1,
acao:"Ação",
alcance:"Espírito",
duracao:"1 Rodada",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, o alvo sofre -2 no próximo teste realizado antes do início do seu próximo turno."
},

{
nome:"Coincidência Favorável",
grau:2,
pp:2,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Quando um aliado falhar em um teste, você pode permitir que ele o repita imediatamente."
},

{
nome:"Coincidência Desfavorável",
grau:2,
pp:2,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Quando uma criatura obtiver sucesso em um teste, realize um teste resistido de Espírito. Em sucesso, ela deve repetir o teste e utilizar o novo resultado."
},

{
nome:"Sequência Improvável",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito x2",
duracao:"3 Rodadas",
descricao:"Escolha uma criatura. Enquanto durar o efeito, uma vez por rodada ela pode repetir um teste de Trait à sua escolha."
},

{
nome:"Azar Persistente",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Espírito. Enquanto durar o efeito, o alvo sofre -2 em todos os testes de Trait."
},
{
nome:"Destino Favorável",
grau:3,
pp:3,
acao:"Livre",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Escolha uma criatura. Enquanto durar o efeito, uma vez por rodada ela pode adicionar +2 a um teste de Trait após realizar a rolagem, antes da definição do resultado."
},

{
nome:"Falha Improvável",
grau:4,
pp:4,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Quando uma criatura obtiver uma Ampliação em um teste ou ataque, realize um teste resistido de Espírito. Em sucesso, a Ampliação é anulada, sendo tratada apenas como um sucesso."
},

{
nome:"Sucesso Improvável",
grau:4,
pp:4,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Quando um aliado dentro do alcance falhar em um teste, ele pode repetir a rolagem. Caso obtenha sucesso, considera-se que o resultado sempre esteve dentro das probabilidades."
},

{
nome:"Efeito Borboleta",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Escolha uma criatura. Enquanto durar o efeito, sempre que ela falhar em um teste, outro alvo à sua escolha dentro do alcance sofre -2 no próximo teste que realizar antes do início do próximo turno."
},

{
nome:"Colapso de Probabilidade",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, todos os testes realizados pelo alvo até o início do seu próximo turno são considerados como tendo obtido apenas um sucesso simples, impossibilitando Ampliações."
},

{
nome:"Domínio da Probabilidade",
grau:4,
pp:6,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Durante a duração, uma vez por rodada e sem custo adicional de PP, você pode utilizar Boa Fortuna, Má Fortuna, Coincidência Favorável ou Coincidência Desfavorável."
}

]
},
/* ==================================================
                    ANULAÇÃO
================================================== */

{
id:"anulacao",
nome:"Anulação",
imagem:"anomalias/anulacao.png",
tipo:"PROTOCOLO MAIOR",
categoria:"anomalias",
matriz:"Anômala",
modoBonus:"acumulativo",
classificacao:"Anomalia",
descricao:"Manipula a energia anômala para dissipar, interromper ou suprimir temporariamente manifestações provenientes de protocolos.",
dossie:"Considerado por muitos pesquisadores como o mais perigoso entre todos os Protocolos de Anomalia, a Anulação não destrói a energia anômala, mas interfere diretamente em sua estabilidade. Usuários deste protocolo são capazes de dissipar construtos, enfraquecer fenômenos ativos e até impedir temporariamente a manifestação de outros protocolos. Entretanto, anular uma anomalia exige superar a resistência natural da energia do alvo, tornando cada tentativa uma disputa direta entre dois usuários.",

graus:[
{
grau:"I",
descricao:"Interfere em manifestações anômalas simples e efeitos de baixa complexidade."
},
{
grau:"II",
descricao:"Suprime técnicas ativas e dissipa construtos anômalos."
},
{
grau:"III",
descricao:"Neutraliza múltiplas manifestações e bloqueia temporariamente protocolos."
},
{
grau:"IV",
descricao:"Domina completamente a supressão de fenômenos anômalos de alta complexidade."
}
],

tecnicas:[

{
nome:"Interferência Anômala",
grau:1,
pp:1,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, o alvo sofre -2 no próximo teste relacionado à utilização de um protocolo antes do final do próximo turno."
},

{
nome:"Dissipar",
grau:1,
pp:1,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Quando uma técnica com duração for utilizada dentro do alcance, realize um teste resistido de Espírito. Em sucesso, a técnica é imediatamente encerrada."
},

{
nome:"Instabilidade",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Espírito. Enquanto durar o efeito, todas as técnicas utilizadas pelo alvo custam +1 PP."
},

{
nome:"Ruptura Anômala",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, destrói imediatamente um construto ou manifestação anômala criada por um protocolo dentro do alcance."
},

{
nome:"Supressão",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"1 Rodada",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, escolha um protocolo do alvo. Até o início do próximo turno do usuário, técnicas desse protocolo não podem ser utilizadas."
},

{
nome:"Campo de Instabilidade",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Cria uma área de instabilidade anômala. Sempre que uma criatura utilizar um protocolo dentro da área, deve realizar um teste de Espírito. Em caso de falha, a técnica é ativada normalmente, mas seu custo aumenta em +1 PP."
},
{
nome:"Anulação Direcionada",
grau:3,
pp:3,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Quando uma criatura dentro do alcance utilizar uma técnica, realize um teste resistido de Espírito. Em sucesso, a técnica é anulada antes de produzir seus efeitos. O PP gasto não é recuperado."
},

{
nome:"Colapso Anômalo",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, todas as técnicas com duração atualmente ativas sobre uma criatura são imediatamente dissipadas."
},

{
nome:"Zona Nula",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito x2",
duracao:"3 Rodadas",
descricao:"Cria uma área de supressão anômala. Sempre que uma criatura utilizar uma técnica dentro da área, deve vencer um teste de Espírito contra você. Em caso de falha, a técnica é anulada antes de produzir qualquer efeito."
},

{
nome:"Quebra de Sincronia",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, escolha um protocolo do alvo. Enquanto durar o efeito, todas as técnicas desse protocolo sofrem -2 em testes resistidos e têm sua duração reduzida pela metade (mínimo de 1 rodada)."
},

{
nome:"Anulação Absoluta",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito",
duracao:"1 Rodada",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, escolha um protocolo do alvo. Até o início do seu próximo turno, nenhuma técnica desse protocolo pode ser utilizada."
},

{
nome:"Domínio da Anulação",
grau:4,
pp:6,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Durante a duração, uma vez por rodada, você pode utilizar Dissipar, Anulação Direcionada ou Colapso Anômalo sem custo adicional de PP. Todas as tentativas de Anulação realizadas por você durante esse período recebem +2 no teste resistido de Espírito."
}

]
},
/* ==================================================
                    ENTROPIA
================================================== */

{
id:"entropia",
nome:"Entropia",
imagem:"anomalias/entropia.png",
tipo:"PROTOCOLO MAIOR",
categoria:"anomalias",
matriz:"Anômala",
modoBonus:"acumulativo",
classificacao:"Anomalia",
descricao:"Acelera processos naturais de degradação, desgaste e perda de energia, comprometendo matéria, estruturas e manifestações anômalas.",
dossie:"A Entropia representa a inevitável tendência do universo ao desgaste. Usuários desse protocolo aceleram artificialmente esse processo, fazendo materiais enferrujarem, estruturas perderem resistência, organismos enfraquecerem e manifestações anômalas tornarem-se instáveis. Apesar de seu enorme potencial destrutivo, a Entropia não cria matéria nem energia, apenas acelera sua deterioração.",

graus:[
{
grau:"I",
descricao:"Acelera desgastes simples em organismos, objetos e manifestações anômalas."
},
{
grau:"II",
descricao:"Compromete estruturas e reduz a estabilidade de fenômenos complexos."
},
{
grau:"III",
descricao:"Provoca deterioração acelerada em áreas inteiras."
},
{
grau:"IV",
descricao:"Controla a degradação de matéria e energia em larga escala."
}
],

tecnicas:[

{
nome:"Desgaste",
grau:1,
pp:1,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Vigor. Em sucesso, o alvo sofre -1 em Força e Agilidade enquanto durar o efeito."
},

{
nome:"Corrosão",
grau:1,
pp:1,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Acelera o desgaste de um objeto ou estrutura não viva, reduzindo significativamente sua resistência física."
},

{
nome:"Instabilidade Entrópica",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, técnicas com duração utilizadas pelo alvo têm sua duração reduzida em 1 rodada."
},

{
nome:"Decadência",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Vigor. Enquanto durar o efeito, o alvo sofre -2 para resistir a Ferimentos e Fadiga."
},

{
nome:"Colapso Estrutural",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito x2",
duracao:"Instantânea",
descricao:"Acelera a deterioração de uma estrutura ou cobertura dentro do alcance, comprometendo sua integridade e podendo provocar desabamentos parciais."
},

{
nome:"Campo Entrópico",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Cria uma área onde equipamentos, construtos e técnicas com duração perdem estabilidade. Ao final de cada rodada, técnicas com duração na área têm sua duração reduzida em 1 rodada."
},
{
nome:"Envelhecimento Acelerado",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Vigor. Em sucesso, o alvo sofre Fadiga enquanto durar o efeito devido ao rápido desgaste de seu organismo."
},

{
nome:"Colapso Entrópico",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, uma manifestação anômala, construto ou objeto dentro do alcance sofre degradação extrema, sendo imediatamente destruído caso não possua resistência suficiente para suportar o colapso."
},

{
nome:"Deterioração Absoluta",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Realiza um teste resistido de Vigor. Enquanto durar o efeito, o alvo sofre -2 em todos os testes de Força, Agilidade e Vigor, representando a rápida degradação de seu corpo."
},

{
nome:"Entropia Irreversível",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito x2",
duracao:"Instantânea",
descricao:"Acelera violentamente o desgaste de uma estrutura ou equipamento, ignorando sua resistência comum e reduzindo-o a um estado inutilizável."
},

{
nome:"Zona de Decadência",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Cria uma área onde criaturas sofrem -1 em todos os testes de Trait e manifestações anômalas têm sua duração reduzida em 1 rodada ao final de cada turno."
},

{
nome:"Domínio da Entropia",
grau:4,
pp:6,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Durante a duração, uma vez por rodada e sem custo adicional de PP, você pode utilizar Corrosão, Instabilidade Entrópica, Colapso Estrutural ou Envelhecimento Acelerado."
}

]
},
/* ==================================================
                    DISTORÇÃO
================================================== */

{
id:"distorcao",
nome:"Distorção",
imagem:"anomalias/distorcao.png",
tipo:"PROTOCOLO MAIOR",
categoria:"anomalias",
matriz:"Anômala",
modoBonus:"acumulativo",
classificacao:"Anomalia",
descricao:"Altera temporariamente propriedades físicas da matéria e da energia, deformando seu comportamento sem modificar sua composição.",
dossie:"A Distorção modifica a forma como a matéria e diferentes formas de energia respondem às leis físicas. Estruturas rígidas podem tornar-se flexíveis, superfícies sólidas podem perder estabilidade e até fenômenos como luz e som podem ser deformados. Apesar da enorme versatilidade, o protocolo não cria nem destrói matéria, limitando-se a alterar temporariamente suas propriedades físicas.",

graus:[
{
grau:"I",
descricao:"Altera propriedades físicas simples de pequenos objetos e superfícies."
},
{
grau:"II",
descricao:"Afeta estruturas maiores e diferentes materiais simultaneamente."
},
{
grau:"III",
descricao:"Distorce regiões inteiras e múltiplas propriedades físicas."
},
{
grau:"IV",
descricao:"Manipula profundamente o comportamento físico da matéria e da energia."
}
],

tecnicas:[

{
nome:"Flexibilizar",
grau:1,
pp:1,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Torna um objeto rígido temporariamente flexível, permitindo dobrá-lo ou deformá-lo sem quebrá-lo."
},

{
nome:"Rigidez Absoluta",
grau:1,
pp:1,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Aumenta drasticamente a rigidez de um objeto ou estrutura, dificultando sua deformação ou destruição."
},

{
nome:"Distorção Óptica",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Distorce a passagem da luz em uma área, concedendo Cobertura Leve às criaturas em seu interior."
},

{
nome:"Distorção Sonora",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Deforma a propagação do som em uma área, dificultando comunicação e testes baseados em audição."
},

{
nome:"Superfície Maleável",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Transforma uma superfície sólida em uma massa altamente deformável, tornando toda a área Terreno Difícil."
},

{
nome:"Densidade Variável",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Vigor. Em sucesso, escolha aumentar ou reduzir temporariamente a densidade do alvo, concedendo +2 em Robustez e -2 em Agilidade ou o inverso."
},
{
nome:"Refração",
grau:3,
pp:3,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Distorce a propagação da luz ou de outras formas de energia entre você e um ataque, realizando um teste resistido de Espírito. Em sucesso, o ataque erra automaticamente."
},

{
nome:"Deformação",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Vigor. Em sucesso, o corpo do alvo sofre uma intensa distorção física, recebendo -2 em Agilidade, Atletismo e Luta enquanto durar o efeito."
},

{
nome:"Elasticidade Absoluta",
grau:4,
pp:4,
acao:"Ação",
alcance:"Espírito",
duracao:"5 Rodadas",
descricao:"Escolha um objeto ou estrutura. Enquanto durar o efeito, impactos contra esse alvo têm seu dano reduzido em 2, pois toda a força é absorvida pela deformação do material."
},

{
nome:"Fratura Física",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Distorce violentamente a estrutura física de um objeto, construto ou cobertura. Realize um teste resistido de Espírito. Em sucesso, o alvo sofre dano massivo à sua integridade estrutural."
},

{
nome:"Zona Distorcida",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Cria uma área onde as propriedades físicas tornam-se instáveis. Toda criatura que entrar ou iniciar seu turno na área realiza um teste de Agilidade. Em falha, cai Abalada devido às constantes deformações do ambiente."
},

{
nome:"Domínio da Distorção",
grau:4,
pp:6,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Durante a duração, uma vez por rodada e sem custo adicional de PP, você pode utilizar Flexibilizar, Rigidez Absoluta, Distorção Óptica ou Densidade Variável."
}

]
},
/* ==================================================
                    INVERSÃO
================================================== */

{
id:"inversao",
nome:"Inversão",
imagem:"anomalias/inversao.png",
tipo:"PROTOCOLO MAIOR",
categoria:"anomalias",
matriz:"Anômala",
modoBonus:"acumulativo",
classificacao:"Anomalia",
descricao:"Inverte temporariamente propriedades físicas e energéticas, substituindo um estado pelo seu oposto natural.",
dossie:"A Inversão modifica a polaridade de fenômenos físicos e energéticos, fazendo com que propriedades opostas troquem de comportamento durante curtos períodos. Apesar da enorme versatilidade, o protocolo não altera conceitos abstratos nem reescreve eventos, limitando-se a estados físicos e energéticos passíveis de inversão.",

graus:[
{
grau:"I",
descricao:"Inverte propriedades simples de objetos e criaturas."
},
{
grau:"II",
descricao:"Afeta simultaneamente múltiplas propriedades ou fenômenos."
},
{
grau:"III",
descricao:"Manipula inversões complexas em áreas limitadas."
},
{
grau:"IV",
descricao:"Controla completamente polaridades físicas e energéticas."
}
],

tecnicas:[

{
nome:"Polaridade Invertida",
grau:1,
pp:1,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Vigor. Em sucesso, o alvo torna-se extremamente leve ou pesado, escolhendo um dos efeitos ao ativar a técnica."
},

{
nome:"Impulso Reverso",
grau:1,
pp:1,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Inverte a direção de um empurrão, puxão ou deslocamento forçado que tenha como alvo uma criatura dentro do alcance."
},

{
nome:"Fluxo Invertido",
grau:2,
pp:2,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Inverte a direção de um fluxo de energia, líquido ou gás dentro do alcance enquanto durar o efeito."
},

{
nome:"Inércia Reversa",
grau:2,
pp:2,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, uma criatura perde completamente o impulso de um deslocamento ou investida."
},

{
nome:"Gravidade Invertida",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Cria uma área onde a gravidade é invertida. Criaturas na área realizam um teste de Agilidade ou ficam Suspensas até o início do próximo turno."
},

{
nome:"Impacto Reverso",
grau:3,
pp:3,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, parte da força de um ataque corpo a corpo retorna imediatamente contra o atacante."
},
{
nome:"Estado Invertido",
grau:3,
pp:3,
acao:"Ação",
alcance:"Espírito",
duracao:"3 Rodadas",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, escolha uma propriedade física do alvo, como leve/pesado, quente/frio ou condutor/isolante. Essa propriedade é invertida enquanto durar o efeito."
},

{
nome:"Reflexão Inversa",
grau:4,
pp:4,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Quando uma criatura dentro do alcance for alvo de uma técnica que imponha um efeito negativo, realize um teste resistido de Espírito. Em sucesso, o efeito é aplicado ao usuário da técnica em vez do alvo original."
},

{
nome:"Inversão Vetorial",
grau:4,
pp:4,
acao:"Reação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, a direção de um projétil, criatura ou objeto em movimento é completamente invertida."
},

{
nome:"Zona de Polaridade",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Cria uma área onde propriedades opostas tornam-se instáveis. Sempre que uma criatura realizar uma ação física na área, você pode escolher inverter uma propriedade aplicável daquela ação até o início do próximo turno."
},

{
nome:"Inversão Absoluta",
grau:4,
pp:5,
acao:"Ação",
alcance:"Espírito",
duracao:"Instantânea",
descricao:"Realiza um teste resistido de Espírito. Em sucesso, uma técnica ativa dentro do alcance tem um de seus efeitos principais invertido, desde que exista um estado oposto lógico e a critério do Mestre."
},

{
nome:"Domínio da Inversão",
grau:4,
pp:6,
acao:"Ação",
alcance:"Espírito x2",
duracao:"5 Rodadas",
descricao:"Durante a duração, uma vez por rodada e sem custo adicional de PP, você pode utilizar Polaridade Invertida, Impulso Reverso, Fluxo Invertido ou Estado Invertido."
}

]
},

);