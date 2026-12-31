const PERSONALIDADES_COMPANHEIRO = {

    agressivo:{
        id:"agressivo",
        nome:"Agressivo"
    },

    cacador:{
        id:"cacador",
        nome:"Caçador"
    },

    curioso:{
        id:"curioso",
        nome:"Curioso"
    },

    leal:{
        id:"leal",
        nome:"Leal"
    },

    medroso:{
        id:"medroso",
        nome:"Medroso"
    },

    obediente:{
        id:"obediente",
        nome:"Obediente"
    },

    protetor:{
        id:"protetor",
        nome:"Protetor"
    },

    teimoso:{
        id:"teimoso",
        nome:"Teimoso"
    }

};
function sortearPersonalidadeCompanheiro(lista=[]){

    if(!lista.length)
        return null;


    return lista[
        Math.floor(
            Math.random()*lista.length
        )
    ];

}



function renderPersonalidadeCompanheiro(animal){

    const personalidade =
        ST0_PERSONALIDADES_COMPANHEIRO?.[
            animal.personalidade
        ] ?? null;


    alterarTexto(
        "companheiroPersonalidade",
        personalidade?.nome ??
        "Sem personalidade"
    );


    alterarTexto(
        "companheiroPersonalidadeDescricao",
        personalidade?.descricao ??
        "Nenhuma característica registrada."
    );


    alterarTexto(
        "companheiroPersonalidadeBonus",
        personalidade?.bonus ??
        "-"
    );


    alterarTexto(
        "companheiroPersonalidadeOnus",
        personalidade?.onus ??
        "-"
    );


    alterarTexto(
        "companheiroPersonalidadeTraco",
        personalidade?.traco ??
        "-"
    );

}



const ST0_PERSONALIDADES_COMPANHEIRO={

agressivo:{
    nome:"Agressivo",

    descricao:
    "Possui temperamento intenso e comportamento dominante. Enfrenta ameaças de forma direta e prefere impor sua força.",

    bonus:
    "+2 em testes de Força para atacar, agarrar ou empurrar.",

    onus:
    "-2 em testes de Agilidade para furtividade ou emboscadas.",

    traco:
    "Predador"
},

cacador:{
    nome:"Caçador",

    descricao:
    "Está sempre atento a rastros e movimentos. Possui forte instinto de perseguição.",

    bonus:
    "+2 em testes de Astúcia para rastrear, localizar ou seguir alvos.",

    onus:
    "-2 em testes de Espírito para abandonar uma perseguição.",

    traco:
    "Perseguidor"
},

curioso:{
    nome:"Curioso",

    descricao:
    "Busca constantemente novos estímulos e raramente ignora algo incomum.",

    bonus:
    "+2 em testes de Astúcia para investigar, farejar ou explorar.",

    onus:
    "-2 em testes de Espírito para ignorar distrações.",

    traco:
    "Explorador"
},


leal:{
    nome:"Leal",

    descricao:
    "Desenvolve fortes laços com aqueles em quem confia e dificilmente os abandona.",

    bonus:
    "+2 em testes de Espírito ao auxiliar ou permanecer próximo de seu parceiro.",

    onus:
    "-2 em testes de Astúcia para agir de forma independente do parceiro.",

    traco:
    "Companheiro"
},

medroso:{
    nome:"Medroso",

    descricao:
    "Evita riscos sempre que possível e prefere a segurança ao confronto.",

    bonus:
    "+2 em testes de Agilidade para fugir, esquivar ou se esconder.",

    onus:
    "-2 em testes de Força para iniciar confrontos físicos.",

    traco:
    "Arisco"
},

obediente:{
    nome:"Obediente",

    descricao:
    "Segue orientações com facilidade e confia nas decisões de seu parceiro.",

    bonus:
    "+2 em testes de Espírito para cumprir comandos ou manter o foco.",

    onus:
    "-2 em testes de Astúcia para agir por iniciativa própria.",

    traco:
    "Disciplinado"
},

protetor:{
    nome:"Protetor",

    descricao:
    "Coloca a segurança de aliados acima de sua própria segurança.",

    bonus:
    "+2 em testes de Espírito para defender ou intervir em favor de um aliado.",

    onus:
    "-2 em testes de Astúcia para recuar ou evitar um perigo que ameace um aliado.",

    traco:
    "Guardião"
},

teimoso:{
    nome:"Teimoso",

    descricao:
    "Dificilmente abandona uma ação ou muda de ideia depois de decidir algo.",

    bonus:
    "+2 em testes de Espírito para persistir diante de obstáculos.",

    onus:
    "-2 em testes de Astúcia para mudar de estratégia ou aceitar uma nova abordagem.",

    traco:
    "Persistente"
},

};