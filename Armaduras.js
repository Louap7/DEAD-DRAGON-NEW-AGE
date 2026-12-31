window.ST0_CATALOGO ??= {};

window.ST0_CATALOGO.armaduras.push(

//==================================================
// ARMADURAS LEVES
//==================================================

{
    id:"skinweave_st0",

    categoria:"armaduras",
    subcategoria:"leves",

    nome:"Skinweave",
    tipo:"Roupa Balística",

    resistencia:2,
    bonusResistencia:2,
    mobilidade:"Muito Alta",
    peso:1.2,

    preco:700,
    patente:"NOVATO",

    bonusResistencia:2,
    tipoBonus:"percentual_equipado",
    requerEquipado:true,

    forcaMinima:"d4",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Flexível",
        "Discreta"
    ],

    efeitos:[
        "+1 em Atletismo.",
        "Pode ser usada sob roupas comuns sem chamar atenção."
    ],

    descricao:"Roupa balística confeccionada com fibras inteligentes de alta resistência. Oferece proteção contra projéteis de baixo calibre sem comprometer a mobilidade, sendo ideal para operações de infiltração, reconhecimento e proteção discreta."
},

{
    id:"subcamada_carbono_flex",
    categoria:"armaduras",
    subcategoria:"leves",

    nome:"Carbon Flex",
    tipo:"Subcamada Balística",

    bonusResistencia:1,
    mobilidade:"Muito Alta",
    peso:1.9,

    preco:900,
    patente:"NOVATO",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,
    forcaMinima:"d4",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Discreta",
        "Flexível"
    ],

    efeitos:[
        "Pode ser usada sob roupas comuns.",
        "Reduz impactos durante quedas quando apropriado."
    ],

    descricao:"Subcamada produzida com fibras sintéticas de alta resistência entrelaçadas com carbono flexível. Popular entre motociclistas, agentes de segurança e aventureiros que desejam proteção sem alterar a aparência."
},

{
    id:"colete_urbano_sombra",
    categoria:"armaduras",
    subcategoria:"leves",

    nome:"Shadow",
    tipo:"Colete Urbano",

    bonusResistencia:2,
    mobilidade:"Alta",
    peso:2.8,

    preco:1500,
    patente:"NOVATO",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,
    forcaMinima:"d4",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Baixo Perfil",
        "Modular"
    ],

    efeitos:[
        "+1 em Furtividade em ambientes urbanos.",
        "Compartimentos internos acomodam pequenos equipamentos."
    ],

    descricao:"Colete balístico compacto desenvolvido para uso urbano. Muito utilizado por investigadores particulares, seguranças privados e agentes independentes por oferecer boa proteção sem chamar atenção."
},

{
    id:"traje_resposta_agil",
    categoria:"armaduras",
    subcategoria:"leves",

    nome:"Viper",
    tipo:"Traje Assistido",

    bonusResistencia:2,
    mobilidade:"Muito Alta",
    peso:3.3,

    preco:2600,
    patente:"EXPERIENTE",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,
    forcaMinima:"d4",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Servoassistido",
        "Ergonômico"
    ],

    efeitos:[
        "Facilita movimentos rápidos e mudanças bruscas de direção.",
        "+1 para escapar de agarrões."
    ],

    descricao:"Traje equipado com servomotores compactos que acompanham os movimentos do usuário. Muito procurado por equipes de resgate, caçadores de recompensas e operadores de resposta rápida."
},

{
    id:"malha_reconhecimento_st0",
    categoria:"armaduras",
    subcategoria:"leves",

    nome:"Specter",
    tipo:"Malha Sensorial",

    bonusResistencia:1,
    mobilidade:"Alta",
    peso:2.4,

    preco:3200,
    patente:"EXPERIENTE",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,
    forcaMinima:"d4",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Sensores Integrados",
        "Reconhecimento"
    ],

    efeitos:[
        "+1 em Percepção.",
        "Auxilia na identificação de calor, movimento e assinaturas energéticas quando apropriado."
    ],

    descricao:"Malha equipada com sensores multiespectrais desenvolvida para exploração, reconhecimento e operações de vigilância. Bastante utilizada por exploradores, investigadores e equipes especializadas."
},

);

window.ST0_CATALOGO.armaduras.push(

//==================================================
// ARMADURAS FURTIVAS
//==================================================

{
    id:"camada_fantasma",
    categoria:"armaduras",
    subcategoria:"furtivas",

    nome:"Ghost",
    tipo:"Traje de Infiltração",

    bonusResistencia:2,
    mobilidade:"Muito Alta",
    peso:2.4,

    preco:2200,
    patente:"EXPERIENTE",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,
    forcaMinima:"d4",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Baixa Assinatura",
        "Leve"
    ],

    efeitos:[
        "+1 em Furtividade.",
        "-2 para testes de Percepção realizados para detectar o usuário."
    ],

    descricao:"Traje de infiltração confeccionado com fibras acústicas e revestimento térmico de baixa emissão. Reduz a assinatura visual, sonora e térmica do operador sem comprometer sua mobilidade."
},

{
    id:"tecido_nulo",
    categoria:"armaduras",
    subcategoria:"furtivas",

    nome:"Phantom",
    tipo:"Malha Anti-Sensor",

    bonusResistencia:2,
    mobilidade:"Muito Alta",
    peso:2.1,

    preco:3800,
    patente:"VETERANO",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,
    forcaMinima:"d4",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Anti-Sensor",
        "Silenciosa"
    ],

    efeitos:[
        "-2 contra sensores térmicos, eletrônicos e de movimento.",
        "Movimentos produzem ruído mínimo."
    ],

    descricao:"Malha de ocultação equipada com materiais que absorvem calor, reduzem emissões eletromagnéticas e dificultam a detecção por sistemas automatizados."
},

{
    id:"traje_operador_silencioso",
    categoria:"armaduras",
    subcategoria:"furtivas",

    nome:"Shade",
    tipo:"Traje Operacional",

    bonusResistencia:3,
    mobilidade:"Alta",
    peso:3.0,

    preco:4500,
    patente:"VETERANO",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,
    forcaMinima:"d4",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Redução Sonora",
        "Operacional"
    ],

    efeitos:[
        "+2 em testes de Furtividade baseados em movimento.",
        "Equipamentos presos ao traje permanecem estabilizados e não produzem ruídos."
    ],

    descricao:"Traje desenvolvido para operações de infiltração prolongadas. Seu sistema de estabilização reduz vibrações e elimina praticamente todos os ruídos produzidos pelo equipamento transportado."
},

{
    id:"mimetica_adaptativa",
    categoria:"armaduras",
    subcategoria:"furtivas",

    nome:"Mirage",
    tipo:"Camuflagem Adaptativa",

    bonusResistencia:3,
    mobilidade:"Alta",
    peso:3.9,

    preco:7000,
    patente:"ELITE",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,
    forcaMinima:"d6",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Camuflagem Ativa",
        "Adaptativa"
    ],

    efeitos:[
        "+2 em Furtividade visual.",
        "Após permanecer imóvel por uma rodada recebe +2 adicional para permanecer oculto."
    ],

    descricao:"Milhares de microfibras fotocrômicas alteram automaticamente cor, brilho e textura da armadura para reproduzir o ambiente ao redor."
},

{
    id:"phantom_st0",
    categoria:"armaduras",
    subcategoria:"furtivas",

    nome:"Eclipse",
    tipo:"Sistema Experimental",

    bonusResistencia:4,
    mobilidade:"Muito Alta",
    peso:3.5,

    preco:10000,
    patente:"SETOR 0",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,
    forcaMinima:"d6",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Camuflagem Total",
        "Experimental"
    ],

    efeitos:[
        "-4 para tentativas de detecção visual, térmica e eletrônica.",
        "Uma vez por cena pode ignorar completamente uma tentativa de rastreamento."
    ],

    descricao:"Protótipo desenvolvido exclusivamente para agentes do Setor 0. Integra camuflagem óptica, supressão térmica, mascaramento eletrônico e controle inteligente de emissões em um único sistema."
},

);


//==================================================
// MÉDIAS
//==================================================
window.ST0_CATALOGO.armaduras.push(

{
    id:"colete_tatico_mk2",

    categoria:"armaduras",
    subcategoria:"medias",

    nome:"Guardian",
    tipo:"Colete Balístico Modular",

    bonusResistencia:2,
    mobilidade:"Média",
    peso:5.0,

    preco:2000,
    patente:"EXPERIENTE",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,

    forcaMinima:"d6",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Modular",
        "Versátil"
    ],

    efeitos:[
        "Pode equipar qualquer mod de armadura.",
        "Reduz o impacto de projéteis de baixo e médio calibre.",
        "Distribui melhor o peso dos equipamentos transportados."
    ],

    descricao:"Colete balístico modular amplamente utilizado por forças policiais, empresas de segurança e operadores independentes. Combina boa proteção com excelente capacidade de personalização."
},

{
    id:"armadura_infantaria_st0",

    categoria:"armaduras",
    subcategoria:"medias",

    nome:"Aegis",
    tipo:"Armadura de Infantaria",

    bonusResistencia:3,
    mobilidade:"Média",
    peso:6.8,

    preco:3000,
    patente:"EXPERIENTE",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,

    forcaMinima:"d6",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Reforçada",
        "Militar"
    ],

    efeitos:[
        "+2 para resistir explosões.",
        "Reduz os efeitos de estilhaços e impactos.",
        "Compatível com todos os mods defensivos."
    ],

    descricao:"Blindagem de combate desenvolvida para suportar confrontos prolongados. Muito utilizada por unidades militares e equipes de contenção."
},

{
    id:"traje_operacional_mk3",

    categoria:"armaduras",
    subcategoria:"medias",

    nome:"Ranger",
    tipo:"Traje Operacional",

    bonusResistencia:2,
    mobilidade:"Alta",
    peso:5.6,

    preco:3800,
    patente:"EXPERIENTE",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,

    forcaMinima:"d6",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Versátil",
        "Ergonômico"
    ],

    efeitos:[
        "+1 em Atletismo.",
        "Ignora penalidades leves de terreno.",
        "Projetado para longos períodos de operação."
    ],

    descricao:"Traje operacional equilibrado que combina proteção, conforto e mobilidade. Bastante utilizado por exploradores, mercenários e equipes de resposta rápida."
},

{
    id:"armadura_resposta_combate",

    categoria:"armaduras",
    subcategoria:"medias",

    nome:"Striker",
    tipo:"Sistema de Intervenção",

    bonusResistencia:3,
    mobilidade:"Alta",
    peso:6.2,

    preco:5000,
    patente:"VETERANO",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,

    forcaMinima:"d6",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Resposta Rápida",
        "Impacto"
    ],

    efeitos:[
        "+1 em Iniciativa.",
        "+1 para escapar de Agarrões.",
        "Após correr, recebe +1 em Aparar até o início do próximo turno."
    ],

    descricao:"Sistema de combate projetado para equipes de intervenção e operações de alto risco. Mantém excelente mobilidade mesmo durante confrontos intensos."
},

{
    id:"armadura_adaptativa_mk1",

    categoria:"armaduras",
    subcategoria:"medias",

    nome:"Adaptive",
    tipo:"Blindagem Adaptativa",

    bonusResistencia:4,
    mobilidade:"Média",
    peso:7.5,

    preco:7200,
    patente:"VETERANO",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,

    forcaMinima:"d8",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Blindagem Inteligente",
        "Autoajuste"
    ],

    efeitos:[
        "Uma vez por combate reduz 2 pontos do dano recebido.",
        "Após sofrer dano, recebe +1 em Resistência até o fim do próximo turno.",
        "Aceita qualquer mod de armadura."
    ],

    descricao:"Blindagem inteligente equipada com placas de reação dinâmica capazes de redistribuir automaticamente a proteção conforme o ponto de impacto."
},
);


//==================================================
// ARMADURAS PESADAS
//==================================================
window.ST0_CATALOGO.armaduras.push(

{
    id:"kcore_assalto",

    categoria:"armaduras",
    subcategoria:"pesadas",

    nome:"K-Core",
    tipo:"Armadura de Assalto",

    resistencia:4,
    bonusResistencia:4,
    mobilidade:"Baixa",
    peso:14.0,

    preco:9000,
    patente:"ELITE",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,

    forcaMinima:"d8",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Blindagem Pesada",
        "Linha de Frente"
    ],

    efeitos:[
        "+1 para resistir Empurrões.",
        "Reduz o dano de quedas quando aplicável.",
        "Distribui melhor o peso do equipamento transportado."
    ],

    descricao:"Armadura pesada desenvolvida para operadores de assalto que precisam permanecer na linha de frente durante confrontos prolongados."
},

{
    id:"bastiao_cerco",

    categoria:"armaduras",
    subcategoria:"pesadas",

    nome:"Muralha",
    tipo:"Blindagem de Cerco",

    resistencia:5,
    bonusResistencia:5,
    mobilidade:"Muito Baixa",
    peso:18.0,

    preco:12000,
    patente:"ELITE",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,

    forcaMinima:"d10",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Fortificação",
        "Blindagem Reforçada"
    ],

    efeitos:[
        "+2 para resistir explosões.",
        "Enquanto permanecer imóvel recebe Cobertura Leve."
    ],

    descricao:"Blindagem reforçada para operações defensivas. Projetada para manter posições mesmo sob intenso fogo inimigo."
},

{
    id:"exo_pesado_combate",

    categoria:"armaduras",
    subcategoria:"pesadas",

    nome:"Colossus",
    tipo:"Exoesqueleto Pesado",

    resistencia:5,
    bonusResistencia:5,
    mobilidade:"Baixa",
    peso:20.0,

    preco:16000,
    patente:"LENDARIO",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,

    forcaMinima:"d10",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    bonusCarga:1,

    tracos:[
        "Força Assistida",
        "Exoesqueleto"
    ],

    efeitos:[
        "+2 em testes de Força.",
        "Dobra a capacidade de carga.",
        "Facilita o uso de armamentos pesados."
    ],

    descricao:"Exoesqueleto militar equipado com servomotores de alta potência para operar armas pesadas e transportar grandes cargas sem comprometer a estabilidade."
},

{
    id:"placa_cerco_orbital",

    categoria:"armaduras",
    subcategoria:"pesadas",

    nome:"Atlas",
    tipo:"Blindagem de Combate",

    resistencia:6,
    bonusResistencia:6,
    mobilidade:"Baixa",
    peso:22.0,

    preco:19000,
    patente:"LENDARIO",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,

    forcaMinima:"d10",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Anti-Energia",
        "Blindagem Reforçada"
    ],

    efeitos:[
        "+2 para resistir armas de energia.",
        "Reduz os efeitos de explosões e estilhaços.",
        "Excelente proteção contra ambientes hostis."
    ],

    descricao:"Blindagem desenvolvida para operações em zonas de combate extremo, oferecendo elevada proteção contra impactos, energia e condições severas."
},

{
    id:"sistema_tita_guerra",

    categoria:"armaduras",
    subcategoria:"pesadas",

    nome:"Titã",
    tipo:"Armadura Superpesada",

    resistencia:7,
    bonusResistencia:7,
    mobilidade:"Muito Baixa",
    peso:28.0,

    preco:26000,
    patente:"LENDARIO",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,

    forcaMinima:"d12",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Fortaleza Móvel",
        "Superpesada"
    ],

    efeitos:[
        "Ignora Empurrões comuns.",
        "O primeiro Abalado sofrido em cada combate é ignorado.",
        "Projetada para suportar fogo intenso por longos períodos."
    ],

    descricao:"A mais avançada armadura convencional disponível. Sua estrutura super-reforçada transforma o operador em uma verdadeira fortaleza móvel, capaz de enfrentar os ambientes mais hostis do campo de batalha."
}

);
//==================================================
// ARMADURAS ESPECIAIS
//==================================================
window.ST0_CATALOGO.armaduras.push(

{
    id:"st0_ghost_frame",
    categoria:"armaduras",
    subcategoria:"especiais",

    nome:"Ghost Frame",
    tipo:"Sistema de Infiltração",

    resistencia:4,
    bonusResistencia:4,

    mobilidade:"Muito Alta",
    peso:4.0,

    preco:14000,
    patente:"VETERANO",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,

    forcaMinima:"d4",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Baixa Assinatura",
        "Camuflagem Experimental"
    ],

    efeitos:[
        "+2 em Furtividade.",
        "Sensores eletrônicos sofrem -2 para detectar o usuário.",
        "Reduz significativamente a assinatura térmica."
    ],

    descricao:"Estrutura experimental de infiltração construída com materiais de baixíssima emissão. Projetada para operações onde permanecer invisível é mais importante que enfrentar o inimigo."
},

{
    id:"st0_aegis",
    categoria:"armaduras",
    subcategoria:"especiais",

    nome:"Aegis Combat",
    tipo:"Blindagem Energética",

    resistencia:5,
    bonusResistencia:5,

    mobilidade:"Média",
    peso:12.5,

    preco:19000,
    patente:"ELITE",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,

    forcaMinima:"d8",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Campo Defensivo",
        "Blindagem Energética"
    ],

    efeitos:[
        "Uma vez por combate reduz 2 pontos do dano recebido.",
        "+2 para resistir ataques de energia.",
        "O campo absorve parte do impacto antes da blindagem."
    ],

    descricao:"Sistema defensivo que combina placas inteligentes com um gerador de campo energético capaz de dissipar impactos antes que atinjam a armadura."
},

{
    id:"armadura_fase_zero",
    categoria:"armaduras",
    subcategoria:"especiais",

    nome:"Fase Zero",
    tipo:"Sistema de Deslocamento",

    resistencia:4,
    bonusResistencia:4,

    mobilidade:"Alta",
    peso:6.2,

    preco:26000,
    patente:"LENDARIO",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,

    forcaMinima:"d6",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Faseamento",
        "Experimental"
    ],

    efeitos:[
        "Uma vez por cena pode ignorar completamente um ataque que a acertaria.",
        "+2 em testes de Agilidade para escapar.",
        "Movimentos rápidos deixam breves distorções visuais."
    ],

    descricao:"Protótipo equipado com um sistema de faseamento parcial capaz de deslocar o operador por frações de segundo para fora da realidade física."
},

{
    id:"st0_nemesis",
    categoria:"armaduras",
    subcategoria:"especiais",

    nome:"Nemesis",
    tipo:"Exoesqueleto de Combate",

    resistencia:6,
    bonusResistencia:6,

    mobilidade:"Baixa",
    peso:22.5,

    preco:36000,
    patente:"SETOR 0",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,

    forcaMinima:"d10",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    bonusCarga:200,

    tracos:[
        "Força Assistida",
        "Blindagem Pesada",
        "Exoesqueleto"
    ],

    efeitos:[
        "+2 em testes de Força.",
        "Triplica a capacidade de carga.",
        "Ignora penalidades por utilizar armamentos pesados."
    ],

    descricao:"Plataforma experimental de combate desenvolvida para operadores capazes de enfrentar ameaças de alto nível utilizando armamentos e equipamentos extremamente pesados."
},

{
    id:"st0_oracle",
    categoria:"armaduras",
    subcategoria:"especiais",

    nome:"Oracle",
    tipo:"Interface Neural",

    resistencia:5,
    bonusResistencia:5,

    mobilidade:"Alta",
    peso:7.0,

    preco:32000,
    patente:"LENDARIO",

    tipoBonus:"percentual_equipado",
    requerEquipado:true,

    forcaMinima:"d6",

    mods:{
        placa:null,
        sistema:null,
        acessorio:null
    },

    tracos:[
        "Interface Neural",
        "Predição Tática"
    ],

    efeitos:[
        "+2 em Iniciativa.",
        "+2 em testes de reação.",
        "Ignora a primeira condição Abalado sofrida em cada combate."
    ],

    descricao:"Sistema neural de última geração que processa informações do campo de batalha em tempo real, ampliando os reflexos e a capacidade de resposta do operador."
}

);

//==================================================
// ARMADURAS TÁTICAS
//==================================================
window.ST0_CATALOGO.armaduras.push(

{
    id:"vanguard",

    categoria:"armaduras",
    subcategoria:"taticas",

    nome:"Vanguard",
    tipo:"Plataforma Modular",

    resistencia:3,
    bonusResistencia:3,

    mobilidade:"Média",
    peso:8.8,

    preco:12000,
    patente:"VETERANO",

    forcaMinima:"d8",

    requerEquipado:true,
    tipoBonus:"percentual_equipado",

    mods:{},

    slotsMods:[
        "defesa",
        "defesa2",
        "sistema",
        "sistema2",
        "acessorio",
        "acessorio2"
    ],

    tracos:[
        "Plataforma Modular",
        "Barramento Universal"
    ],

    efeitos:[
        "Possui seis slots de mods.",
        "Aceita até dois módulos de Defesa, Sistema e Acessório.",
        "Projetada para rápida adaptação entre diferentes operações."
    ],

    descricao:"Plataforma modular utilizada por operadores que precisam adaptar seus equipamentos para diferentes missões. Sua estrutura prioriza compatibilidade e facilidade de customização."
},

{
    id:"vanguard_prime",

    categoria:"armaduras",
    subcategoria:"taticas",

    nome:"Vanguard Prime",
    tipo:"Plataforma Modular Avançada",

    resistencia:4,
    bonusResistencia:4,

    mobilidade:"Média",
    peso:8.5,

    preco:18000,
    patente:"ELITE",

    forcaMinima:"d8",

    requerEquipado:true,
    tipoBonus:"percentual_equipado",

    mods:{},

    slotsMods:[
        "defesa",
        "defesa2",
        "sistema",
        "sistema2",
        "acessorio",
        "acessorio2"
    ],

    tracos:[
        "Servos Assistidos",
        "Arquitetura Modular"
    ],

    efeitos:[
        "Possui seis slots de mods.",
        "Ignora o peso do primeiro módulo instalado.",
        "Servomotores compensam parte da carga adicional."
    ],

    descricao:"Versão aprimorada da Vanguard equipada com estrutura reforçada, servomotores inteligentes e uma arquitetura modular de segunda geração."
},

{
    id:"command",

    categoria:"armaduras",
    subcategoria:"taticas",

    nome:"Command",
    tipo:"Sistema de Comando",

    resistencia:4,
    bonusResistencia:4,

    mobilidade:"Média",
    peso:9.8,

    preco:22000,
    patente:"ELITE",

    forcaMinima:"d8",

    requerEquipado:true,
    tipoBonus:"percentual_equipado",

    mods:{},

    slotsMods:[
        "defesa",
        "sistema",
        "sistema2",
        "acessorio",
        "acessorio2"
    ],

    tracos:[
        "HUD Integrado",
        "Rede Tática"
    ],

    efeitos:[
        "+1 em Percepção.",
        "Aliados em Alcance Curto recebem +1 em testes de Suporte.",
        "Compartilha informações dos sensores em tempo real."
    ],

    descricao:"Sistema tático desenvolvido para líderes de equipe, integrando sensores, comunicações e gerenciamento operacional em uma única plataforma."
},

{
    id:"titan",

    categoria:"armaduras",
    subcategoria:"taticas",

    nome:"Titan",
    tipo:"Exoesqueleto Tático",

    resistencia:5,
    bonusResistencia:5,

    mobilidade:"Baixa",
    peso:15.0,

    preco:28000,
    patente:"LENDARIO",

    forcaMinima:"d10",

    requerEquipado:true,
    tipoBonus:"percentual_equipado",

    bonusCarga:200,

    mods:{},

    slotsMods:[
        "defesa",
        "defesa2",
        "sistema",
        "acessorio"
    ],

    tracos:[
        "Força Assistida",
        "Exoesqueleto"
    ],

    efeitos:[
        "+2 em testes de Força.",
        "Dobra a capacidade de carga.",
        "Ignora penalidades por utilizar armamentos pesados."
    ],

    descricao:"Exoesqueleto de combate desenvolvido para operadores de armas pesadas e missões de longa duração. Une força assistida, elevada proteção e grande capacidade de carga."
},

{
    id:"sentinel",

    categoria:"armaduras",
    subcategoria:"taticas",

    nome:"Sentinel",
    tipo:"Sistema Defensivo Inteligente",

    resistencia:6,
    bonusResistencia:6,

    mobilidade:"Baixa",
    peso:13.0,

    preco:34000,
    patente:"LENDARIO",

    forcaMinima:"d10",

    requerEquipado:true,
    tipoBonus:"percentual_equipado",

    mods:{},

    slotsMods:[
        "defesa",
        "defesa2",
        "sistema",
        "sistema2",
        "acessorio"
    ],

    tracos:[
        "Radar Integrado",
        "Defesa Ativa"
    ],

    efeitos:[
        "+2 em Percepção.",
        "Uma vez por combate reduz em 2 o dano de um ataque recebido.",
        "Os sistemas automáticos aumentam significativamente a sobrevivência do operador."
    ],

    descricao:"Plataforma defensiva de última geração equipada com sensores inteligentes, radares de curto alcance e sistemas automáticos de proteção, tornando seu operador extremamente difícil de neutralizar."
}

);