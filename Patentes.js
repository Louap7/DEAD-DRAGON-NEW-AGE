//==================================================
// ST0 • PATENTES
// BLOCO 1 • BANCO DE PATENTES
//==================================================

const ST0_PATENTES = {

    novato:{
        nome:"Novato",
        nivel:1,

        atributos:5,
        pericias:12,
        vantagens:2,
        foco:0,

        pp:0,
        credito:10000
    },

    experiente:{
        nome:"Experiente",
        nivel:2,

        atributos:7,
        pericias:15,
        vantagens:3,
        foco:1,

        pp:5,
        credito:20000
    },

    operativo:{
        nome:"Operativo",
        nivel:3,

        atributos:9,
        pericias:18,
        vantagens:4,
        foco:2,

        pp:10,
        credito:35000
    },

    veterano:{
        nome:"Veterano",
        nivel:4,

        atributos:11,
        pericias:21,
        vantagens:5,
        foco:3,

        pp:12,
        credito:60000
    },

    elite:{
        nome:"Elite",
        nivel:5,

        atributos:13,
        pericias:24,
        vantagens:6,
        foco:4,

        pp:16,
        credito:90000
    },

    lendario:{
        nome:"Lendário",
        nivel:6,

        atributos:15,
        pericias:27,
        vantagens:7,
        foco:5,

        pp:20,
        credito:150000
    }

};
window.ST0_PATENTES = ST0_PATENTES;




// Ordem oficial de promoção

const ORDEM_PATENTES = [

    "novato",
    "experiente",
    "operativo",
    "veterano",
    "elite",
    "lendario"

];


window.ORDEM_PATENTES =
ORDEM_PATENTES;



//==================================================
// ST0 • PATENTES
// BLOCO 2 • FUNÇÕES BASE
//==================================================


//==================================================
// NORMALIZAR PATENTE
//==================================================

function normalizarPatente(valor){

    if(!valor)
        return "novato";


    return valor
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g,"")
    .trim();

}



//==================================================
// PEGAR DADOS DA PATENTE
//==================================================

function getDadosPatente(patente){

    const chave =
        normalizarPatente(
            patente ??
            ST0.agente?.patente
        );


    return ST0_PATENTES[chave]
    ??
    ST0_PATENTES.novato;

}



//==================================================
// INICIALIZAR PATENTE
//==================================================
function initPatente(){

    ST0.agente ??={};


    ST0.agente.patente =
    normalizarPatente(
        ST0.agente.patente
    );


    console.log(
        "[ST0] Patente carregada:",
        ST0.agente.patente
    );


}

//==================================================
// EXPORT
//==================================================

window.normalizarPatente =
normalizarPatente;


window.getDadosPatente =
getDadosPatente;


window.initPatente =
initPatente;



//==================================================
// FIM BLOCO 2
//==================================================
//==================================================
// ST0 • PATENTES
// BLOCO 3 • PROMOÇÃO DE PATENTE
//==================================================
//==================================================
// ST0 • PATENTES
// PROMOVER PATENTE
//==================================================

function promoverPatente(){

    ST0.agente ??= {};

    ST0.criacao ??= {};


    //========================
    // PATENTE ATUAL
    //========================

    const atual =
        normalizarPatente(
            ST0.agente.patente || "novato"
        );


    const index =
        ORDEM_PATENTES.indexOf(
            atual
        );


    if(
        index < 0 ||
        index >= ORDEM_PATENTES.length - 1
    ){

        console.warn(
            "[ST0] Patente máxima ou inválida:",
            atual
        );

        return false;

    }



    //========================
    // NOVA PATENTE
    //========================

    const novaPatente =
        ORDEM_PATENTES[index + 1];


    ST0.agente.patente =
        novaPatente;



    console.log(
        "[ST0] Nova patente definida:",
        ST0.agente.patente
    );



    //========================
    // SAVE IMEDIATO
    //========================

    if(
        typeof salvarAgente === "function"
    ){

        salvarAgente();

        console.log(
            "[ST0] Patente salva:",
            localStorage.getItem(
                "ST0_AGENTE"
            )
        );

    }
    else{

        console.error(
            "[ST0] salvarAgente não encontrada"
        );

    }



    //========================
    // DADOS DA PATENTE
    //========================

    const dados =
        getDadosPatente(
            novaPatente
        );



    //========================
    // SINCRONIZA RECURSOS
    //========================

    sincronizarRecursosPatente?.();


    recalcularPontosAtributo?.();

    recalcularPontosPericia?.();

    recalcularPontosVantagens?.();



    ST0.criacao.totalPericias =
        dados.pericias;



    ST0.criacao.pontosPericia =
        dados.pericias -
        (calcularGastoPericias?.() ?? 0);



    //========================
    // ATUALIZA TEXTO PATENTE
    //========================

    const painel =
        document.getElementById(
            "patenteAtual"
        );


    if(painel){

        painel.textContent =
            dados.nome;

    }



    //========================
    // RENDER
    //========================

    renderPericias?.();

    renderVantagens?.();


    atualizarPainelAtributos?.();

    atualizarPainelPericias?.();

    atualizarPainelVantagens?.();

  


    atualizarBotaoPromover?.();

    atualizarPainelPatente?.();

    atualizarInterfacePatente?.();

atualizarCartaoOrbital();
atualizarBancoUI?.();

    atualizarEstado?.();



    //========================
    // SAVE FINAL COMPLETO
    //========================

    salvarTudoST0?.();



    console.log(
        "[ST0] Promoção concluída:",
        {
            patente:
                ST0.agente.patente,

            dados
        }
    );



    return true;

}
window.promoverPatente =
promoverPatente;
//==================================================
// REBAIXAR PATENTE
//==================================================

function rebaixarPatente(){

    ST0.agente ??= {};


    const atual =
        normalizarPatente(
            ST0.agente.patente
        );


    const index =
        ORDEM_PATENTES.indexOf(
            atual
        );



    if(
        index <= 0
    ){

        console.warn(
            "[ST0] Já está na patente inicial."
        );

        return false;

    }



    ST0.agente.patente =
        ORDEM_PATENTES[index - 1];



    console.log(
        "[ST0] Rebaixamento:",
        ST0.agente.patente
    );



    atualizarPatenteCompleta?.();


    salvarAgente?.();


    return true;

}



//==================================================
// VERIFICAR PRÓXIMA PATENTE
//==================================================

function getProximaPatente(){

    const atual =
        normalizarPatente(
            ST0.agente?.patente
        );


    const index =
        ORDEM_PATENTES.indexOf(
            atual
        );


    if(
        index < 0 ||
        index >= ORDEM_PATENTES.length - 1
    )
        return null;



    return ST0_PATENTES[
        ORDEM_PATENTES[index + 1]
    ];

}



//==================================================
// EXPORT
//==================================================

window.promoverPatente =
promoverPatente;


window.rebaixarPatente =
rebaixarPatente;


window.getProximaPatente =
getProximaPatente;



//==================================================
// FIM BLOCO 3
//==================================================
//==================================================
// ST0 • PATENTES
// BLOCO 4 • RECURSOS DA PATENTE
//==================================================


//==================================================
// CALCULAR GASTO DE ATRIBUTOS
//==================================================

function calcularGastoAtributos(){

    let gasto = 0;


    Object.values(
        ST0.atributos ?? {}
    )
    .forEach(valor=>{

        gasto += Math.max(
            0,
            (valor - 4) / 2
        );

    });


    return gasto;

}



//==================================================
// CALCULAR GASTO DE PERÍCIAS
//==================================================

function calcularGastoPericias(){

    let gasto = 0;

    garantirPericias?.();

    Object.entries(ST0.pericias).forEach(([nome,valor])=>{

        const atributo =
            ATRIBUTO_PERICIA[nome];

        const valorAtributo =
            obterNivelAtributo(atributo);

        let dado = 4;

        while(dado < valor){

            const proximo = dado + 2;

            gasto +=
                proximo > valorAtributo
                ? CONFIG_PERICIAS.custoAcimaAtributo
                : CONFIG_PERICIAS.custoNormal;

            dado = proximo;

        }

    });

    return gasto;

}

//==================================================
// CALCULAR GASTO DE VANTAGENS
//==================================================

function calcularGastoVantagens(){

    ST0.criacao ??= {};

    const compradas =
        ST0.criacao.vantagensCompradas ?? {};


    const todas =
        getTodasVantagens();


    let gasto = 0;


    Object.entries(compradas)
    .forEach(([id,nivel])=>{


        const vantagem =
            todas.find(
                v=>v.id===id
            );


        if(!vantagem)
            return;


        if(nivel>=1){

            gasto += vantagem.custo;

        }


        if(nivel>=2){

            gasto += vantagem.custoUpgrade ?? 1;

        }


    });


    return gasto;

}


//==================================================
// SINCRONIZAR RECURSOS
//==================================================

function sincronizarRecursosPatente(){

    ST0.criacao ??= {};
    ST0.equipamentos ??= {};

    const dados = getDadosPatente();

    //------------------------------------------------
    // TOTAIS DA PATENTE
    //------------------------------------------------

    ST0.criacao.totalAtributos = dados.atributos;
    ST0.criacao.totalPericias  = dados.pericias;
    ST0.criacao.totalVantagens = dados.vantagens;
    ST0.criacao.totalFocos     = dados.foco;

    ST0.criacao.pp = dados.pp;

    ST0.equipamentos.creditoLimite = dados.credito;

    //------------------------------------------------
    // ATRIBUTOS
    //------------------------------------------------

    recalcularPontosAtributo?.();

    //------------------------------------------------
    // GASTOS
    //------------------------------------------------
recalcularPontosPericia?.();
 
    const gastoVantagens =
        calcularGastoVantagens?.() ?? 0;

    const gastoFocos =
        window.calcularGastoFocos?.() ?? 0;

    //------------------------------------------------
    // RESTANTES
    //------------------------------------------------

  
    ST0.criacao.vantagens =
        Math.max(
            0,
            ST0.criacao.totalVantagens -
            gastoVantagens
        );

    ST0.criacao.focos =
        Math.max(
            0,
            ST0.criacao.totalFocos -
            gastoFocos
        );

    //------------------------------------------------
    // UI
    //------------------------------------------------

    atualizarPainelAtributos?.();
    atualizarPainelPericias?.();
    atualizarPainelVantagens?.();
    window.atualizarPainelFocos?.();

    //------------------------------------------------
    // DEBUG
    //------------------------------------------------

    console.log("[PATENTE] Recursos sincronizados",{

        patente: ST0.agente?.patente,

        atributos:{
            total: ST0.criacao.totalAtributos,
            restantes: ST0.criacao.pontosAtributo
        },

        pericias:{
            total: ST0.criacao.totalPericias,
            gasto: gastoPericias,
            restantes: ST0.criacao.pontosPericia
        },

        vantagens:{
            total: ST0.criacao.totalVantagens,
            gasto: gastoVantagens,
            restantes: ST0.criacao.vantagens
        },

        focos:{
            total: ST0.criacao.totalFocos,
            gasto: gastoFocos,
            restantes: ST0.criacao.focos
        },

        pp: ST0.criacao.pp,
        credito: ST0.equipamentos.creditoLimite

    });

}

//==================================================
// ATUALIZAÇÃO COMPLETA APÓS PROMOÇÃO
//==================================================
function atualizarPatenteCompleta(){

    initPatente();

    sincronizarRecursosPatente();

    atualizarInterfacePatente();

    atualizarBotaoPromover();

}
//==================================================
// EXPORT
//==================================================

window.calcularGastoAtributos =
calcularGastoAtributos;


window.calcularGastoPericias =
calcularGastoPericias;


window.calcularGastoVantagens =
calcularGastoVantagens;


window.sincronizarRecursosPatente =
sincronizarRecursosPatente;


window.atualizarPatenteCompleta =
atualizarPatenteCompleta;



//==================================================
// FIM BLOCO 3
//==================================================
//==================================================
// ST0 • PATENTES
// BLOCO 4 • UI + CONTROLE FINAL
//==================================================

//==================================================
// ATUALIZAR PATENTE UI
//==================================================

function atualizarPainelPatente(){

    const campo =
        document.getElementById(
            "patenteAtual"
        );

    if(!campo)
        return;

    const dados =
        getDadosPatente(
            ST0.agente?.patente
        );

    campo.textContent =
        dados.nome;

    // Créditos / limite bancário
    const banco =
        document.getElementById(
            "creditoBanco"
        );

    if(banco){

        banco.textContent =
            dados.credito
            .toLocaleString(
                "pt-BR"
            );

    }

    // PP
    const pp =
        document.getElementById(
            "pontosPP"
        );

    if(pp){

        pp.textContent =
            dados.pp;

    }

    // Pontos disponíveis
    const atr =
        document.getElementById(
            "pontosAtributo"
        );

    if(atr){

        atr.textContent =
            ST0.criacao?.pontosAtributo
            ??
            dados.atributos;

    }

    const per =
        document.getElementById(
            "pontosPericia"
        );

    if(per){

        per.textContent =
            ST0.criacao?.pontosPericia
            ??
            dados.pericias;

    }

    const van =
        document.getElementById(
            "pontosVantagens"
        );

    if(van){

        van.textContent =
            ST0.criacao?.vantagens
            ??
            dados.vantagens;

    }

    const foco =
        document.getElementById(
            "pontosFocos"
        );

    if(foco){

        foco.textContent =
            ST0.criacao?.focos
            ??
            dados.foco;

    }

    console.log(
        "[ST0] Patente:",
        dados
    );

}

window.atualizarPainelPatente =
    atualizarPainelPatente;
//==================================================
// BOTÃO PROMOVER
//==================================================

function atualizarBotaoPromover(){

    const botao =
        document.getElementById(
            "btnPromoverPatente"
        );


    if(!botao)
        return;



    const proxima =
        getProximaPatente();



    if(!proxima){

        botao.disabled = true;

        botao.textContent =
            "PATENTE MÁXIMA";

        return;

    }



    botao.disabled = false;


    botao.textContent =
        "PROMOVER: " +
        proxima.nome;

}

//==================================================
// LIGA EVENTO DO BOTÃO
//==================================================

function iniciarBotaoPatente(){

    const botao =
        document.getElementById(
            "btnPromoverPatente"
        );


    if(!botao)
        return;



    botao.onclick =
    ()=>{

        promoverPatente();

    };


}

//==================================================
// INTERFACE COMPLETA
//==================================================
function atualizarInterfacePatente(){

    const el =
    document.getElementById(
        "patenteAtual"
    );


    if(!el)
        return;



    const dados =
    getDadosPatente(
        ST0.agente?.patente
    );



    el.innerHTML =
    dados.nome;



    console.log(
        "[ST0] Interface patente:",
        dados.nome
    );

}

//==================================================
// INICIALIZAÇÃO FINAL
//==================================================
function iniciarPatente(){

    ST0.agente ??= {};

    ST0.agente.patente =
        normalizarPatente(
            ST0.agente.patente
        );

    atualizarPainelPatente();

    atualizarInterfacePatente();

    sincronizarRecursosPatente();

    iniciarBotaoPatente();

}


//==================================================
// EXPORT
//==================================================

window.atualizarPainelPatente =
atualizarPainelPatente;


window.atualizarBotaoPromover =
atualizarBotaoPromover;


window.atualizarInterfacePatente =
atualizarInterfacePatente;


window.iniciarBotaoPatente =
iniciarBotaoPatente;


window.iniciarPatente =
iniciarPatente;



//==================================================
// FIM BLOCO 6
//==================================================