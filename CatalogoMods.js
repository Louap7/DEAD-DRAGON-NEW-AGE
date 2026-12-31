window.ST0_CATALOGO ??= {};

const CATALOGO_MODS={

    // ===== MODS DE ARMAS =====

    mira:[],

    boca:[],

    cano:[],

    corpo:[],

    empunhadura:[],

    carregador:[],

    coronha:[],

    acessorios_arma:[],

    principal:[],

    brancas:[],

    // ===== MODS DE ARMADURAS =====

    blindagem:[],

    sistemas:[],

    acessorios:[]
};

//==================================================
// ACESSÓRIOS
//==================================================
console.log(window.ST0_CATALOGO);
console.log(window.ST0_CATALOGO.mods);
console.log(Object.keys(window.ST0_CATALOGO));


//==================================================
// ACESSÓRIOS
//==================================================
window.ST0_CATALOGO.mods_armas.push(
{
id:"baioneta",
nome:"Baioneta",

categoria:"mods_armas",
subcategoria:"acessorios_arma",
slot:"acessorio",

classe:"I",
preco:600,
quantidade:6,
peso:0.35,

compativel:[
"Rifle",
"Fuzil",
"SMG",
"Escopeta"
],

bonus:{
pesoBonus:0.35
},

descricao:"Lâmina militar instalada sob o cano da arma.",

efeitos:[
"Permite realizar ataques corpo a corpo utilizando a arma.",
"Causa For+d6 de dano perfurante."
]
},

{
id:"lanterna_tatica",
nome:"Lanterna Tática",

categoria:"mods_armas",
subcategoria:"acessorios_arma",
slot:"acessorio",

classe:"I",
preco:500,
quantidade:6,
peso:0.20,

compativel:[
"todas"
],

bonus:{
pesoBonus:0.20
},

descricao:"Lanterna LED militar de alta intensidade.",

efeitos:[
"Reduz penalidades causadas por baixa iluminação quando o alvo está iluminado."
]
},

{
id:"laser_tatico",
nome:"Laser Tático",

categoria:"mods_armas",
subcategoria:"acessorios_arma",
slot:"acessorio",

classe:"I",
preco:900,
quantidade:5,
peso:0.15,

compativel:[
"todas"
],

bonus:{
pesoBonus:0.15
},

descricao:"Projetor laser para aquisição rápida de alvos.",

efeitos:[
"Reduz penalidades por disparar após movimentação."
]
},

{
id:"trilho_adicional",
nome:"Trilho Modular",

categoria:"mods_armas",
subcategoria:"acessorios_arma",
slot:"acessorio",

classe:"II",
preco:1500,
quantidade:4,
peso:0.30,

compativel:[
"todas"
],

bonus:{
pesoBonus:0.30
},

descricao:"Sistema adicional de trilhos para equipamentos auxiliares.",

efeitos:[
"Permite instalar um acessório extra compatível."
]
},

{
id:"sensor_movimento",
nome:"Sensor de Movimento",

categoria:"mods_armas",
subcategoria:"acessorios_arma",
slot:"acessorio",

classe:"II",
preco:2200,
quantidade:4,
peso:0.30,

compativel:[
"todas"
],

bonus:{
pesoBonus:0.30
},

descricao:"Sensor compacto de detecção de movimento.",

efeitos:[
"Auxilia na identificação de criaturas em movimento."
]
},

{
id:"escudo_balistico",
nome:"Escudo Balístico Retrátil",

categoria:"mods_armas",
subcategoria:"acessorios_arma",
slot:"acessorio",

classe:"II",
preco:3200,
quantidade:3,
peso:1.10,

compativel:[
"SMG",
"Rifle",
"Escopeta"
],

bonus:{
pesoBonus:1.10
},

descricao:"Escudo dobrável instalado na arma.",

efeitos:[
"Concede cobertura frontal enquanto preparado."
]
},

//==================================================
// ARCO
//==================================================

{
id:"estabilizador_arco",
nome:"Estabilizador de Arco",

categoria:"mods_armas",
subcategoria:"acessorios_arma",
slot:"acessorio",

classe:"II",
preco:2500,
quantidade:3,
peso:0.40,

compativel:[
"Arco",
"Arco Composto"
],

bonus:{
pesoBonus:0.20,
alcance:5
},

descricao:"Sistema de estabilização instalado na parte frontal do arco.",

efeitos:[
"Reduz penalidades por movimentação antes do disparo.",
"Aumenta a estabilidade em disparos precisos."
]
},

{
id:"porta_flechas_integrado",
nome:"Porta-Flechas Integrado",

categoria:"mods_armas",
subcategoria:"acessorios_arma",
slot:"acessorio",

classe:"II",
preco:2800,
quantidade:3,
peso:0.45,

compativel:[
"Arco",
"Arco Composto"
],

bonus:{
pesoBonus:0.30,
capacidadeBonus:5
},

descricao:"Sistema acoplado ao corpo do arco que mantém flechas preparadas para uso rápido.",

efeitos:[
"Aumenta a quantidade de flechas preparadas junto ao arco.",
"Reduz o tempo necessário para uma nova flecha ser posicionada.",
"Não substitui a munição carregada no inventário."
]
},

{
id:"sensor_trajetoria",
nome:"Sensor de Trajetória",

categoria:"mods_armas",
subcategoria:"acessorios_arma",
slot:"acessorio",

classe:"III",
preco:6500,
quantidade:2,
peso:0.50,

compativel:[
"Arco",
"Arco Composto"
],

bonus:{
pesoBonus:0.30,
alcance:10
},

descricao:"Computador compacto que calcula trajetória da flecha.",

efeitos:[
"Reduz penalidades causadas por distância e vento.",
"Auxilia disparos contra alvos em movimento."
]
},

{
id:"alimentador_flechas",
nome:"Alimentador de Flechas",

categoria:"mods_armas",
subcategoria:"acessorios_arma",
slot:"acessorio",

classe:"III",
preco:7000,
quantidade:2,
peso:0.80,

compativel:[
"Arco Composto"
],

bonus:{
pesoBonus:0.60,
capacidadeBonus:10
},

descricao:"Sistema avançado de armazenamento e alimentação rápida de flechas integrado ao corpo do arco.",

efeitos:[
"Permite manter várias flechas prontas para uso.",
"Aumenta a velocidade de recarga do arco.",
"Compatível apenas com modelos adaptados."
]
}

);

//==================================================
// ARMAS PESADAS
//==================================================
window.ST0_CATALOGO.mods_armas.push(

{
id:"sistema_alimentacao_pesada",
nome:"Sistema de Alimentação Pesada",

categoria:"mods_armas",
subcategoria:"acessorios_arma",
slot:"acessorio",

classe:"III",
preco:7000,
quantidade:2,
peso:1.20,

compativel:[
"Metralhadora",
"Metralhadora Leve",
"Metralhadora Média",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:1.00,
capacidadeBonus:50
},

descricao:"Sistema automático reforçado para melhorar o fornecimento de munição.",

efeitos:[
"Aumenta a capacidade de munição da arma.",
"Reduz penalidades causadas por fogo prolongado."
]
},

{
id:"bipe_pesado",
nome:"Bipé Pesado",

categoria:"mods_armas",
subcategoria:"acessorios_arma",
slot:"acessorio",

classe:"II",
preco:2500,
quantidade:4,
peso:1.50,

compativel:[
"Metralhadora",
"Metralhadora Leve",
"Metralhadora Média",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:1.50
},

descricao:"Suporte dobrável reforçado para armas de apoio pesado.",

efeitos:[
"Melhora estabilidade quando a arma está apoiada.",
"Reduz penalidades por disparos contínuos."
]
},

{
id:"cano_reforcado_pesado",
nome:"Cano Reforçado Pesado",

categoria:"mods_armas",
subcategoria:"cano",
slot:"cano",

classe:"III",
preco:9000,
quantidade:2,
peso:3.00,

compativel:[
"Metralhadora",
"Metralhadora Leve",
"Metralhadora Média",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
dano:"+1d6",
alcance:10,
perfuracaoBonus:1,
pesoBonus:3.00
},

descricao:"Cano reforçado projetado para suportar disparos intensos.",

efeitos:[
"Aumenta poder de penetração.",
"Melhora desempenho em longas distâncias."
]
},

{
id:"resfriamento_avancado",
nome:"Sistema de Resfriamento Avançado",

categoria:"mods_armas",
subcategoria:"corpo",
slot:"corpo",

classe:"IV",
preco:15000,
quantidade:1,
peso:2.50,

compativel:[
"Metralhadora",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:2.50,
cadenciaBonus:1
},

descricao:"Sistema experimental para controle térmico de armas automáticas.",

efeitos:[
"Permite manter fogo contínuo por mais tempo.",
"Reduz limitações causadas por superaquecimento."
]
},

//==================================================
// EXPLOSIVOS
//==================================================

{
id:"sistema_guiagem",
nome:"Sistema de Guiagem",

categoria:"mods_armas",
subcategoria:"acessorios_arma",
slot:"acessorio",

classe:"III",
preco:9000,
quantidade:2,
peso:0.80,

compativel:[
"Lança-Míssil",
"Lança-Míssil Guiado",
"Lança-Foguete",
"Lançador"
],

bonus:{
pesoBonus:0.50,
alcance:20
},

descricao:"Sistema eletrônico de aquisição e correção de trajetória.",

efeitos:[
"Reduz penalidades por distância.",
"Melhora ataques contra alvos em movimento."
]
},

{
id:"modulo_explosivo_atlas",
nome:"Módulo Explosivo ATLAS",

categoria:"mods_armas",
subcategoria:"acessorios_arma",
slot:"acessorio",

classe:"IV",
preco:14000,
quantidade:1,
peso:1.00,

compativel:[
"Lança-Míssil",
"Lança-Míssil Guiado",
"Lança-Foguete",
"Lançador"
],

bonus:{
pesoBonus:0.80,
perfuracaoBonus:2,
dano:"+1d10"
},

descricao:"Sistema experimental do Setor Fantasma para plataformas explosivas.",

efeitos:[
"Aumenta a capacidade destrutiva do projétil.",
"Permite utilizar munições especiais avançadas."
]
},

{
id:"mira_lancador",
nome:"Mira Computadorizada de Lançador",

categoria:"mods_armas",
subcategoria:"mira",
slot:"mira",

classe:"III",
preco:12000,
quantidade:2,
peso:1.20,

compativel:[
"Lança-Míssil",
"Lança-Míssil Guiado",
"Lança-Foguete",
"Lançador"
],

bonus:{
pesoBonus:1.20,
alcance:30
},

descricao:"Sistema óptico e computadorizado para armas explosivas.",

efeitos:[
"Auxilia aquisição de alvos.",
"Melhora disparos contra veículos e estruturas."
]
}

);

//==================================================
// BOCA DO CANO
//==================================================
window.ST0_CATALOGO.mods_armas.push(

{
id:"quebra_chamas",
nome:"Quebra-Chamas",

categoria:"mods_armas",
subcategoria:"boca",
slot:"boca",

classe:"I",
preco:400,
quantidade:6,
peso:0.15,

compativel:[
"Pistola",
"SMG",
"Rifle",
"Metralhadora",
"Metralhadora Leve",
"Metralhadora Média",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:0.10
},

descricao:"Dispersor de gases que reduz o clarão produzido pelo disparo.",

efeitos:[
"Dificulta identificar a posição do atirador durante combate noturno."
]
},

{
id:"freio_boca",
nome:"Freio de Boca",

categoria:"mods_armas",
subcategoria:"boca",
slot:"boca",

classe:"I",
preco:700,
quantidade:5,
peso:0.20,

compativel:[
"Rifle",
"Fuzil",
"Metralhadora",
"Metralhadora Leve",
"Metralhadora Média",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:0.15
},

descricao:"Redireciona gases para reduzir a elevação da arma.",

efeitos:[
"Reduz penalidades causadas por recuo.",
"Melhora controle durante disparos contínuos."
]
},

{
id:"compensador",
nome:"Compensador",

categoria:"mods_armas",
subcategoria:"boca",
slot:"boca",

classe:"II",
preco:1800,
quantidade:4,
peso:0.25,

compativel:[
"SMG",
"Rifle",
"Fuzil"
],

bonus:{
pesoBonus:0.20
},

descricao:"Sistema otimizado para disparos rápidos.",

efeitos:[
"Melhora controle durante rajadas."
]
},

{
id:"supressor",
nome:"Supressor",

categoria:"mods_armas",
subcategoria:"boca",
slot:"boca",

classe:"II",
preco:2200,
quantidade:4,
peso:0.45,

compativel:[
"Pistola",
"SMG",
"Rifle",
"Fuzil"
],

bonus:{
pesoBonus:0.35
},

descricao:"Redutor de assinatura sonora para operações furtivas.",

efeitos:[
"Reduz significativamente o ruído dos disparos."
]
},

{
id:"supressor_integrado",
nome:"Supressor Integrado",

categoria:"mods_armas",
subcategoria:"boca",
slot:"boca",

classe:"III",
preco:5200,
quantidade:2,
peso:0.60,

compativel:[
"Rifle",
"Fuzil",
"Precisao",
"SMG"
],

bonus:{
pesoBonus:0.40
},

descricao:"Sistema de supressão incorporado ao conjunto do cano.",

efeitos:[
"Possui os efeitos de um supressor comum.",
"Maior resistência em operações prolongadas."
]
},

{
id:"acelerador_magnetico",
nome:"Acelerador Magnético",

categoria:"mods_armas",
subcategoria:"boca",
slot:"boca",

classe:"III",
preco:7600,
quantidade:2,
peso:0.60,

compativel:[
"Rifle",
"Fuzil",
"Precisao"
],

bonus:{
pesoBonus:0.50,
perfuracaoBonus:1,
alcance:10
},

descricao:"Bobinas eletromagnéticas aceleram o projétil após sair do cano.",

efeitos:[
"Aumenta capacidade de perfuração.",
"Melhora desempenho em longas distâncias."
]
},

{
id:"compensador_atlas",
nome:"Compensador ATLAS",

categoria:"mods_armas",
subcategoria:"boca",
slot:"boca",

classe:"IV",
preco:11500,
quantidade:1,
peso:0.70,

compativel:[
"Rifle",
"Fuzil",
"Precisao",
"Metralhadora Leve",
"Metralhadora Média",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:0.50
},

descricao:"Protótipo do Setor Fantasma que controla pressão e fluxo de gases.",

efeitos:[
"Reduz significativamente penalidades por recuo.",
"Melhora estabilidade em fogo contínuo."
]
}

);
//==================================================
// CARREGADORES
//==================================================
window.ST0_CATALOGO.mods_armas.push(

{
id:"carregador_estendido",

nome:"Carregador Estendido",

categoria:"mods_armas",
subcategoria:"carregador",
slot:"carregador",

classe:"I",
preco:900,
quantidade:5,
peso:0.35,

compativel:[
"Pistola",
"SMG",
"Rifle",
"Fuzil",
"Precisao"
],

bonus:{
pesoBonus:0.20,
capacidadeBonus:50
},

descricao:"Carregador de alta capacidade desenvolvido para aumentar a autonomia da arma.",

efeitos:[
"Aumenta a quantidade de munição disponível antes da recarga."
]
},

{
id:"carregador_leve",

nome:"Carregador Leve",

categoria:"mods_armas",
subcategoria:"carregador",
slot:"carregador",

classe:"I",
preco:700,
quantidade:5,
peso:0.20,

compativel:[
"todas"
],

bonus:{
pesoBonus:-0.30
},

descricao:"Construído com ligas leves para reduzir o peso total do conjunto.",

efeitos:[
"Reduz o peso final da arma."
]
},

{
id:"carregador_rapido",

nome:"Carregador Rápido",

categoria:"mods_armas",
subcategoria:"carregador",
slot:"carregador",

classe:"II",
preco:1800,
quantidade:4,
peso:0.30,

compativel:[
"Pistola",
"SMG",
"Rifle",
"Fuzil"
],

bonus:{
pesoBonus:0.20
},

descricao:"Sistema de liberação rápida para troca imediata de carregadores.",

efeitos:[
"Reduz o tempo necessário para recarregar."
]
},

{
id:"carregador_duplo",

nome:"Carregador Duplo",

categoria:"mods_armas",
subcategoria:"carregador",
slot:"carregador",

classe:"II",
preco:2600,
quantidade:3,
peso:0.50,

compativel:[
"Pistola",
"SMG",
"Rifle",
"Fuzil"
],

bonus:{
pesoBonus:0.40,
capacidadeBonus:100
},

descricao:"Dois carregadores acoplados para aumentar a capacidade de fogo.",

efeitos:[
"Permite realizar a primeira troca de carregador do combate rapidamente."
]
},

{
id:"carregador_inteligente",

nome:"Carregador Inteligente",

categoria:"mods_armas",
subcategoria:"carregador",
slot:"carregador",

classe:"III",
preco:5200,
quantidade:2,
peso:0.40,

compativel:[
"todas"
],

bonus:{
pesoBonus:0.30
},

descricao:"Sistema digital com sensores internos e leitura de munição.",

efeitos:[
"Exibe a quantidade exata de munição restante."
]
},

{
id:"tambor_alimentacao",

nome:"Tambor de Alimentação",

categoria:"mods_armas",
subcategoria:"carregador",
slot:"carregador",

classe:"III",
preco:6500,
quantidade:2,
peso:1.00,

compativel:[
"SMG",
"Rifle",
"Fuzil"
],

bonus:{
pesoBonus:0.80,
capacidadeBonus:150
},

descricao:"Sistema de tambor compacto para grande volume de disparos.",

efeitos:[
"Aumenta drasticamente a capacidade de munição.",
"Adiciona peso e reduz mobilidade."
]
},

{
id:"caixa_municao_pesada",

nome:"Caixa de Munição Pesada",

categoria:"mods_armas",
subcategoria:"carregador",
slot:"carregador",

classe:"III",
preco:7200,
quantidade:2,
peso:2.50,

compativel:[
"Metralhadora",
"Metralhadora Leve",
"Metralhadora Média",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:1.50,
capacidadeBonus:200
},

descricao:"Caixa de munição reforçada para armas de suporte pesado.",

efeitos:[
"Permite longas sequências de disparo sem recarga."
]
},

{
id:"alimentador_atlas",

nome:"Alimentador ATLAS",

categoria:"mods_armas",
subcategoria:"carregador",
slot:"carregador",

classe:"IV",
preco:12000,
quantidade:1,
peso:1.20,

compativel:[
"Metralhadora",
"Metralhadora Leve",
"Metralhadora Média",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:0.80,
capacidadeBonus:100
},

descricao:"Sistema experimental do Setor Fantasma que automatiza o fornecimento de munição.",

efeitos:[
"Reduz falhas durante fogo contínuo.",
"Permite recargas extremamente rápidas."
]
}

);

//==================================================
// CORONHAS
//==================================================
window.ST0_CATALOGO.mods_armas.push(

{
id:"coronha_dobravel",

nome:"Coronha Dobrável",

categoria:"mods_armas",
subcategoria:"coronha",
slot:"coronha",

classe:"I",
preco:600,
quantidade:5,
peso:0.50,

compativel:[
"SMG",
"Rifle",
"Fuzil",
"Carabina"
],

bonus:{
pesoBonus:-0.20
},

descricao:"Coronha articulada para transporte e saque rápidos.",

efeitos:[
"Facilita transporte da arma.",
"Permite preparar a arma rapidamente."
]
},

{
id:"coronha_ajustavel",

nome:"Coronha Ajustável",

categoria:"mods_armas",
subcategoria:"coronha",
slot:"coronha",

classe:"I",
preco:900,
quantidade:5,
peso:0.60,

compativel:[
"Rifle",
"Fuzil",
"Carabina",
"Metralhadora",
"Metralhadora Leve"
],

bonus:{
pesoBonus:0.40
},

descricao:"Permite ajustar comprimento e posição conforme o operador.",

efeitos:[
"Reduz penalidades causadas por Recuo."
]
},

{
id:"coronha_tatica",

nome:"Coronha Tática",

categoria:"mods_armas",
subcategoria:"coronha",
slot:"coronha",

classe:"II",
preco:1800,
quantidade:4,
peso:0.80,

compativel:[
"Rifle",
"Fuzil",
"Carabina"
],

bonus:{
pesoBonus:0.60
},

descricao:"Modelo reforçado para operações de assalto.",

efeitos:[
"Melhora controle da arma durante movimentação."
]
},

{
id:"coronha_precisao",

nome:"Coronha de Precisão",

categoria:"mods_armas",
subcategoria:"coronha",
slot:"coronha",

classe:"II",
preco:2800,
quantidade:3,
peso:1.00,

compativel:[
"Rifle",
"Fuzil",
"Precisao"
],

bonus:{
pesoBonus:0.80,
alcance:5
},

descricao:"Projetada para manter a arma perfeitamente alinhada.",

efeitos:[
"Recebe bônus no primeiro disparo da rodada enquanto permanecer imóvel."
]
},

{
id:"coronha_balanceada",

nome:"Coronha Balanceada",

categoria:"mods_armas",
subcategoria:"coronha",
slot:"coronha",

classe:"III",
preco:5200,
quantidade:2,
peso:0.90,

compativel:[
"Rifle",
"Fuzil",
"Carabina",
"Metralhadora",
"Metralhadora Leve"
],

bonus:{
pesoBonus:0.50
},

descricao:"Distribui melhor o peso e melhora o equilíbrio da arma.",

efeitos:[
"Recebe bônus para resistir a Desarme ou perda de controle da arma."
]
},

{
id:"coronha_amortecida",

nome:"Coronha Amortecida",

categoria:"mods_armas",
subcategoria:"coronha",
slot:"coronha",

classe:"III",
preco:6400,
quantidade:2,
peso:1.10,

compativel:[
"Escopeta",
"Rifle",
"Fuzil",
"Metralhadora",
"Metralhadora Leve",
"Metralhadora Média",
"Metralhadora Moderna"
],

bonus:{
pesoBonus:0.90
},

descricao:"Sistema hidráulico que absorve parte do impacto dos disparos.",

efeitos:[
"Reduz penalidades causadas por Recuo."
]
},

{
id:"coronha_pesada_atlas",

nome:"Coronha ATLAS Pesada",

categoria:"mods_armas",
subcategoria:"coronha",
slot:"coronha",

classe:"IV",
preco:11500,
quantidade:1,
peso:1.40,

compativel:[
"Rifle",
"Fuzil",
"Precisao",
"Metralhadora Pesada",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:0.80,
alcance:10
},

descricao:"Coronha inteligente do Setor Fantasma com microestabilizadores internos.",

efeitos:[
"Reduz penalidades por alcance, cobertura e movimentação enquanto o operador permanece estável."
]
}

);
//==================================================
// CORPO
//==================================================
window.ST0_CATALOGO.mods_armas.push(

{
id:"chassi_reforcado",

nome:"Chassi Reforçado",

categoria:"mods_armas",
subcategoria:"corpo",
slot:"corpo",

classe:"I",
preco:1200,
quantidade:5,
peso:0.70,

compativel:[
"todas"
],

bonus:{
pesoBonus:0.50
},

descricao:"Estrutura reforçada em liga metálica de alta resistência.",

efeitos:[
"Aumenta a resistência da arma contra danos, quedas e falhas mecânicas."
]
},

{
id:"corpo_balanceado",

nome:"Corpo Balanceado",

categoria:"mods_armas",
subcategoria:"corpo",
slot:"corpo",

classe:"II",
preco:3600,
quantidade:3,
peso:0.60,

compativel:[
"todas"
],

bonus:{
pesoBonus:-0.40
},

descricao:"Redistribui o centro de gravidade da arma para melhorar o equilíbrio.",

efeitos:[
"Melhora resistência contra tentativas de Desarme."
]
},

{
id:"plataforma_modular",

nome:"Plataforma Modular",

categoria:"mods_armas",
subcategoria:"corpo",
slot:"corpo",

classe:"II",
preco:2800,
quantidade:4,
peso:0.50,

compativel:[
"Rifle",
"Fuzil",
"Carabina",
"Metralhadora"
],

bonus:{
pesoBonus:0.40
},

descricao:"Corpo redesenhado para aceitar múltiplas configurações.",

efeitos:[
"Permite instalar uma Empunhadura ou Coronha adicional sem ocupar o slot."
]
},

//==================================================
// ARCOS
//==================================================

{
id:"riser_carbono",

nome:"Riser Carbono-X",

categoria:"mods_armas",
subcategoria:"corpo",
slot:"corpo",

classe:"II",
preco:3200,
quantidade:3,
peso:0.60,

compativel:[
"Arco",
"Arco Composto"
],

bonus:{
pesoBonus:-0.50
},

descricao:"Estrutura de carbono avançado para arcos de alta performance.",

efeitos:[
"Reduz o peso total do arco.",
"Aumenta estabilidade durante o disparo."
]
},

{
id:"sistema_composto_avancado",

nome:"Sistema Composto Avançado",

categoria:"mods_armas",
subcategoria:"corpo",
slot:"corpo",

classe:"III",
preco:6500,
quantidade:2,
peso:0.80,

compativel:[
"Arco Composto"
],

bonus:{
pesoBonus:0.30,
dano:1
},

descricao:"Sistema de polias aprimorado para aumentar eficiência da arma.",

efeitos:[
"Aumenta potência dos disparos.",
"Melhora desempenho com flechas especiais."
]
},

//==================================================
// ARMAS PESADAS
//==================================================

{
id:"chassi_blindado",

nome:"Chassi Blindado",

categoria:"mods_armas",
subcategoria:"corpo",
slot:"corpo",

classe:"III",
preco:7000,
quantidade:2,
peso:2.00,

compativel:[
"Metralhadora Leve",
"Metralhadora Média",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:1.20
},

descricao:"Estrutura reforçada para armas de suporte pesado.",

efeitos:[
"Aumenta resistência contra danos.",
"Reduz risco de falhas durante fogo prolongado."
]
},

{
id:"dissipador_calor",

nome:"Dissipador de Calor",

categoria:"mods_armas",
subcategoria:"corpo",
slot:"corpo",

classe:"III",
preco:7800,
quantidade:2,
peso:1.00,

compativel:[
"Metralhadora Leve",
"Metralhadora Média",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:0.70
},

descricao:"Sistema de resfriamento integrado ao corpo da arma.",

efeitos:[
"Reduz efeitos de superaquecimento.",
"Permite maior duração de fogo contínuo."
]
},

//==================================================
// EXPLOSIVOS
//==================================================

{
id:"estrutura_estabilizadora",

nome:"Estrutura Estabilizadora",

categoria:"mods_armas",
subcategoria:"corpo",
slot:"corpo",

classe:"III",
preco:8200,
quantidade:2,
peso:1.10,

compativel:[
"Lança-Míssil",
"Lança-Míssil Guiado",
"Lança-Foguete",
"Lançador"
],

bonus:{
pesoBonus:0.60
},

descricao:"Estrutura reforçada com sistemas de controle de disparo.",

efeitos:[
"Reduz penalidades causadas por movimentação.",
"Melhora estabilidade após disparo."
]
},

{
id:"suporte_municao_explosiva",

nome:"Suporte de Munição Explosiva",

categoria:"mods_armas",
subcategoria:"corpo",
slot:"corpo",

classe:"III",
preco:9500,
quantidade:2,
peso:1.80,

compativel:[
"Lança-Míssil",
"Lança-Míssil Guiado",
"Lança-Foguete",
"Lançador"
],

bonus:{
pesoBonus:1.20,
capacidadeBonus:2
},

descricao:"Sistema interno de armazenamento auxiliar para munições explosivas.",

efeitos:[
"Aumenta a quantidade de projéteis preparados antes da recarga.",
"Permite transportar munições extras integradas ao equipamento."
]
},

{
id:"modulo_tambor_explosivo",

nome:"Módulo Tambor Explosivo",

categoria:"mods_armas",
subcategoria:"corpo",
slot:"corpo",

classe:"IV",
preco:18000,
quantidade:1,
peso:3.50,

compativel:[
"Lança-Granadas",
"Lança-Granadas Rotativo",
"Lança-Granadas Automático"
],

bonus:{
pesoBonus:2.00,
capacidadeBonus:6
},

descricao:"Sistema experimental de alimentação rotativa para armas explosivas.",

efetos:[
"Aumenta drasticamente a capacidade de disparos disponíveis.",
"Transforma lançadores compatíveis em plataformas de saturação."
]
},

{
id:"chassi_atlas",

nome:"Chassi ATLAS",

categoria:"mods_armas",
subcategoria:"corpo",
slot:"corpo",

classe:"IV",
preco:13000,
quantidade:1,
peso:0.80,

compativel:[
"Rifle",
"Fuzil",
"Precisao",
"Metralhadora Pesada"
],

bonus:{
pesoBonus:-1.00
},

descricao:"Plataforma experimental do Setor Fantasma construída com materiais ultraleves.",

efeitos:[
"A arma não sofre penalidades de movimentação causadas pelo próprio peso.",
"Aumenta resistência contra Desarme."
]
}

);
//==================================================
// CANOS
//==================================================
window.ST0_CATALOGO.mods_armas.push(

{
id:"cano_curto",

nome:"Cano Curto",

categoria:"mods_armas",
subcategoria:"cano",
slot:"cano",

classe:"I",
preco:500,
quantidade:5,
peso:0.70,

compativel:[
"SMG",
"Rifle",
"Fuzil",
"Carabina"
],

bonus:{
pesoBonus:-0.20,
alcance:-1
},

descricao:"Cano compacto desenvolvido para combates em ambientes confinados.",

efeitos:[
"Reduz penalidades causadas por movimentação antes do disparo."
]
},

{
id:"cano_longo",

nome:"Cano Longo",

categoria:"mods_armas",
subcategoria:"cano",
slot:"cano",

classe:"I",
preco:900,
quantidade:5,
peso:0.90,

compativel:[
"Rifle",
"Fuzil",
"Carabina",
"Precisao"
],

bonus:{
pesoBonus:0.30,
alcance:1
},

descricao:"Cano alongado que aumenta estabilidade e velocidade do projétil."
},

{
id:"cano_pesado",

nome:"Cano Pesado",

categoria:"mods_armas",
subcategoria:"cano",
slot:"cano",

classe:"II",
preco:1800,
quantidade:4,
peso:1.20,

compativel:[
"Rifle",
"Fuzil",
"Metralhadora",
"Metralhadora Leve",
"Metralhadora Média",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:0.80
},

descricao:"Construção reforçada para disparos contínuos.",

efeitos:[
"Reduz penalidades causadas por Recuo."
]
},

{
id:"cano_flutuante",

nome:"Cano Flutuante",

categoria:"mods_armas",
subcategoria:"cano",
slot:"cano",

classe:"II",
preco:2600,
quantidade:3,
peso:0.90,

compativel:[
"Rifle",
"Fuzil",
"Precisao"
],

bonus:{
pesoBonus:0.20,
alcance:1
},

descricao:"O cano não toca o corpo da arma, reduzindo vibrações.",

efeitos:[
"Recebe bônus no primeiro disparo da rodada enquanto permanecer imóvel."
]
},

{
id:"cano_precisao",

nome:"Cano de Precisão",

categoria:"mods_armas",
subcategoria:"cano",
slot:"cano",

classe:"III",
preco:4800,
quantidade:2,
peso:1.00,

compativel:[
"Rifle",
"Fuzil",
"Precisao"
],

bonus:{
pesoBonus:0.50,
alcance:2,
perfuracaoBonus:1
},

descricao:"Cano usinado com tolerâncias extremamente reduzidas."
},

{
id:"cano_criogenico",

nome:"Cano Criogênico",

categoria:"mods_armas",
subcategoria:"cano",
slot:"cano",

classe:"III",
preco:7200,
quantidade:2,
peso:1.20,

compativel:[
"Rifle",
"Fuzil",
"Metralhadora",
"Metralhadora Leve",
"Metralhadora Média",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:0.70
},

descricao:"Sistema interno de dissipação térmica por resfriamento ativo.",

efeitos:[
"Armas com superaquecimento levam o dobro de disparos para atingir o limite."
]
},

{
id:"cano_alta_cadencia",

nome:"Cano de Alta Cadência",

categoria:"mods_armas",
subcategoria:"cano",
slot:"cano",

classe:"III",
preco:8500,
quantidade:2,
peso:1.50,

compativel:[
"Metralhadora",
"Metralhadora Leve",
"Metralhadora Média",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:1.00,
cadenciaBonus:1
},

descricao:"Cano reforçado para armas de suporte com grande volume de fogo.",

efeitos:[
"Melhora desempenho em fogo contínuo.",
"Reduz desgaste durante rajadas prolongadas."
]
},

{
id:"cano_gauss",

nome:"Cano GAUSS",

categoria:"mods_armas",
subcategoria:"cano",
slot:"cano",

classe:"IV",
preco:12000,
quantidade:1,
peso:1.30,

compativel:[
"Rifle",
"Fuzil",
"Precisao"
],

bonus:{
pesoBonus:0.80,
dano:1,
perfuracaoBonus:2,
alcance:2
},

descricao:"Protótipo experimental do Setor Fantasma que utiliza aceleração eletromagnética para aumentar drasticamente o desempenho balístico.",

efeitos:[
"Projéteis mantêm estabilidade excepcional em disparos extremos."
]
}

);
//==================================================
// EMPUNHADURAS
//==================================================
window.ST0_CATALOGO.mods_armas.push(

{
id:"empunhadura_vertical",

nome:"Empunhadura Vertical",

categoria:"mods_armas",
subcategoria:"empunhadura",
slot:"empunhadura",

classe:"I",
preco:500,
quantidade:5,
peso:0.25,

compativel:[
"SMG",
"Rifle",
"Fuzil",
"Carabina",
"Metralhadora",
"Metralhadora Leve",
"Metralhadora Média",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:0.15
},

descricao:"Empunhadura frontal tradicional para maior controle da arma.",

efeitos:[
"Reduz penalidades de Recuo em -1.",
"Concede +1 em testes para controlar rajadas."
]
},

{
id:"empunhadura_angulada",

nome:"Empunhadura Angulada",

categoria:"mods_armas",
subcategoria:"empunhadura",
slot:"empunhadura",

classe:"I",
preco:800,
quantidade:5,
peso:0.20,

compativel:[
"SMG",
"Rifle",
"Fuzil",
"Carabina"
],

bonus:{
pesoBonus:0.10
},

descricao:"Favorece transições rápidas entre alvos.",

efeitos:[
"Reduz penalidades por movimento antes do disparo em -1.",
"Concede +1 em testes para trocar rapidamente de alvo."
]
},

{
id:"empunhadura_ergonomica",

nome:"Empunhadura Ergonômica",

categoria:"mods_armas",
subcategoria:"empunhadura",
slot:"empunhadura",

classe:"II",
preco:1800,
quantidade:4,
peso:0.30,

compativel:[
"Pistola",
"SMG",
"Rifle",
"Fuzil",
"Arco",
"Arco Composto"
],

bonus:{
pesoBonus:-0.10
},

descricao:"Punho moldado para reduzir fadiga durante longas operações.",

efeitos:[
"Reduz em -1 as penalidades por uso prolongado da arma.",
"Permite preparar a arma mais rapidamente."
]
},

{
id:"empunhadura_modular",

nome:"Empunhadura Modular",

categoria:"mods_armas",
subcategoria:"empunhadura",
slot:"empunhadura",

classe:"II",
preco:2600,
quantidade:3,
peso:0.35,

compativel:[
"Rifle",
"Fuzil",
"Carabina",
"Metralhadora",
"Metralhadora Leve",
"Metralhadora Média"
],

bonus:{
pesoBonus:0.20
},

descricao:"Possui trilhos e encaixes integrados para equipamentos auxiliares.",

efeitos:[
"Permite instalar 1 acessório adicional compatível.",
"Concede +1 em testes para manter controle da arma."
]
},

//==================================================
// ARCO
//==================================================

{
id:"empunhadura_cacador",

nome:"Empunhadura de Caçador",

categoria:"mods_armas",
subcategoria:"empunhadura",
slot:"empunhadura",

classe:"II",
preco:2200,
quantidade:3,
peso:0.30,

compativel:[
"Arco",
"Arco Composto"
],

bonus:{
pesoBonus:-0.20
},

descricao:"Empunhadura adaptada para longas operações de campo.",

efeitos:[
"Concede +1 em testes de ataque com arco enquanto preparado.",
"Reduz penalidades por disparos consecutivos em -1."
]
},

{
id:"estabilizador_longo",

nome:"Estabilizador Longo",

categoria:"mods_armas",
subcategoria:"empunhadura",
slot:"empunhadura",

classe:"III",
preco:5000,
quantidade:2,
peso:0.70,

compativel:[
"Arco",
"Arco Composto"
],

bonus:{
pesoBonus:0.30
},

descricao:"Barra estabilizadora que reduz vibrações durante o disparo.",

efeitos:[
"Concede +2 em ataques quando o usuário não se movimentou na rodada.",
"Reduz penalidades por distância em -1."
]
},

//==================================================
// ARMAS PESADAS
//==================================================

{
id:"bipe_hidraulico",

nome:"Bipé Hidráulico",

categoria:"mods_armas",
subcategoria:"empunhadura",
slot:"empunhadura",

classe:"III",
preco:6000,
quantidade:2,
peso:1.00,

compativel:[
"Metralhadora Leve",
"Metralhadora Média",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:0.80
},

descricao:"Bipé reforçado com sistema hidráulico de estabilização.",

efeitos:[
"Concede +2 em testes para controlar fogo automático quando apoiado.",
"Reduz penalidades de Recuo em -2 quando a arma está estabilizada."
]
},

{
id:"suporte_tripé",

nome:"Suporte Tripé",

categoria:"mods_armas",
subcategoria:"empunhadura",
slot:"empunhadura",

classe:"IV",
preco:9500,
quantidade:1,
peso:2.00,

compativel:[
"Metralhadora Média",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:1.50
},

descricao:"Sistema pesado de apoio para armas de fogo contínuo.",

efeitos:[
"Concede +3 em testes para controlar fogo automático quando instalado.",
"Remove penalidades de Recuo enquanto a arma estiver apoiada."
]
},

{
id:"empunhadura_phantom",

nome:"Empunhadura PHANTOM",

categoria:"mods_armas",
subcategoria:"empunhadura",
slot:"empunhadura",

classe:"IV",
preco:12000,
quantidade:1,
peso:0.60,

compativel:[
"Rifle",
"Fuzil",
"Precisao",
"Metralhadora Moderna",
"Metralhadora Rotativa"
],

bonus:{
pesoBonus:0.40
},

descricao:"Empunhadura inteligente desenvolvida pelo Setor Fantasma com sensores de pressão e estabilização ativa.",

efeitos:[
"Reduz penalidades por alcance em -1.",
"Reduz penalidades por cobertura em -1.",
"Concede +2 em testes para controlar a arma enquanto o operador permanece imóvel."
]
}

);
//==================================================
// MIRAS
//==================================================
window.ST0_CATALOGO.mods_armas.push(

{
id:"mira_reflex",

nome:"Mira Reflex",

categoria:"mods_armas",
subcategoria:"miras",
slot:"mira",

classe:"I",
preco:600,
quantidade:5,
peso:0.25,

compativel:[
"Pistola",
"SMG",
"Rifle",
"Carabina",
"Arco",
"Arco Composto"
],

bonus:{
peso:0.20,
tracos:[
"Aquisição Rápida: +1 em testes para agir contra alvos a curta distância."
]
},

descricao:"Mira reflex compacta para aquisição rápida de alvos.",

efeitos:[
"Reduz em 1 penalidades causadas por combate próximo.",
"Permite ignorar penalidade de sacar e disparar contra alvos próximos."
]
},

{
id:"mira_holografica",

nome:"Mira Holográfica",

categoria:"mods_armas",
subcategoria:"miras",
slot:"mira",

classe:"I",
preco:1200,
quantidade:5,
peso:0.35,

compativel:[
"SMG",
"Rifle",
"Carabina"
],

bonus:{
peso:0.30,
precisao:1
},

descricao:"Projetor holográfico militar de alta visibilidade.",

efeitos:[
"Concede +1 em ataques após movimentação.",
"Melhora controle em combates dinâmicos."
]
},

{
id:"mira_prismatica",

nome:"Mira Prismática",

categoria:"mods_armas",
subcategoria:"miras",
slot:"mira",

classe:"II",
preco:2600,
quantidade:4,
peso:0.45,

compativel:[
"Rifle",
"Carabina",
"Precisão"
],

bonus:{
peso:0.35,
alcance:1
},

descricao:"Mira óptica de ampliação fixa para combates de média distância.",

efeitos:[
"Aumenta o alcance efetivo da arma em 10 metros."
]
},

{
id:"mira_precisao",

nome:"Mira de Precisão",

categoria:"mods_armas",
subcategoria:"miras",
slot:"mira",

classe:"II",
preco:3800,
quantidade:3,
peso:0.60,

compativel:[
"Rifle",
"Precisão"
],

bonus:{
peso:0.50,
alcance:2
},

descricao:"Luneta militar otimizada para tiros de longa distância.",

efeitos:[
"Reduz em 2 penalidades causadas por distância.",
"Ignora 1 ponto de cobertura leve."
]
},

{
id:"mira_composta",

nome:"Mira Composta",

categoria:"mods_armas",
subcategoria:"miras",
slot:"mira",

classe:"II",
preco:3200,
quantidade:3,
peso:0.40,

compativel:[
"Arco",
"Arco Composto"
],

bonus:{
peso:0.20,
alcance:1
},

descricao:"Sistema óptico criado para cálculo rápido de distância e trajetória da flecha.",

efeitos:[
"Reduz em 1 penalidades por distância.",
"Permite ajustar disparos contra alvos em movimento."
]
},

{
id:"sensor_alvo",

nome:"Sensor de Alvo",

categoria:"mods_armas",
subcategoria:"miras",
slot:"mira",

classe:"III",
preco:6500,
quantidade:2,
peso:0.70,

compativel:[
"Rifle",
"Precisão",
"Arco Composto"
],

bonus:{
peso:0.50,
tracos:[
"Rastreamento: reduz em 2 penalidades contra alvos em movimento."
]
},

descricao:"Sistema eletrônico que acompanha movimento do alvo.",

efeitos:[
"Identifica padrões de movimento do inimigo.",
"Reduz penalidades contra alvos rápidos."
]
},

{
id:"mira_termica",

nome:"Mira Térmica",

categoria:"mods_armas",
subcategoria:"miras",
slot:"mira",

classe:"III",
preco:7200,
quantidade:2,
peso:0.70,

compativel:[
"Rifle",
"Precisão",
"Metralhadora"
],

bonus:{
peso:0.60,
tracos:[
"Visão Térmica"
]
},

descricao:"Sensor térmico capaz de destacar fontes de calor.",

efeitos:[
"Ignora penalidades por fumaça.",
"Ignora penalidades por baixa iluminação.",
"Reduz em 2 penalidades causadas por cobertura parcial."
]
},

{
id:"visor_multiespectral",

nome:"Visor Multiespectral",

categoria:"mods_armas",
subcategoria:"miras",
slot:"mira",

classe:"III",
preco:8500,
quantidade:2,
peso:0.80,

compativel:[
"Rifle",
"Precisão",
"Carabina",
"Metralhadora"
],

bonus:{
peso:0.70,
tracos:[
"Visão Noturna",
"Visão Térmica"
]
},

descricao:"Sistema óptico avançado utilizado pelas equipes do Setor Fantasma.",

efeitos:[
"Permite alternar entre visão térmica, noturna e óptica.",
"Ignora penalidades de iluminação."
]
},

{
id:"computador_balistico_atlas",

nome:"Computador Balístico ATLAS",

categoria:"mods_armas",
subcategoria:"miras",
slot:"mira",

classe:"IV",
preco:15000,
quantidade:1,
peso:0.90,

compativel:[
"Rifle",
"Precisão"
],

bonus:{
peso:0.80,
alcance:2,
precisao:2
},

descricao:"Sistema inteligente que calcula trajetória, vento, distância e movimento do alvo em tempo real.",

efeitos:[
"Uma vez por rodada ignora todas as penalidades causadas por alcance.",
"Ignora até 2 pontos de cobertura.",
"Calcula automaticamente correções de tiro."
]
}

);

window.ST0_CATALOGO.mods_armas.push(

//#region ARMAS BRANCAS

{
    id:"fio_serrilhado",

    nome:"Fio Serrilhado",

    categoria:"mods_armas",
    subcategoria:"brancas",

    slot:"principal",

    classe:"I",
    preco:400,
    quantidade:1,
    peso:0.05,

    compativel:[
        "brancas"
    ],

    bonus:{
        dano:1
    },

    descricao:"Microserrilhas usinadas aumentam a capacidade de corte da lâmina."
},

{
    id:"reforco_estrutural",

    nome:"Reforço Estrutural",

    categoria:"mods_armas",
    subcategoria:"brancas",

    slot:"principal",

    classe:"I",
    preco:550,
    quantidade:1,
    peso:0.15,

    compativel:[
        "brancas"
    ],

    bonus:{
        perfuracao:1
    },

    descricao:"Reforços metálicos aumentam a resistência e a capacidade de perfuração."
},

{
    id:"empunhadura_ergonomica_branca",

    nome:"Empunhadura Ergonômica",

    categoria:"mods_armas",
    subcategoria:"brancas",

    slot:"empunhadura",

    classe:"I",
    preco:300,
    quantidade:1,
    peso:0.05,

    compativel:[
        "brancas"
    ],

    bonus:{
        peso:-0.10
    },

    descricao:"Empunhadura redesenhada para oferecer maior firmeza e conforto."
},

{
    id:"cabo_balanceado",

    nome:"Cabo Balanceado",

    categoria:"mods_armas",
    subcategoria:"brancas",

    slot:"empunhadura",

    classe:"I",
    preco:450,
    quantidade:1,
    peso:0.10,

    compativel:[
        "brancas"
    ],

    bonus:{
        dano:1,
        peso:-0.10
    },

    descricao:"Redistribui o centro de gravidade da arma para golpes mais eficientes."
},

{
    id:"gerador_eletrico",

    nome:"Gerador Elétrico",

    categoria:"mods_armas",
    subcategoria:"brancas",

    slot:"acessorio",

    classe:"I",
    preco:1200,
    quantidade:1,
    peso:0.25,

    compativel:[
        "brancas"
    ],

    bonus:{
        dano:1,
        efeito:"A arma passa a causar descargas elétricas de baixa intensidade ao atingir o alvo."
    },

    descricao:"Módulo elétrico compacto acoplado à arma."
},

{
    id:"injetor_quimico",

    nome:"Injetor Químico",

    categoria:"mods_armas",
    subcategoria:"brancas",

    slot:"acessorio",

    classe:"I",
    preco:950,
    quantidade:1,
    peso:0.20,

    compativel:[
        "brancas"
    ],

    bonus:{
        efeito:"Permite aplicar toxinas, sedativos ou compostos especiais durante o ataque."
    },

    descricao:"Sistema pressurizado para aplicação de compostos químicos através da lâmina."
},
)
//#endregion

// ==================================================
//            MODS ARMADURAS
// ==================================================



//==================================================
//                BLINDAGEM
//==================================================
window.ST0_CATALOGO.mods_armaduras.push(
{
    id:"blindagem_composta",

    nome:"Blindagem Composta",

    categoria:"mods_armaduras",
    subcategoria:"blindagem",
    slot:"blindagem",

    classe:"I",

    preco:1800,
    peso:0.4,

    bonus:{
        bonusResistencia:1
    },

    descricao:"Placas cerâmicas e fibras balísticas de última geração oferecem excelente proteção contra armas convencionais sem comprometer a mobilidade do operador."
},

{
    id:"blindagem_titanio",

    nome:"Blindagem de Titânio",

    categoria:"mods_armaduras",
    subcategoria:"blindagem",
    slot:"blindagem",

    classe:"II",

    preco:3400,
    peso:0.8,

    bonus:{
        bonusResistencia:1,
        bonusCarga:5
    },

    descricao:"Estrutura reforçada por ligas de titânio militar. Além da proteção adicional, permite transportar equipamentos mais pesados sem comprometer a estabilidade da armadura."
},

{
    id:"blindagem_reativa",

    nome:"Blindagem Reativa",

    categoria:"mods_armaduras",
    subcategoria:"blindagem",
    slot:"blindagem",

    classe:"III",

    preco:5200,
    peso:1.0,

    bonus:{
        bonusResistencia:1
    },

    efeito:"Uma vez por combate, reduza em 2 o dano recebido antes da aplicação da Resistência.",

    descricao:"Microcargas internas dissipam parte da energia de impactos extremamente violentos, reduzindo significativamente o efeito de explosões e munições de alto calibre."
},

{
    id:"blindagem_adaptativa",

    nome:"Blindagem Adaptativa",

    categoria:"mods_armaduras",
    subcategoria:"blindagem",
    slot:"blindagem",

    classe:"IV",

    preco:7200,
    peso:0.6,

    bonus:{
        bonusResistencia:1,
        bonusAparar:1
    },

    descricao:"Milhares de microplacas inteligentes redistribuem automaticamente a proteção para a direção do impacto, tornando o operador muito mais difícil de atingir."
},

{
    id:"blindagem_nanorreparo",

    nome:"Blindagem de Nanorreparo",

    categoria:"mods_armaduras",
    subcategoria:"blindagem",
    slot:"blindagem",

    classe:"V",

    preco:9800,
    peso:0.5,

    bonus:{
        bonusResistencia:1
    },

    efeito:"Ao final de cada combate, a armadura recupera automaticamente qualquer dano estrutural sofrido durante a missão.",

    descricao:"Nanomáquinas percorrem continuamente toda a estrutura da blindagem, selando rachaduras, restaurando componentes e prolongando sua vida útil."
},

{
    id:"blindagem_anomalia",

    nome:"Blindagem de Anomalia",

    categoria:"mods_armaduras",
    subcategoria:"blindagem",
    slot:"blindagem",

    classe:"VI",

    preco:14500,
    peso:0.4,

    bonus:{
        bonusResistencia:2,
        bonusAparar:1
    },

    efeito:"Ignora o primeiro ponto de Penetração de Armadura (PA) aplicado contra esta armadura.",

    descricao:"Produzida com ligas derivadas do Metal Anômalo, sua estrutura apresenta propriedades físicas impossíveis de reproduzir com materiais convencionais, oferecendo proteção incomparável."
}

);


//==================================================
//                SISTEMAS
//==================================================
window.ST0_CATALOGO.mods_armaduras.push(

{
    id:"servo_assistido",

    nome:"Servo Assistido",

    categoria:"mods_armaduras",
    subcategoria:"sistemas",
    slot:"sistemas",

    classe:"I",

    preco:2500,
    peso:0.8,

    bonus:{
        bonusCarga:25
    },

    descricao:"Servomotores eletromecânicos reforçam cada movimento do operador, permitindo transportar armamentos pesados e equipamentos adicionais sem comprometer a mobilidade."
},

{
    id:"ia_assistente",

    nome:"IA Assistente",

    categoria:"mods_armaduras",
    subcategoria:"sistemas",
    slot:"sistemas",

    classe:"II",

    preco:4200,
    peso:0.3,

    bonus:{},

    efeito:"Recebe +1 em testes de Percepção e Investigação enquanto a IA estiver operacional.",

    descricao:"Uma inteligência artificial embarcada monitora o ambiente, destaca ameaças, identifica alvos e organiza informações táticas em tempo real."
},

{
    id:"camuflagem_ativa",

    nome:"Camuflagem Ativa",

    categoria:"mods_armaduras",
    subcategoria:"sistemas",
    slot:"sistemas",

    classe:"III",

    preco:6500,
    peso:0.6,

    bonus:{},

    efeito:"Recebe +2 em testes de Furtividade quando permanecer parado ou mover-se lentamente.",

    descricao:"Painéis fotocromáticos alteram automaticamente a coloração da armadura, reduzindo drasticamente sua assinatura visual."
},

{
    id:"ecm",

    nome:"ECM",

    categoria:"mods_armaduras",
    subcategoria:"sistemas",
    slot:"sistemas",

    classe:"IV",

    preco:8200,
    peso:0.5,

    bonus:{},

    efeito:"Recebe +2 para resistir a rastreamento eletrônico, sensores e drones hostis.",

    descricao:"Sistema de Contramedidas Eletrônicas capaz de interferir em radares, comunicações e sistemas de aquisição de alvo."
},

{
    id:"nucleo_energetico",

    nome:"Núcleo Energético",

    categoria:"mods_armaduras",
    subcategoria:"sistemas",
    slot:"sistemas",

    classe:"V",

    preco:11500,
    peso:1.1,

    bonus:{
        bonusCarga:15
    },

    efeito:"Reduz em 1 PP o custo da primeira habilidade de equipamento utilizada a cada combate (mínimo 0).",

    descricao:"Reator compacto de alta eficiência que alimenta todos os sistemas da armadura e aumenta significativamente sua autonomia operacional."
},

{
    id:"computador_balistico",

    nome:"Computador Balístico",

    categoria:"mods_armaduras",
    subcategoria:"sistemas",
    slot:"sistemas",

    classe:"VI",

    preco:15000,
    peso:0.4,

    bonus:{},

    efeito:"Recebe +1 em ataques à distância realizados com armas de fogo.",

    descricao:"Sistema militar de aquisição de alvos que calcula trajetórias, corrige desvios e fornece soluções balísticas em tempo real."
}

);



//==================================================
// ACESSÓRIOS
//==================================================

window.ST0_CATALOGO.mods_armaduras.push(

{
    id:"arpeu",
    nome:"Arpéu",

    categoria:"mods_armaduras",
    subcategoria:"acessorios",
    slot:"acessorios",

    classe:"I",

    compativel:[
        "leves",
        "medias",
        "taticas",
        "furtivas"
    ],

    preco:1800,
    peso:0.8,

    bonus:{
        alcance:"8/16/32"
    },

    habilidade:{
        nome:"Disparo de Arpéu",
        tipo:"movimento",
        usos:4,
        alcance:"8/16/32",
        descricao:"Move imediatamente até um ponto de ancoragem visível ou puxa um objeto de até 50 kg."
    },

    descricao:"Lançador retrátil de cabos de aço utilizado para escaladas, travessias, infiltração e aproximação rápida."
},

{
    id:"kit_medico",
    nome:"Kit Médico",

    categoria:"mods_armaduras",
    subcategoria:"acessorios",
    slot:"acessorios",

    classe:"I",

   
    preco:2200,
    peso:0.8,

    bonus:{},

    habilidade:{
        nome:"Atendimento de Emergência",
        tipo:"suporte",
        usos:3,
        descricao:"Realiza primeiros socorros, removendo Abalado ou auxiliando um teste de Cura."
    },

    descricao:"Compartimento médico integrado contendo medicamentos, estimulantes e equipamentos de primeiros socorros."
},

{
    id:"botas_magneticas",
    nome:"Botas Magnéticas",

    categoria:"mods_armaduras",
    subcategoria:"acessorios",
    slot:"acessorios",

    classe:"II",

    compativel:[
        "medias",
        "pesadas",
        "taticas"
    ],

    preco:3200,
    peso:0.9,

    bonus:{},

    habilidade:{
        nome:"Fixação Magnética",
        tipo:"movimento",
        usos:5,
        duracao:3,
        descricao:"Permite caminhar em superfícies metálicas verticais ou invertidas e impede deslocamentos involuntários."
    },

    descricao:"Geradores magnéticos instalados nas botas permitem locomoção segura sobre estruturas metálicas."
},

{
    id:"lamina_retratil",
    nome:"Lâmina Retrátil",

    categoria:"mods_armaduras",
    subcategoria:"acessorios",
    slot:"acessorios",

    classe:"II",

    compativel:[
        "leves",
        "medias",
        "furtivas",
        "taticas"
    ],

    preco:3600,
    peso:0.7,

    bonus:{
        dano:"For+d6",
        alcance:"Corpo"
    },

    habilidade:{
        nome:"Golpe Retrátil",
        tipo:"ataque",
        usos:999,
        dano:"For+d6",
        alcance:"Corpo",
        descricao:"Realiza um ataque corpo a corpo. Sacar ou recolher a lâmina não exige ação."
    },

    descricao:"Lâmina oculta instalada no antebraço da armadura para combate aproximado."
},

{
    id:"lanca_fumaca",
    nome:"Lança-Fumaça",

    categoria:"mods_armaduras",
    subcategoria:"acessorios",
    slot:"acessorios",

    classe:"II",

    compativel:[
        "medias",
        "pesadas",
        "taticas"
    ],

    preco:3900,
    peso:0.8,

    bonus:{
        alcance:"8/16/32",
        capacidade:4
    },

    habilidade:{
        nome:"Cortina de Fumaça",
        tipo:"controle",
        usos:4,
        alcance:"8/16/32",
        descricao:"Dispara uma cápsula fumígena que cria uma área de fumaça densa por até 3 turnos."
    },

    descricao:"Sistema de lançamento de granadas fumígenas utilizado para cobertura, retirada ou bloqueio da visão inimiga."
},

{
    id:"metralhadora_integrada",
    nome:"Metralhadora Integrada",

    categoria:"mods_armaduras",
    subcategoria:"acessorios",
    slot:"acessorios",

    classe:"III",

    compativel:[
        "pesadas",
        "medias",
        "taticas"
    ],

    preco:6200,
    peso:2.2,

    bonus:{
        dano:"2d6",
        alcance:"12/24/48",
        capacidade:70,
        cadencia:4
    },

    habilidade:{
        nome:"Rajada Integrada",
        tipo:"ataque",
        usos:70,
        dano:"2d6",
        alcance:"12/24/48",
        descricao:"Efetua uma rajada utilizando a metralhadora integrada, consumindo munição normalmente."
    },

    descricao:"Metralhadora leve montada sobre a armadura para fornecer fogo de supressão contínuo."
},

{
    id:"lanca_misseis",
    nome:"Lança-Mísseis",

    categoria:"mods_armaduras",
    subcategoria:"acessorios",
    slot:"acessorios",

    classe:"III",

    compativel:[
        "pesadas",
        "medias",
        "taticas"
    ],

    preco:7200,
    peso:2.5,

    bonus:{
        dano:"3d8",
        alcance:"20/40/80",
        capacidade:4,
        perfuracao:4
    },

    habilidade:{
        nome:"Disparo de Míssil",
        tipo:"ataque",
        usos:4,
        dano:"3d8",
        alcance:"20/40/80",
        descricao:"Dispara um micro-míssil guiado de alta potência, consumindo um míssil da capacidade."
    },

    descricao:"Lançador de micro-mísseis guiados integrado à armadura, ideal para neutralizar alvos fortificados ou veículos leves."
},

{
    id:"projetor_holografico",
    nome:"Projetor Holográfico",

    categoria:"mods_armaduras",
    subcategoria:"acessorios",
    slot:"acessorios",

    classe:"IV",

    compativel:[
        "leves",
        "medias",
        "taticas",
        "furtivas"
    ],

    preco:7600,
    peso:0.5,

    bonus:{},

    habilidade:{
        nome:"Isca Holográfica",
        tipo:"utilidade",
        usos:3,
        duracao:3,
        descricao:"Projeta uma réplica holográfica capaz de confundir inimigos e sensores eletrônicos."
    },

    descricao:"Projetor militar de hologramas utilizado para distração, infiltração e engano tático."
},

{
    id:"gerador_escudo",
    nome:"Gerador de Escudo",

    categoria:"mods_armaduras",
    subcategoria:"acessorios",
    slot:"acessorios",

    classe:"IV",

    compativel:[
        "medias",
        "pesadas",
        "taticas"

    ],

    preco:9200,
    peso:1.8,

    bonus:{
        bonusAparar:1
    },

    habilidade:{
        nome:"Escudo Energético",
        tipo:"defesa",
        usos:2,
        duracao:3,
        descricao:"Projeta um campo de energia que concede +2 de Resistência contra ataques à distância enquanto permanecer ativo."
    },

    descricao:"Gerador compacto de campo energético utilizado para absorver disparos e proteger o operador durante avanços."
},

{
    id:"canhao_sonico",
    nome:"Canhão Sônico",

    categoria:"mods_armaduras",
    subcategoria:"acessorios",
    slot:"acessorios",

    classe:"V",

    compativel:[
        "pesadas",
        "medias",
        "taticas"
    ],

    preco:11000,
    peso:1.8,

    bonus:{
        dano:"2d8",
        alcance:"10/20/40",
        capacidade:10
    },

    habilidade:{
        nome:"Pulso Sônico",
        tipo:"ataque",
        usos:3,
        dano:"2d8",
        alcance:"10/20/40",
        descricao:"Dispara uma onda sonora concentrada. Alvos atingidos devem realizar um teste de Vigor ou ficam Abalados."
    },

    descricao:"Arma acústica de alta potência capaz de incapacitar inimigos e romper estruturas frágeis."
},

{
    id:"bracos_mecanicos",
    nome:"Braços Mecânicos",

    categoria:"mods_armaduras",
    subcategoria:"acessorios",
    slot:"acessorios",

    classe:"V",

    compativel:[
        "pesadas",
        "taticas"
    ],

    preco:12500,
    peso:3.0,

    bonus:{
        bonusCarga:60
    },

    habilidade:{
        nome:"Manipulação Auxiliar",
        tipo:"suporte",
        usos:999,
        descricao:"Os braços mecânicos podem manipular objetos, estabilizar armas pesadas, auxiliar em escaladas, remover obstáculos ou executar uma ação simples adicional que não envolva atacar."
    },

    descricao:"Dois braços robóticos auxiliares aumentam drasticamente a capacidade operacional da armadura em combate e em campo."
},

{
    id:"jetpack",
    nome:"Jetpack",

    categoria:"mods_armaduras",
    subcategoria:"acessorios",
    slot:"acessorios",

    classe:"VI",

    compativel:[
        "medias",
        "pesadas",
        "taticas"
    ],

    preco:15000,
    peso:2.4,

    bonus:{
        bonusMovimento:4
    },

    habilidade:{
        nome:"Propulsão Vetorial",
        tipo:"movimento",
        usos:3,
        duracao:2,
        descricao:"Permite voo controlado, ignorando terrenos difíceis e obstáculos verticais durante a duração."
    },

    descricao:"Sistema de propulsão dorsal militar capaz de realizar voos curtos, reposicionamentos rápidos e inserções em locais elevados."
},

{
    id:"asas_retrateis",
    nome:"Asas Retráteis",

    categoria:"mods_armaduras",
    subcategoria:"acessorios",
    slot:"acessorios",

    classe:"VI",


    preco:16500,
    peso:2.1,

    bonus:{
        bonusMovimento:2
    },

    habilidade:{
        nome:"Planagem Assistida",
        tipo:"movimento",
        usos:999,
        descricao:"Permite planar longas distâncias, reduz a velocidade de queda a zero e elimina dano de queda."
    },

    descricao:"Asas articuladas de liga ultraleve que oferecem estabilidade aérea, planagem e controle durante grandes saltos."
}

);