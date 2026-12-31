window.ST0_CATALOGO = window.ST0_CATALOGO || {};

ST0_CATALOGO.animais = ST0_CATALOGO.animais || [];
// =====================================================
// CANINOS
// =====================================================

ST0_CATALOGO.animais.push(

{

    id:"animal_cachorro",

    nome:"Cachorro",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"caninos",

    preco:300,

    patente:"novato",


    descricao:
    "Companheiro doméstico leal, utilizado para companhia, busca, alerta e tarefas básicas de campo.",


    especie:"Cachorro",

    porte:"Médio",


    resistenciaBase:5,

    ferimentosMax:2,


    atributos:{

        forca:"d6",

        agilidade:"d6",

        vigor:"d6",

        inteligencia:"d4",

        percepcao:"d8",

        vontade:"d6"

    },


    vinculoInicial:1,


    treinamentosMax:2,


    treinamentosIniciais:[

        "obediencia",

        "farejamento"

    ],


    treinamentosDisponiveis:[

        "busca",

        "guarda",

        "rastreamento",

        "ataque_coordenado"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Armadura Leve"

    ],


    capacidadesNaturais:[

        "Faro Aguçado"

    ],


    personalidadesPossiveis:[

        "leal",

        "protetor",

        "curioso",

        "obediente"

    ],


    bonus:{},


    aparar:6,

    resistencia:7,

    velocidade:8

},


// =============================
// CÃO DE CAÇA
// =============================

{

    id:"animal_cao_caca",

    nome:"Cão de Caça",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"caninos",

    preco:600,

    patente:"novato",


    descricao:
    "Companheiro especializado em rastreamento, busca e perseguição, utilizando seu olfato superior para localizar alvos e encontrar pistas.",


    especie:"Cão de Caça",

    porte:"Médio",


    resistenciaBase:6,

    ferimentosMax:2,


    atributos:{

        forca:"d6",

        agilidade:"d8",

        vigor:"d6",

        inteligencia:"d6",

        percepcao:"d10",

        vontade:"d6"

    },


    vinculoInicial:1,


    treinamentosMax:3,


    treinamentosIniciais:[

        "farejamento",

        "rastreamento"

    ],


    treinamentosDisponiveis:[

        "busca",

        "guarda",

        "perseguicao",

        "ataque_coordenado"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Armadura Leve"

    ],


    capacidadesNaturais:[

        "Faro Aguçado",

        "Rastreador Natural"

    ],


    personalidadesPossiveis:[

        "leal",

        "curioso",

        "protetor",

        "obediente"

    ],


    bonus:{},


    aparar:6,

    resistencia:7,

    velocidade:10

},
// =============================
// COIOTE
// =============================

{

    id:"animal_coiote",

    nome:"Coiote",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"caninos",

    preco:900,

    patente:"novato",


    descricao:
    "Canino adaptável e resistente, conhecido pela inteligência, cautela e capacidade de sobreviver em diferentes ambientes.",


    especie:"Coiote",

    porte:"Médio",


    resistenciaBase:6,

    ferimentosMax:2,


    atributos:{

        forca:"d6",

        agilidade:"d8",

        vigor:"d8",

        inteligencia:"d6",

        percepcao:"d8",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:3,


    treinamentosIniciais:[

        "rastreamento",

        "sobrevivencia"

    ],


    treinamentosDisponiveis:[

        "busca",

        "guarda",

        "farejamento",

        "ataque_coordenado"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Armadura Leve"

    ],


    capacidadesNaturais:[

        "Sobrevivente Natural",

        "Audição Aguçada"

    ],


    personalidadesPossiveis:[

        "curioso",

        "teimoso",

        "leal",

        "caçador"

    ],


    bonus:{},


    aparar:6,

    resistencia:8,

    velocidade:10

},
// =============================
// LOBO
// =============================

{

    id:"animal_lobo",

    nome:"Lobo",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"caninos",

    preco:1500,

    patente:"novato",


    descricao:
    "Predador social de grande resistência, conhecido pela inteligência, trabalho em grupo e forte instinto de proteção.",


    especie:"Lobo",

    porte:"Grande",


    resistenciaBase:7,

    ferimentosMax:2,


    atributos:{

        forca:"d8",

        agilidade:"d8",

        vigor:"d8",

        inteligencia:"d8",

        percepcao:"d10",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:3,


    treinamentosIniciais:[

        "rastreamento",

        "obediencia"

    ],


    treinamentosDisponiveis:[

        "guarda",

        "farejamento",

        "ataque_coordenado",

        "perseguicao"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Armadura Leve",

        "Armadura Média"

    ],


    capacidadesNaturais:[

        "Faro Aguçado",

        "Instinto de Matilha"

    ],


    personalidadesPossiveis:[

        "leal",

        "protetor",

        "agressivo",

        "teimoso"

    ],


    bonus:{},


    aparar:6,

    resistencia:8,

    velocidade:10

},
// =============================
// LOBO GIGANTE
// =============================

{

    id:"animal_lobo_gigante",

    nome:"Lobo Gigante",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"caninos",

    preco:4000,

    patente:"novato",


    descricao:
    "Variante rara de grande porte, com força e resistência superiores aos lobos comuns. Apesar do tamanho, mantém forte vínculo com seu grupo e treinador.",


    especie:"Lobo Gigante",

    porte:"Grande",


    resistenciaBase:9,

    ferimentosMax:3,


    atributos:{

        forca:"d10",

        agilidade:"d6",

        vigor:"d10",

        inteligencia:"d8",

        percepcao:"d10",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:4,


    treinamentosIniciais:[

        "obediencia",

        "guarda"

    ],


    treinamentosDisponiveis:[

        "rastreamento",

        "farejamento",

        "ataque_coordenado",

        "perseguicao",

        "protecao"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Armadura Média",

        "Armadura Pesada"

    ],


    capacidadesNaturais:[

        "Faro Aguçado",

        "Força Superior",

        "Instinto de Matilha"

    ],


    personalidadesPossiveis:[

        "leal",

        "protetor",

        "agressivo",

        "teimoso"

    ],


    bonus:{},


    aparar:5,

    resistencia:9,

    velocidade:8

}

);
// =====================================================
// FELINOS
// =====================================================

ST0_CATALOGO.animais.push(

{

    id:"animal_gato_domestico",

    nome:"Gato Doméstico",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"felinos",

    preco:250,

    patente:"novato",


    descricao:
    "Companheiro independente e observador, conhecido pela agilidade, sentidos aguçados e capacidade de perceber mudanças no ambiente.",


    especie:"Gato Doméstico",

    porte:"Pequeno",


    resistenciaBase:4,

    ferimentosMax:2,


    atributos:{

        forca:"d4",

        agilidade:"d10",

        vigor:"d6",

        inteligencia:"d6",

        percepcao:"d8",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:2,


    treinamentosIniciais:[

        "obediencia",

        "observacao"

    ],


    treinamentosDisponiveis:[

        "busca",

        "infiltracao",

        "guarda",

        "rastreamento"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Armadura Leve"

    ],


    capacidadesNaturais:[

        "Visao Noturna",

        "Queda Controlada"

    ],


    personalidadesPossiveis:[

        "curioso",

        "teimoso",

        "leal",

        "medroso"

    ],


    bonus:{},


    aparar:7,

    resistencia:5,

    velocidade:10

},
// =============================
// GATO-DE-BENGALA
// =============================

{

    id:"animal_gato_bengala",

    nome:"Gato-de-Bengala",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"felinos",

    preco:800,

    patente:"novato",


    descricao:
    "Felino doméstico de aparência selvagem, conhecido pela energia, inteligência e grande capacidade de adaptação.",


    especie:"Gato-de-Bengala",

    porte:"Médio",


    resistenciaBase:5,

    ferimentosMax:2,


    atributos:{

        forca:"d6",

        agilidade:"d10",

        vigor:"d6",

        inteligencia:"d8",

        percepcao:"d8",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:3,


    treinamentosIniciais:[

        "obediencia",

        "exploracao"

    ],


    treinamentosDisponiveis:[

        "busca",

        "infiltracao",

        "rastreamento",

        "guarda"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Armadura Leve"

    ],


    capacidadesNaturais:[

        "Visao Noturna",

        "Escalador Natural"

    ],


    personalidadesPossiveis:[

        "curioso",

        "teimoso",

        "leal",

        "agressivo"

    ],


    bonus:{},


    aparar:7,

    resistencia:6,

    velocidade:10

},
// =============================
// LINCE
// =============================

{

    id:"animal_lince",

    nome:"Lince",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"felinos",

    preco:1800,

    patente:"novato",


    descricao:
    "Felino selvagem de médio porte, conhecido pela audição excepcional, furtividade e capacidade de caçar em silêncio.",


    especie:"Lince",

    porte:"Médio",


    resistenciaBase:6,

    ferimentosMax:2,


    atributos:{

        forca:"d6",

        agilidade:"d10",

        vigor:"d8",

        inteligencia:"d6",

        percepcao:"d10",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:3,


    treinamentosIniciais:[

        "rastreamento",

        "farejamento"

    ],


    treinamentosDisponiveis:[

        "busca",

        "infiltracao",

        "guarda",

        "ataque_coordenado"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Armadura Leve"

    ],


    capacidadesNaturais:[

        "Audição Aguçada",

        "Visão Noturna",

        "Caçador Furtivo"

    ],


    personalidadesPossiveis:[

        "curioso",

        "teimoso",

        "agressivo",

        "leal"

    ],


    bonus:{},


    aparar:7,

    resistencia:7,

    velocidade:10

},
// =============================
// CARACAL
// =============================

{

    id:"animal_caracal",

    nome:"Caracal",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"felinos",

    preco:2500,

    patente:"novato",


    descricao:
    "Felino ágil e exótico, conhecido por sua velocidade, saltos impressionantes e sentidos refinados.",


    especie:"Caracal",

    porte:"Médio",


    resistenciaBase:6,

    ferimentosMax:2,


    atributos:{

        forca:"d8",

        agilidade:"d12",

        vigor:"d8",

        inteligencia:"d6",

        percepcao:"d10",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:3,


    treinamentosIniciais:[

        "rastreamento",

        "perseguicao"

    ],


    treinamentosDisponiveis:[

        "infiltracao",

        "busca",

        "ataque_coordenado",

        "guarda"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Armadura Leve"

    ],


    capacidadesNaturais:[

        "Audição Aguçada",

        "Salto Poderoso",

        "Caçador Furtivo"

    ],


    personalidadesPossiveis:[

        "agressivo",

        "curioso",

        "teimoso",

        "leal"

    ],


    bonus:{},


    aparar:8,

    resistencia:7,

    velocidade:12

},
// =============================
// PUMA
// =============================

{

    id:"animal_puma",

    nome:"Puma",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"felinos",

    preco:4000,

    patente:"novato",


    descricao:
    "Grande felino predador, conhecido pela força, agilidade e capacidade de perseguir e atacar com precisão.",


    especie:"Puma",

    porte:"Grande",


    resistenciaBase:8,

    ferimentosMax:3,


    atributos:{

        forca:"d10",

        agilidade:"d10",

        vigor:"d8",

        inteligencia:"d8",

        percepcao:"d10",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:4,


    treinamentosIniciais:[

        "rastreamento",

        "guarda"

    ],


    treinamentosDisponiveis:[

        "farejamento",

        "perseguicao",

        "ataque_coordenado",

        "infiltracao",

        "protecao"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Armadura Leve",

        "Armadura Média"

    ],


    capacidadesNaturais:[

        "Visão Noturna",

        "Caçador Furtivo",

        "Força Superior"

    ],


    personalidadesPossiveis:[

        "leal",

        "protetor",

        "agressivo",

        "teimoso"

    ],


    bonus:{},


    aparar:7,

    resistencia:8,

    velocidade:10

}


);
// =====================================================
// AVES
// =====================================================

ST0_CATALOGO.animais.push(

{

    id:"animal_aguia",

    nome:"Águia",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"aves",

    preco:1800,

    patente:"novato",


    descricao:
    "Ave de rapina de grande porte, conhecida pela visão excepcional, precisão e capacidade de observar grandes áreas.",


    especie:"Águia",

    porte:"Médio",


    resistenciaBase:4,

    ferimentosMax:1,


    atributos:{

        forca:"d6",

        agilidade:"d8",

        vigor:"d6",

        inteligencia:"d6",

        percepcao:"d12",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:3,


    treinamentosIniciais:[

        "observacao",

        "obediencia"

    ],


    treinamentosDisponiveis:[

        "reconhecimento",

        "busca",

        "rastreamento",

        "comunicacao"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Equipamento Leve"

    ],


    capacidadesNaturais:[

        "Visão Aguçada",

        "Voo"

    ],


    personalidadesPossiveis:[

        "leal",

        "curioso",

        "protetor",

        "teimoso"

    ],


    bonus:{},


    aparar:6,

    resistencia:5,

    velocidade:12

},


// =============================
// ARARA
// =============================

{

    id:"animal_arara",

    nome:"Arara",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"aves",

    preco:700,

    patente:"novato",


    descricao:
    "Ave inteligente e sociável, conhecida pela comunicação, memória e capacidade de aprender sons e comandos.",


    especie:"Arara",

    porte:"Médio",


    resistenciaBase:3,

    ferimentosMax:1,


    atributos:{

        forca:"d4",

        agilidade:"d8",

        vigor:"d6",

        inteligencia:"d10",

        percepcao:"d8",

        vontade:"d10"

    },


    vinculoInicial:1,


    treinamentosMax:3,


    treinamentosIniciais:[

        "comunicacao",

        "obediencia"

    ],


    treinamentosDisponiveis:[

        "observacao",

        "busca",

        "reconhecimento",

        "imitar_sons"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Equipamento Leve"

    ],


    capacidadesNaturais:[

        "Memória Excepcional",

        "Imitação de Sons"

    ],


    personalidadesPossiveis:[

        "curioso",

        "leal",

        "teimoso",

        "obediente"

    ],


    bonus:{},


    aparar:6,

    resistencia:5,

    velocidade:10

},
// =============================
// CORVO
// =============================

{

    id:"animal_corvo",

    nome:"Corvo",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"aves",

    preco:900,

    patente:"novato",


    descricao:
    "Ave extremamente inteligente e adaptável, conhecida pela memória, curiosidade e capacidade de resolver problemas.",


    especie:"Corvo",

    porte:"Pequeno",


    resistenciaBase:3,

    ferimentosMax:1,


    atributos:{

        forca:"d4",

        agilidade:"d8",

        vigor:"d4",

        inteligencia:"d10",

        percepcao:"d10",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:3,


    treinamentosIniciais:[

        "observacao",

        "busca"

    ],


    treinamentosDisponiveis:[

        "reconhecimento",

        "comunicacao",

        "rastreamento",

        "imitar_sons"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Equipamento Leve"

    ],


    capacidadesNaturais:[

        "Memória Excepcional",

        "Visão Aguçada"

    ],


    personalidadesPossiveis:[

        "curioso",

        "teimoso",

        "leal",

        "agressivo"

    ],


    bonus:{},


    aparar:6,

    resistencia:4,

    velocidade:10

},
// =============================
// CORUJA
// =============================

{

    id:"animal_coruja",

    nome:"Coruja",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"aves",

    preco:1200,

    patente:"novato",


    descricao:
    "Ave noturna de grande percepção, conhecida pelo silêncio durante o voo e pela capacidade de observar ambientes escuros.",


    especie:"Coruja",

    porte:"Pequeno",


    resistenciaBase:3,

    ferimentosMax:1,


    atributos:{

        forca:"d4",

        agilidade:"d8",

        vigor:"d6",

        inteligencia:"d6",

        percepcao:"d12",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:3,


    treinamentosIniciais:[

        "observacao",

        "reconhecimento"

    ],


    treinamentosDisponiveis:[

        "busca",

        "rastreamento",

        "comunicacao",

        "vigilancia"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Equipamento Leve"

    ],


    capacidadesNaturais:[

        "Visão Noturna",

        "Voo Silencioso"

    ],


    personalidadesPossiveis:[

        "curioso",

        "leal",

        "medroso",

        "teimoso"

    ],


    bonus:{},


    aparar:6,

    resistência:5,

    velocidade:10

},
// =============================
// FALCÃO
// =============================

{

    id:"animal_falcao",

    nome:"Falcão",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"aves",

    preco:1500,

    patente:"novato",


    descricao:
    "Ave de rapina veloz e precisa, conhecida pela agilidade aérea, visão apurada e capacidade de alcançar grandes velocidades.",


    especie:"Falcão",

    porte:"Médio",


    resistenciaBase:4,

    ferimentosMax:1,


    atributos:{

        forca:"d6",

        agilidade:"d10",

        vigor:"d6",

        inteligencia:"d6",

        percepcao:"d12",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:3,


    treinamentosIniciais:[

        "reconhecimento",

        "rastreamento"

    ],


    treinamentosDisponiveis:[

        "busca",

        "observacao",

        "perseguicao",

        "ataque_coordenado"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Equipamento Leve"

    ],


    capacidadesNaturais:[

        "Visão Aguçada",

        "Voo Rápido"

    ],


    personalidadesPossiveis:[

        "leal",

        "agressivo",

        "curioso",

        "teimoso"

    ],


    bonus:{},


    aparar:7,

    resistencia:5,

    velocidade:14

}

);
// =====================================================
// EXÓTICOS
// =====================================================

ST0_CATALOGO.animais.push(

{

    id:"animal_cabra",

    nome:"Cabra",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"exoticos",

    preco:700,

    patente:"novato",


    descricao:
    "Animal resistente e adaptável, conhecido pela capacidade de atravessar terrenos difíceis e sobreviver em ambientes variados.",


    especie:"Cabra",

    porte:"Médio",


    resistenciaBase:7,

    ferimentosMax:2,


    atributos:{

        forca:"d6",

        agilidade:"d8",

        vigor:"d8",

        inteligencia:"d6",

        percepcao:"d8",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:3,


    treinamentosIniciais:[

        "obediencia",

        "exploracao"

    ],


    treinamentosDisponiveis:[

        "busca",

        "transporte",

        "sobrevivencia",

        "guarda"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Equipamento de Carga"

    ],


    capacidadesNaturais:[

        "Escalador Natural",

        "Resistente"

    ],


    personalidadesPossiveis:[

        "teimoso",

        "curioso",

        "leal",

        "medroso"

    ],


    bonus:{},


    aparar:6,

    resistencia:7,

    velocidade:8

},

// =============================
// CANGURU
// =============================

{

    id:"animal_canguru",

    nome:"Canguru",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"exoticos",

    preco:1800,

    patente:"novato",


    descricao:
    "Animal ágil e resistente, conhecido pela força das pernas, mobilidade e capacidade de atravessar grandes distâncias rapidamente.",


    especie:"Canguru",

    porte:"Grande",


    resistenciaBase:8,

    ferimentosMax:2,


    atributos:{

        forca:"d8",

        agilidade:"d10",

        vigor:"d8",

        inteligencia:"d6",

        percepcao:"d8",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:3,


    treinamentosIniciais:[

        "obediencia",

        "exploracao"

    ],


    treinamentosDisponiveis:[

        "transporte",

        "guarda",

        "perseguicao",

        "protecao"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Equipamento de Carga",

        "Armadura Leve"

    ],


    capacidadesNaturais:[

        "Salto Poderoso",

        "Pernas Fortes"

    ],


    personalidadesPossiveis:[

        "leal",

        "protetor",

        "teimoso",

        "curioso"

    ],


    bonus:{},


    aparar:7,

    resistencia:8,

    velocidade:12

},
// =============================
// FURÃO
// =============================

{

    id:"animal_furao",

    nome:"Furão",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"exoticos",

    preco:500,

    patente:"novato",


    descricao:
    "Pequeno animal inteligente e curioso, conhecido pela agilidade, exploração de espaços reduzidos e comportamento brincalhão.",


    especie:"Furão",

    porte:"Pequeno",


    resistenciaBase:3,

    ferimentosMax:1,


    atributos:{

        forca:"d4",

        agilidade:"d10",

        vigor:"d6",

        inteligencia:"d6",

        percepcao:"d8",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:2,


    treinamentosIniciais:[

        "obediencia",

        "exploracao"

    ],


    treinamentosDisponiveis:[

        "busca",

        "infiltracao",

        "rastreamento",

        "observacao"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Equipamento Leve"

    ],


    capacidadesNaturais:[

        "Corpo Flexível",

        "Explorador Natural"

    ],


    personalidadesPossiveis:[

        "curioso",

        "teimoso",

        "leal",

        "medroso"

    ],


    bonus:{},


    aparar:7,

    resistencia:4,

    velocidade:10

},
// =============================
// GUAXINIM
// =============================

{

    id:"animal_guaxinim",

    nome:"Guaxinim",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"exoticos",

    preco:1000,

    patente:"novato",


    descricao:
    "Animal inteligente e adaptável, conhecido pela curiosidade, habilidade manual e capacidade de explorar ambientes urbanos e naturais.",


    especie:"Guaxinim",

    porte:"Pequeno",


    resistenciaBase:4,

    ferimentosMax:1,


    atributos:{

        forca:"d4",

        agilidade:"d8",

        vigor:"d6",

        inteligencia:"d10",

        percepcao:"d8",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:3,


    treinamentosIniciais:[

        "busca",

        "exploracao"

    ],


    treinamentosDisponiveis:[

        "infiltracao",

        "observacao",

        "rastreamento",

        "manipulacao"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Equipamento Leve"

    ],


    capacidadesNaturais:[

        "Mãos Habilidosas",

        "Adaptável"

    ],


    personalidadesPossiveis:[

        "curioso",

        "teimoso",

        "leal",

        "agressivo"

    ],


    bonus:{},


    aparar:6,

    resistencia:5,

    velocidade:8

},
// =============================
// MACACO
// =============================

{

    id:"animal_macaco",

    nome:"Macaco",

    tipo:"animal",

    categoria:"animais",

    subcategoria:"exoticos",

    preco:2500,

    patente:"novato",


    descricao:
    "Animal extremamente inteligente e ágil, conhecido pela capacidade de aprender comandos, manipular objetos e se adaptar a diferentes situações.",


    especie:"Macaco",

    porte:"Médio",


    resistenciaBase:5,

    ferimentosMax:2,


    atributos:{

        forca:"d6",

        agilidade:"d10",

        vigor:"d6",

        inteligencia:"d10",

        percepcao:"d8",

        vontade:"d8"

    },


    vinculoInicial:1,


    treinamentosMax:4,


    treinamentosIniciais:[

        "obediencia",

        "manipulacao"

    ],


    treinamentosDisponiveis:[

        "busca",

        "exploracao",

        "infiltracao",

        "comunicacao",

        "observacao"

    ],


    equipamentosPermitidos:[

        "Coleira Inteligente",

        "Equipamento Leve",

        "Armadura Leve"

    ],


    capacidadesNaturais:[

        "Mãos Habilidosas",

        "Escalador Natural",

        "Alta Inteligência"

    ],


    personalidadesPossiveis:[

        "curioso",

        "teimoso",

        "leal",

        "agressivo"

    ],


    bonus:{},


    aparar:7,

    resistencia:6,

    velocidade:10

}

);
console.log(
    "[ST0] Catálogo de companheiros carregado:",
    ST0_CATALOGO.animais.length,
    "unidades."
);