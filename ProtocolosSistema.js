// ==================================================
// ST0 - PROTOCOLOS SISTEMA
// BLOCO 1
// Estado • Matrizes • Estrutura • Patente
// ==================================================
console.log("1 - Inicio ProtocolosSistema");

window.ST0 ??= {};


// ==================================================
// ESTADO BASE
// ==================================================

ST0.protocolos ??= {


    // MATRIZ OPERACIONAL
    matriz: "estavel",


    // CATEGORIA DA MATRIZ ESPECIALIZADA
    categoriaMatriz: "",


    matrizSecundaria: false,


    // RECURSOS

    ppAtual: 10,

    ppMax: 10,


    focoAtual: 4,

    focoMax: 4,



    // PROTOCOLOS

    comprados: [],

    ativos: [],


    graus: {},



    // BÔNUS SISTEMA

    bonus: {

        carga: 0,

        dano: 0,

        defesa: 0,

        movimento: 0,

        resistencia: 0,

        aparar: 0

    }


};



// ==================================================
// ALTERAR MATRIZ OPERACIONAL
// ==================================================
function alterarMatriz(valor){

    garantirProtocolos();


    if(protocolosConfirmados()){

        alert(
            "A configuração dos Protocolos já foi confirmada."
        );

        bloquearConfiguracaoProtocolos?.();

        return;

    }


    ST0.protocolos.matriz =
        valor;


    ST0.agente ??= {};

    ST0.agente.matrizProtocolo =
        valor;



    sincronizarRecursosPatente?.();

    atualizarProtocolosUI?.();

    salvarProtocolos?.();



    console.log(
        "[ST0] Matriz operacional:",
        valor
    );

}


window.alterarMatriz =
    alterarMatriz;



// ==================================================
// ALTERAR CATEGORIA ESPECIALIZADA
// ==================================================

function alterarEscolaEspecializada(valor){

    garantirProtocolos();


    if(protocolosConfirmados()){

        alert(
            "A configuração dos Protocolos já foi confirmada."
        );

        bloquearConfiguracaoProtocolos?.();

        return;

    }


    ST0.protocolos.categoriaEspecializada =
        valor;



    ST0.agente ??= {};

    ST0.agente.categoriaEspecializada =
        valor;



    atualizarProtocolosUI?.();

    salvarProtocolos?.();



    console.log(
        "[ST0] Categoria especializada:",
        valor
    );

}
window.alterarEscolaEspecializada =
    alterarEscolaEspecializada;
// ==================================================
// NORMALIZAR MATRIZ
// ==================================================

function normalizarMatriz(valor) {


    if (!valor)
        return "estavel";



    const mapa = {


        "estavel":
            "estavel",

        "Estavel":
            "estavel",


        "especializada":
            "especializada",

        "Especializada":
            "especializada",


        "instavel":
            "instavel",

        "Instavel":
            "instavel",


        "anomalia":
            "anomalia",

        "Anomalia":
            "anomalia"


    };



    return mapa[valor] ?? "estavel";


}


window.normalizarMatriz =
    normalizarMatriz;




// ==================================================
// REGRAS DAS MATRIZES
// ==================================================

const REGRAS_MATRIZES = {

    estavel:{

        nome:"Estável",

        bonusFoco:0,

        limiteProtocolos:3,

        reducaoPPCategoria:0,

        aumentoPPOtrasCategorias:0,

        bonusEfeito:0,

        bonusRastro:0

    },


    especializada:{

        nome:"Especializada",

        bonusFoco:1,

        limiteProtocolos:4,

        reducaoPPCategoria:2,

        aumentoPPOtrasCategorias:1,

        bonusEfeito:0,

        bonusRastro:0

    },


    instavel:{

        nome:"Instável",

        bonusFoco:2,

        limiteProtocolos:5,

        reducaoPPCategoria:0,

        aumentoPPOtrasCategorias:0,

        bonusEfeito:1,

        bonusRastro:0

    },


    anomalia:{

        nome:"Anomalia",

        bonusFoco:3,

        limiteProtocolos:6,

        reducaoPPCategoria:2,

        aumentoPPOtrasCategorias:0,

        categoria:"anomalia",

        bonusEfeito:1,

        bonusRastro:2

    }

};

window.REGRAS_MATRIZES =
    REGRAS_MATRIZES;



// ==================================================
// SINCRONIZAR RECURSOS DERIVADOS
// PP + FOCO
// ==================================================

function sincronizarRecursosPatente() {

    garantirProtocolos();


    // =========================
    // PP
    // =========================

    const novoPPMax =
        calcularPPMax();



    ST0.protocolos.ppMax =
        novoPPMax;



    ST0.protocolos.ppAtual =

        Math.min(

            ST0.protocolos.ppAtual,

            novoPPMax

        );





    // =========================
    // FOCO
    // =========================

    const focoAntigo =
        ST0.protocolos.focoMax;



    const novoFoco =
        calcularMaxFoco();



    ST0.protocolos.focoMax =
        novoFoco;



    ST0.protocolos.focoAtual +=

        novoFoco - focoAntigo;




    ST0.protocolos.focoAtual =

        Math.max(

            0,

            Math.min(

                ST0.protocolos.focoAtual,

                novoFoco

            )

        );






    atualizarPainelProtocolos?.();

    atualizarFocoUI?.();



    return ST0.protocolos;

}



window.sincronizarRecursosPatente =
    sincronizarRecursosPatente;
// ==================================================
// GARANTIR ESTRUTURA
// ==================================================

function garantirProtocolos() {



    ST0.protocolos ??= {};



    ST0.protocolos.matriz ??=
        "estavel";



    ST0.protocolos.categoriaMatriz ??=
        "";



    ST0.protocolos.matrizSecundaria ??=
        false;



    ST0.protocolos.ppAtual ??=
        10;


    ST0.protocolos.ppMax ??=
        10;



    ST0.protocolos.focoAtual ??=
        4;


    ST0.protocolos.focoMax ??=
        4;



    ST0.protocolos.comprados ??=
        [];



    ST0.protocolos.ativos ??=
        [];



    ST0.protocolos.graus ??=
        {};




    ST0.protocolos.bonus ??=
    {


        carga: 0,

        dano: 0,

        defesa: 0,

        movimento: 0,

        resistencia: 0,

        aparar: 0


    };
    ST0.protocolos.bonus ??= {

        bonusCarga: 0,

        bonusAparar: 0,

        bonusResistencia: 0,

        bonusMovimento: 0,

        bonusCorrida: 0

    };


    // LIMPEZA DE SISTEMA ANTIGO

    delete ST0.protocolos.escola;

    delete ST0.protocolos.escolaEspecializada;

    delete ST0.protocolos.secundaria;



    return ST0.protocolos;


}



window.garantirProtocolos =
    garantirProtocolos;





// ==================================================
// ESTADO DOS GRAUS
// ==================================================
function ensureProtocoloState(id) {

    const protocolos = garantirProtocolos();

    if (!id) {

        return {

            comprados: [false, false, false, false],

            ativos: [false, false, false, false],

            desbloqueados: [false, false, false, false],

            grauSelecionado: 0

        };

    }

    protocolos.graus[id] ??= {

        comprados: [false, false, false, false],

        ativos: [false, false, false, false],

        desbloqueados: [false, false, false, false],

        grauSelecionado: 0

    };

    const estado = protocolos.graus[id];

    estado.comprados ??= [false, false, false, false];
    estado.ativos ??= [false, false, false, false];
    estado.desbloqueados ??= [false, false, false, false];

    if (typeof estado.grauSelecionado !== "number")
        estado.grauSelecionado = 0;

    while (estado.comprados.length < 4)
        estado.comprados.push(false);

    while (estado.ativos.length < 4)
        estado.ativos.push(false);

    while (estado.desbloqueados.length < 4)
        estado.desbloqueados.push(false);

    estado.comprados = estado.comprados.slice(0, 4);
    estado.ativos = estado.ativos.slice(0, 4);
    estado.desbloqueados = estado.desbloqueados.slice(0, 4);

    estado.grauSelecionado = Math.max(
        0,
        Math.min(
            estado.grauSelecionado,
            3
        )
    );

    return estado;

}


window.ensureProtocoloState =
    ensureProtocoloState;





// ==================================================
// PATENTE
// ==================================================


function normalizarPatente(nome) {


    return (

        nome ??

        "novato"

    )

        .toLowerCase()

        .normalize("NFD")

        .replace(
            /[\u0300-\u036f]/g,
            ""
        )

        .trim();


}


window.normalizarPatente =
    normalizarPatente;


function getBonusPatente() {


    const patente =
        normalizarPatente(
            ST0.agente?.patente
        );



    const bonus = {


        novato: 0,


        experiente: 2,


        operativo: 4,


        veterano: 6,


        elite: 8,


        lendario: 10


    };



    return bonus[patente] ?? 0;


}


window.getBonusPatente =
    getBonusPatente;
// ==================================================
// ST0 - PROTOCOLOS SISTEMA
// BLOCO 2
// PP • FOCO • LIMITES • CUSTOS
// ==================================================


// ==================================================
// CALCULAR PP MÁXIMO
// ==================================================
function calcularPPMax(){


    garantirProtocolos();

    garantirSistemaModificacoes();


    const matriz=
    normalizarMatriz(
        ST0.protocolos.matriz
    );


    ST0.protocolos.matriz=
    matriz;


    const regra=
    REGRAS_MATRIZES[matriz];


    return(

        10

        +

        getBonusPatente()

        +

        (regra?.bonusPP ?? 0)

        +

        obterBonusModificacao(
            "bonusPP"
        )

    );

}

window.calcularPPMax =
    calcularPPMax;


// ==================================================
// CUSTO PP DE ATIVAÇÃO
// ==================================================
function calcularPP(proto){


    if(!proto)
        return 0;


    garantirProtocolos();

    garantirSistemaModificacoes();


    let custo=
    Number(
        proto.pp ?? 1
    );


    /*==================================================
    GRAUS ATIVOS
    ==================================================*/

    const estado=
    ensureProtocoloState(
        proto.id
    );


    const grausAtivos=
    estado.ativos
    .filter(Boolean)
    .length;


    custo+=
    grausAtivos;

/*==================================================
MATRIZ ESPECIALIZADA
==================================================*/

if(

    ST0.protocolos.matriz ===

    "especializada"

){
const categoriaMatriz =

    ST0.protocolos
    ?.categoriaEspecializada
    ?.toLowerCase();



    const categoriaProtocolo =

    proto.categoria
    ?.toLowerCase();



    if(

        categoriaMatriz

        &&

        categoriaProtocolo

        &&

        categoriaMatriz===categoriaProtocolo

    ){

        custo-=

        REGRAS_MATRIZES
        .especializada
        .reducaoPPCategoria;

    }

}

    /*==================================================
    MODIFICAÇÕES
    ==================================================*/

    custo-=

    obterBonusModificacao(
        "reducaoPP"
    );


    return Math.max(
        1,
        custo
    );

}


window.calcularPP=
calcularPP;


/*==================================================
RECALCULAR PP
==================================================*/

function recalcularPP(){


    garantirProtocolos();

    garantirSistemaModificacoes();


    const max=
    calcularPPMax();


    ST0.protocolos.ppMax=
    max;


    ST0.protocolos.ppAtual=

    Math.min(

        ST0.protocolos.ppAtual,

        max

    );


    atualizarPainelProtocolos?.();

}

window.recalcularPP =
    recalcularPP;


// ==================================================
// LIMITE DE PROTOCOLOS
// ==================================================

function getLimiteProtocolos() {



    garantirProtocolos();



    const matriz =
        normalizarMatriz(
            ST0.protocolos.matriz
        );



    const regra =
        REGRAS_MATRIZES[matriz];



    const patente =
        normalizarPatente(
            ST0.agente?.patente
        );



    const bonusPatente = {


        novato: 0,


        experiente: 0,


        operativo: 1,


        veterano: 1,


        elite: 2,


        lendario: 2


    };



    return (

        (regra?.limiteProtocolos ?? 3)

        +

        (bonusPatente[patente] ?? 0)

    );



}


window.getLimiteProtocolos =
    getLimiteProtocolos;


// ==================================================
// CALCULAR FOCO MÁXIMO
// ==================================================

function calcularMaxFoco() {


    garantirProtocolos();



    const matriz =
        normalizarMatriz(
            ST0.protocolos.matriz
        );



    const regra =
        REGRAS_MATRIZES[matriz];



    return (

        4

        +

        getBonusPatente()

        +

        (regra?.bonusFoco ?? 0)

    );



}


window.calcularMaxFoco =
    calcularMaxFoco;

// ==================================================
// RECALCULAR FOCO
// ==================================================

function recalcularFoco() {


    garantirProtocolos();



    const antigo =
        ST0.protocolos.focoMax;



    const novo =
        calcularMaxFoco();



    ST0.protocolos.focoMax =
        novo;




    ST0.protocolos.focoAtual +=

        novo - antigo;




    ST0.protocolos.focoAtual =

        Math.max(

            0,

            Math.min(

                ST0.protocolos.focoAtual,

                novo

            )

        );



    atualizarFocoUI?.();



}

window.recalcularFoco =
    recalcularFoco;

// ==================================================
// GASTAR FOCO
// ==================================================

function gastarFoco(valor) {


    garantirProtocolos();



    if (

        ST0.protocolos.focoAtual < valor

    )

        return false;




    ST0.protocolos.focoAtual -= valor;



    atualizarFocoUI?.();

    atualizarPainelProtocolos?.();



    salvarProtocolos?.();



    return true;


}



window.gastarFoco =
    gastarFoco;

// ==================================================
// GANHAR FOCO
// ==================================================

function ganharFoco(valor = 1) {


    garantirProtocolos();



    ST0.protocolos.focoAtual =

        Math.min(

            ST0.protocolos.focoAtual + valor,

            ST0.protocolos.focoMax

        );



    atualizarFocoUI?.();

    atualizarPainelProtocolos?.();



    salvarProtocolos?.();


}



window.ganharFoco =
    ganharFoco;

// ==================================================
// RECUPERAR RECURSOS
// ==================================================

function recuperarFoco() {


    garantirProtocolos();


    ST0.protocolos.focoAtual =

        ST0.protocolos.focoMax;



    atualizarFocoUI?.();


    salvarProtocolos?.();


}



window.recuperarFoco =
    recuperarFoco;


function recuperarPP() {


    garantirProtocolos();



    ST0.protocolos.ppAtual =

        ST0.protocolos.ppMax;



    atualizarPainelProtocolos?.();


    salvarProtocolos?.();


}

window.recuperarPP =
    recuperarPP;
// ==================================================
// ST0 - PROTOCOLOS SISTEMA
// BLOCO 3
// Compra • Equipar • Ativar • Graus • Bônus
// ==================================================


// ==================================================
// CATÁLOGO
// ==================================================

function getProtocolos() {


    if (window.ST0_PROTOCOLOS)

        return window.ST0_PROTOCOLOS;



    console.warn(
        "[ST0] Catálogo de protocolos não encontrado."
    );


    return {};

}

window.getProtocolos =
    getProtocolos;


// ==================================================
// BUSCAR PROTOCOLO
// ==================================================

function buscarProtocolo(id) {



    if (!id)

        return null;



    const dados =
        getProtocolos();




    for (
        const categoria in dados
    ) {



        const lista =
            dados[categoria];



        if (!Array.isArray(lista))

            continue;




        const encontrado =

            lista.find(

                p => p.id === id

            );




        if (encontrado) {



            return {

                ...encontrado,

                categoria

            };

        }


    }



    console.warn(

        "[ST0] Protocolo não encontrado:",
        id

    );



    return null;


}



window.buscarProtocolo =
    buscarProtocolo;

// ==================================================
// CUSTO FOCO
// ==================================================

function calcularCustoFoco(proto) {



    const custos = {


        assalto: 2,

        defesa: 2,

        mobilidade: 3,

        controle: 3,

        evoulucao: 3,

        infiltracao: 3,

        tecnologia: 4,

        mentais: 4,

        anomalias: 6


    };



    return (

        custos[

        proto?.categoria
            ?.toLowerCase()

        ]

        ??

        2

    );


}


window.calcularCustoFoco =
    calcularCustoFoco;

// ==================================================
// CUSTO DOS GRAUS
// ==================================================

function calcularCustoGrau(proto, index) {


    return index + 2;


}



window.calcularCustoGrau =
    calcularCustoGrau;
console.log("2 - Antes comprar");
// ==================================================
//             COMPRAR PROTOCOLO
// ==================================================

function comprarProtocolo(id) {

    const protocolo = buscarProtocolo(id);

    if (!protocolo)
        return false;

    const custo = calcularCustoFoco(protocolo);

    if (!gastarFoco(custo))
        return false;

    const ok = desbloquearProtocolo(
        id,
        "compra"
    );

    if (!ok)
        return false;

    atualizarBonusProtocolos?.();
    recalcularPeso?.();

    renderProtocolos?.();
    renderProtocolosComprados?.();
    renderProtocolosAtivos?.();

    atualizarPainelProtocolos?.();

    salvarProtocolos?.();

    return true;

}
// ==================================================
//             SELECIONAR GRAU
// ==================================================
function selecionarGrauProtocolo(id, indice) {

    console.log("CLICOU", indice);

    const estado = ensureProtocoloState(id);

    estado.grauSelecionado = indice;

    console.log("NOVO", estado.grauSelecionado);

    atualizarGrausProtocolo(id);

}
window.selecionarGrauProtocolo = selecionarGrauProtocolo;
window.comprarProtocolo =
    comprarProtocolo;
console.log("3 - Depois comprar", window.comprarProtocolo);
// ==================================================
//             DESBLOQUEAR PROTOCOLO
// ==================================================

function desbloquearProtocolo(id, origem = "compra") {

    garantirProtocolos();

    const protocolo = buscarProtocolo(id);

    if (!protocolo)
        return false;

    if (ST0.protocolos.comprados.includes(id))
        return false;

    ST0.protocolos.comprados.push(id);

    const estado = ensureProtocoloState(id);

    if (!Array.isArray(estado.comprados))
        estado.comprados = [];

    estado.comprados[0] = true;
    estado.grauSelecionado = 0;
    estado.origem = origem;

    salvarProtocolos?.();

    renderProtocolos?.();

    atualizarPainelProtocolos?.();

    return true;

}
// ==================================================
//             FILTRAR TECNICAS
// ==================================================
function filtrarTecnicas(id, grau, botao) {

    const card = document.getElementById(`proto-${id}`);
    if (!card) return;

    card.querySelectorAll(".proto-tech-filter-btn")
        .forEach(b => b.classList.remove("ativo"));

    botao.classList.add("ativo");

    card.querySelectorAll(".proto-tech-group")
        .forEach(grupo => {

            grupo.style.display =
                grau === 0 || Number(grupo.dataset.grau) === grau
                    ? "flex"
                    : "none";

        });

}
// ==================================================
// COMPRAR GRAU
// ==================================================
function comprarGrauProtocolo(id, index, custo) {

    const estado = ensureProtocoloState(id);

    if (estado.comprados[index]) return false;

    if (index > 0 && !estado.comprados[index - 1]) {
        alert("Você precisa desbloquear o grau anterior primeiro.");
        return false;
    }

    if (!gastarFoco(custo)) return false;

    estado.comprados[index] = true;

    const protocolo = buscarProtocolo(id);

    const totalGraus = protocolo?.graus?.length ?? 0;

    estado.grauSelecionado =
        index < totalGraus - 1
            ? index + 1
            : index;

    salvarProtocolos?.();

    atualizarBonusProtocolos?.();
    recalcularPeso?.();


    renderProtocolosAtivos?.();

    atualizarPainelProtocolos?.();

    return true;

}

window.comprarGrauProtocolo =
    comprarGrauProtocolo;


// ==================================================
// EQUIPAR PROTOCOLO
// ==================================================
function equiparProtocolo(id) {

    garantirProtocolos();

    if (
        !ST0.protocolos.comprados.includes(id)
    )
        return;

    if (
        ST0.protocolos.ativos.includes(id)
    )
        return;

    if (
        ST0.protocolos.ativos.length >= getLimiteProtocolos()
    ) {

        alert("Limite de protocolos atingido.");
        return;

    }

    ST0.protocolos.ativos.push(id);

    atualizarBonusProtocolos();

    recalcularPeso?.();

    const card = document.getElementById(`proto-${id}`);

    if (card) {

        card.classList.add("ativo");

        const status = card.querySelector(".proto-status");
        if (status)
            status.textContent = "ONLINE";

        const footer = card.querySelector(".proto-footer");
        if (footer) {

            footer.innerHTML = `
            <button
            class="proto-btn conectar online"
            onclick="event.stopPropagation();equiparProtocolo('${id}')">

                ONLINE

            </button>

            <button
            class="proto-btn remover"
            onclick="event.stopPropagation();desequiparProtocolo('${id}')">

                REMOVER

            </button>
            `;

        }

        const tecnicas = card.querySelector('.proto-aba[data-aba="tecnicas"]');
        if (tecnicas)
            tecnicas.innerHTML = renderTecnicas(buscarProtocolo(id));

    }

    renderProtocolosAtivos?.();

    atualizarPainelProtocolos?.();

    salvarProtocolos?.();

}

window.equiparProtocolo = equiparProtocolo;
// ==================================================
// DESEQUIPAR
// ==================================================
function desequiparProtocolo(id) {

    garantirProtocolos();

    ST0.protocolos.ativos =
        ST0.protocolos.ativos.filter(
            p => p !== id
        );

    const estado =
        ensureProtocoloState(id);

    estado.ativos =
        estado.ativos.map(
            () => false
        );

    atualizarBonusProtocolos();

    recalcularPeso?.();

    const card = document.getElementById(`proto-${id}`);

    if (card) {

        card.classList.remove("ativo");

        const status = card.querySelector(".proto-status");
        if (status)
            status.textContent = "ARMAZENADO";

        const footer = card.querySelector(".proto-footer");
        if (footer) {

            footer.innerHTML = `
            <button
            class="proto-btn conectar"
            onclick="event.stopPropagation();equiparProtocolo('${id}')">

                CONECTAR

            </button>
            `;

        }

        const tecnicas = card.querySelector('.proto-aba[data-aba="tecnicas"]');
        if (tecnicas)
            tecnicas.innerHTML = renderTecnicas(buscarProtocolo(id));

    }

    renderProtocolosAtivos?.();

    atualizarPainelProtocolos?.();

    salvarProtocolos?.();

}


window.desequiparProtocolo =
    desequiparProtocolo;


// ==================================================
// ATIVAR PROTOCOLO
// ==================================================
function ativarProtocolo(id){

    garantirProtocolos();


    const p =
        ST0.protocolos;


    if(!p.ativos.includes(id))
        return;


    const protocolo =
        buscarProtocolo(id);


    if(!protocolo)
        return;


    let custo =
        calcularPP(protocolo);



    const matriz =
        normalizarMatriz(
            p.matriz
        );


    const regras =
        REGRAS_MATRIZES[matriz];



    if(regras){

        // MATRIZ ESPECIALIZADA

        if(matriz === "especializada"){

            const escolaEspecializada =
                ST0.agente?.escolaEspecializada;


            if(
                protocolo.categoria ===
                escolaEspecializada
            ){

                custo -=
                    regras.reducaoPPCategoria ?? 0;

            }else{

                custo +=
                    regras.aumentoPPOtrasCategorias ?? 0;

            }

        }


        // MATRIZ ANÔMALA

        if(matriz === "anomalia"){

            if(
                protocolo.categoria ===
                (regras.categoria ?? "anomalia")
            ){

                custo -=
                    regras.reducaoPPCategoria ?? 0;

            }

        }

    }



    custo = Math.max(
        0,
        custo
    );



    if(p.ppAtual < custo){

        alert(
            "PP insuficiente."
        );

        return;

    }



    p.ppAtual -= custo;



    registrarAtivacao?.(id);



    atualizarBonusProtocolos();



    atualizarPainelProtocolos?.();



    salvarProtocolos?.();

}


window.ativarProtocolo =
    ativarProtocolo;







// ==================================================
// REGISTRAR ATIVAÇÃO
// ==================================================

function registrarAtivacao(id) {


    ST0.protocolos.historico ??= [];



    const protocolo =

        buscarProtocolo(id);




    ST0.protocolos.historico.push({

        id,

        nome:
            protocolo?.nome ??
            "DESCONHECIDO",

        acao:
            "ATIVAÇÃO",

        data:
            new Date()
                .toLocaleString("pt-BR")

    });



}



window.registrarAtivacao =
    registrarAtivacao;








// ==================================================
// TOGGLE GRAU
// ==================================================

function toggleGrau(

    id,

    index,

    ativo

) {



    const estado =

        ensureProtocoloState(id);




    if (

        !estado.comprados[index]

    )

        return;




    estado.ativos[index] =
        ativo;




    atualizarBonusProtocolos();



    recalcularPeso?.();



    renderProtocolosComprados?.();

    renderProtocolosAtivos?.();



    salvarProtocolos?.();


}

function toggleGrau(body, btn) {
    const grade = body.closest(".proto-grade");
    const aberto = grade.classList.toggle("aberto");
    body.style.display = aberto ? "flex" : "none";
    btn.textContent = aberto ? "⌃" : "⌄";
}

window.toggleGrau =
    toggleGrau;

window.obterBonusProtocolo = function (chave) {

    return Number(

        ST0.protocolos
            ?.bonus
        ?.[chave]

        ?? 0

    );

};
// ==================================================
// ATUALIZAR BÔNUS
// ==================================================
function atualizarBonusProtocolos() {

    garantirProtocolos();
    garantirEfeitos();

    ST0.efeitos.protocolos = {
        tipo: "Protocolos",
        fonte: "Protocolos",
        _fontes: {}
    };

    ST0.protocolos.bonus = {};

    function aplicarBonusNumericos(grau) {

        for (const [chave, valor] of Object.entries(grau)) {

            if (!chave.startsWith("bonus"))
                continue;

            if (chave === "bonus")
                continue;

            ST0.protocolos.bonus[chave] =
                (ST0.protocolos.bonus[chave] ?? 0) + Number(valor);

        }

    }

    for (const id of ST0.protocolos.ativos) {

        const protocolo = buscarProtocolo(id);

        if (!protocolo)
            continue;

        const estado = ensureProtocoloState(id);

        const modo =
            protocolo.modoBonus ?? "substituir";

        //==================================
        // ACUMULATIVO
        //==================================

        if (modo === "acumulativo") {

            protocolo.graus?.forEach((grau, index) => {

                if (!estado.comprados[index])
                    return;

                aplicarBonusNumericos(grau);

                if (grau.bonus) {

                    mesclarEfeitos(

                        ST0.efeitos.protocolos,

                        {
                            tipo: "Protocolo",
                            fonte: protocolo.nome,
                            bonus: structuredClone(grau.bonus)
                        }

                    );

                }

            });

            continue;

        }

        //==================================
        // SUBSTITUIR
        //==================================

        let grauAtivo = null;

        for (let i = protocolo.graus.length - 1; i >= 0; i--) {

            if (estado.comprados[i]) {

                grauAtivo =
                    protocolo.graus[i];

                break;

            }

        }

        if (!grauAtivo)
            continue;

        aplicarBonusNumericos(grauAtivo);

        if (grauAtivo.bonus) {

            mesclarEfeitos(

                ST0.efeitos.protocolos,

                {
                    tipo: "Protocolo",
                    fonte: protocolo.nome,
                    bonus: structuredClone(grauAtivo.bonus)
                }

            );

        }

    }

    calcularEfeitosFinais?.();

    atualizarPesoUI?.();

    return ST0.protocolos.bonus;

}

window.atualizarBonusProtocolos = atualizarBonusProtocolos;


// ==================================================
// CALCULAR BÔNUS CARGA
// ==================================================

function calcularBonusCargaProtocolos() {


    garantirProtocolos();



    return (

        ST0.protocolos
            .bonus
            ?.carga

        ??

        0

    );


}



window.calcularBonusCargaProtocolos =
    calcularBonusCargaProtocolos;
// ==================================================
// ST0 - PROTOCOLOS SISTEMA
// BLOCO 4
// Save • Load • Migração • Inicialização
// ==================================================




// ==================================================
// SALVAR PROTOCOLOS
// ==================================================

window.salvarProtocolos = function () {


    garantirProtocolos();



    localStorage.setItem(

        "ST0_PROTOCOLOS",

        JSON.stringify(
            ST0.protocolos
        )

    );



    console.log(

        "[ST0] Protocolos salvos.",

        ST0.protocolos

    );



    return true;


};







// ==================================================
// MIGRAÇÃO DE DADOS ANTIGOS
// ==================================================

function migrarProtocolosAntigos() {



    garantirProtocolos();




    const protocolos =
        ST0.protocolos;





    // -----------------------------
    // ESCOLA ANTIGA
    // -----------------------------


    if (

        protocolos.escolaEspecializada

        &&

        !protocolos.categoriaMatriz

    ) {



        protocolos.categoriaMatriz =

            protocolos.escolaEspecializada;



    }






    if (

        protocolos.escola

        &&

        !protocolos.categoriaMatriz

    ) {



        protocolos.categoriaMatriz =

            protocolos.escola;



    }






    // -----------------------------
    // NORMALIZAR MATRIZ
    // -----------------------------


    protocolos.matriz =

        normalizarMatriz(
            protocolos.matriz
        );







    // -----------------------------
    // LIMPAR LEGADO
    // -----------------------------


    delete protocolos.escola;

    delete protocolos.escolaEspecializada;

    delete protocolos.secundaria;





    return protocolos;


}



window.migrarProtocolosAntigos =
    migrarProtocolosAntigos;








// ==================================================
// CARREGAR PROTOCOLOS
// ==================================================

window.carregarProtocolos = function () {



    const save =

        localStorage.getItem(
            "ST0_PROTOCOLOS"
        );





    garantirProtocolos();





    if (!save) {



        console.log(

            "[ST0] Nenhum protocolo salvo."

        );



        return false;


    }







    try {



        const dados =

            JSON.parse(save);






        ST0.protocolos = {


            ...ST0.protocolos,

            ...dados,



            bonus: {

                ...ST0.protocolos.bonus,

                ...(dados.bonus ?? {})

            },



            graus: {

                ...ST0.protocolos.graus,

                ...(dados.graus ?? {})

            }


        };







        garantirProtocolos();



        migrarProtocolosAntigos();







        sincronizarRecursosPatente();



        atualizarBonusProtocolos();



        recalcularPeso?.();



        atualizarPesoUI?.();



        atualizarPainelProtocolos?.();



        sincronizarProtocolosUI?.();







        console.log(

            "[ST0] Protocolos carregados.",

            ST0.protocolos

        );






        return true;



    }

    catch (e) {



        console.error(

            "[ST0] Erro ao carregar protocolos:",

            e

        );



        return false;


    }


};








// ==================================================
// RESETAR PROTOCOLOS
// ==================================================

function resetarProtocolos() {



    ST0.protocolos = {


        matriz: "estavel",


        categoriaMatriz: "",


        matrizSecundaria: false,



        ppAtual: 10,

        ppMax: 10,



        focoAtual: 4,

        focoMax: 4,



        comprados: [],


        ativos: [],



        graus: {},



        bonus: {


            carga: 0,

            dano: 0,

            defesa: 0,

            movimento: 0,

            resistencia: 0,

            aparar: 0


        }


    };




    salvarProtocolos();



    sincronizarProtocolosUI?.();



}



window.resetarProtocolos =
    resetarProtocolos;








// ==================================================
// INICIALIZAÇÃO DO SISTEMA
// ==================================================

function initProtocolosSistema() {



    garantirProtocolos();



    migrarProtocolosAntigos();



    recalcularPP();



    recalcularFoco();



    sincronizarRecursosPatente();



    atualizarBonusProtocolos();



}



window.initProtocolosSistema =
    initProtocolosSistema;

console.log("4 - Fim ProtocolosSistema");


/* ==================================================
   ST0 - PROTOCOLOS PATCH v2
   Graus = nível | Técnicas = uso
================================================== */

function ensureProtocoloState(id) {

    const protocolos = garantirProtocolos();

    const vazio = {
        comprados: [false, false, false, false],
        ativos: [],
        desbloqueados: [false, false, false, false],
        grauSelecionado: 0,
        origem: "compra"
    };

    if (!id) return structuredClone(vazio);

    protocolos.graus ??= {};
    protocolos.graus[id] ??= structuredClone(vazio);

    const estado = protocolos.graus[id];
    const protocolo = buscarProtocolo(id);

    const totalGraus = Math.max(
        4,
        Array.isArray(protocolo?.graus)
            ? protocolo.graus.length
            : 0
    );

    const totalTecnicas = Array.isArray(protocolo?.tecnicas)
        ? protocolo.tecnicas.length
        : 0;

    estado.comprados ??= [];
    estado.desbloqueados ??= [];
    estado.ativos ??= [];

    while (estado.comprados.length < totalGraus)
        estado.comprados.push(false);

    while (estado.desbloqueados.length < totalGraus)
        estado.desbloqueados.push(false);

    while (estado.ativos.length < totalTecnicas)
        estado.ativos.push(false);

    estado.comprados = estado.comprados.slice(0, totalGraus);
    estado.desbloqueados = estado.desbloqueados.slice(0, totalGraus);
    estado.ativos = estado.ativos.slice(0, totalTecnicas);

    estado.ativos = estado.ativos.map(Boolean);

    if (typeof estado.grauSelecionado !== "number")
        estado.grauSelecionado = 0;

    estado.grauSelecionado = Math.max(
        0,
        Math.min(estado.grauSelecionado, totalGraus - 1)
    );

    return estado;

}

window.ensureProtocoloState = ensureProtocoloState;

function calcularPP(proto) {

    if (!proto)
        return 0;


    garantirProtocolos();


    let custo =
        Number(proto.pp ?? 1);



    const estado =
        ensureProtocoloState(
            proto.id
        );


    const tecnicas =
        Array.isArray(proto.tecnicas)

            ?

            proto.tecnicas

            :

            [];



    tecnicas.forEach((tech, index) => {


        if (estado.ativos?.[index]) {


            custo +=
                Number(
                    tech.pp ?? 1
                );


        }


    });


/*================================
MATRIZ ESPECIALIZADA
=================================*/

if (
    ST0.protocolos.matriz === "especializada"
) {


    const categoriaMatriz =

        ST0.protocolos.categoriaEspecializada
            ?.toLowerCase();



    const categoriaProtocolo =

        proto.categoria
            ?.toLowerCase();



    if (

        categoriaMatriz &&

        categoriaProtocolo &&

        categoriaMatriz === categoriaProtocolo

    ) {


        custo -= Number(

            REGRAS_MATRIZES
                .especializada
                .reducaoPPCategoria ?? 0

        );


    }

}


    /*================================
    MODIFICAÇÕES NEURAIS
    =================================*/


    const reducaoPP =
        obterBonusModificacao(
            "custoProtocolos"
        );



    if (reducaoPP) {

        custo += reducaoPP;

    }



    return Math.max(
        1,
        custo
    );

}

function obterBonusModificacao(tipo){

    garantirSistemaModificacoes();


    let valor=0;


    Object.values(
        ST0.modificacoes.instaladas
    ).forEach(instalada=>{

        if(!instalada)
            return;


        const id=

        typeof instalada==="object"

        ?

        instalada.id

        :

        instalada;


        if(!id)
            return;


        const mod=
        buscarModificacao(id);


        if(!mod)
            return;


        const bonus=

        Number(
            mod.bonus?.[tipo] ?? 0
        );


        const alteracao=

        Number(
            mod.alteracoes?.[tipo] ?? 0
        );


        valor+=
        bonus+
        alteracao;

    });


    return valor;

}


window.calcularPP = calcularPP;




function comprarGrauProtocolo(id, index, custo) {

    const estado = ensureProtocoloState(id);

    if (estado.desbloqueados[index])
        return false;

    if (index > 0 && !estado.comprados[index - 1]) {
        alert("Você precisa desbloquear o nível anterior primeiro.");
        return false;
    }

    if (!gastarFoco(custo))
        return false;

    estado.desbloqueados[index] = true;
    estado.comprados[index] = true;

    const protocolo = buscarProtocolo(id);

    atualizarBonusProtocolos?.();
    renderProtocolosAtivos?.();
    atualizarPainelProtocolos?.();

    const card = document.getElementById(`proto-${id}`);
    if (card && protocolo) {
        const abaGraus = card.querySelector(".proto-aba-graus");
        if (abaGraus)
            abaGraus.innerHTML = renderGraus?.(protocolo) ?? abaGraus.innerHTML;

        const abaTecnicas = card.querySelector(".proto-aba-tecnicas");
        if (abaTecnicas)
            abaTecnicas.innerHTML = renderTecnicas?.(protocolo) ?? abaTecnicas.innerHTML;
    }

    salvarProtocolos?.();
    atualizarCardProtocolo?.(id);

    return true;

}


function atualizarGrausProtocolo(id) {

    const card = document.getElementById(`proto-${id}`);
    if (!card) return;

    const protocolo = buscarProtocolo(id);
    if (!protocolo) return;

    const aba = card.querySelector(".proto-aba-graus");
    if (!aba) return;

    aba.innerHTML = renderGraus(protocolo);

}


window.comprarGrauProtocolo = comprarGrauProtocolo;
// ==================================================
// TOGGLE TÉCNICA
// ==================================================
function toggleTecnicaProtocolo(id, index, ativo, botao) {

    garantirProtocolos();


    const protocolo =
        buscarProtocolo(id);

    if (!protocolo)
        return false;



    const tecnica =
        protocolo.tecnicas?.[index];

    if (!tecnica)
        return false;



    const grauRequerido =
        Number(
            tecnica.grau ?? 1
        );



    const estado =
        ensureProtocoloState(id);



    if (!ST0.protocolos.ativos?.includes(id)) {

        alert(
            "Equipe o protocolo primeiro."
        );

        return false;

    }



    if (!estado.comprados[grauRequerido - 1]) {

        alert(
            "Desbloqueie o nível necessário primeiro."
        );

        return false;

    }



    while(
        estado.ativos.length <= index
    ){

        estado.ativos.push(false);

    }



    if(typeof ativo === "boolean"){

        estado.ativos[index] = ativo;

    }else{

        estado.ativos[index] =
            !estado.ativos[index];

    }



    if(botao){

        const ativoAtual =
            estado.ativos[index];


        botao.classList.toggle(
            "ativo",
            ativoAtual
        );


        botao.textContent =
            ativoAtual
            ? "DESATIVAR"
            : "ATIVAR";

    }



    atualizarBonusProtocolos?.();


    renderProtocolosAtivos?.();


    atualizarPainelProtocolos?.();


    salvarProtocolos?.();



    return true;

}
window.toggleTecnicaProtocolo = toggleTecnicaProtocolo;

// ==================================================
// TOGGLE GRAU
// ==================================================
function toggleGrau(id, index, ativo) {
    return toggleTecnicaProtocolo(id, index, ativo);
}

window.toggleGrau = toggleGrau;


function ativarProtocolo(id) {

    garantirProtocolos();

    const p = ST0.protocolos;

    if (!p.ativos.includes(id))
        return;

    const protocolo = buscarProtocolo(id);
    if (!protocolo)
        return;

    const custo = calcularPP(protocolo);

    if (p.ppAtual < custo)
        return alert("PP insuficiente.");

    p.ppAtual -= custo;

    registrarAtivacao?.(id);

    atualizarBonusProtocolos?.();
    atualizarPainelProtocolos?.();
    salvarProtocolos?.();

}

window.ativarProtocolo = ativarProtocolo;

// ==================================================
// FIM DO BLOCO 4
// ==================================================
function confirmarConfiguracaoProtocolos(){

    if(protocolosConfirmados())
        return;


    mostrarConfirmacao(

        "CONFIRMAR MATRIZ",

        `
        Após confirmar a configuração dos Protocolos não será mais possível alterar:<br><br>

        • Matriz do Protocolo<br>
        • Escola Especializada<br><br>

        Deseja confirmar esta configuração?
        `,

        finalizarConfirmacaoProtocolos

    );

}



function protocolosConfirmados(){

    garantirProtocolos();

    return (
        ST0.protocolos
        .configuracaoConfirmada === true
    );

}

function finalizarConfirmacaoProtocolos(){

    garantirProtocolos();


    ST0.protocolos.configuracaoConfirmada =
        true;



    bloquearConfiguracaoProtocolos?.();



    const botao =
        document.querySelector(
            ".confirmar-btn"
        );


    if(botao)
        botao.remove();



    salvarProtocolos?.();



    atualizarProtocolosUI?.();



    mostrarPopupST0(
        "Configuração de Protocolos confirmada."
    );

}

function bloquearConfiguracaoProtocolos(){

    const painel =
        document.querySelector(
            ".painel-matriz"
        );


    if(!painel)
        return;


    painel.classList.add(
        "bloqueado"
    );


    painel
    .querySelectorAll(
        ".st0-dropdown"
    )
    .forEach(drop=>{

        drop.style.pointerEvents =
            "none";

    });

}