window.ST0_CATALOGO ??= {};

//==============================
// NEURAL
//==============================
ST0_CATALOGO.modificacoes.push(

{

    id:"expansor_neural",

    nome:"Expansor Neural",

    categoria:"modificacoes",

    subcategoria:"neural",

    slot:"neural",

    classe:"I",

    limite:1,

    preco:8000,


    fabricante:"NeuroTech",


    compatibilidade:[
        "Humano",
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:2,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,
        multiplicadorDano:1,
        critica:30,
        falha:0
    },


    bonus:{
        bonusPP:2
        
    },


    descricao:"Implante neural que amplia a capacidade energética do operador, permitindo maior armazenamento de Protocolos.",


    efeitos:[
        "+2 PP máximo."
    ]

},


//==============================

{

    id:"otimizador_neural",

    nome:"Otimizador Neural",

    categoria:"modificacoes",

    subcategoria:"neural",

    slot:"neural",

    classe:"II",

    limite:2,

    preco:12000,


    fabricante:"NeuroTech",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:3,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,
        multiplicadorDano:1,
        critica:30,
        falha:0
    },


    bonus:{
        custoProtocolos:-1
    },


    descricao:"Processador auxiliar que otimiza o consumo energético dos Protocolos utilizados pelo operador.",


    efeitos:[
        "Reduz em 1 o custo de PP dos Protocolos."
    ]

},


//==============================

{

    id:"condensador_neural",

    nome:"Condensador Neural",

    categoria:"modificacoes",

    subcategoria:"neural",

    slot:"neural",

    classe:"III",

    limite:3,

    preco:16000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:4,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,
        multiplicadorDano:1,
        critica:30,
        falha:0
    },


    bonus:{
        danoProtocolos:1
    },


    descricao:"Sistema avançado de processamento neural capaz de ampliar a potência dos Protocolos.",


    efeitos:[
        "+1 no dano causado por Protocolos."
    ]

},


//==============================

{

    id:"processador_cognitivo",

    nome:"Processador Cognitivo",

    categoria:"modificacoes",

    subcategoria:"neural",

    slot:"neural",

    classe:"II",

    limite:2,

    preco:10000,


    fabricante:"NeuroTech",


    compatibilidade:[
        "Humano",
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:2,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,
        multiplicadorDano:1,
        critica:30,
        falha:0
    },


    descricao:"Módulo auxiliar de processamento capaz de ampliar análise e interpretação de informações.",


    efeitos:[
        "+1 em testes de Esperteza."
    ]

},


//==============================

{

    id:"co_processador_tatico",

    nome:"Co-processador Tático",

    categoria:"modificacoes",

    subcategoria:"neural",

    slot:"neural",

    classe:"III",

    limite:3,

    preco:15000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:4,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,
        multiplicadorDano:1,
        critica:30,
        falha:0
    },


    descricao:"Processador de combate integrado que auxilia na leitura e resposta a ameaças.",


    efeitos:[
        "+1 em testes de Percepção."
    ]

},


//==============================

{

    id:"memoria_expandida",

    nome:"Memória Expandida",

    categoria:"modificacoes",

    subcategoria:"neural",

    slot:"neural",

    classe:"II",

    limite:2,

    preco:9000,


    fabricante:"NeuroTech",


    compatibilidade:[
        "Humano",
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:2,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,
        multiplicadorDano:1,
        critica:30,
        falha:0
    },


    efeitos:[
        "+2 em testes de Investigação."
    ],


    descricao:"Banco neural auxiliar capaz de armazenar e organizar grandes volumes de informação."

},


//==============================

{

    id:"interface_reflexiva",

    nome:"Interface Reflexiva",

    categoria:"modificacoes",

    subcategoria:"neural",

    slot:"neural",

    classe:"III",

    limite:3,

    preco:18000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:4,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,
        multiplicadorDano:1,
        critica:30,
        falha:0
    },


    efeitos:[
        "+1 em testes de Agilidade."
    ],


    descricao:"Interface neural de resposta rápida que reduz o tempo entre pensamento e movimento."

},


//==============================

{

    id:"bloqueador_dor_neural",

    nome:"Bloqueador de Dor Neural",

    categoria:"modificacoes",

    subcategoria:"neural",

    slot:"neural",

    classe:"III",

    limite:3,

    preco:14000,


    fabricante:"NeuroTech",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:3,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,
        multiplicadorDano:1,
        critica:30,
        falha:0
    },


    efeitos:[
        "+2 para resistir a efeitos de dor."
    ],


    descricao:"Sistema neural que controla sinais de dor e mantém o operador funcional em combate."

},


//==============================

{

    id:"interface_comunicacao",

    nome:"Interface de Comunicação",

    categoria:"modificacoes",

    subcategoria:"neural",

    slot:"neural",

    classe:"I",

    limite:1,

    preco:6000,


    fabricante:"NeuroTech",


    compatibilidade:[
        "Humano",
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:1,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,
        multiplicadorDano:1,
        critica:30,
        falha:0
    },


    efeitos:[
        "+2 em testes de Comunicação."
    ],


    descricao:"Interface neural para comunicação rápida com sistemas e outros operadores."

},


//==============================

{

    id:"nucleo_processamento_tatico",

    nome:"Núcleo de Processamento Tático",

    categoria:"modificacoes",

    subcategoria:"neural",

    slot:"neural",

    classe:"IV",

    limite:4,

    preco:25000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:5,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,
        multiplicadorDano:1,
        critica:30,
        falha:0
    },


    bonus:{
        iniciativa:1
    },


    efeitos:[
        "+1 em testes de iniciativa."
    ],


    descricao:"Sistema neural militar avançado desenvolvido para operações de combate de alta intensidade."

}

);

//==============================
// ÓPTICO
//==============================


ST0_CATALOGO.modificacoes.push(

{

    id:"visao_noturna",

    nome:"Visão Noturna",

    categoria:"modificacoes",

    subcategoria:"optico",

    slot:"optico",

    classe:"I",

    limite:1,

    preco:5000,


    fabricante:"NeuroTech",


    compatibilidade:[
        "Humano",
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:1,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Sistema óptico aprimorado capaz de compensar ambientes com baixa iluminação.",


    efeitos:[
        "Ignora penalidades causadas por escuridão."
    ]

},


//==============================

{

    id:"mira_inteligente",

    nome:"Mira Inteligente",

    categoria:"modificacoes",

    subcategoria:"optico",

    slot:"optico",

    classe:"II",

    limite:2,

    preco:9000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:2,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Sistema de análise visual conectado ao armamento do operador.",


    efeitos:[
        "+1 em testes de Atirar.",
        "Reduz em 1 o bônus de cobertura do alvo."
    ]

},


//==============================

{

    id:"detector_camuflagem",

    nome:"Detector de Camuflagem",

    categoria:"modificacoes",

    subcategoria:"optico",

    slot:"optico",

    classe:"II",

    limite:2,

    preco:10000,


    fabricante:"NeuroTech",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:3,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Sensores ópticos capazes de identificar distorções e padrões ocultos.",


    efeitos:[
        "Reduz em 2 os bônus recebidos por camuflagem e ocultação."
    ]

},


//==============================

{

    id:"identificador_alvos",

    nome:"Identificador de Alvos",

    categoria:"modificacoes",

    subcategoria:"optico",

    slot:"optico",

    classe:"III",

    limite:3,

    preco:14000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:3,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Sistema de marcação visual para priorização de ameaças.",


    efeitos:[
        "+1 em testes de Atirar contra alvos marcados."
    ]

},


//==============================

{

    id:"medidor_balistico",

    nome:"Medidor Balístico",

    categoria:"modificacoes",

    subcategoria:"optico",

    slot:"optico",

    classe:"II",

    limite:2,

    preco:11000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:3,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Calculadora balística integrada para correção de disparos.",


    efeitos:[
        "Reduz em 2 as penalidades causadas por alcance."
    ]

},


//==============================

{

    id:"visao_multiespectral",

    nome:"Visão Multiespectral",

    categoria:"modificacoes",

    subcategoria:"optico",

    slot:"optico",

    classe:"III",

    limite:3,

    preco:18000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:4,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Sistema óptico avançado com múltiplos espectros de análise visual.",


    efeitos:[
        "Possui Visão Normal, Noturna, Termal e Infravermelha."
    ]

},


//==============================

{

    id:"visao_microscopica",

    nome:"Visão Microscópica",

    categoria:"modificacoes",

    subcategoria:"optico",

    slot:"optico",

    classe:"II",

    limite:2,

    preco:12000,


    fabricante:"NeuroTech",


    compatibilidade:[
        "Humano",
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:2,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Ampliação visual extrema para análise de detalhes minúsculos.",


    efeitos:[
        "+2 em testes de Ciência.",
        "+2 em testes de Medicina."
    ]

},


//==============================

{

    id:"reconhecimento_padroes",

    nome:"Reconhecimento de Padrões",

    categoria:"modificacoes",

    subcategoria:"optico",

    slot:"optico",

    classe:"II",

    limite:2,

    preco:13000,


    fabricante:"NeuroTech",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:3,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Sistema de análise visual capaz de comparar informações rapidamente.",


    efeitos:[
        "+2 em testes de Investigação."
    ]

},


//==============================

{

    id:"mira_assistida",

    nome:"Mira Assistida",

    categoria:"modificacoes",

    subcategoria:"optico",

    slot:"optico",

    classe:"III",

    limite:3,

    preco:16000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:4,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Sistema de cálculo instantâneo para correção de um disparo preciso.",


    habilidade:{

        nome:"Disparo Assistido",

        usos:2,

        efeito:"+2 em Atirar para um disparo."

    }

},


//==============================

{

    id:"emissor_laser_ocular",

    nome:"Emissor Laser Ocular",

    categoria:"modificacoes",

    subcategoria:"optico",

    slot:"optico",

    classe:"IV",

    limite:4,

    preco:25000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:5,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Emissor de energia integrado ao sistema ocular, funcionando como arma auxiliar.",


    habilidade:{

        nome:"Disparo Laser",

        usos:3,

        dano:"2d6",

        alcance:"Curto (10m)",

        efeito:"Disparo energético concentrado."

    }

}

);
 //==============================
// TORSO
//==============================
//==============================
// 
//==============================

ST0_CATALOGO.modificacoes.push(
//==============================
//  BLINDAGEM SUBDÉRMICA
//==============================
{

    id:"blindagem_subdermica",

    nome:"Blindagem Subdérmica",

    categoria:"modificacoes",

    subcategoria:"torso",

    slot:"torso",

    classe:"I",

    limite:2,

    preco:7000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:2,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    bonus:{
        bonusResistencia:1
    },


    descricao:"Camada de blindagem implantada sob a pele, aumentando a proteção contra impactos.",


    efeitos:[
        "+1 Resistência."
    ]

},


//==============================
//     REFORÇO ÓSSEO
//==============================
{

    id:"reforco_osseo",

    nome:"Reforço Ósseo",

    categoria:"modificacoes",

    subcategoria:"torso",

    slot:"torso",

    classe:"II",

    limite:2,

    preco:9000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:2,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,
        multiplicadorDano:1,
        critica:30,
        falha:0
    },


    bonus:{
        bonusResistencia:1,
        bonusCarga:10
    },


    descricao:"Estrutura óssea reforçada com ligas metálicas e materiais compostos de alta resistência, aumentando a durabilidade física e a capacidade de suportar cargas elevadas.",


    efeitos:[
        "+1 Resistência.",
        "+10 kg de capacidade de carga."
    ]

},

//==============================
//     coração sintético
//==============================

{

    id:"coracao_sintetico",

    nome:"Coração Sintético",

    categoria:"modificacoes",

    subcategoria:"torso",

    slot:"torso",

    classe:"III",

    limite:3,

    preco:15000,


    fabricante:"MedCore",


    compatibilidade:[
        "Humano Modificado"
    ],


    manutencao:{
        nivel:4,
        tipo:"Biológica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Órgão artificial de alto desempenho capaz de manter o operador ativo por mais tempo.",


    efeitos:[
        "+1 em testes de Vigor."
    ]

},


//==============================

{

    id:"compartimento_blindado",

    nome:"Compartimento Blindado",

    categoria:"modificacoes",

    subcategoria:"torso",

    slot:"torso",

    classe:"I",

    limite:1,

    preco:6000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:1,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Compartimento oculto protegido dentro da estrutura corporal.",


    efeitos:[
        "Permite armazenar pequenos equipamentos ou itens."
    ]

},


//==============================

{

    id:"blindagem_reativa",

    nome:"Blindagem Reativa",

    categoria:"modificacoes",

    subcategoria:"torso",

    slot:"torso",

    classe:"IV",

    limite:4,

    preco:22000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:5,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Sistema defensivo que redistribui impactos antes que atinjam órgãos vitais.",


    habilidade:{

        nome:"Absorção Reativa",

        usos:1,

        efeito:"Reduz drasticamente o dano de um ataque recebido."

    }

},


//==============================

{

    id:"distribuidor_adrenalina",

    nome:"Distribuidor de Adrenalina",

    categoria:"modificacoes",

    subcategoria:"torso",

    slot:"torso",

    classe:"II",

    limite:2,

    preco:10000,


    fabricante:"MedCore",


    compatibilidade:[
        "Humano",
        "Humano Modificado"
    ],


    manutencao:{
        nivel:3,
        tipo:"Biológica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Sistema de liberação controlada de estimulantes para situações críticas.",


    habilidade:{

        nome:"Descarga Adrenal",

        usos:2,

        efeito:"Ignora Abalado até o final do turno."

    }

},


//==============================

{

    id:"capacitor_cinetico",

    nome:"Capacitor Cinético",

    categoria:"modificacoes",

    subcategoria:"torso",

    slot:"torso",

    classe:"III",

    limite:3,

    preco:17000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:4,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Armazena energia de impactos recebidos e libera em ataques posteriores.",


    habilidade:{

        nome:"Descarga Cinética",

        usos:2,

        efeito:"Após sofrer dano, o próximo ataque causa +2 de dano."

    }

},


//==============================

{

    id:"auto_injetor",

    nome:"Auto Injetor",

    categoria:"modificacoes",

    subcategoria:"torso",

    slot:"torso",

    classe:"II",

    limite:2,

    preco:8000,


    fabricante:"MedCore",


    compatibilidade:[
        "Humano",
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:2,
        tipo:"Biológica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Sistema médico integrado para aplicação rápida de compostos.",


    habilidade:{

        nome:"Aplicação Automática",

        usos:3,

        efeito:"Aplica automaticamente um consumível no próprio operador."

    }

},


//==============================

{

    id:"coracao_combate",

    nome:"Coração de Combate",

    categoria:"modificacoes",

    subcategoria:"torso",

    slot:"torso",

    classe:"III",

    limite:3,

    preco:18000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:4,
        tipo:"Biológica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    descricao:"Sistema cardíaco militar projetado para liberar desempenho máximo sob dano extremo.",


    efeitos:[
        "Enquanto estiver Ferido, recebe +1 de dano."
    ]

},


//==============================

{

    id:"reator_militar",

    nome:"Reator Militar",

    categoria:"modificacoes",

    subcategoria:"torso",

    slot:"torso",

    classe:"IV",

    limite:4,

    preco:30000,


    fabricante:"Titan Forge",


    compatibilidade:[
        "Humano Modificado",
        "Sintético"
    ],


    manutencao:{
        nivel:5,
        tipo:"Técnica"
    },


    integridade:{
        maxima:100,

        multiplicadorDano:1,

        critica:30,

        falha:0
    },


    bonus:{
        ppMaximo:2
    },


    descricao:"Fonte energética interna desenvolvida para alimentar sistemas avançados de combate.",


    efeitos:[
        "+2 PP máximo.",
        "Fornece energia adicional para modificacoes."
    ]

}

);

//==============================
// PERNAS
//==============================
ST0_CATALOGO.modificacoes.push(

{

id:"amortecedores_hidraulicos",

nome:"Amortecedores Hidráulicos",

categoria:"modificacoes",

subcategoria:"pernas",

slot:[
    "pernaDireita",
    "pernaEsquerda"
],


classe:"II",

limite:2,

preco:10000,


fabricante:"Titan Forge",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:3,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Sistema de absorção de impacto para aterrissagens e quedas.",


efeitos:[

    "Ignora dano causado por quedas."

]


},


//==============================
// ARRANQUE EXPLOSIVO
//==============================

{

id:"arranque_explosivo",

nome:"Arranque Explosivo",

categoria:"modificacoes",

subcategoria:"pernas",

slot:[
    "pernaDireita",
    "pernaEsquerda"
],


classe:"III",

limite:3,

preco:14000,


fabricante:"Titan Forge",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:4,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Sistema de impulso hidráulico para aceleração instantânea.",


habilidade:{

    nome:"Arranque Explosivo",

    usos:2,

    dano:"-",

    alcance:"Movimento",

    efeito:"Dobra o deslocamento neste turno."

}


},


//==============================
// COMPARTIMENTO TÁTICO
//==============================

{

id:"compartimento_tatico_perna",

nome:"Compartimento Tático",

categoria:"modificacoes",

subcategoria:"pernas",

slot:[
    "pernaDireita",
    "pernaEsquerda"
],


classe:"I",

limite:1,

preco:6000,


fabricante:"Titan Forge",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:1,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Compartimento oculto integrado à estrutura da perna.",


efeitos:[

    "Permite armazenar uma pistola, faca ou pequeno equipamento."

]


},
//==============================
// ESTABILIZADORES GIROSCÓPICOS
//==============================

{

id:"estabilizadores_giroscopicos",

nome:"Estabilizadores Giroscópicos",

categoria:"modificacoes",

subcategoria:"pernas",

slot:[
    "pernaDireita",
    "pernaEsquerda"
],


classe:"III",

limite:3,

preco:15000,


fabricante:"Titan Forge",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:4,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Sistema de equilíbrio avançado para manter estabilidade em combate.",


efeitos:[

    "+2 para resistir a empurrões, quedas e efeitos que derrubem o operador."

]


},


//==============================
// PASSO SILENCIOSO
//==============================

{

id:"passo_silencioso",

nome:"Passo Silencioso",

categoria:"modificacoes",

subcategoria:"pernas",

slot:[
    "pernaDireita",
    "pernaEsquerda"
],


classe:"II",

limite:2,

preco:11000,


fabricante:"NeuroTech",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:3,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Sistema de amortecimento e controle motor para movimentação furtiva.",


efeitos:[

    "+2 em testes de Furtividade."

]


},


//==============================
// PERNAS HIDRÁULICAS
//==============================

{

id:"pernas_hidraulicas",

nome:"Pernas Hidráulicas",

categoria:"modificacoes",

subcategoria:"pernas",

slot:[
    "pernaDireita",
    "pernaEsquerda"
],


classe:"II",

limite:2,

preco:9000,


fabricante:"Titan Forge",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:3,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Sistema de pernas reforçadas com atuadores hidráulicos para aumentar desempenho físico.",


efeitos:[

    "+1 em testes de Agilidade."

]


},


//==============================
// PROPULSOR VERTICAL
//==============================

{

id:"propulsor_vertical",

nome:"Propulsor Vertical",

categoria:"modificacoes",

subcategoria:"pernas",

slot:[
    "pernaDireita",
    "pernaEsquerda"
],


classe:"III",

limite:3,

preco:16000,


fabricante:"Titan Forge",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:4,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Micropropulsores integrados para impulsos verticais de alta potência.",


habilidade:{

    nome:"Salto Assistido",

    usos:2,

    dano:"-",

    alcance:"Vertical",

    efeito:"Permite alcançar locais elevados ou realizar grandes saltos."

}


},
//==============================
// PROPULSORES VETORIAIS
//==============================

{

id:"propulsores_vetoriais",

nome:"Propulsores Vetoriais",

categoria:"modificacoes",

subcategoria:"pernas",

slot:[
    "pernaDireita",
    "pernaEsquerda"
],


classe:"IV",

limite:4,

preco:24000,


fabricante:"Titan Forge",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:5,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Sistema de propulsão avançado para mudanças rápidas de posição em combate.",


habilidade:{

    nome:"Movimento Vetorial",

    usos:2,

    dano:"-",

    alcance:"Movimento",

    efeito:"Move-se imediatamente até metade do deslocamento sem provocar ataques de oportunidade."

}


},


//==============================
// SERVOMOTORES REFORÇADOS
//==============================

{

id:"servomotores_reforcados",

nome:"Servomotores Reforçados",

categoria:"modificacoes",

subcategoria:"pernas",

slot:[
    "pernaDireita",
    "pernaEsquerda"
],


classe:"II",

limite:2,

preco:10000,


fabricante:"Titan Forge",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:3,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Motores auxiliares que ampliam força e precisão dos movimentos.",


efeitos:[

    "+2 em testes de Atletismo."

]


},


//==============================
// SISTEMA PARKOUR
//==============================

{

id:"sistema_parkour",

nome:"Sistema Parkour",

categoria:"modificacoes",

subcategoria:"pernas",

slot:[
    "pernaDireita",
    "pernaEsquerda"
],


classe:"II",

limite:2,

preco:12000,


fabricante:"NeuroTech",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:3,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Sistema de assistência motora voltado para movimentação avançada.",


efeitos:[

    "+2 em testes de Atletismo para escalar, saltar e superar obstáculos."

]


}

);
//==============================
// BRAÇOS
//==============================
ST0_CATALOGO.modificacoes.push(

{

id:"arma_integrada",

nome:"Arma Integrada",

categoria:"modificacoes",

subcategoria:"bracos",

slot:[
    "bracoDireito",
    "bracoEsquerdo"
],

classe:"III",

limite:3,

preco:22000,


fabricante:"Titan Forge",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:5,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Compartimento retrátil instalado no antebraço que abriga uma arma compacta, permitindo saque imediato sem ocupar as mãos.",


habilidade:{

    nome:"Disparo Integrado",

    usos:3,

    dano:"2d6",

    alcance:"12/24/48",

    efeito:"Efetua um disparo utilizando a arma integrada ao antebraço."

}


},


//==============================
// BRAÇO DE PRECISÃO
//==============================

{

id:"braco_precisao",

nome:"Braço de Precisão",

categoria:"modificacoes",

subcategoria:"bracos",

slot:[
    "bracoDireito",
    "bracoEsquerdo"
],

classe:"III",

limite:3,

preco:13000,


fabricante:"Titan Forge",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:3,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Sistema de estabilização motora para controle fino de armas leves.",


efeitos:[

    "+1 em testes de Atirar com armas de uma mão."

]


},


//==============================
// BRAÇO HIDRÁULICO
//==============================

{

id:"braco_hidraulico",

nome:"Braço Hidráulico",

categoria:"modificacoes",

subcategoria:"bracos",

slot:[
    "bracoDireito",
    "bracoEsquerdo"
],

classe:"II",

limite:2,

preco:6100,


fabricante:"Titan Forge",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:3,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Prótese hidráulica reforçada para combate, projetada para suportar impactos e operações prolongadas.",


efeitos:[

    "+1 em testes de Força."

]


},
//==============================
// FERRAMENTA MULTIFUNCIONAL
//==============================

{

id:"ferramenta_multifuncional",

nome:"Ferramenta Multifuncional",

categoria:"modificacoes",

subcategoria:"bracos",

slot:[
    "bracoDireito",
    "bracoEsquerdo"
],

classe:"II",

limite:2,

preco:8000,


fabricante:"NeuroTech",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:2,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Conjunto de ferramentas integradas para manutenção e operações técnicas.",


efeitos:[

    "+2 em testes de Tecnologia.",

    "+2 em testes de Mecânica."

]


},


//==============================
// LÂMINA RETRÁTIL
//==============================

{

id:"lamina_retratil",

nome:"Lâmina Retrátil",

categoria:"modificacoes",

subcategoria:"bracos",

slot:[
    "bracoDireito",
    "bracoEsquerdo"
],

classe:"II",

limite:2,

preco:12000,


fabricante:"Titan Forge",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:3,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Lâmina metálica integrada ao braço para combate próximo.",


efeitos:[

    "Arma branca integrada."

]


},


//==============================
// LANÇA-CHAMAS COMPACTO
//==============================

{

id:"lanca_chamas",

nome:"Lança-Chamas Compacto",

categoria:"modificacoes",

subcategoria:"bracos",

slot:[
    "bracoDireito",
    "bracoEsquerdo"
],

classe:"III",

limite:3,

preco:14000,


fabricante:"Titan Forge",


compatibilidade:[
    "Sintético"
],


manutencao:{
    nivel:5,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Arma integrada ao braço capaz de liberar rajadas incendiárias.",


habilidade:{

    nome:"Rajada Incendiária",

    usos:2,

    dano:"2d6",

    alcance:"6/12/24",

    efeito:"Projeta uma rajada de chamas concentrada que pode incendiar materiais inflamáveis."

}


},


//==============================
// LANÇADOR DE GRANADAS
//==============================

{

id:"lancador_granadas",

nome:"Lançador de Granadas",

categoria:"modificacoes",

subcategoria:"bracos",

slot:[
    "bracoDireito",
    "bracoEsquerdo"
],

classe:"IV",

limite:4,

preco:26000,


fabricante:"Titan Forge",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:5,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Sistema de lançamento de explosivos integrado ao braço.",


habilidade:{

    nome:"Disparo de Granada",

    usos:2,

    dano:"2d6",

    alcance:"15/30/60",

    efeito:"Utiliza qualquer granada compatível carregada no lançador integrado."

}


},
//==============================
// MÚSCULOS SINTÉTICOS
//==============================

{

id:"musculos_sinteticos",

nome:"Músculos Sintéticos",

categoria:"modificacoes",

subcategoria:"bracos",

slot:[
    "bracoDireito",
    "bracoEsquerdo"
],

classe:"II",

limite:2,

preco:9000,


fabricante:"MedCore",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:3,
    tipo:"Biológica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Fibras artificiais de alta potência que ampliam a capacidade física do operador.",


efeitos:[

    "+2 em testes de Atletismo."

]


},


//==============================
// PUNHO CINÉTICO
//==============================

{

id:"punho_cinetico",

nome:"Punho Cinético",

categoria:"modificacoes",

subcategoria:"bracos",

slot:[
    "bracoDireito",
    "bracoEsquerdo"
],

classe:"III",

limite:3,

preco:15000,


fabricante:"Titan Forge",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:4,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Sistema de acumulação de impacto para golpes de alta potência.",


habilidade:{

    nome:"Impacto Cinético",

    usos:2,

    dano:"+2",

    alcance:"Corpo a Corpo",

    efeito:"Acumula energia cinética para potencializar um ataque desarmado, causando dano adicional."

}


},


//==============================
// PUNHO ELÉTRICO
//==============================

{

id:"punho_eletrico",

nome:"Punho Elétrico",

categoria:"modificacoes",

subcategoria:"bracos",

slot:[
    "bracoDireito",
    "bracoEsquerdo"
],

classe:"III",

limite:3,

preco:17000,


fabricante:"Titan Forge",


compatibilidade:[
    "Humano Modificado",
    "Sintético"
],


manutencao:{
    nivel:4,
    tipo:"Técnica"
},


integridade:{
    maxima:100,
    multiplicadorDano:1,
    critica:30,
    falha:0
},


descricao:"Emissor eletromagnético integrado ao punho, capaz de descarregar energia de alta tensão durante ataques corpo a corpo.",


habilidade:{

    nome:"Descarga Elétrica",

    usos:2,

    dano:"2d6",

    alcance:"Corpo a Corpo",

    efeito:"Após um ataque corpo a corpo bem-sucedido, descarrega energia elétrica no alvo, causando dano elétrico e podendo deixá-lo Abalado."

}


}

);