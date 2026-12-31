//==================================================
// ST0 • COMPLICAÇÕES
// BLOCO 1A • CONFIGURAÇÃO + ESTADO + UTILITÁRIOS
//==================================================

//========================
// CONFIGURAÇÃO
//========================

const CONFIG_COMPLICACOES = {

    limiteInicial: 4

};

//========================
// ESTADO DA ABA
//========================

let abaAtualComplicacao = "fisicas";

//========================
// GARANTE ESTRUTURA
//========================

function garantirEstruturaComplicacoes(){

    ST0 ??= {};

    ST0.criacao ??= {};

    ST0.criacao.complicacoes ??= {

        pontos: 0,

        escolhidas: [],

        adquiridas: []

    };

}

//========================
// TODAS AS COMPLICAÇÕES
//========================

function getTodasComplicacoes(){

    return Object.values(
        MAP_COMPLICACOES
    ).flat();

}

//========================
// BUSCAR COMPLICAÇÃO
//========================

function getComplicacao(id){

    return getTodasComplicacoes()
        .find(c => c.id === id);

}

//========================
// POSSUI COMPLICAÇÃO
//========================

function possuiComplicacao(id){

    garantirEstruturaComplicacoes();

    return ST0.criacao
        .complicacoes
        .escolhidas
        .includes(id);

}

//========================
// TOTAL DE PONTOS
//========================

function getPontosComplicacoes(){

    garantirEstruturaComplicacoes();

    return ST0.criacao
        .complicacoes
        .pontos;

}

//========================
// TOTAL ESCOLHIDAS
//========================

function getTotalComplicacoes(){

    garantirEstruturaComplicacoes();

    return ST0.criacao
        .complicacoes
        .escolhidas
        .length;

}

//========================
// LIMPAR TODAS
//========================

function limparComplicacoes(){

    garantirEstruturaComplicacoes();

    ST0.criacao.complicacoes = {

        pontos: 0,

        escolhidas: [],

        adquiridas: []

    };

    atualizarPontosComplicacoes();

    renderComplicacoes();

    window.salvarComplicacoes?.();

    salvarTudoST0?.();

}

//========================
// EXPORTAÇÃO
//========================

window.garantirEstruturaComplicacoes =
    garantirEstruturaComplicacoes;

window.getTodasComplicacoes =
    getTodasComplicacoes;

window.getComplicacao =
    getComplicacao;

window.possuiComplicacao =
    possuiComplicacao;

window.getPontosComplicacoes =
    getPontosComplicacoes;

window.getTotalComplicacoes =
    getTotalComplicacoes;

window.limparComplicacoes =
    limparComplicacoes;

//==================================================
// FIM BLOCO 1A
//==================================================
//==================================================
// ST0 • COMPLICAÇÕES
// BLOCO 1B • RENDER + ABAS
//==================================================

//========================
// RENDER PRINCIPAL
//========================

function renderComplicacoes(){

    garantirEstruturaComplicacoes();

    const categorias = {

        fisicas:
            document.getElementById(
                "lista-complicacoes-fisicas"
            ),

        mentais:
            document.getElementById(
                "lista-complicacoes-mentais"
            ),

        sociais:
            document.getElementById(
                "lista-complicacoes-sociais"
            ),

        especiais:
            document.getElementById(
                "lista-complicacoes-especiais"
            ),

        compradas:
            document.getElementById(
                "lista-complicacoes-compradas"
            )

    };

    Object.values(categorias)
    .forEach(el=>{

        if(el){

            el.innerHTML="";

        }

    });

    const escolhidas =
        ST0.criacao
        .complicacoes
        .escolhidas;

    const todas =
        getTodasComplicacoes();

    //========================
    // ABA ESCOLHIDAS
    //========================

    if(
        abaAtualComplicacao ===
        "compradas"
    ){

        const container =
            categorias.compradas;

        if(!container)
            return;

        if(
            escolhidas.length===0
        ){

            container.innerHTML=`

                <div class="lista-vazia">

                    Nenhuma complicação escolhida.

                </div>

            `;

            return;

        }

        escolhidas.forEach(id=>{

            const complicacao =
                todas.find(
                    c=>c.id===id
                );

            if(
                complicacao
            ){

                container.appendChild(

                    criarCardComplicacao(
                        complicacao
                    )

                );

            }

        });

        return;

    }

    //========================
    // ABAS NORMAIS
    //========================

    const lista =
        MAP_COMPLICACOES[
            abaAtualComplicacao
        ];

    const container =
        categorias[
            abaAtualComplicacao
        ];

    if(
        !lista ||
        !container
    ){

        return;

    }

    lista

    .filter(c=>{

        return !

        escolhidas.includes(
            c.id
        );

    })

    .forEach(c=>{

        container.appendChild(

            criarCardComplicacao(c)

        );

    });

}

//========================
// TROCAR ABA
//========================

function trocarComplicacaoAba(aba){

    abaAtualComplicacao =
        aba;

    document

    .querySelectorAll(
        ".c-aba"
    )

    .forEach(el=>{

        el.classList.remove(
            "ativo"
        );

    });

    const painel =

        document.getElementById(

            "c-"+aba

        );

    if(
        painel
    ){

        painel.classList.add(
            "ativo"
        );

    }

    renderComplicacoes();

}

//========================
// EXPORTAÇÃO
//========================

window.renderComplicacoes =
    renderComplicacoes;

window.trocarComplicacaoAba =
    trocarComplicacaoAba;

//==================================================
// FIM BLOCO 1B
//==================================================
//==================================================
// ST0 • COMPLICAÇÕES
// BLOCO 2 • CARD + ESCOLHER + REMOVER
//==================================================

//========================
// CRIAR CARD
//========================

function criarCardComplicacao(c){

    garantirEstruturaComplicacoes();

    const card =
        document.createElement("div");

    card.className =
        "card-complicacao";

    const escolhida =
        ST0.criacao
        .complicacoes
        .escolhidas
        .includes(c.id);

    const podeEscolher =

        (

            ST0.criacao
            .complicacoes
            .pontos

            +

            c.pontos

        )

        <=

        CONFIG_COMPLICACOES
        .limiteInicial;

    //---------------------

    if(escolhida){

        card.classList.add(
            "comprada"
        );

    }

    if(
        !escolhida &&
        !podeEscolher
    ){

        card.classList.add(
            "bloqueada"
        );

    }

    //---------------------

    let textoBotao="";
    let disabled="";
    let aviso="";

    if(escolhida){

        textoBotao="REMOVER";

    }

    else{

        textoBotao="ESCOLHER";

        if(!podeEscolher){

            disabled="disabled";

            aviso=
                "Limite de pontos atingido.";

        }

    }

    //---------------------

    card.innerHTML=`

        <h4>

            ${c.nome}

        </h4>

        <p>

            ${c.desc}

        </p>

        <p>

            ${c.efeito}

        </p>
        <small>

            <b>CATEGORIA</b>

            <br>

            ${c.categoria}

        </small>

        <div class="custo">

            ${c.pontos} PT

        </div>

        ${

            aviso

            ?

            `

            <div class="bloqueio-vantagem">

                🔒 ${aviso}

            </div>

            `

            :

            ""

        }

        <button

            onclick="${

                escolhida

                ?

                `removerComplicacao('${c.id}')`

                :

                `escolherComplicacao('${c.id}')`

            }"

            ${disabled}

        >

            ${textoBotao}

        </button>

    `;

    return card;

}

//========================
// ESCOLHER
//========================

function escolherComplicacao(id){

    garantirEstruturaComplicacoes();

    const complicacao =
        getComplicacao(id);

    if(!complicacao)
        return;

    //---------------------

    if(

        ST0.criacao
        .complicacoes
        .escolhidas
        .includes(id)

    ){

        return;

    }

    //---------------------

    const novoTotal =

        ST0.criacao
        .complicacoes
        .pontos

        +

        complicacao.pontos;

    if(

        novoTotal >

        CONFIG_COMPLICACOES
        .limiteInicial

    ){

        console.warn(

            "[ST0] Limite de complicações atingido."

        );

        return;

    }

    //---------------------

    ST0.criacao
    .complicacoes
    .escolhidas
    .push(id);

    ST0.criacao
    .complicacoes
    .pontos

    =

    novoTotal;

    //---------------------

    atualizarPontosComplicacoes();

    renderComplicacoes();

    window.salvarComplicacoes?.();

    salvarTudoST0?.();

}

//========================
// REMOVER
//========================

function removerComplicacao(id){

    garantirEstruturaComplicacoes();

    const complicacao =
        getComplicacao(id);

    if(!complicacao)
        return;

    //---------------------

    ST0.criacao
    .complicacoes
    .escolhidas =

    ST0.criacao
    .complicacoes
    .escolhidas

    .filter(c=>c!==id);

    //---------------------

    ST0.criacao
    .complicacoes
    .pontos -=

        complicacao.pontos;

    if(

        ST0.criacao
        .complicacoes
        .pontos < 0

    ){

        ST0.criacao
        .complicacoes
        .pontos = 0;

    }

    //---------------------

    atualizarPontosComplicacoes();

    renderComplicacoes();

    window.salvarComplicacoes?.();

    salvarTudoST0?.();

}

//========================
// EXPORTAÇÃO
//========================

window.criarCardComplicacao =
    criarCardComplicacao;

window.escolherComplicacao =
    escolherComplicacao;

window.removerComplicacao =
    removerComplicacao;

//==================================================
// FIM BLOCO 2
//==================================================
//==================================================
// ST0 • COMPLICAÇÕES
// BLOCO 3 • PONTOS + SAVE + LOAD + INIT
//==================================================

//========================
// ATUALIZAR PONTOS
//========================

function atualizarPontosComplicacoes(){

    garantirEstruturaComplicacoes();

    const texto =

        ST0.criacao
        .complicacoes
        .pontos

        +

        " / "

        +

        CONFIG_COMPLICACOES
        .limiteInicial;

    const header =
        document.getElementById(
            "pontosComplicacoesTopo"
        );

    if(header){

        header.textContent =
            texto;

    }

}

//========================
// RECALCULAR
//========================

function recalcularPontosComplicacoes(){

    garantirEstruturaComplicacoes();

    let total = 0;

    ST0.criacao
    .complicacoes
    .escolhidas

    .forEach(id=>{

        const c =
            getComplicacao(id);

        if(c){

            total += c.pontos;

        }

    });

    ST0.criacao
    .complicacoes
    .pontos = total;

    atualizarPontosComplicacoes();

}

//========================
// INIT
//========================

function initComplicacoes(){

    garantirEstruturaComplicacoes();

    recalcularPontosComplicacoes();

    renderComplicacoes();

}

//========================
// SAVE
//========================

function salvarComplicacoes(){

    garantirEstruturaComplicacoes();

    salvarSistemaST0(

        ST0_SAVE_KEYS.complicacoes,

        {

            complicacoes:
                ST0.criacao.complicacoes

        }

    );

    console.log(

        "[ST0] Complicações salvas",

        ST0.criacao.complicacoes

    );

}

//========================
// LOAD
//========================

function carregarComplicacoes(){

    const save =

        carregarSistemaST0(

            ST0_SAVE_KEYS.complicacoes

        );

    if(!save)
        return;

    ST0.criacao ??= {};

    ST0.criacao.complicacoes =

        save.complicacoes

        ??

        {

            pontos: 0,

            escolhidas: [],

            adquiridas: []

        };

    recalcularPontosComplicacoes();

    console.log(

        "[ST0] Complicações carregadas",

        ST0.criacao.complicacoes

    );

}

//========================
// RESETAR
//========================

function resetarComplicacoes(){

    ST0.criacao.complicacoes = {

        pontos:0,

        escolhidas:[],

        adquiridas:[]

    };

    atualizarPontosComplicacoes();

    renderComplicacoes();

    salvarComplicacoes();

}

//========================
// AUTO INIT
//========================

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        initComplicacoes();

    }

);

//========================
// EXPORTAÇÃO
//========================

window.initComplicacoes =
    initComplicacoes;

window.salvarComplicacoes =
    salvarComplicacoes;

window.carregarComplicacoes =
    carregarComplicacoes;

window.recalcularPontosComplicacoes =
    recalcularPontosComplicacoes;

window.atualizarPontosComplicacoes =
    atualizarPontosComplicacoes;

window.resetarComplicacoes =
    resetarComplicacoes;

//==================================================
// FIM DO ARQUIVO
//==================================================