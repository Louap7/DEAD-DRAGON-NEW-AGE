const VESTUARIO = [

    {
        id:"uniforme_operacional_st0",
        nome:"Uniforme Operacional ST0",
        categoria:"vestuario",
        subcategoria:"roupa",
        peso:1,
        preco:300,
        patente:"novato",
        efeito:"+1 Intimidação e Liderança."
    }

];
window.ST0_CATALOGO.vestuario.push(

/*==================================================
GHILLIE SUIT
==================================================*/

{
    id:"ghillie_suit",

    nome:"Ghillie Suit",

    categoria:"vestuario",

    subcategoria:"roupa",

    peso:3,

    preco:4000,

    patente:"veterano",

    descricao:
    "Traje de camuflagem avançada utilizado para ocultação em ambientes naturais.",

    efeito:
    "+2 em testes de Furtividade em ambientes naturais. Observadores sofrem -2 em testes de Percepção para detectar o usuário."
},


/*==================================================
ROUPA CASUAL
==================================================*/

{
    id:"roupa_casual",

    nome:"Roupa Casual",

    categoria:"vestuario",

    subcategoria:"roupa",

    peso:1,

    preco:100,

    patente:"novato",

    descricao:
    "Vestimenta comum utilizada no dia a dia.",

    efeito:
    "Nenhum efeito."
},


/*==================================================
ROUPA CIVIL DISCRETA
==================================================*/

{
    id:"roupa_civil_discreta",

    nome:"Roupa Civil Discreta",

    categoria:"vestuario",

    subcategoria:"roupa",

    peso:1,

    preco:200,

    patente:"novato",

    descricao:
    "Vestimenta simples desenvolvida para não chamar atenção em ambientes urbanos.",

    efeito:
    "+1 em testes de Furtividade em ambientes civis. Observadores sofrem -1 em testes de Percepção para notar o usuário."
},


/*==================================================
ROUPA DE TRABALHO
==================================================*/

{
    id:"roupa_de_trabalho",

    nome:"Roupa de Trabalho",

    categoria:"vestuario",

    subcategoria:"roupa",

    peso:2,

    preco:250,

    patente:"novato",

    descricao:
    "Vestimenta resistente utilizada em atividades profissionais e serviços técnicos.",

    efeito:
    "+1 em testes de Operações em ambientes de trabalho."
},


/*==================================================
TRAJE AMBIENTAL
==================================================*/

{
    id:"traje_ambiental",

    nome:"Traje Ambiental",

    categoria:"vestuario",

    subcategoria:"roupa",

    peso:4,

    preco:6000,

    patente:"veterano",

    descricao:
    "Vestimenta desenvolvida para operações em ambientes hostis.",

    efeito:
    "+1 em testes de Vigor contra frio e calor extremos. Reduz em 1 penalidades causadas por condições climáticas extremas."
},


/*==================================================
TRAJE CAMUFLADO
==================================================*/

{
    id:"traje_camuflado",

    nome:"Traje Camuflado",

    categoria:"vestuario",

    subcategoria:"roupa",

    peso:2,

    preco:2500,

    patente:"experiente",

    descricao:
    "Traje desenvolvido para reduzir a detecção visual em ambientes compatíveis.",

    efeito:
    "+1 em testes de Furtividade em ambientes compatíveis. Observadores sofrem -2 em testes de Percepção para detectar o usuário."
},


/*==================================================
TRAJE EXECUTIVO
==================================================*/

{
    id:"traje_executivo",

    nome:"Traje Executivo",

    categoria:"vestuario",

    subcategoria:"roupa",

    peso:1,

    preco:900,

    patente:"experiente",

    descricao:
    "Vestimenta formal utilizada em ambientes corporativos e negociações profissionais.",

    efeito:
    "+2 em testes de Persuasão em ambientes corporativos. +1 em testes de Liderança em ambientes corporativos."
},


/*==================================================
TRAJE FURTIVO
==================================================*/

{
    id:"traje_furtivo",

    nome:"Traje Furtivo",

    categoria:"vestuario",

    subcategoria:"roupa",

    peso:2,

    preco:9000,

    patente:"elite",

    descricao:
    "Vestimenta especializada em infiltração e redução de assinaturas detectáveis.",

    efeito:
    "+2 em testes de Furtividade. Sensores convencionais sofrem -2 para detectar o usuário."
},


/*==================================================
TRAJE NBC
==================================================*/

{
    id:"traje_nbc",

    nome:"Traje NBC",

    categoria:"vestuario",

    subcategoria:"roupa",

    peso:4,

    preco:5000,

    patente:"veterano",

    descricao:
    "Traje selado desenvolvido para proteção contra agentes químicos, biológicos e radiológicos.",

    efeito:
    "+2 em testes de Vigor contra agentes químicos, biológicos e radiológicos. Reduz em 1 penalidades causadas por contaminação."
},


/*==================================================
TRAJE SOCIAL
==================================================*/

{
    id:"traje_social",

    nome:"Traje Social",

    categoria:"vestuario",

    subcategoria:"roupa",

    peso:1,

    preco:700,

    patente:"novato",

    descricao:
    "Vestimenta elegante adequada para eventos e ambientes formais.",

    efeito:
    "+2 em testes de Persuasão em ambientes sociais."
},


/*==================================================
UNIFORME CORPORATIVO
==================================================*/

{
    id:"uniforme_corporativo",

    nome:"Uniforme Corporativo",

    categoria:"vestuario",

    subcategoria:"roupa",

    peso:1,

    preco:1200,

    patente:"operativo",

    descricao:
    "Uniforme utilizado por empresas e organizações para identificação de seus funcionários.",

    efeito:
    "+1 em testes de Persuasão e Liderança quando a autoridade do uniforme for reconhecida."
},


/*==================================================
UNIFORME OPERACIONAL
==================================================*/

{
    id:"uniforme_operacional",

    nome:"Uniforme Operacional",

    categoria:"vestuario",

    subcategoria:"roupa",

    peso:2,

    preco:1500,

    patente:"operativo",

    descricao:
    "Uniforme utilizado por forças militares, policiais e equipes táticas.",

    efeito:
    "+1 em testes de Liderança. +2 em testes de Intimidação quando a autoridade do uniforme for reconhecida."
}

);
/*==================================================
ACESSÓRIOS
==================================================*/

ST0_CATALOGO.vestuario.push(

/*==================================================
CARTEIRA DIGITAL
==================================================*/

{
    id:"carteira_digital",

    nome:"Carteira Digital",

    categoria:"vestuario",

    subcategoria:"acessorios",

    peso:0.2,

    preco:800,

    patente:"novato",

    descricao:
    "Dispositivo pessoal utilizado para armazenar documentos digitais, créditos e informações pessoais.",

    efeito:
    "+1 em testes de Persuasão e Investigação relacionados a identificação e documentos."
},


/*==================================================
CANETA MULTIFUNCIONAL
==================================================*/

{
    id:"caneta_multifuncional",

    nome:"Caneta Multifuncional",

    categoria:"vestuario",

    subcategoria:"acessorios",

    peso:0.1,

    preco:1500,

    patente:"experiente",

    descricao:
    "Caneta comum modificada para armazenar ferramentas e funções discretas.",

    efeito:
    "+1 em testes de Investigação relacionados a documentos, registros e coleta de informações."
},


/*==================================================
CHAPÉU DISCRETO
==================================================*/

{
    id:"chapeu_discreto",

    nome:"Chapéu Discreto",

    categoria:"vestuario",

    subcategoria:"acessorios",

    peso:0.3,

    preco:500,

    patente:"novato",

    descricao:
    "Acessório comum desenvolvido para complementar a aparência e esconder pequenos recursos.",

    efeito:
    "+1 em testes de Furtividade em ambientes urbanos."
},


/*==================================================
CHAVEIRO DE ACESSO
==================================================*/

{
    id:"chaveiro_acesso",

    nome:"Chaveiro de Acesso",

    categoria:"vestuario",

    subcategoria:"acessorios",

    peso:0.1,

    preco:1200,

    patente:"experiente",

    descricao:
    "Dispositivo compacto utilizado para armazenar chaves físicas e digitais.",

    efeito:
    "+1 em testes de Eletrônica relacionados a sistemas de acesso compatíveis."
},


/*==================================================
COLAR DE EMERGÊNCIA
==================================================*/

{
    id:"colar_emergencia",

    nome:"Colar de Emergência",

    categoria:"vestuario",

    subcategoria:"acessorios",

    peso:0.1,

    preco:1000,

    patente:"novato",

    descricao:
    "Acessório pessoal equipado com funções de emergência e localização.",

    efeito:
    "Permite enviar sinal de emergência e transmitir localização."
},


/*==================================================
COMUNICADOR DISCRETO
==================================================*/

{
    id:"comunicador_discreto",

    nome:"Comunicador Discreto",

    categoria:"vestuario",

    subcategoria:"acessorios",

    peso:0.1,

    preco:2000,

    patente:"experiente",

    descricao:
    "Sistema de comunicação compacto projetado para uso sem chamar atenção.",

    efeito:
    "Permite comunicação discreta entre aliados."
},


/*==================================================
CINTO MODULAR
==================================================*/

{
    id:"cinto_modular",

    nome:"Cinto Modular",

    categoria:"vestuario",

    subcategoria:"acessorios",

    peso:0.5,

    preco:1500,

    patente:"novato",

    descricao:
    "Cinto adaptável com espaços para pequenos equipamentos e acessórios.",

    efeito:
    "Permite carregar pequenos equipamentos adicionais sem ocupar espaço de inventário."
},


/*==================================================
LUVAS DE PRECISÃO
==================================================*/

{
    id:"luvas_precisao",

    nome:"Luvas de Precisão",

    categoria:"vestuario",

    subcategoria:"acessorios",

    peso:0.2,

    preco:1800,

    patente:"experiente",

    descricao:
    "Luvas desenvolvidas para melhorar controle e manipulação de objetos delicados.",

    efeito:
    "+1 em testes de Agilidade relacionados a trabalhos manuais de precisão."
},


/*==================================================
ÓCULOS DE ANÁLISE
==================================================*/

{
    id:"oculos_analise",

    nome:"Óculos de Análise",

    categoria:"vestuario",

    subcategoria:"acessorios",

    peso:0.2,

    preco:5000,

    patente:"veterano",

    descricao:
    "Óculos equipados com recursos de análise visual e identificação.",

    efeito:
    "+2 em testes de Percepção relacionados a análise visual e identificação de detalhes."
},


/*==================================================
ANEL BIOMÉTRICO
==================================================*/

{
    id:"anel_biometrico",

    nome:"Anel Biométrico",

    categoria:"vestuario",

    subcategoria:"acessorios",

    peso:0.1,

    preco:2500,

    patente:"experiente",

    descricao:
    "Anel equipado com identificação biométrica pessoal.",

    efeito:
    "+2 em testes relacionados a autenticação biométrica e sistemas pessoais."
},


/*==================================================
PULSEIRA DE CONTROLE
==================================================*/

{
    id:"pulseira_controle",

    nome:"Pulseira de Controle",

    categoria:"vestuario",

    subcategoria:"acessorios",

    peso:0.2,

    preco:6000,

    patente:"veterano",

    descricao:
    "Interface pessoal capaz de projetar informações e controlar sistemas compatíveis.",

    efeito:
    "+1 em testes de Eletrônica para controlar equipamentos compatíveis."
},


/*==================================================
RELÓGIO INTELIGENTE
==================================================*/

{
    id:"relogio_inteligente",

    nome:"Relógio Inteligente",

    categoria:"vestuario",

    subcategoria:"acessorios",

    peso:0.1,

    preco:3000,

    patente:"experiente",

    descricao:
    "Relógio avançado com comunicação, monitoramento biométrico e acesso rápido a informações.",

    efeito:
    "+1 em testes de Percepção relacionados a informações digitais, localização e monitoramento."
}

);
window.VESTUARIO = VESTUARIO;